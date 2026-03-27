import { RuntimeDemoApp } from '../types';

export const restaurantDemo: RuntimeDemoApp = {
  id: 'restaurant',
  label: 'Restaurant Reservations',
  description: 'A booking flow with hero content, selectors, booking cards, and a confirmation state.',
  initialScreen: 'home',
  initialValues: {
    reservationDate: 'Tonight',
    reservationTime: '7:00 PM',
    partySize: '2 guests',
    patio: false,
  },
  theme: {
    background: '#1c120d',
    surface: '#281912',
    surfaceAlt: '#3a2418',
    card: '#312017',
    border: '#5c3925',
    text: '#fff7ef',
    muted: '#d7bda7',
    accent: '#ffb36a',
    accentSoft: '#563722',
    success: '#7ae0b6',
    warning: '#ffd27a',
  },
  screens: {
    home: {
      screen: 'Home',
      components: [
        {
          type: 'image',
          uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
          height: 250,
          borderRadius: 28,
          overlayText: 'Atelier North',
        },
        {
          type: 'heading',
          eyebrow: 'Restaurant reservation app',
          text: 'Book a table in three taps',
          subtext:
            'This demo shows hero content, selectors, card-based availability, and a confirmation flow driven by JSON.',
        },
        {
          type: 'row',
          gap: 10,
          wrap: true,
          children: [
            { type: 'badge', text: 'Modern bistro', tone: 'accent' },
            { type: 'badge', text: '4.9 rating', tone: 'success' },
            { type: 'badge', text: '$$$', tone: 'warning' },
          ],
        },
        {
          type: 'card',
          tone: 'accent',
          title: 'Tonight’s promo',
          subtitle: 'Complimentary tasting dessert for reservations before 7:30 PM.',
          children: [
            {
              type: 'text',
              text: 'The banner and details are pure config, which makes campaign testing easy.',
              tone: 'default',
            },
          ],
        },
        {
          type: 'list',
          items: [
            {
              type: 'listItem',
              title: 'Neighborhood',
              value: 'RiNo, Denver',
            },
            {
              type: 'listItem',
              title: 'Chef’s note',
              subtitle: 'Seasonal seafood, wood-fired vegetables, and a tight wine list.',
            },
          ],
        },
        {
          type: 'bottomActionBar',
          children: [
            {
              type: 'button',
              label: 'Book a table',
              variant: 'primary',
              action: { type: 'navigate', screen: 'booking' },
            },
          ],
        },
      ],
    },
    booking: {
      screen: 'Reservation',
      components: [
        {
          type: 'heading',
          text: 'Choose your reservation',
          subtext: 'Selection groups drive local demo state without any backend dependency.',
        },
        {
          type: 'selectionGroup',
          field: 'reservationDate',
          label: 'Date',
          appearance: 'segmented',
          options: [
            { label: 'Tonight', value: 'Tonight' },
            { label: 'Tomorrow', value: 'Tomorrow' },
            { label: 'Saturday', value: 'Saturday' },
          ],
        },
        {
          type: 'selectionGroup',
          field: 'partySize',
          label: 'Party size',
          appearance: 'segmented',
          options: [
            { label: '2 guests', value: '2 guests' },
            { label: '4 guests', value: '4 guests' },
            { label: '6 guests', value: '6 guests' },
          ],
        },
        {
          type: 'toggle',
          field: 'patio',
          label: 'Outdoor patio request',
          description: 'A lightweight toggle component is enough for this demo. No heavier form library needed.',
        },
        {
          type: 'card',
          title: 'Available seatings',
          subtitle: 'Card-style selection feels more like a real booking app than plain buttons.',
          children: [
            {
              type: 'selectionGroup',
              field: 'reservationTime',
              appearance: 'cards',
              options: [
                { label: '6:30 PM', value: '6:30 PM', description: 'Chef counter · 2 seats', badge: 'Fast fill' },
                { label: '7:00 PM', value: '7:00 PM', description: 'Dining room · best match', badge: 'Recommended' },
                { label: '8:15 PM', value: '8:15 PM', description: 'Window table · quieter', badge: 'Late night' },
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
              label: 'Confirm reservation',
              variant: 'primary',
              action: { type: 'navigate', screen: 'confirmed' },
            },
          ],
        },
      ],
    },
    confirmed: {
      screen: 'Confirmed',
      components: [
        {
          type: 'heading',
          eyebrow: 'Reservation confirmed',
          text: 'Your table is booked',
          subtext: 'The confirmation details are assembled from runtime state captured in the previous step.',
        },
        {
          type: 'card',
          tone: 'success',
          title: 'Atelier North',
          subtitle: '{{reservationDate}} · {{reservationTime}}',
          children: [
            {
              type: 'list',
              items: [
                { type: 'listItem', title: 'Party size', value: '{{partySize}}' },
                { type: 'listItem', title: 'Seating request', value: '{{patio}}' },
                {
                  type: 'listItem',
                  title: 'Perk unlocked',
                  subtitle: 'Complimentary dessert has been attached to your booking.',
                },
              ],
            },
          ],
        },
        {
          type: 'row',
          gap: 12,
          children: [
            { type: 'statCard', label: 'Walk time', value: '8 min', change: 'Union Station', tone: 'accent' },
            { type: 'statCard', label: 'Status', value: 'Booked', change: 'Live demo', tone: 'success' },
          ],
        },
        {
          type: 'bottomActionBar',
          children: [
            {
              type: 'button',
              label: 'Book another time',
              variant: 'secondary',
              action: { type: 'resetApp' },
            },
          ],
        },
      ],
    },
  },
};
