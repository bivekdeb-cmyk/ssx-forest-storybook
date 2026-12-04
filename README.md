# SSX · Forest theme Storybook

The Forest theme (SSB, dark only) on the SSX design system's components (`@kishanscaler/ssx-ui` 0.8.0
from npm), as a Storybook for review before Forest goes into the design system itself.

- **Foundations / Forest**: Overview (every common component), Green band, Overlays (dropdown, menu,
  dialog), Typography and Colours.
- **Toolbar**: Brand and Theme as in the design system's Storybook, plus **Palette: Default / Forest**.
  Forest only applies with Brand SSB and Theme dark.

## The files that go into the design system

| File here | Goes to |
| --- | --- |
| `src/foundations/Forest.stories.tsx` | `react/src/foundations/Forest.stories.tsx` |
| `.storybook/preview-palette.tsx` | merged into `react/.storybook/preview.tsx` |
| `src/foundations/forest.css` | the token sources (`tokens/*.json`), as Forest's values |
| `src/foundations/theme-utilities.css` | two small edits in `react/src/styles/theme.css` and the eyebrow components |

Switch Forest on with `<html data-brand="ssb" data-theme="dark" data-palette="forest">`; a green band is
`data-palette="forest-band"` on a section.

## Run it

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static site in storybook-static/
```

The hosted copy is the built site on the `gh-pages` branch, served by GitHub Pages. To update it, build and
push `storybook-static/` to that branch. On Vercel, import the repo with the Storybook preset (build
`npm run build-storybook`, output `storybook-static`).
