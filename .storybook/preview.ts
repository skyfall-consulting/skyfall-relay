import type { Preview } from '@storybook/react-vite';
import skyfallRelayTheme from './skyfallRelayTheme';
import '../src/tokens/relay-tokens.css';
import './storybook.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: skyfallRelayTheme,
    },
    a11y: {
      test: 'error',
    },
    backgrounds: {
      options: {
        white: { name: 'White', value: '#FFFFFF' },
        canvas: { name: 'Mist', value: '#F8FAFC' },
        subtle: { name: 'Cloud', value: '#E2E8F0' },
        spotlight: { name: 'Spotlight', value: '#ECFEFF' },
        dark: { name: 'Graphite', value: '#0F172A' },
      },
    },
    layout: 'centered',
    options: {
      storySort: {
        order: [
          'Overview',
          ['Introduction', 'Installation'],
          'Foundations',
          [
            'Tokens',
            ['Colors', 'Typography', 'Spacing', 'Radius', 'Shadows', 'Motion', 'Focus'],
            'Theme',
            'Icons',
            'Typography',
          ],
          'Primitives',
          [
            'Inputs',
            'Data Display',
            'Feedback',
            'Surfaces',
            'Navigation',
            'Layout',
            'Utils',
          ],
          'Signals',
          'Queues',
          'Lanes',
          'Handoffs',
          'Service Records',
          'Communications',
          'Command Panels',
          'Field Actions',
          'Routes',
          'Charts',
          'Templates',
        ],
      },
    },
  },

  initialGlobals: {
    backgrounds: {
      value: 'white',
    },
  },
};

export default preview;
