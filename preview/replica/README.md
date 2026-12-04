# The replica

The live review link serves an exact copy of the ssx-ui staging Storybook with one addition: a
**Palette: Default / Forest** toolbar item. With Palette = Forest (and Brand SSB, Theme Dark) every page
loads Forest's CSS; with Default nothing of Forest is loaded, so the page is exactly staging.

Three of staging's files change: `iframe.html` gets the switch script, the preview bundle gets the toolbar
item, and `index.html` lists the Forest-only Storybook (`./forest-kit/`) in `window['REFS']`, so its five
stories appear in the same sidebar under "Forest theme (SSB dark)" (Storybook composition). Plus a new
`forest/forest.css` built from `docs/forest/`.

Refresh it when staging changes (from the repo root):

```bash
node preview/replica/mirror-staging.mjs https://ssx-ui-staging.vercel.app /tmp/replica
node preview/replica/add-forest.mjs /tmp/replica .
```

Then publish `/tmp/replica` to the root of the `gh-pages` branch (keep `forest-kit/`, the Forest-only Storybook
built from `preview/`).

This is a review copy only. Nothing here goes into ssx-ui.
