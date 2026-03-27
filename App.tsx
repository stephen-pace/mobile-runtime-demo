import { useMemo, useState } from 'react';

import { StatusBar } from 'expo-status-bar';
import { Platform, Pressable, SafeAreaView, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { demoApps } from './src/runtime/demoApps';
import { RuntimePlayer } from './src/runtime/RuntimePlayer';
import { validateRuntimeDemoApp } from './src/runtime/schema';

export default function App() {
  const [activeDemoId, setActiveDemoId] = useState(demoApps[0]?.id ?? 'identity');
  const activeDemo = useMemo(
    () => demoApps.find((app) => app.id === activeDemoId) ?? demoApps[0],
    [activeDemoId],
  );

  if (__DEV__) {
    for (const app of demoApps) {
      const appId = app.id;
      if (!validateRuntimeDemoApp(app)) {
        console.error(`Invalid demo app: ${appId}`, validateRuntimeDemoApp.errors);
      }
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.shell}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Bubble Runtime Portfolio Demo</Text>
          <Text style={styles.title}>Three apps, one native shell</Text>
          <Text style={styles.subtitle}>
            Switch between materially different mobile experiences rendered from structured JSON.
          </Text>
        </View>

        <View style={styles.selectorRow}>
          {demoApps.map((app) => {
            const selected = app.id === activeDemoId;
            return (
              <Pressable
                key={app.id}
                onPress={() => setActiveDemoId(app.id)}
                style={[
                  styles.selectorCard,
                  {
                    borderColor: selected ? app.theme.accent : '#243456',
                    backgroundColor: selected ? app.theme.accentSoft : '#101831',
                  },
                ]}
              >
                <Text style={[styles.selectorLabel, { color: selected ? app.theme.accent : '#f5f7ff' }]}>
                  {app.label}
                </Text>
                <Text style={styles.selectorDescription}>{app.description}</Text>
              </Pressable>
            );
          })}
        </View>

        {activeDemo ? (
          <View style={styles.phoneStage}>
            <View style={styles.phoneShadow} />
            <View
              style={[
                styles.phoneFrame,
                Platform.OS === 'web' ? (webPhoneFrameStyle as unknown as ViewStyle) : null,
              ]}
            >
              <RuntimePlayer app={activeDemo} key={activeDemo.id} />
            </View>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#07101f',
  },
  shell: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    gap: 18,
  },
  header: {
    gap: 8,
  },
  kicker: {
    color: '#7cb0ff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: '#f5f7ff',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: '#a8b9d6',
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 640,
  },
  selectorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  selectorCard: {
    flexBasis: 210,
    flexGrow: 1,
    gap: 6,
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
  },
  selectorLabel: {
    fontSize: 16,
    fontWeight: '800',
  },
  selectorDescription: {
    color: '#a8b9d6',
    fontSize: 13,
    lineHeight: 18,
  },
  phoneStage: {
    flex: 1,
    minHeight: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  phoneShadow: {
    position: 'absolute',
    width: 372,
    height: 760,
    borderRadius: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    transform: [{ scale: 1.04 }],
  },
  phoneFrame: {
    width: '100%',
    maxWidth: 390,
    height: '100%',
    maxHeight: 780,
    minHeight: 0,
    overflow: 'hidden',
    borderRadius: 38,
    borderWidth: 8,
    borderColor: '#0b1326',
    backgroundColor: '#050c19',
  },
});

const webPhoneFrameStyle = {
  userSelect: 'none',
} as const;
