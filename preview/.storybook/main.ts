import type { StorybookConfig } from '@storybook/react-vite';
import { fileURLToPath } from 'node:url';

// The review Storybook (github.io). It builds the SAME files that merge into ssx-ui (react/, tokens/),
// against the published package: the story's `../index` (ssx-ui's src/index.ts) resolves to the npm
// package here, and react / the package resolve from this folder's node_modules.
const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

const config: StorybookConfig = {
  stories: ['../../react/src/foundations/*.stories.tsx'],
  framework: { name: '@storybook/react-vite', options: {} },
  async viteFinal(c) {
    c.resolve = c.resolve || {};
    c.resolve.alias = [
      { find: /^\.\.\/index$/, replacement: '@kishanscaler/ssx-ui' },
      { find: /^react$/, replacement: here('../node_modules/react') },
      { find: /^react-dom$/, replacement: here('../node_modules/react-dom') },
      { find: /^react\/(.*)$/, replacement: here('../node_modules/react') + '/$1' },
      { find: /^react-dom\/(.*)$/, replacement: here('../node_modules/react-dom') + '/$1' },
      { find: /^@kishanscaler\/ssx-ui$/, replacement: here('../node_modules/@kishanscaler/ssx-ui') },
    ];
    c.resolve.dedupe = ['react', 'react-dom'];
    c.server = { ...(c.server || {}), fs: { allow: [here('../..')] } };
    return c;
  },
};
export default config;
