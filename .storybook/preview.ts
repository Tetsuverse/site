import '../src/app/globals.css';
import type { Preview } from '@storybook/nextjs-vite';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'tetsu-bg',
      values: [{ name: 'tetsu-bg', value: '#090B0F' }],
    },
  },
};

export default preview;