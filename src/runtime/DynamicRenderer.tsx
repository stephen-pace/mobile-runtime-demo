import { Image, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import {
  RuntimeAction,
  RuntimeBottomActionBarComponent,
  RuntimeButtonComponent,
  RuntimeCardComponent,
  RuntimeChartPlaceholderComponent,
  RuntimeComponent,
  RuntimeCondition,
  RuntimeDemoApp,
  RuntimeFormFieldGroupComponent,
  RuntimeListComponent,
  RuntimeListItemComponent,
  RuntimeModalComponent,
  RuntimePrimitive,
  RuntimeRowComponent,
  RuntimeScreen,
  RuntimeSelectionGroupComponent,
  RuntimeStackComponent,
  RuntimeTabsComponent,
  RuntimeTheme,
  RuntimeToggleComponent,
  RuntimeValueMap,
} from './types';

type RendererProps = {
  activeModal: string | null;
  app: RuntimeDemoApp;
  canGoBack: boolean;
  components: RuntimeComponent[];
  dispatch: (action?: RuntimeAction | RuntimeAction[]) => void;
  renderMode?: 'main' | 'footer';
  setField: (field: string, value: RuntimePrimitive) => void;
  values: RuntimeValueMap;
};

type RenderContext = Omit<RendererProps, 'components' | 'renderMode'> & {
  theme: RuntimeTheme;
  resolveText: (value: string) => string;
};

type Renderer<T extends RuntimeComponent = RuntimeComponent> = (
  component: T,
  context: RenderContext,
) => React.ReactNode;

const renderers: Record<string, Renderer> = {
  heading: (component, context) => {
    const heading = component as Extract<RuntimeComponent, { type: 'heading' }>;

    return (
      <View style={[styles.headingBlock, heading.align === 'center' && styles.alignCenter]}>
        {heading.eyebrow ? (
          <Text style={[styles.eyebrow, { color: context.theme.accent }]}>{context.resolveText(heading.eyebrow)}</Text>
        ) : null}
        <Text style={[styles.headingText, { color: context.theme.text }, heading.align === 'center' && styles.textCenter]}>
          {context.resolveText(heading.text)}
        </Text>
        {heading.subtext ? (
          <Text
            style={[
              styles.subheadingText,
              { color: context.theme.muted },
              heading.align === 'center' && styles.textCenter,
            ]}
          >
            {context.resolveText(heading.subtext)}
          </Text>
        ) : null}
      </View>
    );
  },
  text: (component, context) => {
    const textComponent = component as Extract<RuntimeComponent, { type: 'text' }>;
    const colorByTone = {
      default: context.theme.text,
      muted: context.theme.muted,
      accent: context.theme.accent,
      success: context.theme.success,
    };

    return (
      <Text
        style={[
          styles.bodyText,
          { color: colorByTone[textComponent.tone ?? 'default'] },
          textComponent.align === 'center' && styles.textCenter,
        ]}
      >
        {context.resolveText(textComponent.text)}
      </Text>
    );
  },
  button: (component, context) => renderButton(component as RuntimeButtonComponent, context),
  textInput: (component, context) => {
    const input = component as Extract<RuntimeComponent, { type: 'textInput' }>;
    const value = String(context.values[input.field] ?? '');

    return (
      <View style={styles.fieldBlock}>
        <Text style={[styles.fieldLabel, { color: context.theme.text }]}>{input.label}</Text>
        <TextInput
          keyboardType={input.keyboardType}
          onChangeText={(nextValue) => context.setField(input.field, nextValue)}
          placeholder={input.placeholder}
          placeholderTextColor={context.theme.muted}
          style={[
            styles.textInput,
            {
              backgroundColor: context.theme.surfaceAlt,
              borderColor: context.theme.border,
              color: context.theme.text,
            },
          ]}
          value={value}
        />
        {input.helperText ? (
          <Text style={[styles.helperText, { color: context.theme.muted }]}>
            {context.resolveText(input.helperText)}
          </Text>
        ) : null}
      </View>
    );
  },
  stack: (component, context) => renderStack(component as RuntimeStackComponent, context),
  row: (component, context) => renderRow(component as RuntimeRowComponent, context),
  card: (component, context) => renderCard(component as RuntimeCardComponent, context),
  list: (component, context) => renderList(component as RuntimeListComponent, context),
  listItem: (component, context) => renderListItem(component as RuntimeListItemComponent, context, true),
  image: (component, context) => {
    const image = component as Extract<RuntimeComponent, { type: 'image' }>;

    return (
      <View style={styles.imageShell}>
        <Image
          source={{ uri: image.uri }}
          style={[
            styles.image,
            {
              height: image.height ?? 180,
              borderRadius: image.borderRadius ?? 24,
              backgroundColor: context.theme.surfaceAlt,
            },
          ]}
        />
        {image.overlayText ? (
          <View
            style={[
              styles.imageOverlay,
              {
                borderBottomLeftRadius: image.borderRadius ?? 24,
                borderBottomRightRadius: image.borderRadius ?? 24,
              },
            ]}
          >
            <Text style={styles.imageOverlayText}>{context.resolveText(image.overlayText)}</Text>
          </View>
        ) : null}
      </View>
    );
  },
  badge: (component, context) => {
    const badge = component as Extract<RuntimeComponent, { type: 'badge' }>;
    const toneStyles = {
      default: { backgroundColor: context.theme.surfaceAlt, color: context.theme.text },
      accent: { backgroundColor: context.theme.accentSoft, color: context.theme.accent },
      success: { backgroundColor: context.theme.surfaceAlt, color: context.theme.success },
      warning: { backgroundColor: context.theme.surfaceAlt, color: context.theme.warning },
    };
    const tone = toneStyles[badge.tone ?? 'default'];

    return (
      <View style={[styles.badge, { backgroundColor: tone.backgroundColor, borderColor: context.theme.border }]}>
        <Text style={[styles.badgeText, { color: tone.color }]}>{context.resolveText(badge.text)}</Text>
      </View>
    );
  },
  tabs: (component, context) => renderTabs(component as RuntimeTabsComponent, context),
  modal: (component, context) => renderModal(component as RuntimeModalComponent, context),
  progress: (component, context) => {
    const progress = component as Extract<RuntimeComponent, { type: 'progress' }>;
    const ratio = Math.max(0, Math.min(1, progress.value / Math.max(progress.total, 1)));

    return (
      <View style={styles.progressBlock}>
        <View style={styles.progressHeader}>
          {progress.label ? (
            <Text style={[styles.progressLabel, { color: context.theme.muted }]}>
              {context.resolveText(progress.label)}
            </Text>
          ) : null}
          <Text style={[styles.progressValue, { color: context.theme.text }]}>
            {progress.value}/{progress.total}
          </Text>
        </View>
        <View style={[styles.progressTrack, { backgroundColor: context.theme.surfaceAlt }]}>
          <View style={[styles.progressFill, { backgroundColor: context.theme.accent, width: `${ratio * 100}%` }]} />
        </View>
      </View>
    );
  },
  toggle: (component, context) => renderToggle(component as RuntimeToggleComponent, context),
  spacer: (component) => <View style={{ height: (component as Extract<RuntimeComponent, { type: 'spacer' }>).size }} />,
  divider: (_component, context) => (
    <View style={[styles.divider, { backgroundColor: context.theme.border }]} />
  ),
  statCard: (component, context) => {
    const stat = component as Extract<RuntimeComponent, { type: 'statCard' }>;
    const toneColor =
      stat.tone === 'success'
        ? context.theme.success
        : stat.tone === 'warning'
          ? context.theme.warning
          : stat.tone === 'accent'
            ? context.theme.accent
            : context.theme.text;

    return (
      <View style={[styles.statCard, { backgroundColor: context.theme.card, borderColor: context.theme.border }]}>
        <Text style={[styles.statLabel, { color: context.theme.muted }]}>{context.resolveText(stat.label)}</Text>
        <Text style={[styles.statValue, { color: toneColor }]}>{context.resolveText(stat.value)}</Text>
        {stat.change ? (
          <Text style={[styles.statChange, { color: context.theme.muted }]}>{context.resolveText(stat.change)}</Text>
        ) : null}
      </View>
    );
  },
  chartPlaceholder: (component, context) =>
    renderChartPlaceholder(component as RuntimeChartPlaceholderComponent, context),
  formFieldGroup: (component, context) =>
    renderFormFieldGroup(component as RuntimeFormFieldGroupComponent, context),
  selectionGroup: (component, context) =>
    renderSelectionGroup(component as RuntimeSelectionGroupComponent, context),
  bottomActionBar: (component, context) =>
    renderStack({ type: 'stack', children: (component as RuntimeBottomActionBarComponent).children }, context),
};

export function DynamicRenderer({
  activeModal,
  app,
  canGoBack,
  components,
  dispatch,
  renderMode = 'main',
  setField,
  values,
}: RendererProps) {
  const context: RenderContext = {
    activeModal,
    app,
    canGoBack,
    dispatch,
    resolveText: (value) => resolveTemplate(value, values),
    setField,
    theme: app.theme,
    values,
  };

  return (
    <View style={[styles.root, renderMode === 'footer' && styles.footerRoot]}>
      {components.map((component, index) => {
        if (!isVisible(component.visibleWhen, values)) {
          return null;
        }

        const renderer = renderers[component.type];
        if (!renderer) {
          return (
            <View
              key={`${component.type}-${index}`}
              style={[
                styles.unsupportedCard,
                { backgroundColor: app.theme.card, borderColor: app.theme.warning },
              ]}
            >
              <Text style={[styles.unsupportedTitle, { color: app.theme.warning }]}>
                Unsupported component
              </Text>
              <Text style={[styles.unsupportedBody, { color: app.theme.muted }]}>{component.type}</Text>
            </View>
          );
        }

        return <View key={`${component.type}-${index}`}>{renderer(component, context)}</View>;
      })}
    </View>
  );
}

export function splitScreenComponents(screen: RuntimeScreen) {
  const footerComponents: RuntimeBottomActionBarComponent[] = [];
  const mainComponents: RuntimeComponent[] = [];

  for (const component of screen.components) {
    if (component.type === 'bottomActionBar') {
      footerComponents.push(component as RuntimeBottomActionBarComponent);
      continue;
    }

    mainComponents.push(component);
  }

  return { footerComponents, mainComponents };
}

function renderButton(component: RuntimeButtonComponent, context: RenderContext) {
  const backgroundByVariant = {
    primary: context.theme.accent,
    secondary: context.theme.surfaceAlt,
    ghost: 'transparent',
  };
  const labelByVariant = {
    primary: '#061015',
    secondary: context.theme.text,
    ghost: context.theme.accent,
  };

  return (
    <Pressable
      onPress={() => context.dispatch(component.action)}
      style={[
        styles.button,
        {
          backgroundColor: backgroundByVariant[component.variant ?? 'primary'],
          borderColor: component.variant === 'ghost' ? context.theme.border : 'transparent',
          alignSelf: component.fullWidth === false ? 'flex-start' : 'stretch',
        },
      ]}
    >
      <Text style={[styles.buttonLabel, { color: labelByVariant[component.variant ?? 'primary'] }]}>
        {context.resolveText(component.label)}
      </Text>
    </Pressable>
  );
}

function renderStack(component: RuntimeStackComponent, context: RenderContext) {
  return (
    <View style={[styles.stack, { gap: component.gap ?? 14 }]}>
      {component.children.map((child, index) => (
        <View key={`${child.type}-${index}`}>
          <DynamicRenderer
            activeModal={context.activeModal}
            app={context.app}
            canGoBack={context.canGoBack}
            components={[child]}
            dispatch={context.dispatch}
            setField={context.setField}
            values={context.values}
          />
        </View>
      ))}
    </View>
  );
}

function renderRow(component: RuntimeRowComponent, context: RenderContext) {
  return (
    <View
      style={[
        styles.row,
        {
          gap: component.gap ?? 12,
          flexWrap: component.wrap ? 'wrap' : 'nowrap',
          justifyContent:
            component.justify === 'center'
              ? 'center'
              : component.justify === 'space-between'
                ? 'space-between'
                : 'flex-start',
          alignItems:
            component.align === 'center'
              ? 'center'
              : component.align === 'stretch'
                ? 'stretch'
                : 'flex-start',
        },
      ]}
    >
      {component.children.map((child, index) => (
        <View key={`${child.type}-${index}`} style={styles.rowChild}>
          <DynamicRenderer
            activeModal={context.activeModal}
            app={context.app}
            canGoBack={context.canGoBack}
            components={[child]}
            dispatch={context.dispatch}
            setField={context.setField}
            values={context.values}
          />
        </View>
      ))}
    </View>
  );
}

function renderCard(component: RuntimeCardComponent, context: RenderContext) {
  const toneBackground =
    component.tone === 'accent'
      ? context.theme.accentSoft
      : component.tone === 'success'
        ? context.theme.surfaceAlt
        : component.tone === 'warning'
          ? context.theme.surfaceAlt
          : context.theme.card;

  const titleColor =
    component.tone === 'success'
      ? context.theme.success
      : component.tone === 'warning'
        ? context.theme.warning
        : context.theme.text;

  return (
    <View style={[styles.card, { backgroundColor: toneBackground, borderColor: context.theme.border }]}>
      {component.title ? (
        <Text style={[styles.cardTitle, { color: titleColor }]}>{context.resolveText(component.title)}</Text>
      ) : null}
      {component.subtitle ? (
        <Text style={[styles.cardSubtitle, { color: context.theme.muted }]}>
          {context.resolveText(component.subtitle)}
        </Text>
      ) : null}
      <DynamicRenderer
        activeModal={context.activeModal}
        app={context.app}
        canGoBack={context.canGoBack}
        components={component.children}
        dispatch={context.dispatch}
        setField={context.setField}
        values={context.values}
      />
    </View>
  );
}

function renderList(component: RuntimeListComponent, context: RenderContext) {
  return (
    <View style={styles.list}>
      {component.items.map((item, index) => (
        <View key={`${item.title}-${index}`}>
          {renderListItem(item, context, index < component.items.length - 1)}
        </View>
      ))}
    </View>
  );
}

function renderListItem(component: RuntimeListItemComponent, context: RenderContext, showDivider: boolean) {
  const content = (
    <View
      style={[
        styles.listItem,
        {
          borderBottomWidth: showDivider ? StyleSheet.hairlineWidth : 0,
          borderBottomColor: context.theme.border,
        },
      ]}
    >
      <View style={styles.listItemCopy}>
        <Text style={[styles.listItemTitle, { color: context.theme.text }]}>
          {context.resolveText(component.title)}
        </Text>
        {component.subtitle ? (
          <Text style={[styles.listItemSubtitle, { color: context.theme.muted }]}>
            {context.resolveText(component.subtitle)}
          </Text>
        ) : null}
      </View>
      <View style={styles.listItemMeta}>
        {component.badge ? (
          <View style={[styles.inlineBadge, { backgroundColor: context.theme.accentSoft }]}>
            <Text style={[styles.inlineBadgeText, { color: context.theme.accent }]}>
              {context.resolveText(component.badge)}
            </Text>
          </View>
        ) : null}
        {component.value ? (
          <Text style={[styles.listItemValue, { color: context.theme.text }]}>
            {context.resolveText(component.value)}
          </Text>
        ) : null}
      </View>
    </View>
  );

  if (!component.action) {
    return content;
  }

  return <Pressable onPress={() => context.dispatch(component.action)}>{content}</Pressable>;
}

function renderTabs(component: RuntimeTabsComponent, context: RenderContext) {
  const selectedValue = String(context.values[component.field] ?? component.options[0]?.value ?? '');

  return (
    <View style={[styles.tabShell, { backgroundColor: context.theme.surfaceAlt, borderColor: context.theme.border }]}>
      {component.options.map((option) => {
        const selected = option.value === selectedValue;

        return (
          <Pressable
            key={option.value}
            onPress={() => context.setField(component.field, option.value)}
            style={[
              styles.tabButton,
              selected && { backgroundColor: context.theme.accent },
            ]}
          >
            <Text style={[styles.tabLabel, { color: selected ? '#061015' : context.theme.text }]}>
              {context.resolveText(option.label)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function renderModal(component: RuntimeModalComponent, context: RenderContext) {
  const visible = context.activeModal === component.modalId;

  return (
    <Modal animationType="fade" key={component.modalId} transparent visible={visible}>
      <View style={styles.modalBackdrop}>
        <View style={[styles.modalCard, { backgroundColor: context.theme.surface, borderColor: context.theme.border }]}>
          <Text style={[styles.modalTitle, { color: context.theme.text }]}>
            {context.resolveText(component.title)}
          </Text>
          {component.description ? (
            <Text style={[styles.modalDescription, { color: context.theme.muted }]}>
              {context.resolveText(component.description)}
            </Text>
          ) : null}
          <DynamicRenderer
            activeModal={context.activeModal}
            app={context.app}
            canGoBack={context.canGoBack}
            components={component.children}
            dispatch={context.dispatch}
            setField={context.setField}
            values={context.values}
          />
        </View>
      </View>
    </Modal>
  );
}

function renderToggle(component: RuntimeToggleComponent, context: RenderContext) {
  const value = Boolean(context.values[component.field]);

  return (
    <Pressable
      onPress={() => context.dispatch({ type: 'toggleField', field: component.field })}
      style={[styles.toggleRow, { backgroundColor: context.theme.card, borderColor: context.theme.border }]}
    >
      <View style={styles.toggleCopy}>
        <Text style={[styles.toggleLabel, { color: context.theme.text }]}>{component.label}</Text>
        {component.description ? (
          <Text style={[styles.toggleDescription, { color: context.theme.muted }]}>
            {context.resolveText(component.description)}
          </Text>
        ) : null}
      </View>
      <View
        style={[
          styles.toggleTrack,
          {
            backgroundColor: value ? context.theme.accent : context.theme.surfaceAlt,
          },
        ]}
      >
        <View
          style={[
            styles.toggleThumb,
            {
              transform: [{ translateX: value ? 18 : 0 }],
            },
          ]}
        />
      </View>
    </Pressable>
  );
}

function renderChartPlaceholder(component: RuntimeChartPlaceholderComponent, context: RenderContext) {
  const highestPoint = Math.max(...component.points, 1);

  return (
    <View style={[styles.card, { backgroundColor: context.theme.card, borderColor: context.theme.border }]}>
      {component.title ? (
        <Text style={[styles.cardTitle, { color: context.theme.text }]}>{context.resolveText(component.title)}</Text>
      ) : null}
      <View style={styles.chartBars}>
        {component.points.map((point, index) => (
          <View key={`${point}-${index}`} style={styles.chartColumn}>
            <View
              style={[
                styles.chartBar,
                {
                  backgroundColor: context.theme.accent,
                  height: `${(point / highestPoint) * 100}%`,
                },
              ]}
            />
            {component.labels?.[index] ? (
              <Text style={[styles.chartLabel, { color: context.theme.muted }]}>
                {context.resolveText(component.labels[index])}
              </Text>
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
}

function renderFormFieldGroup(component: RuntimeFormFieldGroupComponent, context: RenderContext) {
  return (
    <View style={[styles.card, { backgroundColor: context.theme.card, borderColor: context.theme.border }]}>
      {component.title ? (
        <Text style={[styles.cardTitle, { color: context.theme.text }]}>{context.resolveText(component.title)}</Text>
      ) : null}
      {component.description ? (
        <Text style={[styles.cardSubtitle, { color: context.theme.muted }]}>
          {context.resolveText(component.description)}
        </Text>
      ) : null}
      <DynamicRenderer
        activeModal={context.activeModal}
        app={context.app}
        canGoBack={context.canGoBack}
        components={component.children}
        dispatch={context.dispatch}
        setField={context.setField}
        values={context.values}
      />
    </View>
  );
}

function renderSelectionGroup(component: RuntimeSelectionGroupComponent, context: RenderContext) {
  const selectedValue = String(context.values[component.field] ?? component.options[0]?.value ?? '');
  const cardMode = component.appearance === 'cards';

  return (
    <View style={styles.selectionBlock}>
      {component.label ? (
        <Text style={[styles.fieldLabel, { color: context.theme.text }]}>{context.resolveText(component.label)}</Text>
      ) : null}
      <View style={[styles.selectionOptions, cardMode && styles.selectionCards]}>
        {component.options.map((option) => {
          const selected = option.value === selectedValue;

          return (
            <Pressable
              key={option.value}
              onPress={() => context.setField(component.field, option.value)}
              style={[
                cardMode ? styles.selectionCard : styles.segmentedOption,
                {
                  backgroundColor: selected
                    ? cardMode
                      ? context.theme.accentSoft
                      : context.theme.accent
                    : context.theme.surfaceAlt,
                  borderColor: selected ? context.theme.accent : context.theme.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.selectionLabel,
                  {
                    color: selected && !cardMode ? '#061015' : context.theme.text,
                  },
                ]}
              >
                {context.resolveText(option.label)}
              </Text>
              {option.description ? (
                <Text style={[styles.selectionDescription, { color: context.theme.muted }]}>
                  {context.resolveText(option.description)}
                </Text>
              ) : null}
              {option.badge ? (
                <View style={[styles.inlineBadge, { backgroundColor: context.theme.surface }]}>
                  <Text style={[styles.inlineBadgeText, { color: context.theme.accent }]}>
                    {context.resolveText(option.badge)}
                  </Text>
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function resolveTemplate(value: string, values: RuntimeValueMap) {
  return value.replace(/\{\{(.*?)\}\}/g, (_match, fieldName) => {
    const resolved = values[fieldName.trim()];
    return resolved === undefined ? '' : String(resolved);
  });
}

function isVisible(condition: RuntimeCondition | RuntimeCondition[] | undefined, values: RuntimeValueMap) {
  if (!condition) {
    return true;
  }

  const conditions = Array.isArray(condition) ? condition : [condition];
  return conditions.every((entry) => values[entry.field] === entry.equals);
}

const styles = StyleSheet.create({
  root: {
    gap: 14,
  },
  footerRoot: {
    gap: 10,
  },
  headingBlock: {
    gap: 8,
  },
  alignCenter: {
    alignItems: 'center',
  },
  textCenter: {
    textAlign: 'center',
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  headingText: {
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
  },
  subheadingText: {
    fontSize: 15,
    lineHeight: 22,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
  fieldBlock: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  textInput: {
    minHeight: 50,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  helperText: {
    fontSize: 13,
    lineHeight: 18,
  },
  stack: {
    gap: 14,
  },
  row: {
    flexDirection: 'row',
  },
  rowChild: {
    flexShrink: 1,
  },
  card: {
    gap: 12,
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  cardSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  list: {
    gap: 0,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 12,
  },
  listItemCopy: {
    flex: 1,
    gap: 4,
  },
  listItemTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  listItemSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  listItemMeta: {
    alignItems: 'flex-end',
    gap: 6,
  },
  listItemValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  inlineBadge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  inlineBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  imageShell: {
    position: 'relative',
  },
  image: {
    width: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.38)',
  },
  imageOverlayText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  tabShell: {
    flexDirection: 'row',
    gap: 8,
    borderRadius: 18,
    borderWidth: 1,
    padding: 6,
  },
  tabButton: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 18,
    gap: 14,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
  },
  modalDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  progressBlock: {
    gap: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  progressValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  toggleCopy: {
    flex: 1,
    gap: 4,
  },
  toggleLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
  toggleDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
  toggleTrack: {
    width: 46,
    height: 28,
    borderRadius: 999,
    padding: 3,
  },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#ffffff',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  statCard: {
    minWidth: 140,
    flex: 1,
    gap: 6,
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  statChange: {
    fontSize: 13,
    lineHeight: 18,
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    height: 160,
    paddingTop: 12,
  },
  chartColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
    height: '100%',
    justifyContent: 'flex-end',
  },
  chartBar: {
    width: '100%',
    borderRadius: 12,
    minHeight: 20,
  },
  chartLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  selectionBlock: {
    gap: 10,
  },
  selectionOptions: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  selectionCards: {
    flexDirection: 'column',
  },
  segmentedOption: {
    flexGrow: 1,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  selectionCard: {
    gap: 6,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
  },
  selectionLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  selectionDescription: {
    fontSize: 12,
    lineHeight: 17,
  },
  unsupportedCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  unsupportedTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  unsupportedBody: {
    fontSize: 13,
  },
});
