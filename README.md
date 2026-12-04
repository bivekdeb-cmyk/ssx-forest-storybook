# SSX · Forest theme

Forest is a theme for the SSX design system (`@kishanscaler/ssx-ui`). It is SSB's brand, dark only. It
reproduces the reviewed V4 UG landing page exactly: every colour, the serif headlines, the type sizes.

Review it here, no login needed:
**https://bivekdeb-cmyk.github.io/ssx-forest-storybook/**

Open **Foundations / Forest**: Overview, Green band, Overlays, Typography and Colours. The toolbar's
**Palette: Default / Forest** item shows Forest when Brand is SSB and Theme is dark.

## Layout

The folders mirror the ssx-ui repo, so each file can be copied in by its path. Every file below is new in
ssx-ui, so copying by path cannot conflict.

| File here | Where it goes in ssx-ui | Copy in? |
| --- | --- | --- |
| `react/src/foundations/Forest.stories.tsx` | same path | Yes |
| `react/.storybook/forest/forest.styles.ts` | same path (generated, Storybook-only CSS string; delete after stage 2) | Yes |
| `react/.storybook/preview-palette.tsx` | same path; optionally merged into `react/.storybook/preview.tsx` | Yes |
| `tokens/forest/forest.primitives.json` | source for the colour primitives (`color.forest.dark.*`) | Yes |
| `tokens/forest/forest.semantic.json` | source for two new theme keys, `ssb-forest` and `ssb-forest-band` | Yes |
| `tokens/forest/forest.type.json` | Forest's type roles and declared exceptions | Yes |
| `tokens/forest/forest-vs-ssb-dark.tsv` | every token whose alias differs from `ssb-dark` | Yes |
| `docs/forest/forest.css` | what the build should emit for Forest | Yes |
| `docs/forest/theme-utilities.css` | the code changes Forest needs, each explained | Yes |
| `docs/forest/build-forest-styles.mjs` | regenerates `forest.styles.ts` from the two CSS files (delete after stage 2) | Yes |
| `docs/forest/HANDOFF.md` | the full procedure | Yes |
| `README.md` | nothing (this file) | No |
| `preview/` | nothing (the standalone review Storybook) | No |

## Bring it into ssx-ui

In the ssx-ui repo. Do not `git merge` this repo: `README.md` and `preview/` would conflict or pollute.
Check out the files by path instead:

```bash
git remote add forest https://github.com/bivekdeb-cmyk/ssx-forest-storybook.git
git fetch forest
git checkout -b feat/forest-theme
git checkout forest/main -- react/src/foundations/Forest.stories.tsx react/.storybook/forest react/.storybook/preview-palette.tsx tokens/forest docs/forest
```

That is stage 1: Storybook shows Foundations / Forest straight away. Stage 2 makes Forest part of the
token build and the package. The full procedure, the checks and what not to do:
[`docs/forest/HANDOFF.md`](docs/forest/HANDOFF.md).

## Using Forest on a page

```html
<html data-brand="ssb" data-theme="dark" data-palette="forest">
```

Always on `<html>`, never on a section wrapper: menus, dropdowns and dialogs render at the end of
`<body>` and would miss it. A green band is `data-palette="forest-band"` on a section.

## Run the preview

`preview/` builds the review site from the same files, against the published package (0.8.0 from npm).

```bash
node docs/forest/build-forest-styles.mjs   # only if docs/forest/*.css changed: regenerates forest.styles.ts
cd preview
npm ci
npm run storybook                      # http://localhost:6006
npm run build-storybook                # static site in preview/storybook-static
```

To update the live site, publish `preview/storybook-static` to the `gh-pages` branch. GitHub Pages
serves that branch.
