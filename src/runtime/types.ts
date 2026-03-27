export type RuntimePrimitive = string | number | boolean;

export type RuntimeValueMap = Record<string, RuntimePrimitive>;

export type RuntimeTheme = {
  background: string;
  surface: string;
  surfaceAlt: string;
  card: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  success: string;
  warning: string;
};

export type RuntimeCondition = {
  field: string;
  equals: RuntimePrimitive;
};

export type RuntimeAction =
  | { type: 'navigate'; screen: string }
  | { type: 'back' }
  | { type: 'setField'; field: string; value: RuntimePrimitive }
  | { type: 'toggleField'; field: string }
  | { type: 'openModal'; modalId: string }
  | { type: 'closeModal' }
  | { type: 'resetApp' };

export type RuntimeOption = {
  label: string;
  value: string;
  description?: string;
  badge?: string;
};

type RuntimeBaseComponent = {
  id?: string;
  visibleWhen?: RuntimeCondition | RuntimeCondition[];
};

export type RuntimeHeadingComponent = RuntimeBaseComponent & {
  type: 'heading';
  text: string;
  subtext?: string;
  eyebrow?: string;
  align?: 'left' | 'center';
};

export type RuntimeTextComponent = RuntimeBaseComponent & {
  type: 'text';
  text: string;
  tone?: 'default' | 'muted' | 'accent' | 'success';
  align?: 'left' | 'center';
};

export type RuntimeButtonComponent = RuntimeBaseComponent & {
  type: 'button';
  label: string;
  action?: RuntimeAction | RuntimeAction[];
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
};

export type RuntimeTextInputComponent = RuntimeBaseComponent & {
  type: 'textInput';
  field: string;
  label: string;
  placeholder?: string;
  helperText?: string;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'number-pad';
};

export type RuntimeStackComponent = RuntimeBaseComponent & {
  type: 'stack';
  children: RuntimeComponent[];
  gap?: number;
};

export type RuntimeRowComponent = RuntimeBaseComponent & {
  type: 'row';
  children: RuntimeComponent[];
  gap?: number;
  wrap?: boolean;
  justify?: 'start' | 'center' | 'space-between';
  align?: 'start' | 'center' | 'stretch';
};

export type RuntimeCardComponent = RuntimeBaseComponent & {
  type: 'card';
  title?: string;
  subtitle?: string;
  tone?: 'default' | 'accent' | 'success' | 'warning';
  children: RuntimeComponent[];
};

export type RuntimeListItemComponent = RuntimeBaseComponent & {
  type: 'listItem';
  title: string;
  subtitle?: string;
  value?: string;
  badge?: string;
  action?: RuntimeAction | RuntimeAction[];
};

export type RuntimeListComponent = RuntimeBaseComponent & {
  type: 'list';
  items: RuntimeListItemComponent[];
};

export type RuntimeImageComponent = RuntimeBaseComponent & {
  type: 'image';
  uri: string;
  height?: number;
  borderRadius?: number;
  overlayText?: string;
};

export type RuntimeBadgeComponent = RuntimeBaseComponent & {
  type: 'badge';
  text: string;
  tone?: 'default' | 'accent' | 'success' | 'warning';
};

export type RuntimeTabsComponent = RuntimeBaseComponent & {
  type: 'tabs';
  field: string;
  options: RuntimeOption[];
};

export type RuntimeModalComponent = RuntimeBaseComponent & {
  type: 'modal';
  modalId: string;
  title: string;
  description?: string;
  children: RuntimeComponent[];
};

export type RuntimeProgressComponent = RuntimeBaseComponent & {
  type: 'progress';
  value: number;
  total: number;
  label?: string;
};

export type RuntimeToggleComponent = RuntimeBaseComponent & {
  type: 'toggle';
  field: string;
  label: string;
  description?: string;
};

export type RuntimeSpacerComponent = RuntimeBaseComponent & {
  type: 'spacer';
  size: number;
};

export type RuntimeDividerComponent = RuntimeBaseComponent & {
  type: 'divider';
};

export type RuntimeStatCardComponent = RuntimeBaseComponent & {
  type: 'statCard';
  label: string;
  value: string;
  change?: string;
  tone?: 'default' | 'accent' | 'success' | 'warning';
};

export type RuntimeChartPlaceholderComponent = RuntimeBaseComponent & {
  type: 'chartPlaceholder';
  title?: string;
  points: number[];
  labels?: string[];
};

export type RuntimeFormFieldGroupComponent = RuntimeBaseComponent & {
  type: 'formFieldGroup';
  title?: string;
  description?: string;
  children: RuntimeComponent[];
};

export type RuntimeSelectionGroupComponent = RuntimeBaseComponent & {
  type: 'selectionGroup';
  field: string;
  label?: string;
  appearance?: 'segmented' | 'cards';
  options: RuntimeOption[];
};

export type RuntimeBottomActionBarComponent = RuntimeBaseComponent & {
  type: 'bottomActionBar';
  children: RuntimeComponent[];
};

export type RuntimeUnknownComponent = RuntimeBaseComponent & {
  type: string;
  [key: string]: unknown;
};

export type RuntimeComponent =
  | RuntimeHeadingComponent
  | RuntimeTextComponent
  | RuntimeButtonComponent
  | RuntimeTextInputComponent
  | RuntimeStackComponent
  | RuntimeRowComponent
  | RuntimeCardComponent
  | RuntimeListComponent
  | RuntimeListItemComponent
  | RuntimeImageComponent
  | RuntimeBadgeComponent
  | RuntimeTabsComponent
  | RuntimeModalComponent
  | RuntimeProgressComponent
  | RuntimeToggleComponent
  | RuntimeSpacerComponent
  | RuntimeDividerComponent
  | RuntimeStatCardComponent
  | RuntimeChartPlaceholderComponent
  | RuntimeFormFieldGroupComponent
  | RuntimeSelectionGroupComponent
  | RuntimeBottomActionBarComponent
  | RuntimeUnknownComponent;

export type RuntimeScreen = {
  screen: string;
  components: RuntimeComponent[];
};

export type RuntimeScreenMap = Record<string, RuntimeScreen>;

export type RuntimeDemoApp = {
  id: string;
  label: string;
  description: string;
  theme: RuntimeTheme;
  initialScreen: string;
  initialValues?: RuntimeValueMap;
  screens: RuntimeScreenMap;
};
