/**
 * Add to react/.storybook/preview.tsx: a third toolbar item, Palette (Default / Forest), beside Brand and
 * Theme. With it, every existing page (Foundations/Colour, Foundations/Type, each component) can be
 * viewed in Forest, not only Foundations/Forest.
 *
 * Merge the two pieces below into the existing preview: `palette` into `globalTypes` (and
 * `initialGlobals`), and `withPalette` at the END of `decorators` (outermost), so the existing
 * Brand/Theme decorator keeps setting data-brand and data-theme as it does today.
 *
 * Forest exists only for SSB dark. With any other Brand or Theme, the decorator leaves data-palette off,
 * so the page shows that brand/theme as usual.
 */
// React in scope: the design system compiles JSX the classic way (React.createElement, for React 16)
import * as React from 'react';
import type { Decorator } from '@storybook/react-vite';
import { ensureForestCss } from './forest/forest.styles'; // delete once Forest is in the token build

export const paletteGlobalType = {
  palette: {
    description: 'Palette (Forest: SSB dark only)',
    toolbar: {
      title: 'Palette',
      icon: 'contrast',
      items: [
        { value: 'default', title: 'Default' },
        { value: 'forest', title: 'Forest (SSB dark)' },
      ],
      dynamicTitle: true,
    },
  },
};
export const paletteInitialGlobals = { palette: 'default' };

function PaletteOnHtml({ on, children }: { on: boolean; children: React.ReactNode }) {
  React.useEffect(() => {
    const html = document.documentElement;
    if (on) {
      ensureForestCss(); // delete once Forest is in the token build
      html.dataset.palette = 'forest';
    } else delete html.dataset.palette;
    // leaving the page (e.g. for an MDX doc) takes Forest off with it
    return () => {
      delete html.dataset.palette;
    };
  }, [on]);
  return <>{children}</>;
}

export const withPalette: Decorator = (Story, context) => {
  const { palette, brand, theme } = context.globals as Record<string, string | undefined>;
  const on = palette === 'forest' && brand === 'ssb' && theme === 'dark';
  return (
    <PaletteOnHtml on={on}>
      <Story />
    </PaletteOnHtml>
  );
};

/* In preview.tsx, roughly:
 *
 *   import { paletteGlobalType, paletteInitialGlobals, withPalette } from './preview-palette';
 *   const preview: Preview = {
 *     globalTypes: { ...existingGlobalTypes, ...paletteGlobalType },
 *     initialGlobals: { ...existingInitialGlobals, ...paletteInitialGlobals },
 *     decorators: [...existingDecorators, withPalette],
 *   };
 */
