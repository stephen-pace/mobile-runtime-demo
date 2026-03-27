import { RuntimeDemoApp } from '../types';

export const financeDemo: RuntimeDemoApp = {
  id: 'finance',
  label: 'Finance Dashboard',
  description: 'A data-heavy mobile dashboard with tabs, stat cards, transactions, insights, and a chart placeholder.',
  initialScreen: 'dashboard',
  initialValues: {
    financeTab: 'overview',
  },
  theme: {
    background: '#061613',
    surface: '#0c221d',
    surfaceAlt: '#133129',
    card: '#102923',
    border: '#21443a',
    text: '#f0fff9',
    muted: '#9ec3b4',
    accent: '#43d3a5',
    accentSoft: '#173e33',
    success: '#74e6c5',
    warning: '#f3c56d',
  },
  screens: {
    dashboard: {
      screen: 'Dashboard',
      components: [
        {
          type: 'heading',
          eyebrow: 'Personal finance dashboard',
          text: 'Good morning, Maya',
          subtext:
            'A single JSON payload can express a card-heavy dashboard, transaction feed, tabs, and data summaries.',
        },
        {
          type: 'row',
          gap: 12,
          wrap: true,
          children: [
            { type: 'statCard', label: 'Net worth', value: '$84.2k', change: '+4.8%', tone: 'accent' },
            { type: 'statCard', label: 'Monthly spend', value: '$3,920', change: '-6.2%', tone: 'warning' },
            { type: 'statCard', label: 'Savings rate', value: '24%', change: '+3 pts', tone: 'success' },
          ],
        },
        {
          type: 'chartPlaceholder',
          title: 'Cash flow trend',
          points: [6, 8, 5, 9, 7, 11, 10],
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        },
        {
          type: 'tabs',
          field: 'financeTab',
          options: [
            { label: 'Overview', value: 'overview' },
            { label: 'Spending', value: 'spending' },
            { label: 'Savings', value: 'savings' },
          ],
        },
        {
          type: 'stack',
          visibleWhen: { field: 'financeTab', equals: 'overview' },
          gap: 14,
          children: [
            {
              type: 'card',
              tone: 'accent',
              title: 'Weekly insight',
              subtitle: 'Dining spend is down 18% compared with last week.',
              children: [
                {
                  type: 'text',
                  text: 'This kind of high-signal insight card makes the dashboard feel product-grade without needing a complex schema.',
                },
              ],
            },
            {
              type: 'card',
              title: 'Recent transactions',
              children: [
                {
                  type: 'list',
                  items: [
                    {
                      type: 'listItem',
                      title: 'Whole Foods',
                      subtitle: 'Groceries · Today',
                      value: '-$84.12',
                    },
                    {
                      type: 'listItem',
                      title: 'Stripe payout',
                      subtitle: 'Freelance income · Yesterday',
                      value: '+$1,200.00',
                      badge: 'Income',
                    },
                    {
                      type: 'listItem',
                      title: 'Commonwealth Energy',
                      subtitle: 'Utilities · Mar 24',
                      value: '-$132.45',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'stack',
          visibleWhen: { field: 'financeTab', equals: 'spending' },
          gap: 14,
          children: [
            {
              type: 'card',
              title: 'Top categories',
              children: [
                {
                  type: 'list',
                  items: [
                    { type: 'listItem', title: 'Housing', value: '$1,980', badge: '51%' },
                    { type: 'listItem', title: 'Groceries', value: '$512', badge: '13%' },
                    { type: 'listItem', title: 'Travel', value: '$406', badge: '10%' },
                  ],
                },
              ],
            },
            {
              type: 'button',
              label: 'Review transactions',
              variant: 'secondary',
              action: { type: 'setField', field: 'financeTab', value: 'overview' },
            },
          ],
        },
        {
          type: 'stack',
          visibleWhen: { field: 'financeTab', equals: 'savings' },
          gap: 14,
          children: [
            {
              type: 'card',
              title: 'Emergency fund',
              subtitle: '$14,400 of $20,000 goal',
              children: [
                { type: 'progress', value: 72, total: 100, label: '72% funded' },
              ],
            },
            {
              type: 'row',
              gap: 12,
              children: [
                { type: 'statCard', label: 'Brokerage', value: '$31.8k', change: '+$420', tone: 'accent' },
                { type: 'statCard', label: 'HYSA', value: '$14.4k', change: '+$250', tone: 'success' },
              ],
            },
            {
              type: 'button',
              label: 'Simulate transfer',
              variant: 'primary',
              action: { type: 'openModal', modalId: 'transfer-modal' },
            },
          ],
        },
        {
          type: 'modal',
          modalId: 'transfer-modal',
          title: 'Move money to savings',
          description: 'This modal demonstrates a dashboard taking a user into a lightweight task without leaving the current screen.',
          children: [
            {
              type: 'list',
              items: [
                { type: 'listItem', title: 'From checking', value: '$250' },
                { type: 'listItem', title: 'To emergency fund', value: 'Ends in · 4481' },
                { type: 'listItem', title: 'Transfer date', value: 'Today' },
              ],
            },
            {
              type: 'row',
              gap: 10,
              children: [
                { type: 'button', label: 'Cancel', variant: 'secondary', action: { type: 'closeModal' } },
                { type: 'button', label: 'Done', variant: 'primary', action: { type: 'closeModal' } },
              ],
            },
          ],
        },
      ],
    },
  },
};
