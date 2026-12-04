// The design system's styles from npm, the Brand and Theme toolbar as the ssx-ui Storybook has it
// (both set on <html> and on a wrapper around every story), and the Palette item that adds Forest.
import '@kishanscaler/ssx-ui/dist/ssx.standalone.css';
import '@kishanscaler/ssx-ui/fonts.css';
// The pre-built stylesheet leaves out the figure sizes no component uses; copied from the package's theme.css.
import './billboard.css';
import type { Decorator, Preview } from '@storybook/react-vite';
import * as React from 'react';
import { paletteGlobalType, paletteInitialGlobals, withPalette } from '../../react/.storybook/preview-palette';

const withBrandTheme: Decorator = (Story, ctx) => {
  const { brand = 'ssb', theme = 'dark' } = ctx.globals as Record<string, string>;
  React.useEffect(() => {
    document.documentElement.dataset.brand = brand;
    document.documentElement.dataset.theme = theme;
  }, [brand, theme]);
  return (
    <div
      data-brand={brand}
      data-theme={theme}
      style={{
        background: 'var(--surface-page)',
        color: 'var(--content-primary)',
        fontFamily: 'var(--font-family-sans)',
        padding: 'var(--space-gutter)',
        minHeight: '100vh',
      }}
    >
      <Story />
    </div>
  );
};

const preview: Preview = {
  globalTypes: {
    brand: {
      description: 'Brand',
      toolbar: { title: 'Brand', icon: 'component', items: [{ value: 'sst', title: 'SST' }, { value: 'ssb', title: 'SSB' }], dynamicTitle: true },
    },
    theme: {
      description: 'Theme',
      toolbar: { title: 'Theme', icon: 'mirror', items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }], dynamicTitle: true },
    },
    ...paletteGlobalType,
  },
  initialGlobals: { brand: 'ssb', theme: 'dark', ...paletteInitialGlobals },
  decorators: [withBrandTheme, withPalette],
};
export default preview;
