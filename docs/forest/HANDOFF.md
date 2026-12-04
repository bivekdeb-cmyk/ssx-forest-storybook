# Forest: handoff to the design system

Forest is a theme for SSX (`@kishanscaler/ssx-ui`): SSB's brand, dark only. It reproduces the reviewed V4
UG landing page exactly. This document is for tech, merging it into the ssx-ui repo.

Review site (public, no login): https://bivekdeb-cmyk.github.io/ssx-forest-storybook/

There are two stages:

- **Stage 1** copies the files in. Storybook shows Forest at once; nothing else in ssx-ui changes.
- **Stage 2** makes Forest real in the package: token sources, the build, a few code changes, a release.

## What is already verified

- The system's own 70 contrast pairings for SSB dark pass on `ssb-forest` and on `ssb-forest-band`.
- 27 of 27 measured V4 values match exactly: the colours V4 sets, plus what V4 draws for the secondary
  button, card hover, floating edges, eyebrows and note ink.
- SST and SSB look unchanged. Every new token aliases today's value in those themes. Checked in a browser:
  SSB dark's secondary button still draws its solid label-colour outline and no hover fill.

## Stage 1: copy the files in

Every file is new in ssx-ui, so copying by path cannot conflict. In the ssx-ui repo:

```bash
git remote add forest https://github.com/bivekdeb-cmyk/ssx-forest-storybook.git
git fetch forest
git checkout -b feat/forest-theme
git checkout forest/main -- react/src/foundations/Forest.stories.tsx react/src/foundations/forest.styles.ts react/.storybook/preview-palette.tsx tokens/forest docs/forest
```

That is all stage 1 needs. Storybook now shows **Foundations / Forest**. The story injects Forest's CSS
itself (from `forest.styles.ts`), loads Source Serif 4, and pins the toolbar to SSB dark.

### Optional: the Palette toolbar item

To view every page (Colour, Type, each component) in Forest, not only Foundations / Forest, merge
`react/.storybook/preview-palette.tsx` into `react/.storybook/preview.tsx`:

1. Import it:
   ```ts
   import { paletteGlobalType, paletteInitialGlobals, withPalette } from './preview-palette';
   ```
2. Spread `paletteGlobalType` into `globalTypes`.
3. Spread `paletteInitialGlobals` into `initialGlobals`.
4. Append `withPalette` at the **end** of `decorators`, so the existing Brand/Theme decorator keeps setting
   `data-brand` and `data-theme` as it does today.

The decorator sets `data-palette="forest"` on `<html>` only when the globals `brand` is `ssb` and `theme`
is `dark`. Those names must match the existing toolbar's.

## Stage 2: make Forest real in the package

### 1. Colour primitives

Add `color.forest.dark.*` from `tokens/forest/forest.primitives.json` to the colour primitive sources in
`tokens/`. It is a ramp (steps 1 to 12, `bandActive`) plus named steps (`mint`, `line`, `lineStrong`,
`lineBand`, `outline`, `outlineHover`, `wash`, `washActive`, `inkOnImageSecondary`, `glass.*`).

### 2. Semantic colours

In `scripts/generate_semantic.py`:

1. Add two themes to the theme table, `ssb-forest` and `ssb-forest-band`, with the aliases in
   `tokens/forest/forest.semantic.json`. `tokens/forest/forest-vs-ssb-dark.tsv` lists every token whose
   alias differs from `ssb-dark`.
2. Add 5 new names to all four existing themes (`sst-light`, `sst-dark`, `ssb-light`, `ssb-dark`), aliased
   so nothing changes there:

   | New token | Alias in the four existing themes |
   | --- | --- |
   | `content.tertiary` | the same primitive as `content.secondary` |
   | `content.eyebrow` | the same primitive as `content.secondary` |
   | `action.secondary.edge` | the same primitive as `action.secondary.fg` |
   | `action.secondary.edgeHover` | the same primitive as `action.secondary.fg` |
   | `action.secondary.fillHover` | `color.transparent` |

### 3. The build

In `scripts/build.py`, emit the two new themes under these selectors:

- `ssb-forest`:
  ```css
  [data-brand='ssb'][data-theme='dark'][data-palette='forest'],
  [data-palette='forest'] [data-brand='ssb'][data-theme='dark']
  ```
- `ssb-forest-band`:
  ```css
  [data-palette='forest'] [data-palette='forest-band'][data-palette='forest-band']
  ```

The comments in `docs/forest/forest.css` explain why: the second Forest selector keeps an SSB dark island
inside a Forest page in Forest, and the doubled attribute lets a band win even when its element is itself
an SSB dark island.

The output must equal the colour blocks in `docs/forest/forest.css`.

### 4. Type

`tokens/forest/forest.type.json` uses the system's role format (mobile / desktop, each with size, leading,
tracking, weight), plus two new keys the build must handle:

