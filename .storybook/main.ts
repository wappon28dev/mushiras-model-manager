import { defineMain } from '@storybook/web-components-vite/node';
 
export default defineMain({
  stories: ['../src/**/*.stories.@(ts|tsx|js|jsx)'],
  framework: '@storybook/react-vite',
});
