import { useRef } from 'react';

import { Platform, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { DynamicRenderer, splitScreenComponents } from './DynamicRenderer';
import { RuntimeDemoApp } from './types';
import { useRuntimeApp } from './useRuntimeApp';

type Props = {
  app: RuntimeDemoApp;
};

export function RuntimePlayer({ app }: Props) {
  const runtime = useRuntimeApp(app);
  const { footerComponents, mainComponents } = splitScreenComponents(runtime.currentScreen);
  const scrollRef = useRef<ScrollView | null>(null);
  const dragState = useRef({
    active: false,
    currentY: 0,
    startScrollY: 0,
    startY: 0,
  });

  function stopDrag() {
    dragState.current.active = false;
  }

  function handlePointerDown(event: { nativeEvent: { pointerType?: string; pageY: number } }) {
    if (Platform.OS !== 'web' || event.nativeEvent.pointerType === 'touch') {
      return;
    }

    dragState.current.active = true;
    dragState.current.startY = event.nativeEvent.pageY;
    dragState.current.startScrollY = dragState.current.currentY;
  }

  function handlePointerMove(event: { nativeEvent: { pageY: number } }) {
    if (Platform.OS !== 'web' || !dragState.current.active) {
      return;
    }

    const deltaY = event.nativeEvent.pageY - dragState.current.startY;
    const nextY = Math.max(0, dragState.current.startScrollY - deltaY);
    scrollRef.current?.scrollTo({ animated: false, y: nextY });
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: app.theme.background }]}>
      <View style={[styles.topBar, { borderBottomColor: app.theme.border }]}>
        <View style={[styles.pill, { backgroundColor: app.theme.surfaceAlt }]}>
          <Text style={[styles.pillText, { color: app.theme.accent }]}>{app.label}</Text>
        </View>
        <Text style={[styles.screenTitle, { color: app.theme.text }]}>{runtime.currentScreen.screen}</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        onPointerDown={handlePointerDown}
        onPointerLeave={stopDrag}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDrag}
        onScroll={(event) => {
          dragState.current.currentY = event.nativeEvent.contentOffset.y;
        }}
        ref={scrollRef}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        <DynamicRenderer
          activeModal={runtime.activeModal}
          app={app}
          canGoBack={runtime.canGoBack}
          components={mainComponents}
          dispatch={runtime.dispatch}
          setField={runtime.setField}
          values={runtime.values}
        />
      </ScrollView>

      {footerComponents.length ? (
        <View
          style={[
            styles.footer,
            {
              backgroundColor: app.theme.surface,
              borderTopColor: app.theme.border,
            },
          ]}
        >
          {footerComponents.map((footerBar, index) => (
            <DynamicRenderer
              activeModal={runtime.activeModal}
              app={app}
              canGoBack={runtime.canGoBack}
              components={footerBar.children}
              dispatch={runtime.dispatch}
              key={`${footerBar.type}-${index}`}
              renderMode="footer"
              setField={runtime.setField}
              values={runtime.values}
            />
          ))}
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  topBar: {
    gap: 10,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexShrink: 0,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '800',
  },
  scrollView: {
    flex: 1,
    minHeight: 0,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 18,
    paddingBottom: 28,
  },
  footer: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 18,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexShrink: 0,
  },
});