- `family` on a role: emit `font-family` for that role (`--type-hero-family` and so on).
- `$extensions["ssx.fluid"]` (`from`, `to`): emit `clamp()` between the mobile and desktop sizes.

It also adds `font.family.serif`, `font.weight.serifTitle` (370) and `font.opticalSize.serif` (56).

It declares five exceptions to the system's type rules, so the lint reports them as declared instead of
failing:

1. `fluidRoles`: hero, display, h3 and bodyLg scale smoothly from 390px to 1312px.
2. `heroAboveProductCap`: hero is 34px on phones and 56px on desktop.
3. `body15`: body is 15px (inputs keep their 16px floor).
4. `offScaleValues`: weight 370, tracking -0.012em and 0.1em, leadings 1.05, 1.12, 1.3, 1.4, 1.45.
5. `weightCap500`: nothing above 500.

Compare the result with the type block and the `:root` font-family block in `docs/forest/forest.css`.

### 5. Code changes

Each one is written out, with its reasons, in `docs/forest/theme-utilities.css`.

1. `src/styles/theme.css`, type utilities: add `font-family` and `font-variation-settings` to
   `type-hero`, `type-display` and `type-billboard-*`. They fall back to the sans and `normal`, so other
   themes are unchanged.
2. `src/styles/theme.css`, `@theme inline`: colour utilities for the 5 new tokens
   (`--color-content-eyebrow`, `--color-content-tertiary`, `--color-action-secondary-edge`,
   `--color-action-secondary-edge-hover`, `--color-action-secondary-fill-hover`).
3. `CardEyebrow` and `Heading`'s eyebrow size: `text-content-secondary` → `text-content-eyebrow`.
4. `Button`, secondary variant: `border-current` → `border-action-secondary-edge`, and add
   `idle:hover:border-action-secondary-edge-hover idle:hover:bg-action-secondary-fill-hover`. Keep every
   existing well, button-group and on-image rule as it is.
5. `base.css`:
   ```css
   [data-palette='forest'] :is(strong, b) { font-weight: var(--font-weight-semibold) }
   ```
6. `fonts.css`: add Source Serif 4 (variable, with the `opsz` axis, upright only; SIL Open Font Licence).

### 6. Remove the stand-ins

Once the build emits Forest and `theme.css` carries the changes:

1. Delete `react/src/foundations/forest.styles.ts` and `docs/forest/build-forest-styles.mjs`.
2. Delete the two marked calls to `ensureForestCss()`, each with its import: one in
   `react/src/foundations/Forest.stories.tsx`, one in `react/.storybook/preview-palette.tsx` (both are
   marked "delete once Forest is in the token build"). That function also loads Source Serif 4 from
   Google Fonts, which `fonts.css` takes over in step 5.

### 7. Release

Release as **0.9.0**. 0.8.0 is the current published version, and Forest only adds.

## Checks after merging

- [ ] Typecheck passes.
- [ ] `build-storybook` succeeds.
- [ ] Foundations / Forest renders: Overview, Green band, Overlays (the dropdown, menu and dialog open in
      Forest's green, not grey), Typography (serif hero, titles and figures), Colours.
- [ ] SST and SSB pages are unchanged in every brand and theme. In particular, SSB dark's secondary button
      still has its solid label-colour outline and no hover fill, and eyebrows are still grey.
- [ ] Contrast audit: the 70 SSB dark pairings pass on `ssb-forest` and `ssb-forest-band`, and the
      existing themes still pass.
- [ ] After stage 2: the generated CSS for Forest equals `docs/forest/forest.css`.

## Using Forest

On a page:

```html
<html data-brand="ssb" data-theme="dark" data-palette="forest">
```

- Always on `<html>`, never on a section wrapper. Portalled menus, dropdowns and dialogs render at the end
  of `<body>` and would miss a wrapper.
- A green band: `data-palette="forest-band"` on a section. Don't nest a theme island inside a band.

On the Storyblok site:

- A **Theme: Default / Forest** field on the page, which sets those three attributes on `<html>`.
- A **Green band** yes/no on section bloks, which sets `data-palette="forest-band"`.

## Updating the review site

`preview/` is a standalone Storybook that builds the github.io site from the same files, against the
published package. If `docs/forest/forest.css` or `theme-utilities.css` changed, first regenerate the
stylesheet module (from the repo root): `node docs/forest/build-forest-styles.mjs`. Then, in `preview/`:

```bash
npm ci
npm run build-storybook
```

Then publish `preview/storybook-static` to the `gh-pages` branch.

## What not to do

- Don't `git merge` this repo into ssx-ui. `README.md` and `preview/` would conflict or pollute. Check
  files out by path.
- Don't merge `preview/` into ssx-ui. It exists only to build the review site.
- Don't put `data-palette="forest"` on a section wrapper. It goes on `<html>`.
- Don't change what the four existing themes resolve to. Every new token aliases today's value there.
- Don't edit `forest.styles.ts` by hand. It is generated from `docs/forest/`.
