import { RuntimeDemoApp } from '../types';

export const onboardingDemo: RuntimeDemoApp = {
  id: 'identity',
  label: 'Identity Flow',
  description: 'A multi-step onboarding and verification flow with forms, progress, and modal help.',
  initialScreen: 'welcome',
  initialValues: {
    fullName: 'Avery Chen',
    email: 'avery@example.com',
    phone: '(555) 247-9012',
    otpCode: '',
  },
  theme: {
    background: '#081122',
    surface: '#0f1a30',
    surfaceAlt: '#162540',
    card: '#12213b',
    border: '#24385f',
    text: '#f4f7ff',
    muted: '#a7b5d6',
    accent: '#72a6ff',
    accentSoft: '#18345c',
    success: '#5ad7a4',
    warning: '#ffbe5c',
  },
  screens: {
    welcome: {
      screen: 'Welcome',
      components: [
        {
          type: 'image',
          uri: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1200&q=80',
          height: 220,
          borderRadius: 28,
          overlayText: 'Trusted identity checks for global onboarding',
        },
        {
          type: 'heading',
          eyebrow: 'Onboarding / identity verification',
          text: 'Verify in under three minutes',
          subtext:
            'This demo shows a mobile onboarding flow rendered from JSON with forms, progress, modal help, and an OTP step.',
        },
        {
          type: 'row',
          gap: 10,
          wrap: true,
          children: [
            { type: 'badge', text: 'Real-time form state', tone: 'accent' },
            { type: 'badge', text: 'Reusable flow screens', tone: 'success' },
            { type: 'badge', text: 'No native rebuild', tone: 'warning' },
          ],
        },
        {
          type: 'card',
          title: 'What this proves',
          subtitle: 'A runtime can express onboarding UX without hardcoding each screen.',
          children: [
            {
              type: 'list',
              items: [
                {
                  type: 'listItem',
                  title: 'Progress-aware navigation',
                  subtitle: 'Each step is a screen in the JSON flow.',
                },
                {
                  type: 'listItem',
                  title: 'Config-driven form rendering',
                  subtitle: 'Inputs are bound to runtime field values.',
                },
                {
                  type: 'listItem',
                  title: 'Modal help and recovery UI',
                  subtitle: 'Contextual education appears without leaving the flow.',
                },
              ],
            },
          ],
        },
        {
          type: 'bottomActionBar',
          children: [
            {
              type: 'button',
              label: 'Start verification',
              variant: 'primary',
              action: { type: 'navigate', screen: 'benefits' },
            },
          ],
        },
      ],
    },
    benefits: {
      screen: 'Benefits',
      components: [
        { type: 'progress', value: 1, total: 4, label: 'Step 1 of 4' },
        {
          type: 'heading',
          text: 'Why teams ship this flow from JSON',
          subtext:
            'Product teams can tune reassurance copy, requirements, and sequencing without waiting on the app store.',
        },
        {
          type: 'card',
          tone: 'accent',
          title: 'Value props',
          children: [
            {
              type: 'stack',
              gap: 10,
              children: [
                { type: 'text', text: 'Identity checks adapt by market, risk level, and legal requirements.' },
                { type: 'text', text: 'Trust-building screens are easy to reorder or localize.' },
                { type: 'text', text: 'Support modals can be inserted only where they are needed.' },
              ],
            },
          ],
        },
        {
          type: 'button',
          label: 'Why do you ask for this data?',
          variant: 'ghost',
          action: { type: 'openModal', modalId: 'privacy-explainer' },
        },
        {
          type: 'modal',
          modalId: 'privacy-explainer',
          title: 'Why identity details matter',
          description:
            'This modal shows how a runtime can inject compliance and reassurance copy at the exact step where users hesitate.',
          children: [
            {
              type: 'list',
              items: [
                {
                  type: 'listItem',
                  title: 'Fraud prevention',
                  subtitle: 'Confirm the person opening the account is real.',
                },
                {
                  type: 'listItem',
                  title: 'Faster review',
                  subtitle: 'Structured fields reduce manual operations work.',
                },
                {
                  type: 'listItem',
                  title: 'Localized guidance',
                  subtitle: 'The copy can change by region without new native code.',
                },
              ],
            },
            {
              type: 'button',
              label: 'Close',
              variant: 'secondary',
              action: { type: 'closeModal' },
            },
          ],
        },
        {
          type: 'bottomActionBar',
          children: [
            { type: 'button', label: 'Back', variant: 'ghost', action: { type: 'back' } },
            {
              type: 'button',
              label: 'Continue',
              variant: 'primary',
              action: { type: 'navigate', screen: 'profile' },
            },
          ],
        },
      ],
    },
    profile: {
      screen: 'Profile',
      components: [
        { type: 'progress', value: 2, total: 4, label: 'Step 2 of 4' },
        {
          type: 'heading',
          text: 'Enter your details',
          subtext: 'The inputs below are rendered from config and write into local runtime state.',
        },
        {
          type: 'formFieldGroup',
          title: 'Account owner',
          description: 'No backend persistence here, just local demo state to show runtime-managed forms.',
          children: [
            { type: 'textInput', field: 'fullName', label: 'Full name', placeholder: 'Jordan Lee' },
            {
              type: 'textInput',
              field: 'email',
              label: 'Email',
              keyboardType: 'email-address',
              placeholder: 'jordan@example.com',
            },
            {
              type: 'textInput',
              field: 'phone',
              label: 'Phone',
              keyboardType: 'phone-pad',
              placeholder: '(555) 000-0000',
            },
          ],
        },
        {
          type: 'card',
          title: 'Preview',
          subtitle: 'These values are immediately available to later screens.',
          children: [
            {
              type: 'list',
              items: [
                { type: 'listItem', title: 'Full name', value: '{{fullName}}' },
                { type: 'listItem', title: 'Email', value: '{{email}}' },
                { type: 'listItem', title: 'Phone', value: '{{phone}}' },
              ],
            },
          ],
        },
        {
          type: 'bottomActionBar',
          children: [
            { type: 'button', label: 'Back', variant: 'ghost', action: { type: 'back' } },
            {
              type: 'button',
              label: 'Continue to code',
              variant: 'primary',
              action: { type: 'navigate', screen: 'verify' },
            },
          ],
        },
      ],
    },
    verify: {
      screen: 'Verify code',
      components: [
        { type: 'progress', value: 3, total: 4, label: 'Step 3 of 4' },
        {
          type: 'heading',
          text: 'Verify your phone',
          subtext: 'We sent a demo code to {{phone}} for {{fullName}}.',
        },
        {
          type: 'card',
          title: 'One-time passcode',
          subtitle: 'Use 482911 in this demo or tap the autofill helper.',
          children: [
            {
              type: 'textInput',
              field: 'otpCode',
              label: '6-digit code',
              keyboardType: 'number-pad',
              placeholder: '482911',
            },
            {
              type: 'button',
              label: 'Autofill demo code',
              variant: 'secondary',
              action: { type: 'setField', field: 'otpCode', value: '482911' },
            },
          ],
        },
        {
          type: 'bottomActionBar',
          children: [
            { type: 'button', label: 'Back', variant: 'ghost', action: { type: 'back' } },
            {
              type: 'button',
              label: 'Verify account',
              variant: 'primary',
              action: { type: 'navigate', screen: 'approved' },
            },
          ],
        },
      ],
    },
    approved: {
      screen: 'Approved',
      components: [
        { type: 'progress', value: 4, total: 4, label: 'Step 4 of 4' },
        {
          type: 'heading',
          eyebrow: 'Verification complete',
          text: 'You are ready to continue',
          subtext: 'This confirmation screen pulls the details entered earlier in the flow.',
        },
        {
          type: 'row',
          gap: 12,
          children: [
            { type: 'statCard', label: 'Profile', value: 'Verified', change: 'Live from JSON', tone: 'success' },
            { type: 'statCard', label: 'Risk tier', value: 'Low', change: 'Demo score', tone: 'accent' },
          ],
        },
        {
          type: 'card',
          title: 'Submitted details',
          children: [
            {
              type: 'list',
              items: [
                { type: 'listItem', title: 'Name', value: '{{fullName}}' },
                { type: 'listItem', title: 'Email', value: '{{email}}' },
                { type: 'listItem', title: 'Phone', value: '{{phone}}' },
                { type: 'listItem', title: 'Code used', value: '{{otpCode}}' },
              ],
            },
          ],
        },
        {
          type: 'bottomActionBar',
          children: [
            {
              type: 'button',
              label: 'Run flow again',
              variant: 'secondary',
              action: { type: 'resetApp' },
            },
          ],
        },
      ],
    },
  },
};
