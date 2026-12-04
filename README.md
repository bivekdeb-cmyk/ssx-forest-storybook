# SSX · Forest theme Storybook

The Forest theme (SSB, dark only) on the SSX design system's components (`@kishanscaler/ssx-ui` 0.8.0
from npm), as a Storybook for review before Forest goes into the design system itself.

- **Foundations / Forest**: Overview (every common component), Green band, Overlays (dropdown, menu,
  dialog), Typography and Colours.
- **Toolbar**: Brand and Theme as in the design system's Storybook, plus **Palette: Default / Forest**.
  Forest only applies with Brand SSB and Theme dark.

## The files that go into the design system

Forest is authored the way the system's own themes are: DTCG token sources, a colour ramp plus a semantic
set that aliases it, generated to CSS.

| File here | Goes to |
| --- | --- |
| `tokens/forest.primitives.json` | the colour primitives: the `forest.dark` ramp and its named see-through steps |
| `tokens/forest.semantic.json` | two more theme keys (`ssb-forest`, `ssb-forest-band`) in the generated semantic file; same names as every theme, plus 5 new ones listed in it |
| `tokens/forest.type.json` | Forest's type roles, in the system's mobile/desktop format, with V4's departures as declared exceptions |
| `tokens/forest-vs-ssb-dark.tsv` | every token whose alias differs from ssb-dark |
| `src/foundations/forest.css` | what the build should emit for Forest (generated from `tokens/`) |
| `src/foundations/theme-utilities.css` | the three small code changes (type utilities, two colour utilities and the eyebrow, the secondary button) |
| `src/foundations/Forest.stories.tsx` | `react/src/foundations/Forest.stories.tsx` |
| `.storybook/preview-palette.tsx` | merged into `react/.storybook/preview.tsx` |

Every colour matches what the reviewed V4 page renders, and the system's own 70 contrast pairings for SSB dark
pass on Forest and on the green band.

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
