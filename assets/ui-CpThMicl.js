import{r as a}from"./iframe-DXbzFobU.js";import{H as P}from"./Heading-x1iac-Ro.js";import{T as f}from"./Text-BF6xVqE8.js";import{S as ce}from"./Stack-CoRfRXVN.js";import{T as de,a as he,b as ge,c as V,d as k,e as ue,f as $}from"./Table-BrJh8rz6.js";import{C as te}from"./Code-Cdy01-zo.js";import{C as pe}from"./CopyButton-C04sUVIk.js";import{B as ae}from"./Badge-P2GY3A_H.js";const R=`/* ---------------------------------------------------------------------------
 * SSX -> Tailwind theme bridge
 *
 * \`tokens.generated.css\` declares every token on :root and re-declares the
 * themed half inside the four brand/mode blocks. This file does ONE thing:
 * tells Tailwind which of those tokens are allowed to become utilities.
 *
 * \`@theme inline\` is deliberate. It makes Tailwind emit \`var(--surface-page)\`
 * into the utility rather than the resolved value, so \`bg-surface\` keeps
 * following \`data-brand\` / \`data-theme\` at runtime. A non-inline \`@theme\`
 * would snapshot light SST and the toggles would stop working.
 *
 * NOT mapped, on purpose:
 *   - the 302 colour PRIMITIVES (\`--color-*-9\`, ...). Availability is
 *     permission; exposing \`bg-accent1-light-9\` invites a component to reach
 *     past the semantic layer. Only semantic roles get a utility.
 * Same-name entries like \`--radius-md: var(--radius-md)\` are NOT circular
 * under \`inline\`: Tailwind does not emit the variable, it inlines the
 * reference into the utility, and the value still comes from the \`:root\`
 * declaration in \`tokens.generated.css\`.
 *
 * Control and icon sizes are aliased into the \`--spacing-*\` namespace rather
 * than left as arbitrary values, because \`h-control-md\` survives places that
 * strip \`h-[var(--size-control-md)]\` — the canvas being one of them.
 * ------------------------------------------------------------------------- */

/* ---- what Tailwind's default theme is NOT allowed to add -----------------
 * A plain (non-inline) \`@theme\`, placed BEFORE the inline bridge so the bridge
 * re-adds only our names.
 *
 *   --color-*: initial       removes Tailwind's palette (\`bg-blue-500\`,
 *                            \`text-white\`, ...). Availability is permission,
 *                            and a raw palette colour does not follow
 *                            \`data-brand\` / \`data-theme\`. \`transparent\`,
 *                            \`current\` and \`inherit\` are keywords, not theme
 *                            colours, so they still work.
 *   --breakpoint-*: initial  removes Tailwind's \`sm/md/lg/xl/2xl\`. Otherwise
 *                            its \`2xl\` (1536px) would survive and sort BELOW
 *                            our \`xl\` (1584px).
 *
 * Breakpoints are LITERAL values, not \`var()\`: a custom property is invalid
 * inside a media query, and \`@media (width >= var(--breakpoint-md))\` matches
 * nothing (Lightning CSS warned about exactly this). Tailwind then sees real
 * lengths and can also sort \`max-*\` and \`min-*\` variants correctly. The values
 * are copied from \`tokens/primitive.scales.json\` (\`breakpoint.*\`) — the same
 * numbers \`tokens.generated.css\` declares as \`--breakpoint-*\` — and
 * \`src/styles/theme.test.ts\` fails if the two drift apart.
 * ------------------------------------------------------------------------- */

@theme {
  --color-*: initial;

  --breakpoint-*: initial;

  /* Tailwind's stock shadows (\`shadow-sm\`, \`shadow-lg\`, ...) are raw colours
     that do not follow data-theme; ours are the elevation scale below. */
  --shadow-*: initial;

  /* Every other Tailwind default scale, for the same reason: a stock value
     (\`p-7\`, \`max-w-md\`, \`blur-sm\`, \`rounded-3xl\`, \`font-light\`, \`ease-in\`,
     \`animate-spin\`, \`aspect-video\` at Tailwind's own ratio, ...) is a value
     that did not come from the foundations. Each namespace is re-filled below
     (or in the inline bridge) with SSX tokens only, so anything off-scale
     generates no CSS at all rather than merely failing a lint.
       --spacing: initial  removes the 0.25rem multiplier, so only the named
                           --spacing-* steps compile (\`p-4\`, never \`p-7\`). */
  --spacing: initial;
  --text-*: initial;
  --font-*: initial;
  --font-weight-*: initial;
  --tracking-*: initial;
  --leading-*: initial;
  --radius-*: initial;
  --ease-*: initial;
  --animate-*: initial;
  --blur-*: initial;
  --container-*: initial;
  --aspect-*: initial;
  --perspective-*: initial;
  --inset-shadow-*: initial;
  --drop-shadow-*: initial;
  --text-shadow-*: initial;

  /* Container-query thresholds (tokens: breakpoint.container.*). LITERAL, like
     the breakpoints below and for the same reason: a custom property is invalid
     inside a container query. \`@max-region-sm/breadcrumbs:\`,
     \`@min-region-md/chat-layout:\`. theme.test.ts fails if these drift from
     tokens.generated.css. */
  --container-region-xs: 384px;
  --container-region-sm: 480px;
  --container-region-md: 576px;
  --container-region-lg: 672px;

  --breakpoint-xs: 320px;
  --breakpoint-sm: 672px;
  --breakpoint-md: 1056px;
  --breakpoint-lg: 1312px;
  --breakpoint-xl: 1584px;
}

/* ---- dark: -----------------------------------------------------------------
 * Components never need \`dark:\`: the semantic tokens are already themed. This
 * is for consumer markup only (an illustration, a one-off image swap).
 *
 * It mirrors the token layer's own rule exactly, so \`dark:\` is true exactly
 * when the dark tokens are in force:
 *   - \`data-theme="dark"\` on the element or an ancestor, or
 *   - the OS prefers dark AND no \`data-theme="light"\` pins it back (on \`<html>\`
 *     or any ancestor). \`tokens.generated.css\` does the same with
 *     \`:root:not([data-theme="light"])\` inside \`prefers-color-scheme: dark\`.
 * \`:where()\` keeps the variant at zero added specificity, like Tailwind's own.
 * ------------------------------------------------------------------------- */

@custom-variant dark {
  &:where([data-theme='dark'], [data-theme='dark'] *) {
    @slot;
  }
  @media (prefers-color-scheme: dark) {
    &:where(:root:not([data-theme='light']), :root:not([data-theme='light']) *):not(
        :where([data-theme='light'], [data-theme='light'] *)
      ) {
      @slot;
    }
  }
}

/* ---- idle: -----------------------------------------------------------------
 * Not disabled AND not busy — the condition under which a Button reacts to the
 * pointer. \`:not(:disabled)\`, not \`:enabled\`: \`:enabled\` only matches form
 * controls, so a Button rendered as a link (\`asChild\` on an \`<a>\`) never
 * got its hover or press. The two have the same specificity. A disabled link
 * uses \`aria-disabled\`, which already takes pointer events away. A loading Button keeps pointer events (so it can show
 * \`cursor: progress\`) but must not lift or light up under them, so its hover
 * and press styles are written \`idle:hover:\` / \`idle:active:\` rather than
 * \`enabled:hover:\`.
 *
 * \`:where()\` wraps ONLY the not-busy half, so \`idle:\` has exactly the
 * specificity \`enabled:\` has. Every rule written to out-rank the Button's
 * hover (\`motion-reduce:enabled:hover:\`, ToggleButton's
 * \`data-[state=on]:enabled:hover:\`, the ButtonGroup and raised-surface
 * context rules) still does, with no edit.
 * ------------------------------------------------------------------------- */

@custom-variant idle (&:not(:disabled):where(:not([data-loading])));

/* ---- reduce-transparency: ------------------------------------------------------
 * The OS "reduce transparency" setting (macOS, iOS, Windows). Tailwind has no
 * variant for it. A translucent material (GlassButton) turns opaque under it.
 * Chromium 118+; elsewhere the query never matches and the material stays
 * translucent, which is why every translucent tint is contrast-checked against
 * its worst-case backdrop anyway rather than relying on this.
 * ------------------------------------------------------------------------- */
/* ---- well-open: ---------------------------------------------------------------
 * Inside a Button that is hovered (on a real hover device) or keyboard-focused,
 * and is not disabled, busy or aria-disabled: when a ButtonIcon's fill expands
 * and its glyph moves to the end. \`:is()\` rather than \`:where()\` on purpose,
 * so it out-ranks the parts' resting positions.
 * ------------------------------------------------------------------------- */
@custom-variant well-open {
  @media (hover: hover) {
    &:is(
        [data-slot='button']:not(:disabled):not([data-loading]):not([aria-disabled='true']):hover *
      ) {
      @slot;
    }
  }
  &:is(
      [data-slot='button']:not(:disabled):not([data-loading]):not([aria-disabled='true']):focus-visible *
    ) {
    @slot;
  }
}

@custom-variant reduce-transparency (@media (prefers-reduced-transparency: reduce));

/* ---- short-sm: / short-md: ---------------------------------------------------
 * A short viewport: a phone in landscape, a laptop with a keyboard up
 * (tokens: breakpoint.height.sm = 480px, breakpoint.height.md = 560px). Literal
 * for the media-query reason above; theme.test.ts keeps them in sync.
 * ------------------------------------------------------------------------- */
@custom-variant short-sm (@media (max-height: 480px));
@custom-variant short-md (@media (max-height: 560px));

/* ---------------------------------------------------------------------------
 * Touch. Decided 2026-09-23 after the responsive audit (docs/responsive-audit.md):
 *   - controls keep their look; on a coarse pointer they get an INVISIBLE hit
 *     area of at least --size-touch-min (44px), centred on the control;
 *   - text fields use 16px text on a coarse pointer, so iOS Safari does not
 *     zoom the page on focus (it zooms below 16px). Desktop keeps 15px.
 *
 * \`pointer-coarse:\` — a variant for "this is a touch device".
 * \`touch-target\`    — the hit area. It uses ::before, so it composes with the
 *                     Button shine (::after). A component that already uses
 *                     ::before for something else must not also take this.
 *                     Position is relative; do not combine with \`absolute\`/
 *                     \`fixed\` on the same element (wrap it instead).
 * \`field-text\`      — field text: 15px (base), 16px (md) on a coarse pointer.
 * ------------------------------------------------------------------------- */
@custom-variant pointer-coarse {
  @media (pointer: coarse) {
    @slot;
  }
  /* Review hook: \`data-pointer="coarse"\` on <html> forces touch styles, so a
     mouse-driven Storybook can show them (toolbar: Pointer → Touch). Real
     devices never need it — the media query above is the product rule. */
  &:where([data-pointer='coarse'], [data-pointer='coarse'] *) {
    @slot;
  }
}

@utility touch-target {
  position: relative;
  @media (pointer: coarse) {
    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: max(100%, var(--size-touch-min));
      height: max(100%, var(--size-touch-min));
      transform: translate(-50%, -50%);
    }
  }
  &:where([data-pointer='coarse'] *)::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: max(100%, var(--size-touch-min));
    height: max(100%, var(--size-touch-min));
    transform: translate(-50%, -50%);
  }
}

/* \`field-text\`: the 16px floor is written in px ON PURPOSE, inside a max()
   with the rem token. iOS zooms on a field whose COMPUTED size is under 16 CSS
   px, whatever the root font size is; \`max(1rem, …)\` alone would drop under
   the floor for a reader who sets a smaller default. At the default root the
   two are the same 16px. */
@utility field-text {
  font-size: var(--font-size-base);
  @media (pointer: coarse) {
    font-size: max(var(--font-size-md), 16px);
  }
  &:where([data-pointer='coarse'] *) {
    font-size: max(var(--font-size-md), 16px);
  }
}

/* ---------------------------------------------------------------------------
 * Type roles (added 2026-09-24, responsive audit S7).
 *
 * \`type-<role>\` applies one composite role from tokens.generated.css: size,
 * line height and tracking move together (and step at \`sm\` where the role
 * does), because line height is a function of size. Use the role that
 * matches the INTENT of the text, not the size you want.
 *
 *   type-billboard-{sm,md,lg,xl}, type-hero   marketing only
 *   type-display, type-h1, type-h2, type-h3   headings        (+ weight)
 *   type-body-lg, type-body, type-body-sm     running text
 *   type-label                                control / field labels (+ weight)
 *   type-eyebrow                              the uppercase kicker (+ weight,
 *                                             0.08em tracking, uppercase)
 *   type-caption                              12px: captions, hints, meta and
 *                                             FINE PRINT. The floor: no role or
 *                                             component goes under 12px.
 *   type-code                                 monospace size (family is font-mono)
 *
 * Weight is part of the role for headings, label and eyebrow, where it is the
 * point of the role. Running-text roles leave weight alone, so they inherit
 * it (a \`type-body-sm\` inside a bold row stays bold).
 *
 * Overriding: every single-property utility sorts AFTER these (Tailwind v4
 * emits a utility that sets more properties first), so \`type-h2 font-medium\`
 * or \`type-body text-sm\` does what it says: one property changes, the rest of
 * the role stays. \`cn()\` knows the group (see lib/cn.ts), so a later \`type-*\`
 * replaces an earlier \`text-*\` / \`leading-*\` / \`tracking-*\` (and, for the
 * weighted roles, \`font-*\` weight).
 * ------------------------------------------------------------------------- */
@utility type-billboard-sm {
  font-size: var(--type-billboard-sm-size);
  line-height: var(--type-billboard-sm-lh);
  letter-spacing: var(--type-billboard-sm-tracking);
  font-weight: var(--type-billboard-sm-weight);
}
@utility type-billboard-md {
  font-size: var(--type-billboard-md-size);
  line-height: var(--type-billboard-md-lh);
  letter-spacing: var(--type-billboard-md-tracking);
  font-weight: var(--type-billboard-md-weight);
}
@utility type-billboard-lg {
  font-size: var(--type-billboard-lg-size);
  line-height: var(--type-billboard-lg-lh);
  letter-spacing: var(--type-billboard-lg-tracking);
  font-weight: var(--type-billboard-lg-weight);
}
@utility type-billboard-xl {
  font-size: var(--type-billboard-xl-size);
  line-height: var(--type-billboard-xl-lh);
  letter-spacing: var(--type-billboard-xl-tracking);
  font-weight: var(--type-billboard-xl-weight);
}
@utility type-hero {
  font-size: var(--type-hero-size);
  line-height: var(--type-hero-lh);
  letter-spacing: var(--type-hero-tracking);
  font-weight: var(--type-hero-weight);
}
@utility type-display {
  font-size: var(--type-display-size);
  line-height: var(--type-display-lh);
  letter-spacing: var(--type-display-tracking);
  font-weight: var(--type-display-weight);
}
@utility type-h1 {
  font-size: var(--type-h1-size);
  line-height: var(--type-h1-lh);
  letter-spacing: var(--type-h1-tracking);
  font-weight: var(--type-h1-weight);
}
@utility type-h2 {
  font-size: var(--type-h2-size);
  line-height: var(--type-h2-lh);
  letter-spacing: var(--type-h2-tracking);
  font-weight: var(--type-h2-weight);
}
@utility type-h3 {
  font-size: var(--type-h3-size);
  line-height: var(--type-h3-lh);
  letter-spacing: var(--type-h3-tracking);
  font-weight: var(--type-h3-weight);
}
@utility type-label {
  font-size: var(--type-label-size);
  line-height: var(--type-label-lh);
  letter-spacing: var(--type-label-tracking);
  font-weight: var(--type-label-weight);
}
@utility type-eyebrow {
  font-size: var(--type-eyebrow-size);
  line-height: var(--type-eyebrow-lh);
  letter-spacing: var(--type-eyebrow-tracking);
  font-weight: var(--type-eyebrow-weight);
  text-transform: uppercase;
}
@utility type-body-lg {
  font-size: var(--type-body-lg-size);
  line-height: var(--type-body-lg-lh);
  letter-spacing: var(--type-body-lg-tracking);
}
@utility type-body {
  font-size: var(--type-body-size);
  line-height: var(--type-body-lh);
  letter-spacing: var(--type-body-tracking);
}
@utility type-body-sm {
  font-size: var(--type-body-sm-size);
  line-height: var(--type-body-sm-lh);
  letter-spacing: var(--type-body-sm-tracking);
}
@utility type-caption {
  font-size: var(--type-caption-size);
  line-height: var(--type-caption-lh);
  letter-spacing: var(--type-caption-tracking);
}
@utility type-code {
  font-size: var(--type-code-size);
  line-height: var(--type-code-lh);
  letter-spacing: var(--type-code-tracking);
}

@theme inline {
  /* ---- type ------------------------------------------------------------- */
  --font-sans: var(--font-family-sans);
  --font-mono: var(--font-family-mono);

  --text-2xs: var(--font-size-2xs);
  --text-xs: var(--font-size-xs);
  --text-sm: var(--font-size-sm);
  --text-base: var(--font-size-base);
  --text-md: var(--font-size-md);
  --text-lg: var(--font-size-lg);
  --text-xl: var(--font-size-xl);
  --text-2xl: var(--font-size-2xl);
  --text-3xl: var(--font-size-3xl);
  --text-4xl: var(--font-size-4xl);
  --text-5xl: var(--font-size-5xl);

  --font-weight-regular: var(--font-weight-regular);
  --font-weight-medium: var(--font-weight-medium);
  --font-weight-semibold: var(--font-weight-semibold);
  --font-weight-bold: var(--font-weight-bold);

  --tracking-tighter: var(--font-tracking-tighter);
  --tracking-tight: var(--font-tracking-tight);
  --tracking-snug: var(--font-tracking-snug);
  --tracking-normal: var(--font-tracking-normal);
  --tracking-wide: var(--font-tracking-wide);

  --leading-flat: var(--font-leading-flat);
  --leading-tight: var(--font-leading-tight);
  --leading-snug: var(--font-leading-snug);
  --leading-base: var(--font-leading-base);
  --leading-heading: var(--font-leading-heading);
  --leading-open: var(--font-leading-open);
  --leading-loose: var(--font-leading-loose);
  --leading-body: var(--font-leading-body);

  /* Link underlines: \`decoration-hair\` at rest, \`decoration-thick\` on hover,
     \`underline-offset-link\` for the gap. */
  --text-decoration-thickness-hair: var(--border-hair);
  --text-decoration-thickness-thick: var(--border-thick);
  --text-underline-offset-link: var(--underline-offset);

  /* ---- space ------------------------------------------------------------ */
  --spacing-0: var(--space-0);
  --spacing-px: var(--space-px);
  --spacing-0\\.5: var(--space-0-5);
  --spacing-1: var(--space-1);
  --spacing-1\\.5: var(--space-1-5);
  --spacing-2: var(--space-2);
  --spacing-2\\.5: var(--space-2-5);
  --spacing-3: var(--space-3);
  --spacing-4: var(--space-4);
  --spacing-5: var(--space-5);
  --spacing-6: var(--space-6);
  --spacing-8: var(--space-8);
  --spacing-10: var(--space-10);
  --spacing-12: var(--space-12);
  --spacing-16: var(--space-16);
  --spacing-20: var(--space-20);
  --spacing-24: var(--space-24);
  --spacing-32: var(--space-32);
  --spacing-40: var(--space-40);

  /* The page gutter: 16px below \`sm\`, 24px from \`sm\` (tokens: layout.gutter).
     \`px-gutter\`, \`pl-gutter\`, \`-mx-gutter\`, \`scroll-px-gutter\`, ... Use it on
     the element that owns the PAGE EDGE, not inside cards. With a notch:
     \`pl-[max(var(--space-gutter),env(safe-area-inset-left,0px))]\`. */
  --spacing-gutter: var(--space-gutter);

  /* The prose measure (72ch, decided 2026-09-27): \`max-w-measure\`. The one
     readable line length, shared by the narrow Container, BottomSheet's full
     size, Markdown and chat messages. */
  --container-measure: var(--size-measure-max);

  /* The panel width ladder (tokens: size.panel.*): \`w-panel-md\`,
     \`min-w-panel-xs\`, \`max-w-panel-xl\`. With a viewport cap, compose it:
     \`max-w-[min(var(--size-panel-md),var(--radix-popover-content-available-width))]\`. */
  --container-panel-xs: var(--size-panel-xs);
  --container-panel-sm: var(--size-panel-sm);
  --container-panel-md: var(--size-panel-md);
  --container-panel-lg: var(--size-panel-lg);
  --container-panel-xl: var(--size-panel-xl);
  --container-panel-2xl: var(--size-panel-2xl);

  /* Control and icon sizes ride the spacing namespace so \`h-control-md\`,
     \`w-control-lg\`, \`min-w-control-sm\` and \`size-icon-md\` all exist. */
  --spacing-control-xs: var(--size-control-xs);
  --spacing-control-sm: var(--size-control-sm);
  --spacing-control-md: var(--size-control-md);
  --spacing-control-lg: var(--size-control-lg);
  --spacing-touch-min: var(--size-touch-min);
  --spacing-icon-sm: var(--size-icon-sm);
  --spacing-icon-md: var(--size-icon-md);
  --spacing-icon-lg: var(--size-icon-lg);
  --spacing-icon-xl: var(--size-icon-xl);
  --spacing-icon-2xl: var(--size-icon2xl);

  /* Small fixed boxes between an icon and a control (tokens:
     size.indicator*): \`size-indicator-sm\` (18px: checkbox, radio, badge sm),
     \`h-indicator-md\` (22px: badge md, key cap, switch track), \`-lg\` (26px). */
  --spacing-indicator-sm: var(--size-indicator-sm);
  --spacing-indicator-md: var(--size-indicator-md);
  --spacing-indicator-lg: var(--size-indicator-lg);

  /* ---- radius ----------------------------------------------------------- */
  --radius-none: var(--radius-none);
  --radius-sm: var(--radius-sm);
  --radius-md: var(--radius-md);
  --radius-lg: var(--radius-lg);
  --radius-xl: var(--radius-xl);
  --radius-2xl: var(--radius-2xl);
  --radius-full: var(--radius-full);

  /* ---- border width ----------------------------------------------------- */
  /* Bare \`border\`, \`ring\` and \`outline\` read the hairline token rather than
     Tailwind's own 1px. \`border-thick\`, \`border-s-heavy\`, \`ring-thick\`. */
  --default-border-width: var(--border-hair);
  --default-ring-width: var(--border-hair);
  --default-outline-width: var(--border-hair);
  --border-width-hair: var(--border-hair);
  --border-width-thick: var(--border-thick);
  --border-width-accent: var(--border-accent);
  --border-width-heavy: var(--border-heavy);
  --ring-width-thick: var(--border-thick);
  --ring-offset-width-thick: var(--border-thick);

  /* ---- focus ------------------------------------------------------------ */
  /* Two treatments, both from the focus.* tokens:
       HALO     \`focus-visible:ring-halo focus-visible:ring-focus-halo\`
                (invalid: \`aria-invalid:ring-halo aria-invalid:ring-danger-halo\`)
       OUTLINE  \`focus-visible:outline-focus focus-visible:outline-offset-focus
                 focus-visible:outline-solid focus-visible:outline-border-focus\`
     The halo colours are defined with the other colours below. */
  --ring-width-halo: var(--focus-ring-width);
  --outline-width-focus: var(--focus-outline-width);
  --outline-offset-focus: var(--focus-outline-offset);
  --outline-offset-focus-tight: var(--focus-outline-offset-tight);
  --outline-offset-focus-loose: var(--focus-outline-offset-loose);

  /* ---- opacity ---------------------------------------------------------- */
  --opacity-muted: var(--opacity-muted);
  --opacity-inactive: var(--opacity-inactive);
  --opacity-faint: var(--opacity-faint);
  --opacity-track: var(--opacity-track);

  /* ---- media ------------------------------------------------------------ */
  /* The aspect ratios AspectRatio, Card, Dialog and BottomSheet offer. */
  --aspect-square: var(--aspect-square);
  --aspect-video: var(--aspect-video);
  --aspect-landscape: var(--aspect-landscape);
  --aspect-photo: var(--aspect-photo);
  --aspect-cinema: var(--aspect-cinema);
  --aspect-portrait: var(--aspect-portrait);
  --aspect-banner: var(--aspect-banner);

  /* The glass material: \`backdrop-blur-glass backdrop-saturate-(--glass-saturate)\`. */
  --blur-glass: var(--glass-blur);

  /* ---- motion ----------------------------------------------------------- */
  --ease-linear: var(--motion-easing-linear);
  --ease-productive-in-out: var(--motion-easing-productive-in-out);
  --ease-productive-entrance: var(--motion-easing-productive-entrance);
  --ease-productive-exit: var(--motion-easing-productive-exit);
  --ease-expressive-in-out: var(--motion-easing-expressive-in-out);
  --ease-expressive-entrance: var(--motion-easing-expressive-entrance);
  --ease-overshoot: var(--motion-easing-overshoot);

  /* A bare \`transition\` / \`transition-colors\` with no duration or easing of
     its own: the fast productive step, not Tailwind's 150ms ease. Under reduced
     motion the token collapses, so these do too. */
  --default-transition-duration: var(--motion-duration-fast);
  --default-transition-timing-function: var(--motion-easing-productive-in-out);

  /* ---- shadow ----------------------------------------------------------- */
  /* The elevation scale (2026-09-27): six layered levels, \`shadow-1\` ...
     \`shadow-6\`, each authored per mode. \`raised\` (= 2) and \`overlay\` (= 4)
     are aliases into it. For layers that float or lift, never a resting card
     (borders carry depth). Do not transition box-shadow on many elements. */
  --shadow-1: var(--shadow-1);
  --shadow-2: var(--shadow-2);
  --shadow-3: var(--shadow-3);
  --shadow-4: var(--shadow-4);
  --shadow-5: var(--shadow-5);
  --shadow-6: var(--shadow-6);
  --shadow-raised: var(--shadow-raised);
  --shadow-overlay: var(--shadow-overlay);

  /* ---- surface ---------------------------------------------------------- */
  --color-page: var(--surface-page);
  --color-surface: var(--surface-default);
  --color-surface-subtle: var(--surface-subtle);
  --color-surface-sunken: var(--surface-sunken);
  --color-surface-tray: var(--surface-tray);
  --color-surface-raised: var(--surface-raised);
  --color-surface-raised-hover: var(--surface-raised-hover);
  --color-surface-raised-active: var(--surface-raised-active);
  --color-surface-hover: var(--surface-hover);
  --color-surface-active: var(--surface-active);
  --color-surface-disabled: var(--surface-disabled);
  --color-surface-inverse: var(--surface-inverse);
  --color-surface-inverse-sunken: var(--surface-inverse-sunken);
  --color-surface-brand-solid: var(--surface-brand-solid);
  --color-surface-brand-subtle: var(--surface-brand-subtle);
  --color-surface-image-scrim: var(--surface-image-scrim);
  --color-surface-code: var(--surface-code);
  --color-surface-code-head: var(--surface-code-head);

  /* ---- content ---------------------------------------------------------- */
  --color-content: var(--content-primary);
  --color-content-secondary: var(--content-secondary);
  --color-content-disabled: var(--content-disabled);
  --color-content-brand: var(--content-brand);
  --color-content-inverse: var(--content-inverse);
  --color-content-inverse-secondary: var(--content-inverse-secondary);
  --color-content-link: var(--content-link);
  --color-content-link-hover: var(--content-link-hover);
  --color-content-on-brand-solid: var(--content-on-brand-solid);
  --color-content-on-image: var(--content-on-image);
  --color-content-code: var(--content-code);
  --color-content-code-head: var(--content-code-head);

  /* ---- border ----------------------------------------------------------- */
  --color-border-subtle: var(--border-subtle);
  --color-border-decorative: var(--border-decorative);
  --color-border-raised: var(--border-raised);
  --color-border-inert: var(--border-inert);
  --color-border-control: var(--border-control);
  --color-border-control-hover: var(--border-control-hover);
  --color-border-strong: var(--border-strong);
  --color-border-brand: var(--border-brand);
  --color-border-focus: var(--border-focus);
  /* The focus HALO and its invalid twin (tokens: focus.ring.alpha,
     focus.ring.invalidAlpha): translucent rings around a control that already
     carries a solid edge. Decorative by construction: the solid border-focus
     edge is what meets 1.4.11, so these are not in the contrast audit. */
  --color-focus-halo: color-mix(in oklab, var(--border-focus) var(--focus-ring-alpha), transparent);
  --color-danger-halo: color-mix(
    in oklab,
    var(--status-danger-solid) var(--focus-ring-invalid-alpha),
    transparent
  );

  /* ---- action ----------------------------------------------------------- */
  --color-action-primary: var(--action-primary-bg);
  --color-action-primary-hover: var(--action-primary-bg-hover);
  --color-action-primary-active: var(--action-primary-bg-active);
  --color-action-primary-fg: var(--action-primary-fg);
  --color-action-primary-border-hover: var(--action-primary-border-hover);
  --color-action-secondary: var(--action-secondary-bg);
  --color-action-secondary-hover: var(--action-secondary-bg-hover);
  --color-action-secondary-active: var(--action-secondary-bg-active);
  --color-action-secondary-fg: var(--action-secondary-fg);
  --color-action-secondary-border: var(--action-secondary-border);
  --color-action-secondary-border-hover: var(--action-secondary-border-hover);
  --color-action-tertiary-hover: var(--action-tertiary-bg-hover);
  --color-action-tertiary-active: var(--action-tertiary-bg-active);
  --color-action-tertiary-fg: var(--action-tertiary-fg);
  --color-action-tertiary-border-hover: var(--action-tertiary-border-hover);
  --color-action-danger: var(--action-danger-bg);
  --color-action-danger-hover: var(--action-danger-bg-hover);
  --color-action-danger-active: var(--action-danger-bg-active);
  --color-action-danger-fg: var(--action-danger-fg);
  --color-action-danger-border-hover: var(--action-danger-border-hover);
  --color-action-neutral-hover: var(--action-neutral-bg-hover);
  --color-action-neutral-active: var(--action-neutral-bg-active);
  --color-action-neutral-border-hover: var(--action-neutral-border-hover);
  --color-action-disabled: var(--action-disabled-bg);
  --color-action-disabled-fg: var(--action-disabled-fg);
  --color-action-disabled-border: var(--action-disabled-border);

  /* ---- status ----------------------------------------------------------- */
  --color-success: var(--status-success-solid);
  --color-success-surface: var(--status-success-surface);
  --color-success-content: var(--status-success-content);
  --color-success-border: var(--status-success-border);
  --color-success-on-solid: var(--status-success-on-solid);
  --color-warning: var(--status-warning-solid);
  --color-warning-surface: var(--status-warning-surface);
  --color-warning-content: var(--status-warning-content);
  --color-warning-border: var(--status-warning-border);
  --color-warning-on-solid: var(--status-warning-on-solid);
  --color-danger: var(--status-danger-solid);
  --color-danger-surface: var(--status-danger-surface);
  --color-danger-content: var(--status-danger-content);
  --color-danger-border: var(--status-danger-border);
  --color-danger-on-solid: var(--status-danger-on-solid);
  --color-info: var(--status-info-solid);
  --color-info-surface: var(--status-info-surface);
  --color-info-content: var(--status-info-content);
  --color-info-border: var(--status-info-border);
  --color-info-on-solid: var(--status-info-on-solid);

  /* ---- accents ---------------------------------------------------------- */
  --color-accent1: var(--accent1-solid);
  --color-accent1-surface: var(--accent1-surface);
  --color-accent1-content: var(--accent1-content);
  --color-accent1-border: var(--accent1-border);
  --color-accent1-on-solid: var(--accent1-on-solid);
  --color-accent2: var(--accent2-solid);
  --color-accent2-surface: var(--accent2-surface);
  --color-accent2-content: var(--accent2-content);
  --color-accent2-border: var(--accent2-border);
  --color-accent2-on-solid: var(--accent2-on-solid);

  /* ---- ink on a coloured fill (the surface-ink contract) ---------------
   * One family per \`data-surface-ink\` value. Read ONLY by the component that
   * draws the thing (Button, Link, Heading, Text, ...), inside its own recipe,
   * under \`in-data-[surface-ink=...]:\`. See src/lib/surface-ink.ts. */
  --color-on-image-ink: var(--on-image-ink);
  --color-on-image-ink-secondary: var(--on-image-ink-secondary);
  --color-on-image-link: var(--on-image-link);
  --color-on-image-link-hover: var(--on-image-link-hover);
  --color-on-image-action-fg: var(--on-image-action-fg);
  --color-on-image-action-fg-hover: var(--on-image-action-fg-hover);
  --color-on-image-action-bg-hover: var(--on-image-action-bg-hover);
  --color-on-image-action-bg-active: var(--on-image-action-bg-active);
  --color-on-image-wash-bg-hover: var(--on-image-wash-bg-hover);
  --color-on-image-wash-bg-active: var(--on-image-wash-bg-active);

  /* ---- glass (GlassButton), 2026-09-27 -----------------------------------
   * Translucent tints over a blurred backdrop. Gated by build.py's GLASS gate:
   * each is composited over its worst backdrop and the label checked there. */
  --color-glass: var(--glass-surface);
  --color-glass-hover: var(--glass-surface-hover);
  --color-glass-active: var(--glass-surface-active);
  --color-glass-on-image: var(--glass-on-image-surface);
  --color-glass-on-image-hover: var(--glass-on-image-surface-hover);
  --color-glass-on-image-active: var(--glass-on-image-surface-active);
  --color-glass-highlight: var(--glass-highlight);

  /* ---- field ------------------------------------------------------------ */
  --color-field: var(--field-bg);
  --color-field-hover: var(--field-bg-hover);
  --color-field-disabled: var(--field-bg-disabled);
  --color-field-border: var(--field-border);
  --color-field-border-hover: var(--field-border-hover);
  --color-field-border-focus: var(--field-border-focus);
  --color-field-content: var(--field-content);
  --color-field-placeholder: var(--field-placeholder);

  /* ---- shadcn compatibility aliases --------------------------------------
     So shadcn/ui source and agent-generated code work unmodified. The SSX
     names above stay the source of truth; these are a translation layer, not
     a second vocabulary. Prefer the SSX name in anything written here. */
  --color-background: var(--surface-page);
  --color-foreground: var(--content-primary);
  --color-card: var(--surface-raised);
  --color-card-foreground: var(--content-primary);
  --color-popover: var(--surface-raised);
  --color-popover-foreground: var(--content-primary);
  --color-primary: var(--action-primary-bg);
  --color-primary-foreground: var(--action-primary-fg);
  --color-secondary: var(--action-secondary-bg);
  --color-secondary-foreground: var(--action-secondary-fg);
  --color-muted: var(--surface-sunken);
  --color-muted-foreground: var(--content-secondary);
  --color-accent: var(--surface-hover);
  --color-accent-foreground: var(--content-primary);
  --color-destructive: var(--action-danger-bg);
  --color-destructive-foreground: var(--action-danger-fg);
  --color-border: var(--border-decorative);
  --color-input: var(--field-border);
  --color-ring: var(--border-focus);

  /* ---- z ---------------------------------------------------------------- */
  --z-index-below: var(--z-below);
  --z-index-base: var(--z-base);
  --z-index-lift: var(--z-lift);
  --z-index-lift-edge: var(--z-lift-edge);
  --z-index-raised: var(--z-raised);
  --z-index-sticky: var(--z-sticky);
  --z-index-overlay: var(--z-overlay);
  --z-index-dialog: var(--z-dialog);
  --z-index-popover: var(--z-popover);
  --z-index-toast: var(--z-toast);
  --z-index-tooltip: var(--z-tooltip);

  /* ---- batch A: append token bridges below, above the batch B marker ---- */

  /* Badge \`accent\`: the brand's tint pair (light blue in SST, its SSB twin). */
  --color-brand-tint-surface: var(--brand-tint-surface);
  --color-brand-tint-content: var(--brand-tint-content);
  --color-brand-tint-border: var(--brand-tint-border);

  /* Icon \`tone\`: the status ICON inks, solved for a glyph on the page rather
     than for text (the HTML's \`data-ink="status-*-icon"\`). */
  --color-success-icon: var(--status-success-icon);
  --color-warning-icon: var(--status-warning-icon);
  --color-danger-icon: var(--status-danger-icon);
  --color-info-icon: var(--status-info-icon);

  /* CodeToken: syntax inks, solved once against \`surface-code\` (dark in both
     themes), so they are NOT the page's content roles. */
  --color-code-keyword: var(--content-code-keyword);
  --color-code-string: var(--content-code-string);
  --color-code-number: var(--content-code-number);
  --color-code-comment: var(--content-code-comment);
  --color-code-function: var(--content-code-function);

  /* StatusDot \`pulse\` and the Skeleton shimmer. Declared here, not in
     components.css, because \`@theme\` is where Tailwind v4 pairs an
     \`animate-*\` utility with its keyframes (emitted only when used). Both
     components also carry \`motion-reduce:animate-none\`. */
  --animate-ssx-pulse: ssx-pulse var(--motion-loop-pulse) var(--motion-easing-productive-in-out) infinite;
  --animate-ssx-shimmer: ssx-shimmer var(--motion-loop-shimmer) var(--motion-easing-productive-in-out) infinite;

  @keyframes ssx-pulse {
    0%,
    100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: var(--opacity-pulse-dim);
      transform: scale(var(--motion-scale-pulse));
    }
  }

  @keyframes ssx-shimmer {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(100%);
    }
  }

  /* ---- batch B: append token bridges below, above the batch C marker ---- */
  /* \`opacity-disabled\`: the HTML's dimming for a disabled Switch / Slider /
     pressed ToggleButton (and a pending Switch). Those are the controls whose
     "on" colour must survive being disabled, so they dim rather than refill. */
  --opacity-disabled: var(--opacity-disabled);

  /* ProgressBar indeterminate sweep (preview \`@keyframes indet\`, 1200ms).
     Keyframes declared in \`@theme\` are emitted only when the \`animate-*\`
     utility is used. It is switched off with \`motion-reduce:animate-none\` at
     the call site: the motion tokens collapse to 1ms under reduced motion, so a
     token-timed loop would otherwise spin at 1ms. (The six-dot loader that a
     pending Switch shows is the Spinner's, in \`components.css\` — there is no
     second copy of its keyframes here.) */
  --animate-ssx-progress-indeterminate: ssx-progress-indeterminate
    calc(var(--motion-duration-slower) * 2.4) var(--motion-easing-productive-in-out) infinite;

  @keyframes ssx-progress-indeterminate {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(320%);
    }
  }

  /* ---- batch C: append token bridges below, above the closing brace ----- */

  /* ---- batch M1 (molecules M1): append token bridges below, above the next marker ---- */

  /* ---- batch M2 (molecules M2): append token bridges below, above the next marker ---- */

  /* Accordion open / close: the panel's height, from 0 to the height Radix
     measures into \`--radix-accordion-content-height\`. The preview animates
     \`grid-template-rows: 0fr -> 1fr\` over the same duration and easing; the
     measured height is Radix's equivalent and survives an unmount. Switched off
     at the call site with \`motion-reduce:animate-none\`. */
  --animate-ssx-accordion-down: ssx-accordion-down var(--motion-duration-normal)
    var(--motion-easing-productive-in-out);
  --animate-ssx-accordion-up: ssx-accordion-up var(--motion-duration-normal)
    var(--motion-easing-productive-in-out);

  @keyframes ssx-accordion-down {
    from {
      height: 0;
    }
    to {
      height: var(--radix-accordion-content-height);
    }
  }

  @keyframes ssx-accordion-up {
    from {
      height: var(--radix-accordion-content-height);
    }
    to {
      height: 0;
    }
  }

  /* ---- batch O1 (organisms O1): append token bridges below, above the next marker ---- */

  /* Dialog: the preview's \`.scrim\` fade and \`.dialog\` scale-and-fade
     (\`scale(.96) -> 1\`, opacity 0 -> 1, --motion-duration-normal on the
     productive ENTRANCE easing), plus the exit Radix waits for before it
     unmounts. Productive only: expressive motion is banned on a destructive
     confirm, and the same recipe serves both. The keyframes name only the
     far end, so the near end is the element's own computed value: the scrim
     fades to 1 (its colour, \`--surface-overlay-scrim\`, carries the alpha). \`scale\` is its own property, so it
     composes with the \`translate\` that centres the panel. Switched off at the
     call site with \`motion-reduce:animate-none\` (a token-timed animation
     would otherwise still run at 1ms, harmlessly, but the rule is explicit). */
  --animate-ssx-overlay-in: ssx-overlay-in var(--motion-duration-normal)
    var(--motion-easing-productive-in-out);
  --animate-ssx-overlay-out: ssx-overlay-out var(--motion-duration-fast)
    var(--motion-easing-productive-exit);
  --animate-ssx-dialog-in: ssx-dialog-in var(--motion-duration-normal)
    var(--motion-easing-productive-entrance);
  --animate-ssx-dialog-out: ssx-dialog-out var(--motion-duration-fast)
    var(--motion-easing-productive-exit);

  @keyframes ssx-overlay-in {
    from {
      opacity: 0;
    }
  }

  @keyframes ssx-overlay-out {
    to {
      opacity: 0;
    }
  }

  @keyframes ssx-dialog-in {
    from {
      opacity: 0;
      scale: var(--motion-scale-enter);
    }
  }

  @keyframes ssx-dialog-out {
    to {
      opacity: 0;
      scale: var(--motion-scale-enter);
    }
  }

  /* TopNav: the mobile disclosure panel drops in from the bar. */
  --animate-ssx-topnav-panel-in: ssx-topnav-panel-in var(--motion-duration-normal)
    var(--motion-easing-productive-entrance);

  @keyframes ssx-topnav-panel-in {
    from {
      opacity: 0;
      translate: 0 calc(var(--space-2) * -1);
    }
  }

  /* ---- overlay scrim (added 2026-09-23) ----------------------------------
     \`bg-surface-overlay-scrim\`: the veil a MODAL lays over the page (Dialog
     today; Drawer, Sheet and CommandPalette when they land). Near-black in
     both modes, alpha carried in the colour (55% light, 72% dark), so it is
     painted at full opacity — never with \`opacity-(--opacity-scrim)\`, which is
     retired. Not \`surface-image-scrim\`: that one sits under white text on a
     photograph and is gated on a different question. */
  --color-surface-overlay-scrim: var(--surface-overlay-scrim);
}
`,be=`/* Scaler Design System - GENERATED by scripts/build.py. Do not edit. */
/*
 * Two axes, composed independently:
 *   brand  data-brand="sst" | "ssb"     (default: sst)
 *   mode   data-theme="light" | "dark"   (default: follows the OS, override to pin)
 *
 * <html data-brand="ssb" data-theme="dark">
 */

:root {
  /* ---- primitives (shared by both brands and both modes) ---- */
  --aspect-banner: 2 / 1;
  --aspect-cinema: 21 / 9;
  --aspect-landscape: 4 / 3;
  --aspect-photo: 3 / 2;
  --aspect-portrait: 9 / 16;
  --aspect-square: 1 / 1;
  --aspect-video: 16 / 9;
  --border-accent: 3px;
  --border-hair: 1px;
  --border-heavy: 4px;
  --border-none: 0px;
  --border-thick: 2px;
  --breakpoint-container-lg: 672px;
  --breakpoint-container-md: 576px;
  --breakpoint-container-sm: 480px;
  --breakpoint-container-xs: 384px;
  --breakpoint-height-md: 560px;
  --breakpoint-height-sm: 480px;
  --breakpoint-lg: 1312px;
  --breakpoint-md: 1056px;
  --breakpoint-sm: 672px;
  --breakpoint-xl: 1584px;
  --breakpoint-xs: 320px;
  --color-accent1-dark-1: #090400;
  --color-accent1-dark-10: #FED843;
  --color-accent1-dark-11: #F4DD8B;
  --color-accent1-dark-12: #ECE2C0;
  --color-accent1-dark-2: #120800;
  --color-accent1-dark-3: #1E0E00;
  --color-accent1-dark-4: #291500;
  --color-accent1-dark-5: #341E00;
  --color-accent1-dark-6: #402800;
  --color-accent1-dark-7: #4E3300;
  --color-accent1-dark-8: #5D3D00;
  --color-accent1-dark-9: #FFD500;
  --color-accent1-dark-on-solid-highlight: #171717;
  --color-accent1-dark-solid-highlight: #FFD500;
  --color-accent1-dark-solid-highlight-active: #DBB100;
  --color-accent1-dark-solid-highlight-hover: #EDC300;
  --color-accent1-light-1: #FEFDF9;
  --color-accent1-light-10: #AA8600;
  --color-accent1-light-11: #554000;
  --color-accent1-light-12: #322B0C;
  --color-accent1-light-2: #FBF8EC;
  --color-accent1-light-3: #FAF3DB;
  --color-accent1-light-4: #F9EEC7;
  --color-accent1-light-5: #F9E9B0;
  --color-accent1-light-6: #FAE495;
  --color-accent1-light-7: #FBDF76;
  --color-accent1-light-8: #FDD94C;
  --color-accent1-light-9: #FFD500;
  --color-accent1-light-on-solid-highlight: #171717;
  --color-accent1-light-solid-highlight: #FFD500;
  --color-accent1-light-solid-highlight-active: #DBB100;
  --color-accent1-light-solid-highlight-hover: #EDC300;
  --color-accent2-dark-1: #100100;
  --color-accent2-dark-10: #FE7D3F;
  --color-accent2-dark-11: #FF986C;
  --color-accent2-dark-12: #FFCCB3;
  --color-accent2-dark-2: #1B0100;
  --color-accent2-dark-3: #2C0000;
  --color-accent2-dark-4: #3A0000;
  --color-accent2-dark-5: #490300;
  --color-accent2-dark-6: #580C00;
  --color-accent2-dark-7: #681500;
  --color-accent2-dark-8: #7C1A00;
  --color-accent2-dark-9: #ED6D2D;
  --color-accent2-dark-focus-ring: #F47335;
  --color-accent2-dark-on-solid-action: #FFFFFF;
  --color-accent2-dark-solid-action: #C74A00;
  --color-accent2-dark-solid-action-active: #AC2F00;
  --color-accent2-dark-solid-action-hover: #DB5C15;
  --color-accent2-dark-solid-action-hover-border: #EE6E2E;
  --color-accent2-light-1: #FFFCFA;
  --color-accent2-light-10: #B83C00;
  --color-accent2-light-11: #7F0E00;
  --color-accent2-light-12: #491300;
  --color-accent2-light-2: #FFF6F3;
  --color-accent2-light-3: #FEEEE7;
  --color-accent2-light-4: #FCE5DB;
  --color-accent2-light-5: #F9DBCF;
  --color-accent2-light-6: #F4CFC0;
  --color-accent2-light-7: #EDBFAC;
  --color-accent2-light-8: #E3A58B;
  --color-accent2-light-9: #ED6D2D;
  --color-accent2-light-focus-ring: #9D1F00;
  --color-accent2-light-on-solid-action: #FFFFFF;
  --color-accent2-light-solid-action: #CC4E00;
  --color-accent2-light-solid-action-active: #B03400;
  --color-accent2-light-solid-action-hover: #DF601B;
  --color-accent2-light-solid-action-hover-border: #F27233;
  --color-brand-tint-ssb-border: #BED9C9;
  --color-brand-tint-ssb-content: #547664;
  --color-brand-tint-ssb-content-max: #171717;
  --color-brand-tint-ssb-surface: #E6F7ED;
  --color-brand-tint-sst-border: #75C4F3;
  --color-brand-tint-sst-content: #0064A0;
  --color-brand-tint-sst-content-max: #171717;
  --color-brand-tint-sst-surface: #B2E1FF;
  --color-danger-dark-1: #110101;
  --color-danger-dark-10: #FD6359;
  --color-danger-dark-11: #FF978A;
  --color-danger-dark-12: #FFCCC3;
  --color-danger-dark-2: #1D0000;
  --color-danger-dark-3: #2F0000;
  --color-danger-dark-4: #3E0000;
  --color-danger-dark-5: #4D0000;
  --color-danger-dark-6: #5C0002;
  --color-danger-dark-7: #6E0107;
  --color-danger-dark-8: #820009;
  --color-danger-dark-9: #D73F39;
  --color-danger-dark-focus-ring: #FF655A;
  --color-danger-dark-on-solid-action: #FFFFFF;
  --color-danger-dark-solid-action: #D33B36;
  --color-danger-dark-solid-action-active: #B7191C;
  --color-danger-dark-solid-action-hover: #E74E46;
  --color-danger-dark-solid-action-hover-border: #FB6157;
  --color-danger-light-1: #FFFBFA;
  --color-danger-light-10: #B00D16;
  --color-danger-light-11: #830000;
  --color-danger-light-12: #4E0B0A;
  --color-danger-light-2: #FFF6F4;
  --color-danger-light-3: #FFEDEA;
  --color-danger-light-4: #FFE3DF;
  --color-danger-light-5: #FDD9D4;
  --color-danger-light-6: #F8CCC6;
  --color-danger-light-7: #F2BBB4;
  --color-danger-light-8: #E9A097;
  --color-danger-light-9: #D73F39;
  --color-danger-light-focus-ring: #A50008;
  --color-danger-light-on-solid-action: #FFFFFF;
  --color-danger-light-solid-action: #D73F39;
  --color-danger-light-solid-action-active: #BA1F20;
  --color-danger-light-solid-action-hover: #EB5249;
  --color-danger-light-solid-action-hover-border: #FF655A;
  --color-glass-image-active: #17171729;
  --color-glass-image-hover: #FFFFFF33;
  --color-glass-image-rest: #FFFFFF24;
  --color-glass-page-dark-active: #212121EB;
  --color-glass-page-dark-hover: #212121D6;
  --color-glass-page-dark-rest: #212121C2;
  --color-glass-page-light-active: #FFFFFFEB;
  --color-glass-page-light-hover: #FFFFFFD6;
  --color-glass-page-light-rest: #FFFFFF8C;
  --color-info-dark-1: #00060D;
  --color-info-dark-10: #3A9FD2;
  --color-info-dark-11: #77BFE8;
  --color-info-dark-12: #BBE1F7;
  --color-info-dark-2: #000C17;
  --color-info-dark-3: #001426;
  --color-info-dark-4: #001D33;
  --color-info-dark-5: #002740;
  --color-info-dark-6: #00324E;
  --color-info-dark-7: #003D5D;
  --color-info-dark-8: #00496E;
  --color-info-dark-9: #007FB0;
  --color-info-dark-focus-ring: #46AADD;
  --color-info-dark-on-solid-action: #FFFFFF;
  --color-info-dark-solid-action: #007BAC;
  --color-info-dark-solid-action-active: #006493;
  --color-info-dark-solid-action-hover: #208CBE;
  --color-info-dark-solid-action-hover-border: #379DD0;
  --color-info-light-1: #FAFDFF;
  --color-info-light-10: #00608F;
  --color-info-light-11: #00426B;
  --color-info-light-12: #002A40;
  --color-info-light-2: #F4F9FD;
  --color-info-light-3: #E9F4FA;
  --color-info-light-4: #DFEDF6;
  --color-info-light-5: #D3E6F1;
  --color-info-light-6: #C5DCEA;
  --color-info-light-7: #B2CFE1;
  --color-info-light-8: #94BCD5;
  --color-info-light-9: #007FB0;
  --color-info-light-focus-ring: #005D8C;
  --color-info-light-on-solid-action: #FFFFFF;
  --color-info-light-solid-action: #007FB0;
  --color-info-light-solid-action-active: #006797;
  --color-info-light-solid-action-hover: #2590C2;
  --color-info-light-solid-action-hover-border: #3CA1D4;
  --color-neutral-dark-1: #000000;
  --color-neutral-dark-10: #8A8A89;
  --color-neutral-dark-11: #A3A3A3;
  --color-neutral-dark-12: #D4D4D4;
  --color-neutral-dark-2: #0A0A0A;
  --color-neutral-dark-3: #121212;
  --color-neutral-dark-4: #1A1A1A;
  --color-neutral-dark-5: #212121;
  --color-neutral-dark-6: #242424;
  --color-neutral-dark-7: #2E2E2E;
  --color-neutral-dark-8: #3A3A3A;
  --color-neutral-dark-9: #6E6E6E;
  --color-neutral-light-1: #FFFFFF;
  --color-neutral-light-10: #6E6E6E;
  --color-neutral-light-11: #616161;
  --color-neutral-light-12: #171717;
  --color-neutral-light-2: #FAFAFA;
  --color-neutral-light-3: #F5F5F5;
  --color-neutral-light-4: #EFEFEF;
  --color-neutral-light-5: #E9E9E9;
  --color-neutral-light-6: #E4E4E4;
  --color-neutral-light-7: #D3D3D3;
  --color-neutral-light-8: #B4B4B4;
  --color-neutral-light-9: #8B8B8B;
  --color-on-image: #FFFFFF;
  --color-overlay-scrim-dark: #000000B8;
  --color-overlay-scrim-light: #0000008C;
  --color-scrim: #000000B8;
  --color-ssb-dark-1: #000702;
  --color-ssb-dark-10: #44AF76;
  --color-ssb-dark-11: #7BC99A;
  --color-ssb-dark-12: #BFE8CE;
  --color-ssb-dark-2: #000F04;
  --color-ssb-dark-3: #001905;
  --color-ssb-dark-4: #00230A;
  --color-ssb-dark-5: #002E11;
  --color-ssb-dark-6: #00391A;
  --color-ssb-dark-7: #004522;
  --color-ssb-dark-8: #00532A;
  --color-ssb-dark-9: #1D925B;
  --color-ssb-dark-focus-ring: #4CB67D;
  --color-ssb-dark-on-solid-action: #FFFFFF;
  --color-ssb-dark-solid-action: #00844E;
  --color-ssb-dark-solid-action-active: #006C38;
  --color-ssb-dark-solid-action-hover: #22955E;
  --color-ssb-dark-solid-action-hover-border: #3AA66E;
  --color-ssb-light-1: #FBFDFB;
  --color-ssb-light-10: #006E3A;
  --color-ssb-light-11: #004A1E;
  --color-ssb-light-12: #002E17;
  --color-ssb-light-2: #F4FAF6;
  --color-ssb-light-3: #EAF5EE;
  --color-ssb-light-4: #E0EFE5;
  --color-ssb-light-5: #D4E8DB;
  --color-ssb-light-6: #C7DFCF;
  --color-ssb-light-7: #B4D4BF;
  --color-ssb-light-8: #96C2A6;
  --color-ssb-light-9: #1D925B;
  --color-ssb-light-focus-ring: #006936;
  --color-ssb-light-on-solid-action: #FFFFFF;
  --color-ssb-light-solid-action: #068852;
  --color-ssb-light-solid-action-active: #00703C;
  --color-ssb-light-solid-action-hover: #289962;
  --color-ssb-light-solid-action-hover-border: #3EAB72;
  --color-sst-dark-1: #010414;
  --color-sst-dark-10: #3B7BF3;
  --color-sst-dark-11: #80B5FF;
  --color-sst-dark-12: #BBDAFF;
  --color-sst-dark-2: #000724;
  --color-sst-dark-3: #000A39;
  --color-sst-dark-4: #00124A;
  --color-sst-dark-5: #001B5B;
  --color-sst-dark-6: #02266B;
  --color-sst-dark-7: #06307D;
  --color-sst-dark-8: #083A95;
  --color-sst-dark-9: #0245B9;
  --color-sst-dark-focus-ring: #5799FF;
  --color-sst-dark-on-solid-action: #FFFFFF;
  --color-sst-dark-solid-action: #2E6DE4;
  --color-sst-dark-solid-action-active: #1454C9;
  --color-sst-dark-solid-action-hover: #3E7FF7;
  --color-sst-dark-solid-action-hover-border: #4F91FF;
  --color-sst-light-1: #FAFDFF;
  --color-sst-light-10: #003BAF;
  --color-sst-light-11: #00359B;
  --color-sst-light-12: #082358;
  --color-sst-light-2: #F4F9FF;
  --color-sst-light-3: #EAF2FF;
  --color-sst-light-4: #DFEBFF;
  --color-sst-light-5: #D3E3FF;
  --color-sst-light-6: #C6D9FB;
  --color-sst-light-7: #B3CCF6;
  --color-sst-light-8: #96B7F0;
  --color-sst-light-9: #0245B9;
  --color-sst-light-focus-ring: #0749BD;
  --color-sst-light-on-solid-action: #FFFFFF;
  --color-sst-light-solid-action: #0245B9;
  --color-sst-light-solid-action-active: #002A9E;
  --color-sst-light-solid-action-hover: #1757CC;
  --color-sst-light-solid-action-hover-border: #2968DE;
  --color-success-dark-1: #010701;
  --color-success-dark-10: #5CA754;
  --color-success-dark-11: #8AC584;
  --color-success-dark-12: #C4E4C0;
  --color-success-dark-2: #010E00;
  --color-success-dark-3: #001800;
  --color-success-dark-4: #002200;
  --color-success-dark-5: #012C00;
  --color-success-dark-6: #083705;
  --color-success-dark-7: #10440C;
  --color-success-dark-8: #14510F;
  --color-success-dark-9: #3B8634;
  --color-success-dark-focus-ring: #68B460;
  --color-success-dark-on-solid-action: #FFFFFF;
  --color-success-dark-solid-action: #388331;
  --color-success-dark-solid-action-active: #1D6B16;
  --color-success-dark-solid-action-hover: #499442;
  --color-success-dark-solid-action-hover-border: #5AA552;
  --color-success-light-1: #FBFDFB;
  --color-success-light-10: #1A6913;
  --color-success-light-11: #004B00;
  --color-success-light-12: #0D2E0A;
  --color-success-light-2: #F5FAF5;
  --color-success-light-3: #ECF5EB;
  --color-success-light-4: #E2EFE1;
  --color-success-light-5: #D8E8D5;
  --color-success-light-6: #CBDFC8;
  --color-success-light-7: #BAD3B6;
  --color-success-light-8: #9FC19A;
  --color-success-light-9: #3B8634;
  --color-success-light-focus-ring: #186711;
  --color-success-light-on-solid-action: #FFFFFF;
  --color-success-light-solid-action: #3B8634;
  --color-success-light-solid-action-active: #216E1A;
  --color-success-light-solid-action-hover: #4C9745;
  --color-success-light-solid-action-hover-border: #5DA855;
  --color-transparent: #00000000;
  --color-warning-dark-1: #0B0400;
  --color-warning-dark-10: #C78733;
  --color-warning-dark-11: #DDAA6F;
  --color-warning-dark-12: #F0D3B4;
  --color-warning-dark-2: #140600;
  --color-warning-dark-3: #210A00;
  --color-warning-dark-4: #2D1100;
  --color-warning-dark-5: #3A1900;
  --color-warning-dark-6: #462300;
  --color-warning-dark-7: #542D00;
  --color-warning-dark-8: #643600;
  --color-warning-dark-9: #A76900;
  --color-warning-dark-focus-ring: #D08F3C;
  --color-warning-dark-on-solid-action: #FFFFFF;
  --color-warning-dark-solid-action: #A46600;
  --color-warning-dark-solid-action-active: #8A4E00;
  --color-warning-dark-solid-action-hover: #B5761D;
  --color-warning-dark-solid-action-hover-border: #C78733;
  --color-warning-light-1: #FEFCFA;
  --color-warning-light-10: #874B00;
  --color-warning-light-11: #653100;
  --color-warning-light-12: #3B2000;
  --color-warning-light-2: #FCF8F3;
  --color-warning-light-3: #F8F0E8;
  --color-warning-light-4: #F4E8DC;
  --color-warning-light-5: #EEE0D0;
  --color-warning-light-6: #E7D5C1;
  --color-warning-light-7: #DDC6AD;
  --color-warning-light-8: #CFB08E;
  --color-warning-light-9: #A76900;
  --color-warning-light-focus-ring: #804500;
  --color-warning-light-on-solid-action: #FFFFFF;
  --color-warning-light-solid-action: #A76900;
  --color-warning-light-solid-action-active: #8E5200;
  --color-warning-light-solid-action-hover: #B97A22;
  --color-warning-light-solid-action-hover-border: #CB8A37;
  --app-shell-embedded-min-height: 26.25rem;
  --banner-close-wash-active: 22%;
  --banner-close-wash-hover: 14%;
  --banner-shine-alpha: 12%;
  --banner-shine-alpha-on-solid: 22%;
  --banner-shine-from: -120%;
  --banner-shine-to: 460%;
  --banner-shine-width: 30%;
  --bottom-sheet-handle-width: 2.25rem;
  --bottom-sheet-max-height: 80dvh;
  --breadcrumbs-current-min-width-compact: 5em;
  --breadcrumbs-item-min-width-compact: 2.5em;
  --breadcrumbs-label-max-width: 22ch;
  --button-well-gap: 0.5rem;
  --button-well-gap-sm: 0.375rem;
  --button-well-glyph-travel: 0.5rem;
  --button-well-inset: 0.25rem;
  --button-group-scroll-fade-length: 1.5rem;
  --button-shine-alpha-on-pale: 16%;
  --button-shine-alpha-on-solid: 55%;
  --button-shine-from: -160%;
  --button-shine-to: 340%;
  --button-shine-width: 45%;
  --calendar-width: 17.5rem;
  --calendar-width-coarse: 20rem;
  --card-media-min-height: 15rem;
  --chat-assistant-avatar-mark-height: 57%;
  --chat-composer-input-max-height: 12rem;
  --chat-layout-dock-fade: 1.5rem;
  --chat-message-bubble-max-width: 85%;
  --chat-message-bubble-max-width-wide: 75%;
  --checkbox-glyph-size: 0.625rem;
  --command-palette-input-height: 3.25rem;
  --command-palette-list-max-height: 20rem;
  --command-palette-max-height: 82vh;
  --command-palette-max-height-dynamic: 82dvh;
  --command-palette-offset-top: 18vh;
  --container-max-width-wide: 99rem;
  --data-table-page-size-min-width: 4.5rem;
  --data-table-select-column-width: 3.125rem;
  --data-table-select-column-width-compact: 2.625rem;
  --date-range-picker-popover-max-width: 39rem;
  --date-range-picker-popover-max-width-coarse: 43.5rem;
  --dialog-split-min-height: 28rem;
  --glass-button-bezel: 0.9;
  --glass-button-dispersion: 0.06;
  --glass-button-edge-alpha: 70%;
  --glass-button-edge-alpha-on-image: 30%;
  --glass-button-frost: 0.6;
  --glass-button-glow-alpha: 30%;
  --glass-button-glow-opacity-hover: 0.4;
  --glass-button-glow-size: 75%;
  --glass-button-lensing-pressed: 1.45;
  --glass-button-light-angle: 315deg;
  --glass-button-refractive-index: 1.5;
  --glass-button-rim-alpha: 90%;
  --glass-button-rim-alpha-faint: 35%;
  --glass-button-rim-bottom-alpha: 12%;
  --glass-button-rim-bottom-alpha-hover: 18%;
  --glass-button-rim-top-alpha: 45%;
  --glass-button-rim-top-alpha-hover: 65%;
  --glass-button-rim-width: 1.5px;
  --glass-button-sheen-alpha: 16%;
  --glass-button-sheen-stop: 50%;
  --glass-button-specular-spread: 70deg;
  --glass-button-thickness: 0.5;
  --input-picker-indicator-room: 1.75rem;
  --kbd-mod-min-width: 2.125rem;
  --marquee-hover-rate: 0.25;
  --marquee-pace-fast: 1200ms;
  --marquee-pace-medium: 2400ms;
  --marquee-pace-slow: 4800ms;
  --marquee-pace-ultrafast: 600ms;
  --metadata-list-term-min-width: 8.75rem;
  --multi-select-row-height: 1.5rem;
  --number-input-field-width: 8ch;
  --number-input-field-width-touch-md: 7.5ch;
  --number-input-field-width-touch-sm: 6.5ch;
  --otp-input-slot-min-width: 2.25rem;
  --overlay-media-max-height: 30dvh;
  --phone-input-iso-chip-height: 1.125rem;
  --phone-input-iso-chip-min-width: 1.625rem;
  --progress-bar-indeterminate-width: 35%;
  --radio-group-hit-area-overhang: 0.625rem;
  --segmented-control-item-height: 1.875rem;
  --segmented-control-label-min-width: 3em;
  --segmented-control-track-inset: 0.1875rem;
  --shine-angle: 100deg;
  --shine-skew: -18deg;
  --side-nav-width-collapsed: 2.875rem;
  --side-nav-width-expanded: 13rem;
  --slider-bubble-gap: 0.1875rem;
  --slider-caret-inset: 0.5rem;
  --slider-grip-gap: 0.3125rem;
  --slider-height-with-tooltip: 1.75rem;
  --slider-thumb-height: 1.375rem;
  --slider-thumb-width: 1.25rem;
  --slider-track-height: 0.1875rem;
  --switch-thumb-inset: 0.1875rem;
  --switch-thumb-size: 1rem;
  --switch-track-width: 2.5rem;
  --table-edge-shadow-alpha: 32%;
  --table-edge-shadow-alpha-dark: 22%;
  --table-edge-shadow-blur: 0.5rem;
  --table-edge-shadow-offset: 0.375rem;
  --table-pinned-max-width: 45vw;
  --thinking-shimmer-band-end: 65%;
  --thinking-shimmer-band-start: 35%;
  --thinking-shimmer-travel: 250%;
  --top-nav-logo-height: 1.75rem;
  --top-nav-logo-height-sm: 1.375rem;
  --top-nav-wrapped-min-height: 3.5rem;
  --focus-outline-offset: 2px;
  --focus-outline-offset-loose: 4px;
  --focus-outline-offset-tight: 1px;
  --focus-outline-width: 2px;
  --focus-ring-alpha: 50%;
  --focus-ring-invalid-alpha: 20%;
  --focus-ring-width: 3px;
  --font-family-mono: "JetBrains Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
  --font-family-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-leading-base: 1.27;
  --font-leading-body: 1.55;
  --font-leading-body-loose: 1.6;
  --font-leading-code: 1.5;
  --font-leading-flat: 1.0;
  --font-leading-heading: 1.22;
  --font-leading-loose: 1.37;
  --font-leading-looser: 1.42;
  --font-leading-open: 1.33;
  --font-leading-snug: 1.15;
  --font-leading-tight: 1.08;
  --font-size-2xl: 1.5rem;
  --font-size-2xs: 0.625rem;
  --font-size-3xl: 1.75rem;
  --font-size-4xl: 2.25rem;
  --font-size-5xl: 3rem;
  --font-size-base: 0.9375rem;
  --font-size-lg: 1.125rem;
  --font-size-md: 1rem;
  --font-size-sm: 0.8125rem;
  --font-size-xl: 1.25rem;
  --font-size-xs: 0.75rem;
  --font-tracking-normal: 0em;
  --font-tracking-snug: -0.005em;
  --font-tracking-tight: -0.015em;
  --font-tracking-tighter: -0.02em;
  --font-tracking-wide: 0.08em;
  --font-weight-bold: 700;
  --font-weight-medium: 500;
  --font-weight-regular: 400;
  --font-weight-semibold: 600;
  --glass-blur: 12px;
  --glass-saturate: 180%;
  --motion-blur-count: 4px;
  --motion-blur-text: 0.15em;
  --motion-blur-wipe: 0.6em;
  --motion-count-medium: 800ms;
  --motion-count-slow: 1600ms;
  --motion-duration-fast: 150ms;
  --motion-duration-instant: 100ms;
  --motion-duration-normal: 250ms;
  --motion-duration-slow: 350ms;
  --motion-duration-slower: 500ms;
  --motion-duration-slowest: 800ms;
  --motion-easing-expressive-entrance: cubic-bezier(0, 0, 0.3, 1);
  --motion-easing-expressive-in-out: cubic-bezier(0.4, 0.14, 0.3, 1);
  --motion-easing-linear: cubic-bezier(0, 0, 1, 1);
  --motion-easing-overshoot: cubic-bezier(0.34, 1.56, 0.64, 1);
  --motion-easing-productive-entrance: cubic-bezier(0, 0, 0.38, 0.9);
  --motion-easing-productive-exit: cubic-bezier(0.2, 0, 1, 0.9);
  --motion-easing-productive-in-out: cubic-bezier(0.2, 0, 0.38, 0.9);
  --motion-fallback-reveal: 3000ms;
  --motion-loop-pulse: 1600ms;
  --motion-loop-shimmer: 1400ms;
  --motion-offset-enter: 0.75rem;
  --motion-offset-lift: 0.125rem;
  --motion-offset-reveal: 1.5rem;
  --motion-scale-beat: 1.15;
  --motion-scale-count: 0.85;
  --motion-scale-enter: 0.96;
  --motion-scale-press: 0.98;
  --motion-scale-press-surface: 0.99;
  --motion-scale-pulse: 0.82;
  --motion-scale-ring: 2.5;
  --motion-scale-text: 0.85;
  --motion-spring-liquid-damping: 18;
  --motion-spring-liquid-stiffness: 380;
  --motion-stagger-base: 60ms;
  --motion-stagger-tight: 30ms;
  --motion-stagger-wipe: 50ms;
  --motion-viewport-enter: 10%;
  --opacity-disabled: 0.45;
  --opacity-faint: 0.3;
  --opacity-hover: 0.08;
  --opacity-inactive: 0.45;
  --opacity-muted: 0.6;
  --opacity-press: 0.12;
  --opacity-pulse-dim: 0.45;
  --opacity-pulse-ring: 0.6;
  --opacity-scrim: 0.6;
  --opacity-track: 0.18;
  --radius-2xl: 1rem;
  --radius-full: 9999px;
  --radius-lg: 0.5rem;
  --radius-md: 0.25rem;
  --radius-none: 0px;
  --radius-sm: 0.125rem;
  --radius-xl: 0.75rem;
  --shadow-dark-1: inset 0 1px 0 rgba(255,255,255,.03), 0 1px 1px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4);
  --shadow-dark-2: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
  --shadow-dark-3: inset 0 1px 0 rgba(255,255,255,.05), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 6px 12px rgba(0,0,0,.45), 0 12px 24px rgba(0,0,0,.4);
  --shadow-dark-4: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
  --shadow-dark-5: inset 0 1px 0 rgba(255,255,255,.07), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.5), 0 6px 12px rgba(0,0,0,.5), 0 12px 24px rgba(0,0,0,.5), 0 24px 48px rgba(0,0,0,.45);
  --shadow-dark-6: inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.5), 0 32px 64px rgba(0,0,0,.5);
  --shadow-light-1: 0 1px 1px rgba(23,23,23,.05), 0 1px 3px rgba(23,23,23,.05);
  --shadow-light-2: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 4px 10px rgba(23,23,23,.05);
  --shadow-light-3: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.05);
  --shadow-light-4: 0 1px 2px rgba(23,23,23,.04), 0 3px 6px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.07);
  --shadow-light-5: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.06), 0 24px 48px rgba(23,23,23,.08);
  --shadow-light-6: 0 1px 2px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.08), 0 32px 64px rgba(23,23,23,.1);
  --shadow-none: none;
  --size-container-max: 80rem;
  --size-control-lg: 3rem;
  --size-control-md: 2.5rem;
  --size-control-sm: 2rem;
  --size-control-xs: 1.75rem;
  --size-icon2xl: 3rem;
  --size-icon-lg: 1.5rem;
  --size-icon-md: 1.25rem;
  --size-icon-sm: 1rem;
  --size-icon-xl: 2rem;
  --size-indicator-lg: 1.625rem;
  --size-indicator-md: 1.375rem;
  --size-indicator-sm: 1.125rem;
  --size-listbox-max: 16.5rem;
  --size-measure-max: 72ch;
  --size-measure-min: 32ch;
  --size-panel-2xl: 50rem;
  --size-panel-lg: 35rem;
  --size-panel-md: 26.25rem;
  --size-panel-sm: 20rem;
  --size-panel-viewport-max: 92vw;
  --size-panel-xl: 40rem;
  --size-panel-xs: 15rem;
  --size-touch-min: 2.75rem;
  --space-0: 0px;
  --space-0-5: 0.125rem;
  --space-1: 0.25rem;
  --space-1-5: 0.375rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-2: 0.5rem;
  --space-2-5: 0.625rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-3: 0.75rem;
  --space-32: 8rem;
  --space-4: 1rem;
  --space-40: 10rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-px: 1px;
  --underline-offset: 2px;
  --z-base: 0;
  --z-below: -1;
  --z-dialog: 1100;
  --z-lift: 1;
  --z-lift-edge: 3;
  --z-overlay: 1000;
  --z-popover: 1200;
  --z-raised: 10;
  --z-sticky: 100;
  --z-toast: 1300;
  --z-tooltip: 1400;

  /* ---- composite type roles: MOBILE. Size, leading, tracking and weight
         move together, because line height is a function of size.
         --space-gutter (the page gutter) steps at the same width. ---- */
  --type-billboard-sm-size: 2rem;
  --type-billboard-sm-lh: 1.16;
  --type-billboard-sm-tracking: -0.015em;
  --type-billboard-sm-weight: 600;
  --type-billboard-md-size: 2.25rem;
  --type-billboard-md-lh: 1.14;
  --type-billboard-md-tracking: -0.02em;
  --type-billboard-md-weight: 600;
  --type-billboard-lg-size: 2.5rem;
  --type-billboard-lg-lh: 1.12;
  --type-billboard-lg-tracking: -0.02em;
  --type-billboard-lg-weight: 600;
  --type-billboard-xl-size: 3rem;
  --type-billboard-xl-lh: 1.08;
  --type-billboard-xl-tracking: -0.025em;
  --type-billboard-xl-weight: 600;
  --type-hero-size: 1.75rem;
  --type-hero-lh: 1.22;
  --type-hero-tracking: -0.01em;
  --type-hero-weight: 600;
  --type-display-size: 1.75rem;
  --type-display-lh: 1.22;
  --type-display-tracking: -0.01em;
  --type-display-weight: 600;
  --type-h1-size: 1.5rem;
  --type-h1-lh: 1.27;
  --type-h1-tracking: -0.005em;
  --type-h1-weight: 600;
  --type-h2-size: 1.25rem;
  --type-h2-lh: 1.33;
  --type-h2-tracking: 0em;
  --type-h2-weight: 600;
  --type-h3-size: 1.125rem;
  --type-h3-lh: 1.37;
  --type-h3-tracking: 0em;
  --type-h3-weight: 600;
  --type-body-lg-size: 1rem;
  --type-body-lg-lh: 1.5;
  --type-body-lg-tracking: 0em;
  --type-body-lg-weight: 400;
  --type-body-size: 1rem;
  --type-body-lh: 1.55;
  --type-body-tracking: 0em;
  --type-body-weight: 400;
  --type-body-sm-size: 0.8125rem;
  --type-body-sm-lh: 1.6;
  --type-body-sm-tracking: 0em;
  --type-body-sm-weight: 400;
  --type-label-size: 0.875rem;
  --type-label-lh: 1.2;
  --type-label-tracking: 0em;
  --type-label-weight: 600;
  --type-eyebrow-size: 0.75rem;
  --type-eyebrow-lh: 1.2;
  --type-eyebrow-tracking: 0.08em;
  --type-eyebrow-weight: 700;
  --type-caption-size: 0.75rem;
  --type-caption-lh: 1.6;
  --type-caption-tracking: 0em;
  --type-caption-weight: 400;
  --type-code-size: 0.8125rem;
  --type-code-lh: 1.5;
  --type-code-tracking: 0em;
  --type-code-weight: 400;
  --space-gutter: 1rem;

  /* ---- semantics: default sst / light ---- */
  --accent1-border: #FBDF76;
  --accent1-content: #554000;
  --accent1-on-solid: #171717;
  --accent1-solid: #FFD500;
  --accent1-surface: #FAF3DB;
  --accent2-border: #EDBFAC;
  --accent2-content: #7F0E00;
  --accent2-on-solid: #FFFFFF;
  --accent2-solid: #CC4E00;
  --accent2-surface: #FEEEE7;
  --action-danger-bg: #D73F39;
  --action-danger-bg-active: #BA1F20;
  --action-danger-bg-hover: #EB5249;
  --action-danger-border-hover: #FF655A;
  --action-danger-fg: #FFFFFF;
  --action-disabled-bg: #EFEFEF;
  --action-disabled-border: #E4E4E4;
  --action-disabled-fg: #B4B4B4;
  --action-neutral-bg-active: #EFEFEF;
  --action-neutral-bg-hover: #FFFFFF;
  --action-neutral-border-hover: #B4B4B4;
  --action-primary-bg: #0245B9;
  --action-primary-bg-active: #002A9E;
  --action-primary-bg-hover: #1757CC;
  --action-primary-border-hover: #2968DE;
  --action-primary-fg: #FFFFFF;
  --action-secondary-bg: #FFFFFF;
  --action-secondary-bg-active: #DFEBFF;
  --action-secondary-bg-hover: #F4F9FF;
  --action-secondary-border: #8B8B8B;
  --action-secondary-border-hover: #96B7F0;
  --action-secondary-fg: #171717;
  --action-tertiary-bg: #00000000;
  --action-tertiary-bg-active: #DFEBFF;
  --action-tertiary-bg-hover: #F4F9FF;
  --action-tertiary-border-hover: #96B7F0;
  --action-tertiary-fg: #00359B;
  --border-brand: #0245B9;
  --border-control: #8B8B8B;
  --border-control-hover: #6E6E6E;
  --border-decorative: #E4E4E4;
  --border-focus: #0749BD;
  --border-inert: #D3D3D3;
  --border-raised: #E4E4E4;
  --border-strong: #6E6E6E;
  --border-subtle: #E4E4E4;
  --brand-tint-border: #75C4F3;
  --brand-tint-content: #171717;
  --brand-tint-surface: #B2E1FF;
  --content-brand: #00359B;
  --content-code: #FFFFFF;
  --content-code-comment: #8A8A89;
  --content-code-function: #DDAA6F;
  --content-code-head: #EFEFEF;
  --content-code-keyword: #77BFE8;
  --content-code-number: #FF986C;
  --content-code-string: #8AC584;
  --content-disabled: #B4B4B4;
  --content-inverse: #FFFFFF;
  --content-inverse-secondary: #B4B4B4;
  --content-link: #00359B;
  --content-link-hover: #082358;
  --content-link-inverse: #80B5FF;
  --content-link-inverse-hover: #BBDAFF;
  --content-link-on-brand-solid: #FFFFFF;
  --content-on-brand-solid: #FFFFFF;
  --content-on-image: #FFFFFF;
  --content-primary: #171717;
  --content-secondary: #616161;
  --field-bg: #FFFFFF;
  --field-bg-disabled: #EFEFEF;
  --field-bg-hover: #FAFAFA;
  --field-border: #8B8B8B;
  --field-border-focus: #0749BD;
  --field-border-hover: #6E6E6E;
  --field-content: #171717;
  --field-placeholder: #6E6E6E;
  --glass-highlight: #FFFFFF;
  --glass-on-image-surface: #FFFFFF24;
  --glass-on-image-surface-active: #17171729;
  --glass-on-image-surface-hover: #FFFFFF33;
  --glass-surface: #FFFFFF8C;
  --glass-surface-active: #FFFFFFEB;
  --glass-surface-hover: #FFFFFFD6;
  --on-image-action-bg-active: #C6D9FB;
  --on-image-action-bg-hover: #DFEBFF;
  --on-image-action-fg: #171717;
  --on-image-action-fg-hover: #171717;
  --on-image-ink: #FFFFFF;
  --on-image-ink-secondary: #D3D3D3;
  --on-image-link: #FFFFFF;
  --on-image-link-hover: #FFFFFF;
  --on-image-wash-bg-active: #171717;
  --on-image-wash-bg-hover: #6E6E6E;
  --shadow-1: 0 1px 1px rgba(23,23,23,.05), 0 1px 3px rgba(23,23,23,.05);
  --shadow-2: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 4px 10px rgba(23,23,23,.05);
  --shadow-3: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.05);
  --shadow-4: 0 1px 2px rgba(23,23,23,.04), 0 3px 6px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.07);
  --shadow-5: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.06), 0 24px 48px rgba(23,23,23,.08);
  --shadow-6: 0 1px 2px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.08), 0 32px 64px rgba(23,23,23,.1);
  --shadow-overlay: 0 1px 2px rgba(23,23,23,.04), 0 3px 6px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.07);
  --shadow-raised: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 4px 10px rgba(23,23,23,.05);
  --status-danger-border: #F2BBB4;
  --status-danger-content: #830000;
  --status-danger-icon: #830000;
  --status-danger-on-solid: #FFFFFF;
  --status-danger-solid: #D73F39;
  --status-danger-surface: #FFEDEA;
  --status-info-border: #B2CFE1;
  --status-info-content: #00426B;
  --status-info-icon: #00426B;
  --status-info-on-solid: #FFFFFF;
  --status-info-solid: #007FB0;
  --status-info-surface: #E9F4FA;
  --status-success-border: #BAD3B6;
  --status-success-content: #004B00;
  --status-success-icon: #004B00;
  --status-success-on-solid: #FFFFFF;
  --status-success-solid: #3B8634;
  --status-success-surface: #ECF5EB;
  --status-warning-border: #DDC6AD;
  --status-warning-content: #653100;
  --status-warning-icon: #653100;
  --status-warning-on-solid: #FFFFFF;
  --status-warning-solid: #A76900;
  --status-warning-surface: #F8F0E8;
  --surface-active: #F5F5F5;
  --surface-brand-solid: #0245B9;
  --surface-brand-subtle: #EAF2FF;
  --surface-code: #171717;
  --surface-code-head: #616161;
  --surface-default: #FFFFFF;
  --surface-disabled: #EFEFEF;
  --surface-hover: #FAFAFA;
  --surface-image-scrim: #000000B8;
  --surface-inverse: #171717;
  --surface-inverse-sunken: #616161;
  --surface-overlay-scrim: #0000008C;
  --surface-page: #FFFFFF;
  --surface-raised: #FFFFFF;
  --surface-raised-active: #EFEFEF;
  --surface-raised-hover: #F5F5F5;
  --surface-subtle: #FAFAFA;
  --surface-sunken: #F5F5F5;
  --surface-tray: #F5F5F5;
  color-scheme: light;
}

@media (min-width: 672px) {
  :root {
    /* ---- composite type roles + page gutter: DESKTOP ---- */
    --type-billboard-sm-size: 3.5rem;
    --type-billboard-sm-lh: 1.06;
    --type-billboard-sm-tracking: -0.025em;
    --type-billboard-sm-weight: 600;
    --type-billboard-md-size: 4.5rem;
    --type-billboard-md-lh: 1.04;
    --type-billboard-md-tracking: -0.03em;
    --type-billboard-md-weight: 600;
    --type-billboard-lg-size: 6rem;
    --type-billboard-lg-lh: 1.02;
    --type-billboard-lg-tracking: -0.03em;
    --type-billboard-lg-weight: 600;
    --type-billboard-xl-size: 7.5rem;
    --type-billboard-xl-lh: 1.0;
    --type-billboard-xl-tracking: -0.035em;
    --type-billboard-xl-weight: 600;
    --type-hero-size: 3rem;
    --type-hero-lh: 1.08;
    --type-hero-tracking: -0.02em;
    --type-hero-weight: 600;
    --type-display-size: 2.25rem;
    --type-display-lh: 1.15;
    --type-display-tracking: -0.015em;
    --type-display-weight: 600;
    --type-h1-size: 1.75rem;
    --type-h1-lh: 1.22;
    --type-h1-tracking: -0.01em;
    --type-h1-weight: 600;
    --type-h2-size: 1.5rem;
    --type-h2-lh: 1.27;
    --type-h2-tracking: -0.005em;
    --type-h2-weight: 600;
    --type-h3-size: 1.25rem;
    --type-h3-lh: 1.33;
    --type-h3-tracking: 0em;
    --type-h3-weight: 600;
    --type-body-lg-size: 1.125rem;
    --type-body-lg-lh: 1.5;
    --type-body-lg-tracking: 0em;
    --type-body-lg-weight: 400;
    --type-body-size: 1rem;
    --type-body-lh: 1.55;
    --type-body-tracking: 0em;
    --type-body-weight: 400;
    --type-body-sm-size: 0.8125rem;
    --type-body-sm-lh: 1.6;
    --type-body-sm-tracking: 0em;
    --type-body-sm-weight: 400;
    --type-label-size: 0.875rem;
    --type-label-lh: 1.2;
    --type-label-tracking: 0em;
    --type-label-weight: 600;
    --type-eyebrow-size: 0.75rem;
    --type-eyebrow-lh: 1.2;
    --type-eyebrow-tracking: 0.08em;
    --type-eyebrow-weight: 700;
    --type-caption-size: 0.75rem;
    --type-caption-lh: 1.6;
    --type-caption-tracking: 0em;
    --type-caption-weight: 400;
    --type-code-size: 0.875rem;
    --type-code-lh: 1.5;
    --type-code-tracking: 0em;
    --type-code-weight: 400;
    --space-gutter: 1.5rem;
  }
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --accent1-border: #4E3300;
    --accent1-content: #F4DD8B;
    --accent1-on-solid: #171717;
    --accent1-solid: #FFD500;
    --accent1-surface: #1E0E00;
    --accent2-border: #681500;
    --accent2-content: #FF986C;
    --accent2-on-solid: #FFFFFF;
    --accent2-solid: #C74A00;
    --accent2-surface: #2C0000;
    --action-danger-bg: #D33B36;
    --action-danger-bg-active: #B7191C;
    --action-danger-bg-hover: #E74E46;
    --action-danger-border-hover: #FB6157;
    --action-danger-fg: #FFFFFF;
    --action-disabled-bg: #1A1A1A;
    --action-disabled-border: #242424;
    --action-disabled-fg: #3A3A3A;
    --action-neutral-bg-active: #0A0A0A;
    --action-neutral-bg-hover: #212121;
    --action-neutral-border-hover: #3A3A3A;
    --action-primary-bg: #2E6DE4;
    --action-primary-bg-active: #1454C9;
    --action-primary-bg-hover: #3E7FF7;
    --action-primary-border-hover: #4F91FF;
    --action-primary-fg: #FFFFFF;
    --action-secondary-bg: #121212;
    --action-secondary-bg-active: #000724;
    --action-secondary-bg-hover: #02266B;
    --action-secondary-border: #6E6E6E;
    --action-secondary-border-hover: #3B7BF3;
    --action-secondary-fg: #D4D4D4;
    --action-tertiary-bg: #00000000;
    --action-tertiary-bg-active: #000724;
    --action-tertiary-bg-hover: #02266B;
    --action-tertiary-border-hover: #3B7BF3;
    --action-tertiary-fg: #80B5FF;
    --border-brand: #3B7BF3;
    --border-control: #6E6E6E;
    --border-control-hover: #8A8A89;
    --border-decorative: #242424;
    --border-focus: #5799FF;
    --border-inert: #3A3A3A;
    --border-raised: #3A3A3A;
    --border-strong: #8A8A89;
    --border-subtle: #242424;
    --brand-tint-border: #75C4F3;
    --brand-tint-content: #171717;
    --brand-tint-surface: #B2E1FF;
    --content-brand: #80B5FF;
    --content-code: #D4D4D4;
    --content-code-comment: #8A8A89;
    --content-code-function: #DDAA6F;
    --content-code-head: #A3A3A3;
    --content-code-keyword: #77BFE8;
    --content-code-number: #FF986C;
    --content-code-string: #8AC584;
    --content-disabled: #3A3A3A;
    --content-inverse: #000000;
    --content-inverse-secondary: #3A3A3A;
    --content-link: #80B5FF;
    --content-link-hover: #BBDAFF;
    --content-link-inverse: #00359B;
    --content-link-inverse-hover: #082358;
    --content-link-on-brand-solid: #FFFFFF;
    --content-on-brand-solid: #FFFFFF;
    --content-on-image: #FFFFFF;
    --content-primary: #D4D4D4;
    --content-secondary: #A3A3A3;
    --field-bg: #121212;
    --field-bg-disabled: #1A1A1A;
    --field-bg-hover: #1A1A1A;
    --field-border: #6E6E6E;
    --field-border-focus: #5799FF;
    --field-border-hover: #8A8A89;
    --field-content: #D4D4D4;
    --field-placeholder: #8A8A89;
    --glass-highlight: #FFFFFF;
    --glass-on-image-surface: #FFFFFF24;
    --glass-on-image-surface-active: #17171729;
    --glass-on-image-surface-hover: #FFFFFF33;
    --glass-surface: #212121C2;
    --glass-surface-active: #212121EB;
    --glass-surface-hover: #212121D6;
    --on-image-action-bg-active: #C6D9FB;
    --on-image-action-bg-hover: #DFEBFF;
    --on-image-action-fg: #171717;
    --on-image-action-fg-hover: #171717;
    --on-image-ink: #FFFFFF;
    --on-image-ink-secondary: #D3D3D3;
    --on-image-link: #FFFFFF;
    --on-image-link-hover: #FFFFFF;
    --on-image-wash-bg-active: #171717;
    --on-image-wash-bg-hover: #6E6E6E;
    --shadow-1: inset 0 1px 0 rgba(255,255,255,.03), 0 1px 1px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4);
    --shadow-2: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
    --shadow-3: inset 0 1px 0 rgba(255,255,255,.05), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 6px 12px rgba(0,0,0,.45), 0 12px 24px rgba(0,0,0,.4);
    --shadow-4: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
    --shadow-5: inset 0 1px 0 rgba(255,255,255,.07), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.5), 0 6px 12px rgba(0,0,0,.5), 0 12px 24px rgba(0,0,0,.5), 0 24px 48px rgba(0,0,0,.45);
    --shadow-6: inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.5), 0 32px 64px rgba(0,0,0,.5);
    --shadow-overlay: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
    --shadow-raised: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
    --status-danger-border: #6E0107;
    --status-danger-content: #FF978A;
    --status-danger-icon: #FF978A;
    --status-danger-on-solid: #FFFFFF;
    --status-danger-solid: #D33B36;
    --status-danger-surface: #2F0000;
    --status-info-border: #003D5D;
    --status-info-content: #77BFE8;
    --status-info-icon: #77BFE8;
    --status-info-on-solid: #FFFFFF;
    --status-info-solid: #007BAC;
    --status-info-surface: #001426;
    --status-success-border: #10440C;
    --status-success-content: #8AC584;
    --status-success-icon: #8AC584;
    --status-success-on-solid: #FFFFFF;
    --status-success-solid: #388331;
    --status-success-surface: #001800;
    --status-warning-border: #542D00;
    --status-warning-content: #DDAA6F;
    --status-warning-icon: #DDAA6F;
    --status-warning-on-solid: #FFFFFF;
    --status-warning-solid: #A46600;
    --status-warning-surface: #210A00;
    --surface-active: #212121;
    --surface-brand-solid: #2E6DE4;
    --surface-brand-subtle: #000A39;
    --surface-code: #0A0A0A;
    --surface-code-head: #1A1A1A;
    --surface-default: #121212;
    --surface-disabled: #1A1A1A;
    --surface-hover: #1A1A1A;
    --surface-image-scrim: #000000B8;
    --surface-inverse: #D4D4D4;
    --surface-inverse-sunken: #A3A3A3;
    --surface-overlay-scrim: #000000B8;
    --surface-page: #000000;
    --surface-raised: #212121;
    --surface-raised-active: #3A3A3A;
    --surface-raised-hover: #2E2E2E;
    --surface-subtle: #0A0A0A;
    --surface-sunken: #0A0A0A;
    --surface-tray: #121212;
    color-scheme: dark;
  }
}

[data-brand="sst"][data-theme="dark"] {
  --accent1-border: #4E3300;
  --accent1-content: #F4DD8B;
  --accent1-on-solid: #171717;
  --accent1-solid: #FFD500;
  --accent1-surface: #1E0E00;
  --accent2-border: #681500;
  --accent2-content: #FF986C;
  --accent2-on-solid: #FFFFFF;
  --accent2-solid: #C74A00;
  --accent2-surface: #2C0000;
  --action-danger-bg: #D33B36;
  --action-danger-bg-active: #B7191C;
  --action-danger-bg-hover: #E74E46;
  --action-danger-border-hover: #FB6157;
  --action-danger-fg: #FFFFFF;
  --action-disabled-bg: #1A1A1A;
  --action-disabled-border: #242424;
  --action-disabled-fg: #3A3A3A;
  --action-neutral-bg-active: #0A0A0A;
  --action-neutral-bg-hover: #212121;
  --action-neutral-border-hover: #3A3A3A;
  --action-primary-bg: #2E6DE4;
  --action-primary-bg-active: #1454C9;
  --action-primary-bg-hover: #3E7FF7;
  --action-primary-border-hover: #4F91FF;
  --action-primary-fg: #FFFFFF;
  --action-secondary-bg: #121212;
  --action-secondary-bg-active: #000724;
  --action-secondary-bg-hover: #02266B;
  --action-secondary-border: #6E6E6E;
  --action-secondary-border-hover: #3B7BF3;
  --action-secondary-fg: #D4D4D4;
  --action-tertiary-bg: #00000000;
  --action-tertiary-bg-active: #000724;
  --action-tertiary-bg-hover: #02266B;
  --action-tertiary-border-hover: #3B7BF3;
  --action-tertiary-fg: #80B5FF;
  --border-brand: #3B7BF3;
  --border-control: #6E6E6E;
  --border-control-hover: #8A8A89;
  --border-decorative: #242424;
  --border-focus: #5799FF;
  --border-inert: #3A3A3A;
  --border-raised: #3A3A3A;
  --border-strong: #8A8A89;
  --border-subtle: #242424;
  --brand-tint-border: #75C4F3;
  --brand-tint-content: #171717;
  --brand-tint-surface: #B2E1FF;
  --content-brand: #80B5FF;
  --content-code: #D4D4D4;
  --content-code-comment: #8A8A89;
  --content-code-function: #DDAA6F;
  --content-code-head: #A3A3A3;
  --content-code-keyword: #77BFE8;
  --content-code-number: #FF986C;
  --content-code-string: #8AC584;
  --content-disabled: #3A3A3A;
  --content-inverse: #000000;
  --content-inverse-secondary: #3A3A3A;
  --content-link: #80B5FF;
  --content-link-hover: #BBDAFF;
  --content-link-inverse: #00359B;
  --content-link-inverse-hover: #082358;
  --content-link-on-brand-solid: #FFFFFF;
  --content-on-brand-solid: #FFFFFF;
  --content-on-image: #FFFFFF;
  --content-primary: #D4D4D4;
  --content-secondary: #A3A3A3;
  --field-bg: #121212;
  --field-bg-disabled: #1A1A1A;
  --field-bg-hover: #1A1A1A;
  --field-border: #6E6E6E;
  --field-border-focus: #5799FF;
  --field-border-hover: #8A8A89;
  --field-content: #D4D4D4;
  --field-placeholder: #8A8A89;
  --glass-highlight: #FFFFFF;
  --glass-on-image-surface: #FFFFFF24;
  --glass-on-image-surface-active: #17171729;
  --glass-on-image-surface-hover: #FFFFFF33;
  --glass-surface: #212121C2;
  --glass-surface-active: #212121EB;
  --glass-surface-hover: #212121D6;
  --on-image-action-bg-active: #C6D9FB;
  --on-image-action-bg-hover: #DFEBFF;
  --on-image-action-fg: #171717;
  --on-image-action-fg-hover: #171717;
  --on-image-ink: #FFFFFF;
  --on-image-ink-secondary: #D3D3D3;
  --on-image-link: #FFFFFF;
  --on-image-link-hover: #FFFFFF;
  --on-image-wash-bg-active: #171717;
  --on-image-wash-bg-hover: #6E6E6E;
  --shadow-1: inset 0 1px 0 rgba(255,255,255,.03), 0 1px 1px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4);
  --shadow-2: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
  --shadow-3: inset 0 1px 0 rgba(255,255,255,.05), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 6px 12px rgba(0,0,0,.45), 0 12px 24px rgba(0,0,0,.4);
  --shadow-4: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
  --shadow-5: inset 0 1px 0 rgba(255,255,255,.07), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.5), 0 6px 12px rgba(0,0,0,.5), 0 12px 24px rgba(0,0,0,.5), 0 24px 48px rgba(0,0,0,.45);
  --shadow-6: inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.5), 0 32px 64px rgba(0,0,0,.5);
  --shadow-overlay: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
  --shadow-raised: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
  --status-danger-border: #6E0107;
  --status-danger-content: #FF978A;
  --status-danger-icon: #FF978A;
  --status-danger-on-solid: #FFFFFF;
  --status-danger-solid: #D33B36;
  --status-danger-surface: #2F0000;
  --status-info-border: #003D5D;
  --status-info-content: #77BFE8;
  --status-info-icon: #77BFE8;
  --status-info-on-solid: #FFFFFF;
  --status-info-solid: #007BAC;
  --status-info-surface: #001426;
  --status-success-border: #10440C;
  --status-success-content: #8AC584;
  --status-success-icon: #8AC584;
  --status-success-on-solid: #FFFFFF;
  --status-success-solid: #388331;
  --status-success-surface: #001800;
  --status-warning-border: #542D00;
  --status-warning-content: #DDAA6F;
  --status-warning-icon: #DDAA6F;
  --status-warning-on-solid: #FFFFFF;
  --status-warning-solid: #A46600;
  --status-warning-surface: #210A00;
  --surface-active: #212121;
  --surface-brand-solid: #2E6DE4;
  --surface-brand-subtle: #000A39;
  --surface-code: #0A0A0A;
  --surface-code-head: #1A1A1A;
  --surface-default: #121212;
  --surface-disabled: #1A1A1A;
  --surface-hover: #1A1A1A;
  --surface-image-scrim: #000000B8;
  --surface-inverse: #D4D4D4;
  --surface-inverse-sunken: #A3A3A3;
  --surface-overlay-scrim: #000000B8;
  --surface-page: #000000;
  --surface-raised: #212121;
  --surface-raised-active: #3A3A3A;
  --surface-raised-hover: #2E2E2E;
  --surface-subtle: #0A0A0A;
  --surface-sunken: #0A0A0A;
  --surface-tray: #121212;
  color-scheme: dark;
}

@media (prefers-color-scheme: dark) {
  [data-brand="sst"]:not([data-theme="light"]) {
    --accent1-border: #4E3300;
    --accent1-content: #F4DD8B;
    --accent1-on-solid: #171717;
    --accent1-solid: #FFD500;
    --accent1-surface: #1E0E00;
    --accent2-border: #681500;
    --accent2-content: #FF986C;
    --accent2-on-solid: #FFFFFF;
    --accent2-solid: #C74A00;
    --accent2-surface: #2C0000;
    --action-danger-bg: #D33B36;
    --action-danger-bg-active: #B7191C;
    --action-danger-bg-hover: #E74E46;
    --action-danger-border-hover: #FB6157;
    --action-danger-fg: #FFFFFF;
    --action-disabled-bg: #1A1A1A;
    --action-disabled-border: #242424;
    --action-disabled-fg: #3A3A3A;
    --action-neutral-bg-active: #0A0A0A;
    --action-neutral-bg-hover: #212121;
    --action-neutral-border-hover: #3A3A3A;
    --action-primary-bg: #2E6DE4;
    --action-primary-bg-active: #1454C9;
    --action-primary-bg-hover: #3E7FF7;
    --action-primary-border-hover: #4F91FF;
    --action-primary-fg: #FFFFFF;
    --action-secondary-bg: #121212;
    --action-secondary-bg-active: #000724;
    --action-secondary-bg-hover: #02266B;
    --action-secondary-border: #6E6E6E;
    --action-secondary-border-hover: #3B7BF3;
    --action-secondary-fg: #D4D4D4;
    --action-tertiary-bg: #00000000;
    --action-tertiary-bg-active: #000724;
    --action-tertiary-bg-hover: #02266B;
    --action-tertiary-border-hover: #3B7BF3;
    --action-tertiary-fg: #80B5FF;
    --border-brand: #3B7BF3;
    --border-control: #6E6E6E;
    --border-control-hover: #8A8A89;
    --border-decorative: #242424;
    --border-focus: #5799FF;
    --border-inert: #3A3A3A;
    --border-raised: #3A3A3A;
    --border-strong: #8A8A89;
    --border-subtle: #242424;
    --brand-tint-border: #75C4F3;
    --brand-tint-content: #171717;
    --brand-tint-surface: #B2E1FF;
    --content-brand: #80B5FF;
    --content-code: #D4D4D4;
    --content-code-comment: #8A8A89;
    --content-code-function: #DDAA6F;
    --content-code-head: #A3A3A3;
    --content-code-keyword: #77BFE8;
    --content-code-number: #FF986C;
    --content-code-string: #8AC584;
    --content-disabled: #3A3A3A;
    --content-inverse: #000000;
    --content-inverse-secondary: #3A3A3A;
    --content-link: #80B5FF;
    --content-link-hover: #BBDAFF;
    --content-link-inverse: #00359B;
    --content-link-inverse-hover: #082358;
    --content-link-on-brand-solid: #FFFFFF;
    --content-on-brand-solid: #FFFFFF;
    --content-on-image: #FFFFFF;
    --content-primary: #D4D4D4;
    --content-secondary: #A3A3A3;
    --field-bg: #121212;
    --field-bg-disabled: #1A1A1A;
    --field-bg-hover: #1A1A1A;
    --field-border: #6E6E6E;
    --field-border-focus: #5799FF;
    --field-border-hover: #8A8A89;
    --field-content: #D4D4D4;
    --field-placeholder: #8A8A89;
    --glass-highlight: #FFFFFF;
    --glass-on-image-surface: #FFFFFF24;
    --glass-on-image-surface-active: #17171729;
    --glass-on-image-surface-hover: #FFFFFF33;
    --glass-surface: #212121C2;
    --glass-surface-active: #212121EB;
    --glass-surface-hover: #212121D6;
    --on-image-action-bg-active: #C6D9FB;
    --on-image-action-bg-hover: #DFEBFF;
    --on-image-action-fg: #171717;
    --on-image-action-fg-hover: #171717;
    --on-image-ink: #FFFFFF;
    --on-image-ink-secondary: #D3D3D3;
    --on-image-link: #FFFFFF;
    --on-image-link-hover: #FFFFFF;
    --on-image-wash-bg-active: #171717;
    --on-image-wash-bg-hover: #6E6E6E;
    --shadow-1: inset 0 1px 0 rgba(255,255,255,.03), 0 1px 1px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4);
    --shadow-2: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
    --shadow-3: inset 0 1px 0 rgba(255,255,255,.05), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 6px 12px rgba(0,0,0,.45), 0 12px 24px rgba(0,0,0,.4);
    --shadow-4: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
    --shadow-5: inset 0 1px 0 rgba(255,255,255,.07), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.5), 0 6px 12px rgba(0,0,0,.5), 0 12px 24px rgba(0,0,0,.5), 0 24px 48px rgba(0,0,0,.45);
    --shadow-6: inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.5), 0 32px 64px rgba(0,0,0,.5);
    --shadow-overlay: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
    --shadow-raised: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
    --status-danger-border: #6E0107;
    --status-danger-content: #FF978A;
    --status-danger-icon: #FF978A;
    --status-danger-on-solid: #FFFFFF;
    --status-danger-solid: #D33B36;
    --status-danger-surface: #2F0000;
    --status-info-border: #003D5D;
    --status-info-content: #77BFE8;
    --status-info-icon: #77BFE8;
    --status-info-on-solid: #FFFFFF;
    --status-info-solid: #007BAC;
    --status-info-surface: #001426;
    --status-success-border: #10440C;
    --status-success-content: #8AC584;
    --status-success-icon: #8AC584;
    --status-success-on-solid: #FFFFFF;
    --status-success-solid: #388331;
    --status-success-surface: #001800;
    --status-warning-border: #542D00;
    --status-warning-content: #DDAA6F;
    --status-warning-icon: #DDAA6F;
    --status-warning-on-solid: #FFFFFF;
    --status-warning-solid: #A46600;
    --status-warning-surface: #210A00;
    --surface-active: #212121;
    --surface-brand-solid: #2E6DE4;
    --surface-brand-subtle: #000A39;
    --surface-code: #0A0A0A;
    --surface-code-head: #1A1A1A;
    --surface-default: #121212;
    --surface-disabled: #1A1A1A;
    --surface-hover: #1A1A1A;
    --surface-image-scrim: #000000B8;
    --surface-inverse: #D4D4D4;
    --surface-inverse-sunken: #A3A3A3;
    --surface-overlay-scrim: #000000B8;
    --surface-page: #000000;
    --surface-raised: #212121;
    --surface-raised-active: #3A3A3A;
    --surface-raised-hover: #2E2E2E;
    --surface-subtle: #0A0A0A;
    --surface-sunken: #0A0A0A;
    --surface-tray: #121212;
    color-scheme: dark;
  }
}

[data-brand="ssb"], [data-brand="ssb"][data-theme="light"] {
  --accent1-border: #FBDF76;
  --accent1-content: #554000;
  --accent1-on-solid: #171717;
  --accent1-solid: #FFD500;
  --accent1-surface: #FAF3DB;
  --accent2-border: #EDBFAC;
  --accent2-content: #7F0E00;
  --accent2-on-solid: #FFFFFF;
  --accent2-solid: #CC4E00;
  --accent2-surface: #FEEEE7;
  --action-danger-bg: #D73F39;
  --action-danger-bg-active: #BA1F20;
  --action-danger-bg-hover: #EB5249;
  --action-danger-border-hover: #FF655A;
  --action-danger-fg: #FFFFFF;
  --action-disabled-bg: #EFEFEF;
  --action-disabled-border: #E4E4E4;
  --action-disabled-fg: #B4B4B4;
  --action-neutral-bg-active: #EFEFEF;
  --action-neutral-bg-hover: #FFFFFF;
  --action-neutral-border-hover: #B4B4B4;
  --action-primary-bg: #068852;
  --action-primary-bg-active: #00703C;
  --action-primary-bg-hover: #289962;
  --action-primary-border-hover: #3EAB72;
  --action-primary-fg: #FFFFFF;
  --action-secondary-bg: #FFFFFF;
  --action-secondary-bg-active: #E0EFE5;
  --action-secondary-bg-hover: #F4FAF6;
  --action-secondary-border: #8B8B8B;
  --action-secondary-border-hover: #96C2A6;
  --action-secondary-fg: #171717;
  --action-tertiary-bg: #00000000;
  --action-tertiary-bg-active: #E0EFE5;
  --action-tertiary-bg-hover: #F4FAF6;
  --action-tertiary-border-hover: #96C2A6;
  --action-tertiary-fg: #004A1E;
  --border-brand: #1D925B;
  --border-control: #8B8B8B;
  --border-control-hover: #6E6E6E;
  --border-decorative: #E4E4E4;
  --border-focus: #006936;
  --border-inert: #D3D3D3;
  --border-raised: #E4E4E4;
  --border-strong: #6E6E6E;
  --border-subtle: #E4E4E4;
  --brand-tint-border: #BED9C9;
  --brand-tint-content: #171717;
  --brand-tint-surface: #E6F7ED;
  --content-brand: #004A1E;
  --content-code: #FFFFFF;
  --content-code-comment: #8A8A89;
  --content-code-function: #DDAA6F;
  --content-code-head: #EFEFEF;
  --content-code-keyword: #77BFE8;
  --content-code-number: #FF986C;
  --content-code-string: #8AC584;
  --content-disabled: #B4B4B4;
  --content-inverse: #FFFFFF;
  --content-inverse-secondary: #B4B4B4;
  --content-link: #004A1E;
  --content-link-hover: #002E17;
  --content-link-inverse: #7BC99A;
  --content-link-inverse-hover: #BFE8CE;
  --content-link-on-brand-solid: #FFFFFF;
  --content-on-brand-solid: #FFFFFF;
  --content-on-image: #FFFFFF;
  --content-primary: #171717;
  --content-secondary: #616161;
  --field-bg: #FFFFFF;
  --field-bg-disabled: #EFEFEF;
  --field-bg-hover: #FAFAFA;
  --field-border: #8B8B8B;
  --field-border-focus: #006936;
  --field-border-hover: #6E6E6E;
  --field-content: #171717;
  --field-placeholder: #6E6E6E;
  --glass-highlight: #FFFFFF;
  --glass-on-image-surface: #FFFFFF24;
  --glass-on-image-surface-active: #17171729;
  --glass-on-image-surface-hover: #FFFFFF33;
  --glass-surface: #FFFFFF8C;
  --glass-surface-active: #FFFFFFEB;
  --glass-surface-hover: #FFFFFFD6;
  --on-image-action-bg-active: #C7DFCF;
  --on-image-action-bg-hover: #E0EFE5;
  --on-image-action-fg: #171717;
  --on-image-action-fg-hover: #171717;
  --on-image-ink: #FFFFFF;
  --on-image-ink-secondary: #D3D3D3;
  --on-image-link: #FFFFFF;
  --on-image-link-hover: #FFFFFF;
  --on-image-wash-bg-active: #171717;
  --on-image-wash-bg-hover: #6E6E6E;
  --shadow-1: 0 1px 1px rgba(23,23,23,.05), 0 1px 3px rgba(23,23,23,.05);
  --shadow-2: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 4px 10px rgba(23,23,23,.05);
  --shadow-3: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.05);
  --shadow-4: 0 1px 2px rgba(23,23,23,.04), 0 3px 6px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.07);
  --shadow-5: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.06), 0 24px 48px rgba(23,23,23,.08);
  --shadow-6: 0 1px 2px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.08), 0 32px 64px rgba(23,23,23,.1);
  --shadow-overlay: 0 1px 2px rgba(23,23,23,.04), 0 3px 6px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.07);
  --shadow-raised: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 4px 10px rgba(23,23,23,.05);
  --status-danger-border: #F2BBB4;
  --status-danger-content: #830000;
  --status-danger-icon: #830000;
  --status-danger-on-solid: #FFFFFF;
  --status-danger-solid: #D73F39;
  --status-danger-surface: #FFEDEA;
  --status-info-border: #B2CFE1;
  --status-info-content: #00426B;
  --status-info-icon: #00426B;
  --status-info-on-solid: #FFFFFF;
  --status-info-solid: #007FB0;
  --status-info-surface: #E9F4FA;
  --status-success-border: #BAD3B6;
  --status-success-content: #004B00;
  --status-success-icon: #004B00;
  --status-success-on-solid: #FFFFFF;
  --status-success-solid: #3B8634;
  --status-success-surface: #ECF5EB;
  --status-warning-border: #DDC6AD;
  --status-warning-content: #653100;
  --status-warning-icon: #653100;
  --status-warning-on-solid: #FFFFFF;
  --status-warning-solid: #A76900;
  --status-warning-surface: #F8F0E8;
  --surface-active: #F5F5F5;
  --surface-brand-solid: #068852;
  --surface-brand-subtle: #EAF5EE;
  --surface-code: #171717;
  --surface-code-head: #616161;
  --surface-default: #FFFFFF;
  --surface-disabled: #EFEFEF;
  --surface-hover: #FAFAFA;
  --surface-image-scrim: #000000B8;
  --surface-inverse: #171717;
  --surface-inverse-sunken: #616161;
  --surface-overlay-scrim: #0000008C;
  --surface-page: #FFFFFF;
  --surface-raised: #FFFFFF;
  --surface-raised-active: #EFEFEF;
  --surface-raised-hover: #F5F5F5;
  --surface-subtle: #FAFAFA;
  --surface-sunken: #F5F5F5;
  --surface-tray: #F5F5F5;
  color-scheme: light;
}

[data-brand="ssb"][data-theme="dark"] {
  --accent1-border: #4E3300;
  --accent1-content: #F4DD8B;
  --accent1-on-solid: #171717;
  --accent1-solid: #FFD500;
  --accent1-surface: #1E0E00;
  --accent2-border: #681500;
  --accent2-content: #FF986C;
  --accent2-on-solid: #FFFFFF;
  --accent2-solid: #C74A00;
  --accent2-surface: #2C0000;
  --action-danger-bg: #D33B36;
  --action-danger-bg-active: #B7191C;
  --action-danger-bg-hover: #E74E46;
  --action-danger-border-hover: #FB6157;
  --action-danger-fg: #FFFFFF;
  --action-disabled-bg: #1A1A1A;
  --action-disabled-border: #242424;
  --action-disabled-fg: #3A3A3A;
  --action-neutral-bg-active: #0A0A0A;
  --action-neutral-bg-hover: #212121;
  --action-neutral-border-hover: #3A3A3A;
  --action-primary-bg: #00844E;
  --action-primary-bg-active: #006C38;
  --action-primary-bg-hover: #22955E;
  --action-primary-border-hover: #3AA66E;
  --action-primary-fg: #FFFFFF;
  --action-secondary-bg: #121212;
  --action-secondary-bg-active: #000F04;
  --action-secondary-bg-hover: #00391A;
  --action-secondary-border: #6E6E6E;
  --action-secondary-border-hover: #44AF76;
  --action-secondary-fg: #D4D4D4;
  --action-tertiary-bg: #00000000;
  --action-tertiary-bg-active: #000F04;
  --action-tertiary-bg-hover: #00391A;
  --action-tertiary-border-hover: #44AF76;
  --action-tertiary-fg: #7BC99A;
  --border-brand: #44AF76;
  --border-control: #6E6E6E;
  --border-control-hover: #8A8A89;
  --border-decorative: #242424;
  --border-focus: #4CB67D;
  --border-inert: #3A3A3A;
  --border-raised: #3A3A3A;
  --border-strong: #8A8A89;
  --border-subtle: #242424;
  --brand-tint-border: #BED9C9;
  --brand-tint-content: #171717;
  --brand-tint-surface: #E6F7ED;
  --content-brand: #7BC99A;
  --content-code: #D4D4D4;
  --content-code-comment: #8A8A89;
  --content-code-function: #DDAA6F;
  --content-code-head: #A3A3A3;
  --content-code-keyword: #77BFE8;
  --content-code-number: #FF986C;
  --content-code-string: #8AC584;
  --content-disabled: #3A3A3A;
  --content-inverse: #000000;
  --content-inverse-secondary: #3A3A3A;
  --content-link: #7BC99A;
  --content-link-hover: #BFE8CE;
  --content-link-inverse: #004A1E;
  --content-link-inverse-hover: #002E17;
  --content-link-on-brand-solid: #FFFFFF;
  --content-on-brand-solid: #FFFFFF;
  --content-on-image: #FFFFFF;
  --content-primary: #D4D4D4;
  --content-secondary: #A3A3A3;
  --field-bg: #121212;
  --field-bg-disabled: #1A1A1A;
  --field-bg-hover: #1A1A1A;
  --field-border: #6E6E6E;
  --field-border-focus: #4CB67D;
  --field-border-hover: #8A8A89;
  --field-content: #D4D4D4;
  --field-placeholder: #8A8A89;
  --glass-highlight: #FFFFFF;
  --glass-on-image-surface: #FFFFFF24;
  --glass-on-image-surface-active: #17171729;
  --glass-on-image-surface-hover: #FFFFFF33;
  --glass-surface: #212121C2;
  --glass-surface-active: #212121EB;
  --glass-surface-hover: #212121D6;
  --on-image-action-bg-active: #C7DFCF;
  --on-image-action-bg-hover: #E0EFE5;
  --on-image-action-fg: #171717;
  --on-image-action-fg-hover: #171717;
  --on-image-ink: #FFFFFF;
  --on-image-ink-secondary: #D3D3D3;
  --on-image-link: #FFFFFF;
  --on-image-link-hover: #FFFFFF;
  --on-image-wash-bg-active: #171717;
  --on-image-wash-bg-hover: #6E6E6E;
  --shadow-1: inset 0 1px 0 rgba(255,255,255,.03), 0 1px 1px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4);
  --shadow-2: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
  --shadow-3: inset 0 1px 0 rgba(255,255,255,.05), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 6px 12px rgba(0,0,0,.45), 0 12px 24px rgba(0,0,0,.4);
  --shadow-4: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
  --shadow-5: inset 0 1px 0 rgba(255,255,255,.07), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.5), 0 6px 12px rgba(0,0,0,.5), 0 12px 24px rgba(0,0,0,.5), 0 24px 48px rgba(0,0,0,.45);
  --shadow-6: inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.5), 0 32px 64px rgba(0,0,0,.5);
  --shadow-overlay: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
  --shadow-raised: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
  --status-danger-border: #6E0107;
  --status-danger-content: #FF978A;
  --status-danger-icon: #FF978A;
  --status-danger-on-solid: #FFFFFF;
  --status-danger-solid: #D33B36;
  --status-danger-surface: #2F0000;
  --status-info-border: #003D5D;
  --status-info-content: #77BFE8;
  --status-info-icon: #77BFE8;
  --status-info-on-solid: #FFFFFF;
  --status-info-solid: #007BAC;
  --status-info-surface: #001426;
  --status-success-border: #10440C;
  --status-success-content: #8AC584;
  --status-success-icon: #8AC584;
  --status-success-on-solid: #FFFFFF;
  --status-success-solid: #388331;
  --status-success-surface: #001800;
  --status-warning-border: #542D00;
  --status-warning-content: #DDAA6F;
  --status-warning-icon: #DDAA6F;
  --status-warning-on-solid: #FFFFFF;
  --status-warning-solid: #A46600;
  --status-warning-surface: #210A00;
  --surface-active: #212121;
  --surface-brand-solid: #00844E;
  --surface-brand-subtle: #001905;
  --surface-code: #0A0A0A;
  --surface-code-head: #1A1A1A;
  --surface-default: #121212;
  --surface-disabled: #1A1A1A;
  --surface-hover: #1A1A1A;
  --surface-image-scrim: #000000B8;
  --surface-inverse: #D4D4D4;
  --surface-inverse-sunken: #A3A3A3;
  --surface-overlay-scrim: #000000B8;
  --surface-page: #000000;
  --surface-raised: #212121;
  --surface-raised-active: #3A3A3A;
  --surface-raised-hover: #2E2E2E;
  --surface-subtle: #0A0A0A;
  --surface-sunken: #0A0A0A;
  --surface-tray: #121212;
  color-scheme: dark;
}

@media (prefers-color-scheme: dark) {
  [data-brand="ssb"]:not([data-theme="light"]) {
    --accent1-border: #4E3300;
    --accent1-content: #F4DD8B;
    --accent1-on-solid: #171717;
    --accent1-solid: #FFD500;
    --accent1-surface: #1E0E00;
    --accent2-border: #681500;
    --accent2-content: #FF986C;
    --accent2-on-solid: #FFFFFF;
    --accent2-solid: #C74A00;
    --accent2-surface: #2C0000;
    --action-danger-bg: #D33B36;
    --action-danger-bg-active: #B7191C;
    --action-danger-bg-hover: #E74E46;
    --action-danger-border-hover: #FB6157;
    --action-danger-fg: #FFFFFF;
    --action-disabled-bg: #1A1A1A;
    --action-disabled-border: #242424;
    --action-disabled-fg: #3A3A3A;
    --action-neutral-bg-active: #0A0A0A;
    --action-neutral-bg-hover: #212121;
    --action-neutral-border-hover: #3A3A3A;
    --action-primary-bg: #00844E;
    --action-primary-bg-active: #006C38;
    --action-primary-bg-hover: #22955E;
    --action-primary-border-hover: #3AA66E;
    --action-primary-fg: #FFFFFF;
    --action-secondary-bg: #121212;
    --action-secondary-bg-active: #000F04;
    --action-secondary-bg-hover: #00391A;
    --action-secondary-border: #6E6E6E;
    --action-secondary-border-hover: #44AF76;
    --action-secondary-fg: #D4D4D4;
    --action-tertiary-bg: #00000000;
    --action-tertiary-bg-active: #000F04;
    --action-tertiary-bg-hover: #00391A;
    --action-tertiary-border-hover: #44AF76;
    --action-tertiary-fg: #7BC99A;
    --border-brand: #44AF76;
    --border-control: #6E6E6E;
    --border-control-hover: #8A8A89;
    --border-decorative: #242424;
    --border-focus: #4CB67D;
    --border-inert: #3A3A3A;
    --border-raised: #3A3A3A;
    --border-strong: #8A8A89;
    --border-subtle: #242424;
    --brand-tint-border: #BED9C9;
    --brand-tint-content: #171717;
    --brand-tint-surface: #E6F7ED;
    --content-brand: #7BC99A;
    --content-code: #D4D4D4;
    --content-code-comment: #8A8A89;
    --content-code-function: #DDAA6F;
    --content-code-head: #A3A3A3;
    --content-code-keyword: #77BFE8;
    --content-code-number: #FF986C;
    --content-code-string: #8AC584;
    --content-disabled: #3A3A3A;
    --content-inverse: #000000;
    --content-inverse-secondary: #3A3A3A;
    --content-link: #7BC99A;
    --content-link-hover: #BFE8CE;
    --content-link-inverse: #004A1E;
    --content-link-inverse-hover: #002E17;
    --content-link-on-brand-solid: #FFFFFF;
    --content-on-brand-solid: #FFFFFF;
    --content-on-image: #FFFFFF;
    --content-primary: #D4D4D4;
    --content-secondary: #A3A3A3;
    --field-bg: #121212;
    --field-bg-disabled: #1A1A1A;
    --field-bg-hover: #1A1A1A;
    --field-border: #6E6E6E;
    --field-border-focus: #4CB67D;
    --field-border-hover: #8A8A89;
    --field-content: #D4D4D4;
    --field-placeholder: #8A8A89;
    --glass-highlight: #FFFFFF;
    --glass-on-image-surface: #FFFFFF24;
    --glass-on-image-surface-active: #17171729;
    --glass-on-image-surface-hover: #FFFFFF33;
    --glass-surface: #212121C2;
    --glass-surface-active: #212121EB;
    --glass-surface-hover: #212121D6;
    --on-image-action-bg-active: #C7DFCF;
    --on-image-action-bg-hover: #E0EFE5;
    --on-image-action-fg: #171717;
    --on-image-action-fg-hover: #171717;
    --on-image-ink: #FFFFFF;
    --on-image-ink-secondary: #D3D3D3;
    --on-image-link: #FFFFFF;
    --on-image-link-hover: #FFFFFF;
    --on-image-wash-bg-active: #171717;
    --on-image-wash-bg-hover: #6E6E6E;
    --shadow-1: inset 0 1px 0 rgba(255,255,255,.03), 0 1px 1px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4);
    --shadow-2: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
    --shadow-3: inset 0 1px 0 rgba(255,255,255,.05), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 6px 12px rgba(0,0,0,.45), 0 12px 24px rgba(0,0,0,.4);
    --shadow-4: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
    --shadow-5: inset 0 1px 0 rgba(255,255,255,.07), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.5), 0 6px 12px rgba(0,0,0,.5), 0 12px 24px rgba(0,0,0,.5), 0 24px 48px rgba(0,0,0,.45);
    --shadow-6: inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.5), 0 32px 64px rgba(0,0,0,.5);
    --shadow-overlay: inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45);
    --shadow-raised: inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45);
    --status-danger-border: #6E0107;
    --status-danger-content: #FF978A;
    --status-danger-icon: #FF978A;
    --status-danger-on-solid: #FFFFFF;
    --status-danger-solid: #D33B36;
    --status-danger-surface: #2F0000;
    --status-info-border: #003D5D;
    --status-info-content: #77BFE8;
    --status-info-icon: #77BFE8;
    --status-info-on-solid: #FFFFFF;
    --status-info-solid: #007BAC;
    --status-info-surface: #001426;
    --status-success-border: #10440C;
    --status-success-content: #8AC584;
    --status-success-icon: #8AC584;
    --status-success-on-solid: #FFFFFF;
    --status-success-solid: #388331;
    --status-success-surface: #001800;
    --status-warning-border: #542D00;
    --status-warning-content: #DDAA6F;
    --status-warning-icon: #DDAA6F;
    --status-warning-on-solid: #FFFFFF;
    --status-warning-solid: #A46600;
    --status-warning-surface: #210A00;
    --surface-active: #212121;
    --surface-brand-solid: #00844E;
    --surface-brand-subtle: #001905;
    --surface-code: #0A0A0A;
    --surface-code-head: #1A1A1A;
    --surface-default: #121212;
    --surface-disabled: #1A1A1A;
    --surface-hover: #1A1A1A;
    --surface-image-scrim: #000000B8;
    --surface-inverse: #D4D4D4;
    --surface-inverse-sunken: #A3A3A3;
    --surface-overlay-scrim: #000000B8;
    --surface-page: #000000;
    --surface-raised: #212121;
    --surface-raised-active: #3A3A3A;
    --surface-raised-hover: #2E2E2E;
    --surface-subtle: #0A0A0A;
    --surface-sunken: #0A0A0A;
    --surface-tray: #121212;
    color-scheme: dark;
  }
}

[data-theme="light"] {
  --accent1-border: #FBDF76;
  --accent1-content: #554000;
  --accent1-on-solid: #171717;
  --accent1-solid: #FFD500;
  --accent1-surface: #FAF3DB;
  --accent2-border: #EDBFAC;
  --accent2-content: #7F0E00;
  --accent2-on-solid: #FFFFFF;
  --accent2-solid: #CC4E00;
  --accent2-surface: #FEEEE7;
  --action-danger-bg: #D73F39;
  --action-danger-bg-active: #BA1F20;
  --action-danger-bg-hover: #EB5249;
  --action-danger-border-hover: #FF655A;
  --action-danger-fg: #FFFFFF;
  --action-disabled-bg: #EFEFEF;
  --action-disabled-border: #E4E4E4;
  --action-disabled-fg: #B4B4B4;
  --action-neutral-bg-active: #EFEFEF;
  --action-neutral-bg-hover: #FFFFFF;
  --action-neutral-border-hover: #B4B4B4;
  --action-primary-bg: #0245B9;
  --action-primary-bg-active: #002A9E;
  --action-primary-bg-hover: #1757CC;
  --action-primary-border-hover: #2968DE;
  --action-primary-fg: #FFFFFF;
  --action-secondary-bg: #FFFFFF;
  --action-secondary-bg-active: #DFEBFF;
  --action-secondary-bg-hover: #F4F9FF;
  --action-secondary-border: #8B8B8B;
  --action-secondary-border-hover: #96B7F0;
  --action-secondary-fg: #171717;
  --action-tertiary-bg: #00000000;
  --action-tertiary-bg-active: #DFEBFF;
  --action-tertiary-bg-hover: #F4F9FF;
  --action-tertiary-border-hover: #96B7F0;
  --action-tertiary-fg: #00359B;
  --border-brand: #0245B9;
  --border-control: #8B8B8B;
  --border-control-hover: #6E6E6E;
  --border-decorative: #E4E4E4;
  --border-focus: #0749BD;
  --border-inert: #D3D3D3;
  --border-raised: #E4E4E4;
  --border-strong: #6E6E6E;
  --border-subtle: #E4E4E4;
  --brand-tint-border: #75C4F3;
  --brand-tint-content: #171717;
  --brand-tint-surface: #B2E1FF;
  --content-brand: #00359B;
  --content-code: #FFFFFF;
  --content-code-comment: #8A8A89;
  --content-code-function: #DDAA6F;
  --content-code-head: #EFEFEF;
  --content-code-keyword: #77BFE8;
  --content-code-number: #FF986C;
  --content-code-string: #8AC584;
  --content-disabled: #B4B4B4;
  --content-inverse: #FFFFFF;
  --content-inverse-secondary: #B4B4B4;
  --content-link: #00359B;
  --content-link-hover: #082358;
  --content-link-inverse: #80B5FF;
  --content-link-inverse-hover: #BBDAFF;
  --content-link-on-brand-solid: #FFFFFF;
  --content-on-brand-solid: #FFFFFF;
  --content-on-image: #FFFFFF;
  --content-primary: #171717;
  --content-secondary: #616161;
  --field-bg: #FFFFFF;
  --field-bg-disabled: #EFEFEF;
  --field-bg-hover: #FAFAFA;
  --field-border: #8B8B8B;
  --field-border-focus: #0749BD;
  --field-border-hover: #6E6E6E;
  --field-content: #171717;
  --field-placeholder: #6E6E6E;
  --glass-highlight: #FFFFFF;
  --glass-on-image-surface: #FFFFFF24;
  --glass-on-image-surface-active: #17171729;
  --glass-on-image-surface-hover: #FFFFFF33;
  --glass-surface: #FFFFFF8C;
  --glass-surface-active: #FFFFFFEB;
  --glass-surface-hover: #FFFFFFD6;
  --on-image-action-bg-active: #C6D9FB;
  --on-image-action-bg-hover: #DFEBFF;
  --on-image-action-fg: #171717;
  --on-image-action-fg-hover: #171717;
  --on-image-ink: #FFFFFF;
  --on-image-ink-secondary: #D3D3D3;
  --on-image-link: #FFFFFF;
  --on-image-link-hover: #FFFFFF;
  --on-image-wash-bg-active: #171717;
  --on-image-wash-bg-hover: #6E6E6E;
  --shadow-1: 0 1px 1px rgba(23,23,23,.05), 0 1px 3px rgba(23,23,23,.05);
  --shadow-2: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 4px 10px rgba(23,23,23,.05);
  --shadow-3: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.05);
  --shadow-4: 0 1px 2px rgba(23,23,23,.04), 0 3px 6px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.07);
  --shadow-5: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.06), 0 24px 48px rgba(23,23,23,.08);
  --shadow-6: 0 1px 2px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.08), 0 32px 64px rgba(23,23,23,.1);
  --shadow-overlay: 0 1px 2px rgba(23,23,23,.04), 0 3px 6px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.07);
  --shadow-raised: 0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 4px 10px rgba(23,23,23,.05);
  --status-danger-border: #F2BBB4;
  --status-danger-content: #830000;
  --status-danger-icon: #830000;
  --status-danger-on-solid: #FFFFFF;
  --status-danger-solid: #D73F39;
  --status-danger-surface: #FFEDEA;
  --status-info-border: #B2CFE1;
  --status-info-content: #00426B;
  --status-info-icon: #00426B;
  --status-info-on-solid: #FFFFFF;
  --status-info-solid: #007FB0;
  --status-info-surface: #E9F4FA;
  --status-success-border: #BAD3B6;
  --status-success-content: #004B00;
  --status-success-icon: #004B00;
  --status-success-on-solid: #FFFFFF;
  --status-success-solid: #3B8634;
  --status-success-surface: #ECF5EB;
  --status-warning-border: #DDC6AD;
  --status-warning-content: #653100;
  --status-warning-icon: #653100;
  --status-warning-on-solid: #FFFFFF;
  --status-warning-solid: #A76900;
  --status-warning-surface: #F8F0E8;
  --surface-active: #F5F5F5;
  --surface-brand-solid: #0245B9;
  --surface-brand-subtle: #EAF2FF;
  --surface-code: #171717;
  --surface-code-head: #616161;
  --surface-default: #FFFFFF;
  --surface-disabled: #EFEFEF;
  --surface-hover: #FAFAFA;
  --surface-image-scrim: #000000B8;
  --surface-inverse: #171717;
  --surface-inverse-sunken: #616161;
  --surface-overlay-scrim: #0000008C;
  --surface-page: #FFFFFF;
  --surface-raised: #FFFFFF;
  --surface-raised-active: #EFEFEF;
  --surface-raised-hover: #F5F5F5;
  --surface-subtle: #FAFAFA;
  --surface-sunken: #F5F5F5;
  --surface-tray: #F5F5F5;
  color-scheme: light;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-fast: 1ms;
    --motion-duration-instant: 1ms;
    --motion-duration-normal: 1ms;
    --motion-duration-slow: 1ms;
    --motion-duration-slower: 1ms;
    --motion-duration-slowest: 1ms;
    --motion-stagger-base: 0ms;
    --motion-stagger-tight: 0ms;
    --motion-stagger-wipe: 0ms;
  }
}
`,me=`CONTRAST AUDIT - WCAG 2.2 AA
Every semantic pairing, in every theme. 4.5:1 text, 3:1 UI boundaries.

========================================================================================
  SST  /  LIGHT
========================================================================================
  PASS   17.93:1  (min 4.5)  body text on the page                      content.primary on surface.page
  PASS   17.93:1  (min 4.5)  body text on a card                        content.primary on surface.default
  PASS   17.18:1  (min 4.5)  body text on a subtle region               content.primary on surface.subtle
  PASS   16.44:1  (min 4.5)  body text on the tray behind a raised control content.primary on surface.tray
  PASS    5.68:1  (min 4.5)  secondary text on the tray                 content.secondary on surface.tray
  PASS    6.19:1  (min 4.5)  secondary text on the page                 content.secondary on surface.page
  PASS    6.19:1  (min 4.5)  secondary text on a card                   content.secondary on surface.default
  PASS   10.59:1  (min 4.5)  link on the page                           content.link on surface.page
  PASS   10.59:1  (min 4.5)  link on a card                             content.link on surface.default
  PASS   10.59:1  (min 4.5)  brand text on the page                     content.brand on surface.page
  PASS   17.93:1  (min 4.5)  text on an inverted block                  content.inverse on surface.inverse
  PASS    8.65:1  (min 4.5)  secondary text on an inverted block        content.inverseSecondary on surface.inverse
  PASS    8.51:1  (min 4.5)  link on an inverted block                  content.linkInverse on surface.inverse
  PASS   12.45:1  (min 4.5)  link on an inverted block, hovered         content.linkInverseHover on surface.inverse
  PASS    6.19:1  (min 4.5)  text in a code chip on an inverted block   content.inverse on surface.inverseSunken
  PASS   17.93:1  (min 4.5)  code in a code block                       content.code on surface.code
  PASS    8.88:1  (min 4.5)  a keyword in a code block                  content.codeKeyword on surface.code
  PASS    8.58:1  (min 4.5)  a function name in a code block            content.codeFunction on surface.code
  PASS    8.88:1  (min 4.5)  a string literal in a code block           content.codeString on surface.code
  PASS    8.50:1  (min 4.5)  a numeric literal in a code block          content.codeNumber on surface.code
  PASS    5.19:1  (min 4.5)  a comment in a code block                  content.codeComment on surface.code
  PASS    5.39:1  (min 4.5)  the filename above a code block            content.codeHead on surface.codeHead
  PASS    9.29:1  (min 4.5)  text on a photo, worst-case backdrop       content.onImage on surface.imageScrim
  PASS    8.22:1  (min 4.5)  text on the brand fill                     content.onBrandSolid on surface.brandSolid
  PASS    8.22:1  (min 4.5)  link on the brand fill                     content.linkOnBrandSolid on surface.brandSolid
  PASS    8.22:1  (min 4.5)  primary button label                       action.primary.fg on action.primary.bg
  PASS    6.42:1  (min 4.5)  primary button label, hovered              action.primary.fg on action.primary.bgHover
  PASS   11.51:1  (min 4.5)  primary button label, pressed              action.primary.fg on action.primary.bgActive
  PASS   17.93:1  (min 4.5)  secondary button label                     action.secondary.fg on action.secondary.bg
  PASS   16.94:1  (min 4.5)  secondary button label, hovered            action.secondary.fg on action.secondary.bgHover
  PASS   14.91:1  (min 4.5)  secondary button label, pressed            action.secondary.fg on action.secondary.bgActive
  PASS   10.59:1  (min 4.5)  ghost button label                         action.tertiary.fg on surface.page
  PASS   10.01:1  (min 4.5)  ghost button label, hovered                action.tertiary.fg on action.tertiary.bgHover
  PASS    8.81:1  (min 4.5)  ghost button label, pressed                action.tertiary.fg on action.tertiary.bgActive
  PASS    4.51:1  (min 4.5)  destructive button label                   action.danger.fg on action.danger.bg
  EXCP    3.60:1  (min 4.5)  destructive button label, hovered          action.danger.fg on action.danger.bgHover  [declared, 2026-09-23]
  PASS    6.35:1  (min 4.5)  destructive button label, pressed          action.danger.fg on action.danger.bgActive
  PASS   17.93:1  (min 4.5)  neutral button label, hovered              content.primary on action.neutral.bgHover
  PASS   15.59:1  (min 4.5)  neutral button label, pressed              content.primary on action.neutral.bgActive
  PASS   17.93:1  (min 4.5)  typed text in an input                     field.content on field.bg
  PASS    5.10:1  (min 4.5)  placeholder text                           field.placeholder on field.bg
  PASS    8.92:1  (min 4.5)  text on the yellow tint                    accent1.content on accent1.surface
  PASS   12.61:1  (min 4.5)  label on the bright yellow fill            accent1.onSolid on accent1.solid
  PASS   12.90:1  (min 4.5)  text on the supplied brand wash            brandTint.content on brandTint.surface
  PASS    4.51:1  (min 4.5)  label on a solid orange fill               accent2.onSolid on accent2.solid
  PASS    9.46:1  (min 4.5)  orange text on an orange tint              accent2.content on accent2.surface
  PASS    3.41:1  (min 3.0)  input border against the page  [1.4.11]    border.control on surface.page
  PASS    3.41:1  (min 3.0)  input border against a card    [1.4.11]    border.control on surface.default
  PASS    3.41:1  (min 3.0)  input border against its fill  [1.4.11]    field.border on field.bg
  PASS    3.41:1  (min 3.0)  outline button edge        [1.4.11]        action.secondary.border on surface.page
  PASS    7.79:1  (min 3.0)  focus ring against the page   [1.4.11]     border.focus on surface.page
  PASS    7.79:1  (min 3.0)  focus ring against a card     [1.4.11]     border.focus on surface.default
  PASS    8.22:1  (min 3.0)  brand edge (selection) vs the page [1.4.11] border.brand on surface.page
  PASS    8.22:1  (min 3.0)  brand edge (selection) vs a card   [1.4.11] border.brand on surface.default
  PASS    8.22:1  (min 3.0)  brand edge (selection) vs raised   [1.4.11] border.brand on surface.raised
  PASS    8.22:1  (min 3.0)  primary button vs the page    [1.4.11]     action.primary.bg on surface.page
  PASS   11.51:1  (min 3.0)  primary pressed vs the page   [1.4.11]     action.primary.bgActive on surface.page
  PASS    4.51:1  (min 3.0)  danger button vs the page     [1.4.11]     action.danger.bg on surface.page
  PASS    6.35:1  (min 3.0)  danger pressed vs the page    [1.4.11]     action.danger.bgActive on surface.page
  PASS    9.29:1  (min 4.5)  onImage: text on the fill                  onImage.ink on surface.imageScrim
  PASS    6.21:1  (min 4.5)  onImage: secondary text on the fill        onImage.inkSecondary on surface.imageScrim
  PASS    9.29:1  (min 4.5)  onImage: link on the fill                  onImage.link on surface.imageScrim
  PASS    9.29:1  (min 4.5)  onImage: link on the fill, hovered         onImage.linkHover on surface.imageScrim
  PASS    9.29:1  (min 3.0)  onImage: ink action / outline edge [1.4.11] onImage.ink on surface.imageScrim
  PASS   17.93:1  (min 4.5)  onImage: ink action label                  onImage.action.fg on onImage.ink
  PASS   14.91:1  (min 4.5)  onImage: ink action label, hovered         onImage.action.fgHover on onImage.action.bgHover
  PASS   12.57:1  (min 4.5)  onImage: ink action label, pressed         onImage.action.fgHover on onImage.action.bgActive
  PASS    5.10:1  (min 4.5)  onImage: outline label, hovered            onImage.ink on onImage.wash.bgHover
  PASS   17.93:1  (min 4.5)  onImage: outline label, pressed            onImage.ink on onImage.wash.bgActive
  PASS    9.38:1  (min 4.5)  success text on its banner                 status.success.content on status.success.surface
  PASS    4.52:1  (min 4.5)  label on a solid success fill              status.success.onSolid on status.success.solid
  PASS    9.38:1  (min 3.0)  success icon on its banner [1.4.11]        status.success.icon on status.success.surface
  PASS    9.34:1  (min 4.5)  warning text on its banner                 status.warning.content on status.warning.surface
  PASS    4.50:1  (min 4.5)  label on a solid warning fill              status.warning.onSolid on status.warning.solid
  PASS    9.34:1  (min 3.0)  warning icon on its banner [1.4.11]        status.warning.icon on status.warning.surface
  PASS    9.44:1  (min 4.5)  danger text on its banner                  status.danger.content on status.danger.surface
  PASS    4.51:1  (min 4.5)  label on a solid danger fill               status.danger.onSolid on status.danger.solid
  PASS    9.44:1  (min 3.0)  danger icon on its banner [1.4.11]         status.danger.icon on status.danger.surface
  PASS    9.43:1  (min 4.5)  info text on its banner                    status.info.content on status.info.surface
  PASS    4.50:1  (min 4.5)  label on a solid info fill                 status.info.onSolid on status.info.solid
  PASS    9.43:1  (min 3.0)  info icon on its banner [1.4.11]           status.info.icon on status.info.surface

========================================================================================
  SST  /  DARK
========================================================================================
  PASS   14.17:1  (min 4.5)  body text on the page                      content.primary on surface.page
  PASS   12.64:1  (min 4.5)  body text on a card                        content.primary on surface.default
  PASS   13.36:1  (min 4.5)  body text on a subtle region               content.primary on surface.subtle
  PASS   12.64:1  (min 4.5)  body text on the tray behind a raised control content.primary on surface.tray
  PASS    7.43:1  (min 4.5)  secondary text on the tray                 content.secondary on surface.tray
  PASS    8.33:1  (min 4.5)  secondary text on the page                 content.secondary on surface.page
  PASS    7.43:1  (min 4.5)  secondary text on a card                   content.secondary on surface.default
  PASS    9.97:1  (min 4.5)  link on the page                           content.link on surface.page
  PASS    8.90:1  (min 4.5)  link on a card                             content.link on surface.default
  PASS    9.97:1  (min 4.5)  brand text on the page                     content.brand on surface.page
  PASS   14.17:1  (min 4.5)  text on an inverted block                  content.inverse on surface.inverse
  PASS    7.67:1  (min 4.5)  secondary text on an inverted block        content.inverseSecondary on surface.inverse
  PASS    7.15:1  (min 4.5)  link on an inverted block                  content.linkInverse on surface.inverse
  PASS   10.18:1  (min 4.5)  link on an inverted block, hovered         content.linkInverseHover on surface.inverse
  PASS    8.33:1  (min 4.5)  text in a code chip on an inverted block   content.inverse on surface.inverseSunken
  PASS   13.36:1  (min 4.5)  code in a code block                       content.code on surface.code
  PASS    9.81:1  (min 4.5)  a keyword in a code block                  content.codeKeyword on surface.code
  PASS    9.48:1  (min 4.5)  a function name in a code block            content.codeFunction on surface.code
  PASS    9.81:1  (min 4.5)  a string literal in a code block           content.codeString on surface.code
  PASS    9.39:1  (min 4.5)  a numeric literal in a code block          content.codeNumber on surface.code
  PASS    5.73:1  (min 4.5)  a comment in a code block                  content.codeComment on surface.code
  PASS    6.90:1  (min 4.5)  the filename above a code block            content.codeHead on surface.codeHead
  PASS    9.29:1  (min 4.5)  text on a photo, worst-case backdrop       content.onImage on surface.imageScrim
  PASS    4.75:1  (min 4.5)  text on the brand fill                     content.onBrandSolid on surface.brandSolid
  PASS    4.75:1  (min 4.5)  link on the brand fill                     content.linkOnBrandSolid on surface.brandSolid
  PASS    4.75:1  (min 4.5)  primary button label                       action.primary.fg on action.primary.bg
  EXCP    3.76:1  (min 4.5)  primary button label, hovered              action.primary.fg on action.primary.bgHover  [declared, 2026-09-23]
  PASS    6.69:1  (min 4.5)  primary button label, pressed              action.primary.fg on action.primary.bgActive
  PASS   12.64:1  (min 4.5)  secondary button label                     action.secondary.fg on action.secondary.bg
  PASS    9.49:1  (min 4.5)  secondary button label, hovered            action.secondary.fg on action.secondary.bgHover
  PASS   13.42:1  (min 4.5)  secondary button label, pressed            action.secondary.fg on action.secondary.bgActive
  PASS    9.97:1  (min 4.5)  ghost button label                         action.tertiary.fg on surface.page
  PASS    6.68:1  (min 4.5)  ghost button label, hovered                action.tertiary.fg on action.tertiary.bgHover
  PASS    9.44:1  (min 4.5)  ghost button label, pressed                action.tertiary.fg on action.tertiary.bgActive
  PASS    4.72:1  (min 4.5)  destructive button label                   action.danger.fg on action.danger.bg
  EXCP    3.77:1  (min 4.5)  destructive button label, hovered          action.danger.fg on action.danger.bgHover  [declared, 2026-09-23]
  PASS    6.63:1  (min 4.5)  destructive button label, pressed          action.danger.fg on action.danger.bgActive
  PASS   10.86:1  (min 4.5)  neutral button label, hovered              content.primary on action.neutral.bgHover
  PASS   13.36:1  (min 4.5)  neutral button label, pressed              content.primary on action.neutral.bgActive
  PASS   12.64:1  (min 4.5)  typed text in an input                     field.content on field.bg
  PASS    5.42:1  (min 4.5)  placeholder text                           field.placeholder on field.bg
  PASS   13.92:1  (min 4.5)  text on the yellow tint                    accent1.content on accent1.surface
  PASS   12.61:1  (min 4.5)  label on the bright yellow fill            accent1.onSolid on accent1.solid
  PASS   12.90:1  (min 4.5)  text on the supplied brand wash            brandTint.content on brandTint.surface
  PASS    4.76:1  (min 4.5)  label on a solid orange fill               accent2.onSolid on accent2.solid
  PASS    9.00:1  (min 4.5)  orange text on an orange tint              accent2.content on accent2.surface
  PASS    4.12:1  (min 3.0)  input border against the page  [1.4.11]    border.control on surface.page
  PASS    3.67:1  (min 3.0)  input border against a card    [1.4.11]    border.control on surface.default
  PASS    3.67:1  (min 3.0)  input border against its fill  [1.4.11]    field.border on field.bg
  PASS    4.12:1  (min 3.0)  outline button edge        [1.4.11]        action.secondary.border on surface.page
  PASS    7.41:1  (min 3.0)  focus ring against the page   [1.4.11]     border.focus on surface.page
  PASS    6.61:1  (min 3.0)  focus ring against a card     [1.4.11]     border.focus on surface.default
  PASS    5.31:1  (min 3.0)  brand edge (selection) vs the page [1.4.11] border.brand on surface.page
  PASS    4.74:1  (min 3.0)  brand edge (selection) vs a card   [1.4.11] border.brand on surface.default
  PASS    4.07:1  (min 3.0)  brand edge (selection) vs raised   [1.4.11] border.brand on surface.raised
  PASS    4.42:1  (min 3.0)  primary button vs the page    [1.4.11]     action.primary.bg on surface.page
  PASS    3.14:1  (min 3.0)  primary pressed vs the page   [1.4.11]     action.primary.bgActive on surface.page
  PASS    4.45:1  (min 3.0)  danger button vs the page     [1.4.11]     action.danger.bg on surface.page
  PASS    3.17:1  (min 3.0)  danger pressed vs the page    [1.4.11]     action.danger.bgActive on surface.page
  PASS    9.29:1  (min 4.5)  onImage: text on the fill                  onImage.ink on surface.imageScrim
  PASS    6.21:1  (min 4.5)  onImage: secondary text on the fill        onImage.inkSecondary on surface.imageScrim
  PASS    9.29:1  (min 4.5)  onImage: link on the fill                  onImage.link on surface.imageScrim
  PASS    9.29:1  (min 4.5)  onImage: link on the fill, hovered         onImage.linkHover on surface.imageScrim
  PASS    9.29:1  (min 3.0)  onImage: ink action / outline edge [1.4.11] onImage.ink on surface.imageScrim
  PASS   17.93:1  (min 4.5)  onImage: ink action label                  onImage.action.fg on onImage.ink
  PASS   14.91:1  (min 4.5)  onImage: ink action label, hovered         onImage.action.fgHover on onImage.action.bgHover
  PASS   12.57:1  (min 4.5)  onImage: ink action label, pressed         onImage.action.fgHover on onImage.action.bgActive
  PASS    5.10:1  (min 4.5)  onImage: outline label, hovered            onImage.ink on onImage.wash.bgHover
  PASS   17.93:1  (min 4.5)  onImage: outline label, pressed            onImage.ink on onImage.wash.bgActive
  PASS    9.20:1  (min 4.5)  success text on its banner                 status.success.content on status.success.surface
  PASS    4.71:1  (min 4.5)  label on a solid success fill              status.success.onSolid on status.success.solid
  PASS    9.20:1  (min 3.0)  success icon on its banner [1.4.11]        status.success.icon on status.success.surface
  PASS    9.07:1  (min 4.5)  warning text on its banner                 status.warning.content on status.warning.surface
  PASS    4.69:1  (min 4.5)  label on a solid warning fill              status.warning.onSolid on status.warning.solid
  PASS    9.07:1  (min 3.0)  warning icon on its banner [1.4.11]        status.warning.icon on status.warning.surface
  PASS    8.96:1  (min 4.5)  danger text on its banner                  status.danger.content on status.danger.surface
  PASS    4.72:1  (min 4.5)  label on a solid danger fill               status.danger.onSolid on status.danger.solid
  PASS    8.96:1  (min 3.0)  danger icon on its banner [1.4.11]         status.danger.icon on status.danger.surface
  PASS    9.22:1  (min 4.5)  info text on its banner                    status.info.content on status.info.surface
  PASS    4.74:1  (min 4.5)  label on a solid info fill                 status.info.onSolid on status.info.solid
  PASS    9.22:1  (min 3.0)  info icon on its banner [1.4.11]           status.info.icon on status.info.surface

========================================================================================
  SSB  /  LIGHT
========================================================================================
  PASS   17.93:1  (min 4.5)  body text on the page                      content.primary on surface.page
  PASS   17.93:1  (min 4.5)  body text on a card                        content.primary on surface.default
  PASS   17.18:1  (min 4.5)  body text on a subtle region               content.primary on surface.subtle
  PASS   16.44:1  (min 4.5)  body text on the tray behind a raised control content.primary on surface.tray
  PASS    5.68:1  (min 4.5)  secondary text on the tray                 content.secondary on surface.tray
  PASS    6.19:1  (min 4.5)  secondary text on the page                 content.secondary on surface.page
  PASS    6.19:1  (min 4.5)  secondary text on a card                   content.secondary on surface.default
  PASS   10.51:1  (min 4.5)  link on the page                           content.link on surface.page
  PASS   10.51:1  (min 4.5)  link on a card                             content.link on surface.default
  PASS   10.51:1  (min 4.5)  brand text on the page                     content.brand on surface.page
  PASS   17.93:1  (min 4.5)  text on an inverted block                  content.inverse on surface.inverse
  PASS    8.65:1  (min 4.5)  secondary text on an inverted block        content.inverseSecondary on surface.inverse
  PASS    9.10:1  (min 4.5)  link on an inverted block                  content.linkInverse on surface.inverse
  PASS   13.36:1  (min 4.5)  link on an inverted block, hovered         content.linkInverseHover on surface.inverse
  PASS    6.19:1  (min 4.5)  text in a code chip on an inverted block   content.inverse on surface.inverseSunken
  PASS   17.93:1  (min 4.5)  code in a code block                       content.code on surface.code
  PASS    8.88:1  (min 4.5)  a keyword in a code block                  content.codeKeyword on surface.code
  PASS    8.58:1  (min 4.5)  a function name in a code block            content.codeFunction on surface.code
  PASS    8.88:1  (min 4.5)  a string literal in a code block           content.codeString on surface.code
  PASS    8.50:1  (min 4.5)  a numeric literal in a code block          content.codeNumber on surface.code
  PASS    5.19:1  (min 4.5)  a comment in a code block                  content.codeComment on surface.code
  PASS    5.39:1  (min 4.5)  the filename above a code block            content.codeHead on surface.codeHead
  PASS    9.29:1  (min 4.5)  text on a photo, worst-case backdrop       content.onImage on surface.imageScrim
  PASS    4.51:1  (min 4.5)  text on the brand fill                     content.onBrandSolid on surface.brandSolid
  PASS    4.51:1  (min 4.5)  link on the brand fill                     content.linkOnBrandSolid on surface.brandSolid
  PASS    4.51:1  (min 4.5)  primary button label                       action.primary.fg on action.primary.bg
  EXCP    3.61:1  (min 4.5)  primary button label, hovered              action.primary.fg on action.primary.bgHover  [declared, 2026-09-23]
  PASS    6.21:1  (min 4.5)  primary button label, pressed              action.primary.fg on action.primary.bgActive
  PASS   17.93:1  (min 4.5)  secondary button label                     action.secondary.fg on action.secondary.bg
  PASS   16.95:1  (min 4.5)  secondary button label, hovered            action.secondary.fg on action.secondary.bgHover
  PASS   15.07:1  (min 4.5)  secondary button label, pressed            action.secondary.fg on action.secondary.bgActive
  PASS   10.51:1  (min 4.5)  ghost button label                         action.tertiary.fg on surface.page
  PASS    9.93:1  (min 4.5)  ghost button label, hovered                action.tertiary.fg on action.tertiary.bgHover
  PASS    8.83:1  (min 4.5)  ghost button label, pressed                action.tertiary.fg on action.tertiary.bgActive
  PASS    4.51:1  (min 4.5)  destructive button label                   action.danger.fg on action.danger.bg
  EXCP    3.60:1  (min 4.5)  destructive button label, hovered          action.danger.fg on action.danger.bgHover  [declared, 2026-09-23]
  PASS    6.35:1  (min 4.5)  destructive button label, pressed          action.danger.fg on action.danger.bgActive
  PASS   17.93:1  (min 4.5)  neutral button label, hovered              content.primary on action.neutral.bgHover
  PASS   15.59:1  (min 4.5)  neutral button label, pressed              content.primary on action.neutral.bgActive
  PASS   17.93:1  (min 4.5)  typed text in an input                     field.content on field.bg
  PASS    5.10:1  (min 4.5)  placeholder text                           field.placeholder on field.bg
  PASS    8.92:1  (min 4.5)  text on the yellow tint                    accent1.content on accent1.surface
  PASS   12.61:1  (min 4.5)  label on the bright yellow fill            accent1.onSolid on accent1.solid
  PASS   16.13:1  (min 4.5)  text on the supplied brand wash            brandTint.content on brandTint.surface
  PASS    4.51:1  (min 4.5)  label on a solid orange fill               accent2.onSolid on accent2.solid
  PASS    9.46:1  (min 4.5)  orange text on an orange tint              accent2.content on accent2.surface
  PASS    3.41:1  (min 3.0)  input border against the page  [1.4.11]    border.control on surface.page
  PASS    3.41:1  (min 3.0)  input border against a card    [1.4.11]    border.control on surface.default
  PASS    3.41:1  (min 3.0)  input border against its fill  [1.4.11]    field.border on field.bg
  PASS    3.41:1  (min 3.0)  outline button edge        [1.4.11]        action.secondary.border on surface.page
  PASS    6.83:1  (min 3.0)  focus ring against the page   [1.4.11]     border.focus on surface.page
  PASS    6.83:1  (min 3.0)  focus ring against a card     [1.4.11]     border.focus on surface.default
  PASS    3.95:1  (min 3.0)  brand edge (selection) vs the page [1.4.11] border.brand on surface.page
  PASS    3.95:1  (min 3.0)  brand edge (selection) vs a card   [1.4.11] border.brand on surface.default
  PASS    3.95:1  (min 3.0)  brand edge (selection) vs raised   [1.4.11] border.brand on surface.raised
  PASS    4.51:1  (min 3.0)  primary button vs the page    [1.4.11]     action.primary.bg on surface.page
  PASS    6.21:1  (min 3.0)  primary pressed vs the page   [1.4.11]     action.primary.bgActive on surface.page
  PASS    4.51:1  (min 3.0)  danger button vs the page     [1.4.11]     action.danger.bg on surface.page
  PASS    6.35:1  (min 3.0)  danger pressed vs the page    [1.4.11]     action.danger.bgActive on surface.page
  PASS    9.29:1  (min 4.5)  onImage: text on the fill                  onImage.ink on surface.imageScrim
  PASS    6.21:1  (min 4.5)  onImage: secondary text on the fill        onImage.inkSecondary on surface.imageScrim
  PASS    9.29:1  (min 4.5)  onImage: link on the fill                  onImage.link on surface.imageScrim
  PASS    9.29:1  (min 4.5)  onImage: link on the fill, hovered         onImage.linkHover on surface.imageScrim
  PASS    9.29:1  (min 3.0)  onImage: ink action / outline edge [1.4.11] onImage.ink on surface.imageScrim
  PASS   17.93:1  (min 4.5)  onImage: ink action label                  onImage.action.fg on onImage.ink
  PASS   15.07:1  (min 4.5)  onImage: ink action label, hovered         onImage.action.fgHover on onImage.action.bgHover
  PASS   12.71:1  (min 4.5)  onImage: ink action label, pressed         onImage.action.fgHover on onImage.action.bgActive
  PASS    5.10:1  (min 4.5)  onImage: outline label, hovered            onImage.ink on onImage.wash.bgHover
  PASS   17.93:1  (min 4.5)  onImage: outline label, pressed            onImage.ink on onImage.wash.bgActive
  PASS    9.38:1  (min 4.5)  success text on its banner                 status.success.content on status.success.surface
  PASS    4.52:1  (min 4.5)  label on a solid success fill              status.success.onSolid on status.success.solid
  PASS    9.38:1  (min 3.0)  success icon on its banner [1.4.11]        status.success.icon on status.success.surface
  PASS    9.34:1  (min 4.5)  warning text on its banner                 status.warning.content on status.warning.surface
  PASS    4.50:1  (min 4.5)  label on a solid warning fill              status.warning.onSolid on status.warning.solid
  PASS    9.34:1  (min 3.0)  warning icon on its banner [1.4.11]        status.warning.icon on status.warning.surface
  PASS    9.44:1  (min 4.5)  danger text on its banner                  status.danger.content on status.danger.surface
  PASS    4.51:1  (min 4.5)  label on a solid danger fill               status.danger.onSolid on status.danger.solid
  PASS    9.44:1  (min 3.0)  danger icon on its banner [1.4.11]         status.danger.icon on status.danger.surface
  PASS    9.43:1  (min 4.5)  info text on its banner                    status.info.content on status.info.surface
  PASS    4.50:1  (min 4.5)  label on a solid info fill                 status.info.onSolid on status.info.solid
  PASS    9.43:1  (min 3.0)  info icon on its banner [1.4.11]           status.info.icon on status.info.surface

========================================================================================
  SSB  /  DARK
========================================================================================
  PASS   14.17:1  (min 4.5)  body text on the page                      content.primary on surface.page
  PASS   12.64:1  (min 4.5)  body text on a card                        content.primary on surface.default
  PASS   13.36:1  (min 4.5)  body text on a subtle region               content.primary on surface.subtle
  PASS   12.64:1  (min 4.5)  body text on the tray behind a raised control content.primary on surface.tray
  PASS    7.43:1  (min 4.5)  secondary text on the tray                 content.secondary on surface.tray
  PASS    8.33:1  (min 4.5)  secondary text on the page                 content.secondary on surface.page
  PASS    7.43:1  (min 4.5)  secondary text on a card                   content.secondary on surface.default
  PASS   10.66:1  (min 4.5)  link on the page                           content.link on surface.page
  PASS    9.51:1  (min 4.5)  link on a card                             content.link on surface.default
  PASS   10.66:1  (min 4.5)  brand text on the page                     content.brand on surface.page
  PASS   14.17:1  (min 4.5)  text on an inverted block                  content.inverse on surface.inverse
  PASS    7.67:1  (min 4.5)  secondary text on an inverted block        content.inverseSecondary on surface.inverse
  PASS    7.09:1  (min 4.5)  link on an inverted block                  content.linkInverse on surface.inverse
  PASS   10.10:1  (min 4.5)  link on an inverted block, hovered         content.linkInverseHover on surface.inverse
  PASS    8.33:1  (min 4.5)  text in a code chip on an inverted block   content.inverse on surface.inverseSunken
  PASS   13.36:1  (min 4.5)  code in a code block                       content.code on surface.code
  PASS    9.81:1  (min 4.5)  a keyword in a code block                  content.codeKeyword on surface.code
  PASS    9.48:1  (min 4.5)  a function name in a code block            content.codeFunction on surface.code
  PASS    9.81:1  (min 4.5)  a string literal in a code block           content.codeString on surface.code
  PASS    9.39:1  (min 4.5)  a numeric literal in a code block          content.codeNumber on surface.code
  PASS    5.73:1  (min 4.5)  a comment in a code block                  content.codeComment on surface.code
  PASS    6.90:1  (min 4.5)  the filename above a code block            content.codeHead on surface.codeHead
  PASS    9.29:1  (min 4.5)  text on a photo, worst-case backdrop       content.onImage on surface.imageScrim
  PASS    4.76:1  (min 4.5)  text on the brand fill                     content.onBrandSolid on surface.brandSolid
  PASS    4.76:1  (min 4.5)  link on the brand fill                     content.linkOnBrandSolid on surface.brandSolid
  PASS    4.76:1  (min 4.5)  primary button label                       action.primary.fg on action.primary.bg
  EXCP    3.80:1  (min 4.5)  primary button label, hovered              action.primary.fg on action.primary.bgHover  [declared, 2026-09-23]
  PASS    6.56:1  (min 4.5)  primary button label, pressed              action.primary.fg on action.primary.bgActive
  PASS   12.64:1  (min 4.5)  secondary button label                     action.secondary.fg on action.secondary.bg
  PASS    8.85:1  (min 4.5)  secondary button label, hovered            action.secondary.fg on action.secondary.bgHover
  PASS   13.24:1  (min 4.5)  secondary button label, pressed            action.secondary.fg on action.secondary.bgActive
  PASS   10.66:1  (min 4.5)  ghost button label                         action.tertiary.fg on surface.page
  PASS    6.66:1  (min 4.5)  ghost button label, hovered                action.tertiary.fg on action.tertiary.bgHover
  PASS    9.97:1  (min 4.5)  ghost button label, pressed                action.tertiary.fg on action.tertiary.bgActive
  PASS    4.72:1  (min 4.5)  destructive button label                   action.danger.fg on action.danger.bg
  EXCP    3.77:1  (min 4.5)  destructive button label, hovered          action.danger.fg on action.danger.bgHover  [declared, 2026-09-23]
  PASS    6.63:1  (min 4.5)  destructive button label, pressed          action.danger.fg on action.danger.bgActive
  PASS   10.86:1  (min 4.5)  neutral button label, hovered              content.primary on action.neutral.bgHover
  PASS   13.36:1  (min 4.5)  neutral button label, pressed              content.primary on action.neutral.bgActive
  PASS   12.64:1  (min 4.5)  typed text in an input                     field.content on field.bg
  PASS    5.42:1  (min 4.5)  placeholder text                           field.placeholder on field.bg
  PASS   13.92:1  (min 4.5)  text on the yellow tint                    accent1.content on accent1.surface
  PASS   12.61:1  (min 4.5)  label on the bright yellow fill            accent1.onSolid on accent1.solid
  PASS   16.13:1  (min 4.5)  text on the supplied brand wash            brandTint.content on brandTint.surface
  PASS    4.76:1  (min 4.5)  label on a solid orange fill               accent2.onSolid on accent2.solid
  PASS    9.00:1  (min 4.5)  orange text on an orange tint              accent2.content on accent2.surface
  PASS    4.12:1  (min 3.0)  input border against the page  [1.4.11]    border.control on surface.page
  PASS    3.67:1  (min 3.0)  input border against a card    [1.4.11]    border.control on surface.default
  PASS    3.67:1  (min 3.0)  input border against its fill  [1.4.11]    field.border on field.bg
  PASS    4.12:1  (min 3.0)  outline button edge        [1.4.11]        action.secondary.border on surface.page
  PASS    8.29:1  (min 3.0)  focus ring against the page   [1.4.11]     border.focus on surface.page
  PASS    7.40:1  (min 3.0)  focus ring against a card     [1.4.11]     border.focus on surface.default
  PASS    7.64:1  (min 3.0)  brand edge (selection) vs the page [1.4.11] border.brand on surface.page
  PASS    6.81:1  (min 3.0)  brand edge (selection) vs a card   [1.4.11] border.brand on surface.default
  PASS    5.86:1  (min 3.0)  brand edge (selection) vs raised   [1.4.11] border.brand on surface.raised
  PASS    4.41:1  (min 3.0)  primary button vs the page    [1.4.11]     action.primary.bg on surface.page
  PASS    3.20:1  (min 3.0)  primary pressed vs the page   [1.4.11]     action.primary.bgActive on surface.page
  PASS    4.45:1  (min 3.0)  danger button vs the page     [1.4.11]     action.danger.bg on surface.page
  PASS    3.17:1  (min 3.0)  danger pressed vs the page    [1.4.11]     action.danger.bgActive on surface.page
  PASS    9.29:1  (min 4.5)  onImage: text on the fill                  onImage.ink on surface.imageScrim
  PASS    6.21:1  (min 4.5)  onImage: secondary text on the fill        onImage.inkSecondary on surface.imageScrim
  PASS    9.29:1  (min 4.5)  onImage: link on the fill                  onImage.link on surface.imageScrim
  PASS    9.29:1  (min 4.5)  onImage: link on the fill, hovered         onImage.linkHover on surface.imageScrim
  PASS    9.29:1  (min 3.0)  onImage: ink action / outline edge [1.4.11] onImage.ink on surface.imageScrim
  PASS   17.93:1  (min 4.5)  onImage: ink action label                  onImage.action.fg on onImage.ink
  PASS   15.07:1  (min 4.5)  onImage: ink action label, hovered         onImage.action.fgHover on onImage.action.bgHover
  PASS   12.71:1  (min 4.5)  onImage: ink action label, pressed         onImage.action.fgHover on onImage.action.bgActive
  PASS    5.10:1  (min 4.5)  onImage: outline label, hovered            onImage.ink on onImage.wash.bgHover
  PASS   17.93:1  (min 4.5)  onImage: outline label, pressed            onImage.ink on onImage.wash.bgActive
  PASS    9.20:1  (min 4.5)  success text on its banner                 status.success.content on status.success.surface
  PASS    4.71:1  (min 4.5)  label on a solid success fill              status.success.onSolid on status.success.solid
  PASS    9.20:1  (min 3.0)  success icon on its banner [1.4.11]        status.success.icon on status.success.surface
  PASS    9.07:1  (min 4.5)  warning text on its banner                 status.warning.content on status.warning.surface
  PASS    4.69:1  (min 4.5)  label on a solid warning fill              status.warning.onSolid on status.warning.solid
  PASS    9.07:1  (min 3.0)  warning icon on its banner [1.4.11]        status.warning.icon on status.warning.surface
  PASS    8.96:1  (min 4.5)  danger text on its banner                  status.danger.content on status.danger.surface
  PASS    4.72:1  (min 4.5)  label on a solid danger fill               status.danger.onSolid on status.danger.solid
  PASS    8.96:1  (min 3.0)  danger icon on its banner [1.4.11]         status.danger.icon on status.danger.surface
  PASS    9.22:1  (min 4.5)  info text on its banner                    status.info.content on status.info.surface
  PASS    4.74:1  (min 4.5)  label on a solid info fill                 status.info.onSolid on status.info.solid
  PASS    9.22:1  (min 3.0)  info icon on its banner [1.4.11]           status.info.icon on status.info.surface

OVERLAY SCRIM - the modal veil (surface.overlayScrim), per theme
  panel = surface.raised, edge = border.raised, 'dimmed' = scrim over the value
  sst-light  surface.page      #FFFFFF -> #737373
  sst-light  surface.default   #FFFFFF -> #737373
  sst-light  content.primary   #171717 -> #0A0A0A
  sst-light  panel #FFFFFF vs dimmed page #737373: 4.74:1 (undimmed 1.00:1)   edge #E4E4E4 vs dimmed page: 3.73:1
  sst-dark   surface.page      #000000 -> #000000
  sst-dark   surface.default   #121212 -> #050505
  sst-dark   content.primary   #D4D4D4 -> #3B3B3B
  sst-dark   panel #212121 vs dimmed page #000000: 1.30:1 (undimmed 1.30:1)   edge #3A3A3A vs dimmed page: 1.85:1
  ssb-light  surface.page      #FFFFFF -> #737373
  ssb-light  surface.default   #FFFFFF -> #737373
  ssb-light  content.primary   #171717 -> #0A0A0A
  ssb-light  panel #FFFFFF vs dimmed page #737373: 4.74:1 (undimmed 1.00:1)   edge #E4E4E4 vs dimmed page: 3.73:1
  ssb-dark   surface.page      #000000 -> #000000
  ssb-dark   surface.default   #121212 -> #050505
  ssb-dark   content.primary   #D4D4D4 -> #3B3B3B
  ssb-dark   panel #212121 vs dimmed page #000000: 1.30:1 (undimmed 1.30:1)   edge #3A3A3A vs dimmed page: 1.85:1

GLASS - translucent tints, label over the worst backdrop
  sst-light  glass.surface                worst  5.33:1  over black
  sst-light  glass.surfaceHover           worst 12.34:1  over black
  sst-light  glass.surfaceActive          worst 15.04:1  over black
  sst-light  glass.onImage.surface        worst  6.19:1  over scrim over white
  sst-light  glass.onImage.surfaceHover   worst  5.25:1  over scrim over white
  sst-light  glass.onImage.surfaceActive  worst 10.53:1  over scrim over white
  sst-dark   glass.surface                worst  4.95:1  over white
  sst-dark   glass.surfaceHover           worst  6.47:1  over white
  sst-dark   glass.surfaceActive          worst  8.65:1  over white
  sst-dark   glass.onImage.surface        worst  6.19:1  over scrim over white
  sst-dark   glass.onImage.surfaceHover   worst  5.25:1  over scrim over white
  sst-dark   glass.onImage.surfaceActive  worst 10.53:1  over scrim over white
  ssb-light  glass.surface                worst  5.33:1  over black
  ssb-light  glass.surfaceHover           worst 12.34:1  over black
  ssb-light  glass.surfaceActive          worst 15.04:1  over black
  ssb-light  glass.onImage.surface        worst  6.19:1  over scrim over white
  ssb-light  glass.onImage.surfaceHover   worst  5.25:1  over scrim over white
  ssb-light  glass.onImage.surfaceActive  worst 10.53:1  over scrim over white
  ssb-dark   glass.surface                worst  4.95:1  over white
  ssb-dark   glass.surfaceHover           worst  6.47:1  over white
  ssb-dark   glass.surfaceActive          worst  8.65:1  over white
  ssb-dark   glass.onImage.surface        worst  6.19:1  over scrim over white
  ssb-dark   glass.onImage.surfaceHover   worst  5.25:1  over scrim over white
  ssb-dark   glass.onImage.surfaceActive  worst 10.53:1  over scrim over white

DECLARED EXCEPTIONS (ALLOWED_HOVER_FAILS, user decision 2026-09-23)
  hover goes one step lighter; the label may drop below 4.5:1 on hover only
  7 pairing(s), all hover fills. Rest and pressed must pass.
`,ve=`{
  "$schema": "https://tr.designtokens.org/format/",
  "$description": "Non-colour primitives. Hand-authored. Every value is a documented step on a scale; off-scale values are a lint failure, not a judgement call.",
  "color": {
    "$type": "color",
    "transparent": {
      "$value": "#00000000",
      "$description": "no fill"
    },
    "onImage": {
      "$value": "#FFFFFF",
      "$description": "text drawn on top of a photograph. Mode-invariant on purpose: a photograph does not get lighter when the theme does, so the text over it cannot flip with the theme either. White plus a scrim is the only pairing that holds over an image whose content is unknown at design time."
    },
    "scrim": {
      "$value": "#000000B8",
      "$description": "the veil between a photograph and the text on it. 72% black: enough that white clears AA over the worst case - a blown-out white image - without flattening the picture into a grey rectangle. The alpha is the whole point; a solid value here would hide the image the component exists to show."
    },
    "overlayScrim": {
      "$description": "the veil a MODAL lays over the page: dialog, drawer, bottom sheet, command palette. Black in BOTH modes, because its job is to push the page back, and on any page 'back' means darker. It used to be the inverse surface at opacity.scrim, which is near-black in light and near-WHITE in dark - so in dark mode the modal turned the page grey instead of dimming it (user decision 2026-09-23). Only the alpha differs per mode, and it is carried in the colour rather than in an opacity so the value that decides the look is one token, gated by build.py's OVERLAY SCRIM gate.",
      "light": {
        "$value": "#0000008C",
        "$description": "55% black. Over the white page it composites to #737373 - within one code value of the old light scrim (#747474), so light mode looks the same as it always did."
      },
      "dark": {
        "$value": "#000000B8",
        "$description": "72% black. The dark page is already true black, so what this dims is everything ON it: a card (#121212) drops to #050505, body text (#D4D4D4) to #3B3B3B. The dialog panel (surface.raised) is then the lightest thing on screen, and its edge is border.raised. Deeper than light because lightness is the only thing carrying elevation on black."
      }
    },
    "glass": {
      "$description": "the tint of a GLASS material (GlassButton): a translucent fill that lets a blurred backdrop show through. The alpha IS the design - each is the weakest that keeps the label at 4.5:1 over the worst backdrop, gated by build.py's GLASS gate. The page family is surface.raised per mode; the image family is white over the photograph's scrim. Added 2026-09-27.",
      "page": {
        "light": {
          "rest": {
            "$value": "#FFFFFF8C",
            "$description": "55% white: clear enough to see the lens, with margin over the 50% content ink needs over a black backdrop (the GLASS gate checks it)."
          },
          "hover": {
            "$value": "#FFFFFFD6",
            "$description": "84% white: hovered, more opaque, never less legible."
          },
          "active": {
            "$value": "#FFFFFFEB",
            "$description": "92% white: pressed."
          }
        },
        "dark": {
          "rest": {
            "$value": "#212121C2",
            "$description": "76% of the dark raised surface. Dark mode sets the floor: light ink over a WHITE backdrop needs 74%."
          },
          "hover": {
            "$value": "#212121D6",
            "$description": "84%: hovered."
          },
          "active": {
            "$value": "#212121EB",
            "$description": "92%: pressed."
          }
        }
      },
      "image": {
        "rest": {
          "$value": "#FFFFFF24",
          "$description": "14% white frost over a photograph's scrim: white ink 6.2:1 over the worst case (the scrim over a white photograph)."
        },
        "hover": {
          "$value": "#FFFFFF33",
          "$description": "20% white: hovered, 5.3:1."
        },
        "active": {
          "$value": "#17171729",
          "$description": "16% of the dark label colour: pressing DARKENS the frost, because whitening it further would eat the contrast."
        }
      }
    }
  },
  "space": {
    "$type": "dimension",
    "$description": "4px base unit, 8px rhythm. The 4px grid plus two half-steps (6px, 10px) that dense controls need. 4px exists for icon-to-label gaps only. Tailwind's --spacing multiplier is switched off in theme.css, so a step not listed here does not compile.",
    "0": {
      "$value": "0px"
    },
    "0.5": {
      "$value": "2px"
    },
    "1": {
      "$value": "4px",
      "$description": "icon to label"
    },
    "1.5": {
      "$value": "6px",
      "$description": "Half-step. Compact padding inside dense controls (badge, kbd, inline code) and a label-to-glyph gap in a button."
    },
    "2": {
      "$value": "8px",
      "$description": "inside a control"
    },
    "2.5": {
      "$value": "10px",
      "$description": "Half-step. The vertical padding of a large button and of a chat bubble, where 8px is cramped and 12px too tall."
    },
    "3": {
      "$value": "12px"
    },
    "4": {
      "$value": "16px",
      "$description": "default gap"
    },
    "5": {
      "$value": "20px"
    },
    "6": {
      "$value": "24px",
      "$description": "between form fields"
    },
    "8": {
      "$value": "32px",
      "$description": "card padding, desktop"
    },
    "10": {
      "$value": "40px"
    },
    "12": {
      "$value": "48px",
      "$description": "between sections, mobile"
    },
    "16": {
      "$value": "64px"
    },
    "20": {
      "$value": "80px"
    },
    "24": {
      "$value": "96px",
      "$description": "between sections, desktop"
    },
    "32": {
      "$value": "128px",
      "$description": "marketing section rhythm. Above the product scale, which stops at 96px."
    },
    "40": {
      "$value": "160px",
      "$description": "the largest band on a landing page. Nothing in product uses this."
    },
    "px": {
      "$value": "1px",
      "$description": "hairlines only"
    }
  },
  "radius": {
    "$type": "dimension",
    "$description": "A LADDER, not one value. Controls are the tightest, then media and cards, then panels, then overlays. Read off the reference screenshots: card radius is visibly larger than button radius. This is the strongest visual signature in the system. Anchored by two fixed points set by the brand: CTA = 4px, card = 8px. Every other rung is derived from those so the ordering can never invert.",
    "none": {
      "$value": "0px",
      "$description": "banner, full-bleed sections, table cells"
    },
    "sm": {
      "$value": "2px",
      "$description": "kbd, inline code, skeleton lines - the tightest legible rounding"
    },
    "md": {
      "$value": "4px",
      "$description": "CTA ANCHOR. Every button at every size, input, select, textarea, badge, chip, menu row, calendar day"
    },
    "lg": {
      "$value": "8px",
      "$description": "CARD ANCHOR. Card, media inside a card, table, list, accordion, alert, dropzone"
    },
    "xl": {
      "$value": "12px",
      "$description": "panel, dialog, drawer, sheet, popover, menu, command palette"
    },
    "2xl": {
      "$value": "16px",
      "$description": "marketing and hero cards only"
    },
    "full": {
      "$value": "9999px",
      "$description": "avatar, pill, switch, dot"
    }
  },
  "border": {
    "$type": "dimension",
    "none": {
      "$value": "0px"
    },
    "hair": {
      "$value": "1px",
      "$description": "default. Everything, unless stated."
    },
    "thick": {
      "$value": "2px",
      "$description": "focus ring, selected state, accent rule"
    },
    "accent": {
      "$value": "3px",
      "$description": "the left rule on a rule-marked block"
    },
    "heavy": {
      "$value": "4px",
      "$description": "The rule beside a blockquote; the half-width of the slider value-tip arrow. Never a control edge."
    }
  },
  "focus": {
    "$description": "The focus indicator. Two treatments: a HALO (a translucent ring outside a field or control, paired with a solid border-focus edge) and an OUTLINE (a solid border-focus outline, offset from something with no border of its own). Both read these tokens.",
    "ring": {
      "$type": "dimension",
      "width": {
        "$value": "3px",
        "$description": "halo width"
      },
      "alpha": {
        "$type": "string",
        "$value": "50%",
        "$description": "halo strength, as a color-mix percentage of border-focus"
      },
      "invalidAlpha": {
        "$type": "string",
        "$value": "20%",
        "$description": "the invalid halo, as a color-mix percentage of status-danger-solid"
      }
    },
    "outline": {
      "$type": "dimension",
      "width": {
        "$value": "{border.thick}"
      },
      "offset": {
        "$value": "2px"
      },
      "offsetTight": {
        "$value": "1px",
        "$description": "inside a dense grid (calendar days), where 2px would touch the neighbour"
      },
      "offsetLoose": {
        "$value": "4px",
        "$description": "around a large filled cell (an OTP slot)"
      }
    }
  },
  "underline": {
    "$type": "dimension",
    "$description": "Link underlines. Thickness reads border.hair at rest and border.thick on hover; this is the gap under the text.",
    "offset": {
      "$value": "2px"
    }
  },
  "font": {
    "family": {
      "$type": "fontFamily",
      "sans": {
        "$value": [
          "Plus Jakarta Sans",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ],
        "$description": "SIL OFL. No licensing blocker."
      },
      "mono": {
        "$value": [
          "JetBrains Mono",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace"
        ],
        "$description": "SIL OFL. Required because SST teaches code."
      }
    },
    "weight": {
      "$type": "fontWeight",
      "$description": "No extrabold. Display, title and header text top out at semibold; bold is reserved for eyebrows, labels, numerals and other small emphatic type, never for headings.",
      "regular": {
        "$value": 400
      },
      "medium": {
        "$value": 500
      },
      "semibold": {
        "$value": 600,
        "$description": "the heaviest weight any heading may use"
      },
      "bold": {
        "$value": 700,
        "$description": "eyebrow, label, tabular numerals, badge. NOT headings."
      }
    },
    "size": {
      "$type": "dimension",
      "$description": "Approx 1.2 ratio, whole pixels. Mobile-first. Two hard caps set by the brand: the largest type is 28px on mobile and 48px on desktop, so 3xl and 5xl are the ceilings of their respective ranges and nothing may exceed them.",
      "2xs": {
        "$value": "10px",
        "$description": "Below the reading floor: counters, badge-sm text, a chip avatar initial. Never prose."
      },
      "xs": {
        "$value": "12px"
      },
      "sm": {
        "$value": "13px"
      },
      "base": {
        "$value": "15px"
      },
      "md": {
        "$value": "16px"
      },
      "lg": {
        "$value": "18px"
      },
      "xl": {
        "$value": "20px"
      },
      "2xl": {
        "$value": "24px"
      },
      "3xl": {
        "$value": "28px",
        "$description": "MOBILE CAP. No type is larger than this below 672px."
      },
      "4xl": {
        "$value": "36px"
      },
      "5xl": {
        "$value": "48px",
        "$description": "DESKTOP CAP. No type is larger than this, ever."
      }
    },
    "leading": {
      "$type": "number",
      "$description": "Line height is a FUNCTION OF SIZE, not a style choice: the larger the type, the tighter the leading, because a fixed ratio that flatters 48px suffocates 16px and a ratio that suits 16px makes 48px fall apart. These steps exist to be paired with the size they are named for - see the type.* composite roles, which do the pairing so it cannot drift.",
      "flat": {
        "$value": 1.0,
        "$description": "single-line only: buttons, badges, kbd, numerals"
      },
      "tight": {
        "$value": 1.08,
        "$description": "48px"
      },
      "snug": {
        "$value": 1.15,
        "$description": "36px"
      },
      "heading": {
        "$value": 1.22,
        "$description": "28px"
      },
      "base": {
        "$value": 1.27,
        "$description": "24px"
      },
      "open": {
        "$value": 1.33,
        "$description": "20px"
      },
      "loose": {
        "$value": 1.37,
        "$description": "18px"
      },
      "looser": {
        "$value": 1.42,
        "$description": "16px headings"
      },
      "code": {
        "$value": 1.5,
        "$description": "code blocks and textareas"
      },
      "body": {
        "$value": 1.55,
        "$description": "default prose. Never on a heading."
      },
      "bodyLoose": {
        "$value": 1.6,
        "$description": "13px and below - small prose needs more leading, not less"
      }
    },
    "tracking": {
      "$type": "dimension",
      "tighter": {
        "$value": "-0.02em"
      },
      "tight": {
        "$value": "-0.015em"
      },
      "snug": {
        "$value": "-0.005em"
      },
      "normal": {
        "$value": "0em"
      },
      "wide": {
        "$value": "0.08em",
        "$description": "eyebrow, uppercase only"
      }
    }
  },
  "motion": {
    "duration": {
      "$type": "duration",
      "$description": "Material 3 buckets. 50-200ms feedback, 250-400ms transition, 450-600ms large.",
      "instant": {
        "$value": "100ms",
        "$description": "hover, press, colour change"
      },
      "fast": {
        "$value": "150ms",
        "$description": "tooltip, small reveal"
      },
      "normal": {
        "$value": "250ms",
        "$description": "popover, dropdown, accordion"
      },
      "slow": {
        "$value": "350ms",
        "$description": "dialog, drawer, page region"
      },
      "slower": {
        "$value": "500ms",
        "$description": "large expressive transition. Landing pages only."
      },
      "slowest": {
        "$value": "800ms",
        "$description": "extra-long, and rare: a count-up, a large expressive reveal. Never a control state."
      }
    },
    "easing": {
      "$type": "cubicBezier",
      "productiveInOut": {
        "$value": [
          0.2,
          0,
          0.38,
          0.9
        ],
        "$description": "the default. Everything in product surfaces."
      },
      "productiveEntrance": {
        "$value": [
          0,
          0,
          0.38,
          0.9
        ],
        "$description": "something arriving"
      },
      "productiveExit": {
        "$value": [
          0.2,
          0,
          1,
          0.9
        ],
        "$description": "something leaving. Faster out than in."
      },
      "expressiveInOut": {
        "$value": [
          0.4,
          0.14,
          0.3,
          1
        ],
        "$description": "landing and marketing only"
      },
      "expressiveEntrance": {
        "$value": [
          0,
          0,
          0.3,
          1
        ],
        "$description": "hero reveal"
      },
      "overshoot": {
        "$value": [
          0.34,
          1.56,
          0.64,
          1
        ],
        "$description": "the ONLY token that bounces. Restricted to the expressive allow-list."
      },
      "linear": {
        "$value": [
          0,
          0,
          1,
          1
        ],
        "$description": "progress and spinners only"
      }
    },
    "loop": {
      "$type": "duration",
      "$description": "Ambient loops. Not collapsed under reduced motion: every loop is switched off at its call site (motion-reduce:animate-none), because a 1ms loop is a strobe.",
      "pulse": {
        "$value": "1600ms",
        "$description": "StatusDot pulse"
      },
      "shimmer": {
        "$value": "1400ms",
        "$description": "Skeleton shimmer"
      }
    },
    "scale": {
      "$type": "number",
      "$description": "The scale an element enters from or beats to. Motion distance, named by intent.",
      "enter": {
        "$value": 0.96,
        "$description": "a dialog, a toast and the command palette scale up from this as they fade in"
      },
      "pulse": {
        "$value": 0.82,
        "$description": "the shrink at the middle of an ssx-pulse beat"
      },
      "beat": {
        "$value": 1.15,
        "$description": "the swell at the middle of a StatusDot beat"
      },
      "ring": {
        "$value": 2.5,
        "$description": "how far the StatusDot ring grows before it empties out"
      },
      "press": {
        "$value": 0.98,
        "$description": "a CONTROL pressed in (Button and everything built on it, an interactive Chip): scales to this under the pointer, finger or key. Fast in (instant), slower out, so it springs back."
      },
      "pressSurface": {
        "$value": 0.99,
        "$description": "a large pressable SURFACE (ClickableCard, SelectableCard): a card 400px wide at 0.98 would shrink 8px, which reads as a jolt rather than a press, so it moves half as far."
      },
      "count": {
        "$value": 0.85,
        "$description": "CountUp entrance=\\"fade-scale\\": the figure grows from this to full size as it fades in while counting. Larger than \`enter\` on purpose: a number is small, and a 4% grow does not read."
      },
      "text": {
        "$value": 0.85,
        "$description": "TextReveal preset=\\"blur\\": each letter or word grows from this to full size as it fades in and sharpens"
      }
    },
    "offset": {
      "$type": "dimension",
      "$description": "The distance an element travels as it enters.",
      "enter": {
        "$value": "12px",
        "$description": "a toast rises this far as it enters"
      },
      "reveal": {
        "$value": "24px",
        "$description": "how far a block rises as it is revealed on scroll or mount"
      },
      "lift": {
        "$value": "2px",
        "$description": "how far a Button rises on hover (pointer devices only). Never on danger, inside a ButtonGroup, or under reduced motion."
      }
    },
    "stagger": {
      "$type": "duration",
      "$description": "The interval between siblings in a staggered entrance (GSAP \`stagger\`). Collapsed to 0 under reduced motion.",
      "tight": {
        "$value": "30ms",
        "$description": "characters and words in a text reveal"
      },
      "base": {
        "$value": "60ms",
        "$description": "items in a list or a card grid"
      },
      "wipe": {
        "$value": "50ms",
        "$description": "TextReveal preset=\\"wipe\\": the start of one word's wipe to the next. Far shorter than a wipe itself, so the words overlap tightly"
      }
    },
    "count": {
      "$type": "duration",
      "$description": "How long a CountUp counts, from \`from\` to its value (GSAP). Not collapsed under reduced motion: under it a CountUp never counts, it shows the value.",
      "medium": {
        "$value": "800ms",
        "$description": "speed=\\"medium\\" (the default): a stat on a landing page"
      },
      "slow": {
        "$value": "1600ms",
        "$description": "speed=\\"slow\\": a hero figure, the one number the section is about"
      }
    },
    "blur": {
      "$type": "dimension",
      "$description": "Motion blur (GSAP): how soft a glyph is while it is moving too fast to read. It sharpens to 0 as it settles. Never used under reduced motion.",
      "count": {
        "$value": "4px",
        "$description": "CountUp entrance=\\"fade-scale\\": a digit racing through its values, and a digit popping in"
      },
      "text": {
        "$value": "0.15em",
        "$description": "TextReveal preset=\\"blur\\": how soft each letter or word starts. In em, so a display headline blurs as much, relatively, as a small one"
      },
      "wipe": {
        "$value": "0.6em",
        "$description": "TextReveal preset=\\"soft-wipe\\": the very heavy blur on the gradient that sweeps through each word, so it reads as a glow, not a block. In em, so it scales with the headline"
      }
    },
    "viewport": {
      "$type": "string",
      "$description": "Scroll-triggered motion (GSAP ScrollTrigger): how far past the bottom edge of the viewport an element must rise before it reveals.",
      "enter": {
        "$value": "10%"
      }
    },
    "fallback": {
      "$type": "duration",
      "$description": "Markup motion (\`data-ssx-*\`, @kishanscaler/ssx-ui/motion): how long content hidden before its script waits for that script. Past this the CSS shows it anyway, so a blocked or failed script never leaves a page blank. Not a transition, so it is not collapsed under reduced motion (nothing is hidden then).",
      "reveal": {
        "$value": "3000ms",
        "$description": "the no-flash hold on a [data-ssx-reveal] / [data-ssx-stagger] / [data-ssx-text-reveal] element"
      }
    },
    "spring": {
      "$type": "number",
      "$description": "Physical springs for direct manipulation (a finger on glass). Underdamped on purpose: the overshoot is what reads as liquid. Never used under reduced motion.",
      "liquidStiffness": {
        "$value": 380,
        "$description": "GlassButton lens deepening under a press"
      },
      "liquidDamping": {
        "$value": 18,
        "$description": "GlassButton lens deepening under a press"
      }
    }
  },
  "breakpoint": {
    "$type": "dimension",
    "$description": "Mobile-first. Derived from where content breaks, not from device names. Every query is min-width.",
    "xs": {
      "$value": "320px",
      "$description": "floor. The system must work here."
    },
    "sm": {
      "$value": "672px"
    },
    "md": {
      "$value": "1056px"
    },
    "lg": {
      "$value": "1312px"
    },
    "xl": {
      "$value": "1584px"
    },
    "container": {
      "$description": "Container-query thresholds: the width of the COMPONENT at which its layout changes, not the viewport. Literal in theme.css (a custom property is invalid in a container query); theme.test.ts fails if the two drift.",
      "xs": {
        "$value": "384px",
        "$description": "chat composer and chat message go compact, a metadata list goes inline"
      },
      "sm": {
        "$value": "480px",
        "$description": "breadcrumbs collapse, tree-list counts appear"
      },
      "md": {
        "$value": "576px",
        "$description": "chat layout and chat list open their padding"
      },
      "lg": {
        "$value": "{breakpoint.sm}",
        "$description": "a data table turns into cards below this; a chat bubble narrows at this. The sm viewport step, as a container width."
      }
    },
    "height": {
      "$description": "max-height media queries for short viewports: a phone in landscape, a laptop with a keyboard up. Literal in theme.css as the short-* variants; theme.test.ts fails if they drift.",
      "sm": {
        "$value": "480px",
        "$description": "a dialog and a bottom sheet give up their outer margin"
      },
      "md": {
        "$value": "560px",
        "$description": "the command palette moves up and lets its list run"
      }
    }
  },
  "size": {
    "$type": "dimension",
    "touchMin": {
      "$value": "44px",
      "$description": "minimum touch target. WCAG 2.5.5 AAA. Mobile-first means this is the floor, not the 24px AA minimum."
    },
    "controlXs": {
      "$value": "28px",
      "$description": "A compact control or marker: chip, multi-select tag at lg, stepper marker, small avatar, thinking mark."
    },
    "controlSm": {
      "$value": "32px"
    },
    "controlMd": {
      "$value": "40px"
    },
    "controlLg": {
      "$value": "48px"
    },
    "indicatorSm": {
      "$value": "18px",
      "$description": "A selection box (checkbox, radio), a badge at sm, a count pill."
    },
    "indicatorMd": {
      "$value": "22px",
      "$description": "A badge at md, a key cap, the switch track height, the slider thumb height."
    },
    "indicatorLg": {
      "$value": "26px",
      "$description": "A badge at lg."
    },
    "iconSm": {
      "$value": "16px",
      "$description": "dense tables and admin"
    },
    "iconMd": {
      "$value": "20px"
    },
    "iconLg": {
      "$value": "24px",
      "$description": "default grid"
    },
    "containerMax": {
      "$value": "1280px"
    },
    "iconXl": {
      "$value": "32px",
      "$description": "an icon leading a titled block, or the single status signal in a dialog head"
    },
    "icon2xl": {
      "$value": "48px",
      "$description": "art, not an icon: the glyph inside an empty-state or dropzone disc, with no adjacent text"
    },
    "measureMin": {
      "$value": "32ch",
      "$description": "the narrowest a run of prose may be squeezed before it must wrap instead. For the 'message plus a trailing action in a flex row' pattern - banner, alert, toast, list row - where the text is the flexible item: without a floor the text shrinks toward nothing and the action is crushed, rather than the row wrapping. In ch rather than px because the constraint is a number of characters, not a distance, and it has to hold across the type scale."
    },
    "measureMax": {
      "$value": "72ch",
      "$description": "the widest a paragraph may run before the eye loses the line return. Applies to prose, never to a data table cell."
    },
    "panel": {
      "$description": "Width ladder for floating and docked panels, consolidated 2026-09-27 from ten steps to six. Read through the Tailwind --container-* namespace as w-panel-*, min-w-panel-*, max-w-panel-*.",
      "xs": {
        "$value": "240px",
        "$description": "menu and popover minimum; the narrowest an auto-fill grid track may be squeezed"
      },
      "sm": {
        "$value": "320px",
        "$description": "hover card; popover and tooltip maximum; toast minimum; a listbox minimum"
      },
      "md": {
        "$value": "420px",
        "$description": "side drawer; menu, select and toast maximum"
      },
      "lg": {
        "$value": "560px",
        "$description": "dialog, command palette"
      },
      "xl": {
        "$value": "640px",
        "$description": "bottom sheet at sm and up"
      },
      "2xl": {
        "$value": "800px",
        "$description": "side drawer, wide; the split dialog"
      },
      "viewportMax": {
        "$type": "string",
        "$value": "92vw",
        "$description": "the widest a docked or centred panel may be on a narrow viewport (drawer, command palette)"
      }
    },
    "listboxMax": {
      "$value": "264px",
      "$description": "the tallest a listbox (Select, Combobox, MultiSelect) grows before it scrolls: six 44px rows"
    }
  },
  "z": {
    "$type": "number",
    "below": {
      "$value": -1,
      "$description": "behind its parent inside an isolated stacking context (the button well fill)"
    },
    "base": {
      "$value": 0
    },
    "lift": {
      "$value": 1,
      "$description": "one step up inside a component: a sticky table cell, segmented-control labels over the thumb, calendar nav over the grid"
    },
    "liftEdge": {
      "$value": 3,
      "$description": "above lifted cells inside a component: a table scroll-edge shadow"
    },
    "raised": {
      "$value": 10
    },
    "sticky": {
      "$value": 100
    },
    "overlay": {
      "$value": 1000
    },
    "dialog": {
      "$value": 1100
    },
    "popover": {
      "$value": 1200
    },
    "toast": {
      "$value": 1300
    },
    "tooltip": {
      "$value": 1400
    }
  },
  "opacity": {
    "$type": "number",
    "disabled": {
      "$value": 0.45
    },
    "scrim": {
      "$value": 0.6,
      "$description": "RETIRED for the modal scrim on 2026-09-23 and kept only so an existing consumer's opacity-(--opacity-scrim) does not break. The modal veil is now surface.overlayScrim, whose alpha lives in the colour per mode; nothing in the system reads this value any more. Do not use it for new work."
    },
    "hover": {
      "$value": 0.08
    },
    "press": {
      "$value": 0.12
    },
    "muted": {
      "$value": 0.6,
      "$description": "a secondary affordance or a muted glyph: a chip's dismiss button at rest, a native picker indicator, <Icon muted>"
    },
    "inactive": {
      "$value": "{opacity.disabled}",
      "$description": "present but not in force: an unsorted column's sort glyph. Same value as disabled, different meaning."
    },
    "faint": {
      "$value": 0.3,
      "$description": "a native picker indicator inside a disabled field"
    },
    "track": {
      "$value": 0.18,
      "$description": "the resting dots of a loader, before the wave lights them"
    },
    "pulseDim": {
      "$value": "{opacity.disabled}",
      "$description": "the dim end of a pulse (StatusDot, the ssx-pulse keyframes, the resting loader dots under reduced motion)"
    },
    "pulseRing": {
      "$value": "{opacity.muted}",
      "$description": "the starting strength of the StatusDot ring"
    }
  },
  "aspect": {
    "$type": "string",
    "$description": "Media aspect ratios: the set AspectRatio, Card, Dialog and BottomSheet offer, and nothing else.",
    "square": {
      "$value": "1 / 1"
    },
    "video": {
      "$value": "16 / 9"
    },
    "landscape": {
      "$value": "4 / 3"
    },
    "photo": {
      "$value": "3 / 2"
    },
    "cinema": {
      "$value": "21 / 9"
    },
    "portrait": {
      "$value": "9 / 16"
    },
    "banner": {
      "$value": "2 / 1",
      "$description": "a dialog or sheet header image"
    }
  },
  "glass": {
    "$description": "The translucent material behind GlassButton and the ChatLayout composer tray.",
    "blur": {
      "$type": "dimension",
      "$value": "12px"
    },
    "saturate": {
      "$type": "string",
      "$value": "180%"
    }
  },
  "shadow": {
    "$type": "shadow",
    "$description": "Depth is carried by BORDERS in this system, so shadows exist only for layers that float or lift: never a resting card. Six levels (2026-09-27), each LAYERED: 2-5 stacked shadows whose offset and blur double while the alpha stays low, which reads as real ambient + contact light instead of one grey smudge. Capped at 5 layers; static box-shadows are painted once and cost little, so do not TRANSITION a box-shadow on many elements (fade a pseudo-element's opacity instead). Authored separately per mode, because a shadow tuned for a white page is invisible on black, where the lighter surface carries the elevation and the shadow only softens the edge. In dark mode every level also carries a faint white top-edge highlight (3% at level 1 to 8% at level 6), because a black shadow on a black page reads as nothing.",
    "light": {
      "1": {
        "$value": "0 1px 1px rgba(23,23,23,.05), 0 1px 3px rgba(23,23,23,.05)",
        "$description": "level 1, lifted: a control or row lifted under the pointer, a sticky bar edge (2 layers)"
      },
      "2": {
        "$value": "0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 4px 10px rgba(23,23,23,.05)",
        "$description": "level 2, raised: popover, menu, toast (shadow.raised) (3 layers)"
      },
      "3": {
        "$value": "0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.05)",
        "$description": "level 3, floating: hover card, floating toolbar, a composer over a conversation (4 layers)"
      },
      "4": {
        "$value": "0 1px 2px rgba(23,23,23,.04), 0 3px 6px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.07)",
        "$description": "level 4, overlay: drawer, bottom sheet (shadow.overlay) (4 layers)"
      },
      "5": {
        "$value": "0 1px 1px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.04), 0 6px 12px rgba(23,23,23,.05), 0 12px 24px rgba(23,23,23,.06), 0 24px 48px rgba(23,23,23,.08)",
        "$description": "level 5, modal: dialog, command palette (5 layers)"
      },
      "6": {
        "$value": "0 1px 2px rgba(23,23,23,.04), 0 2px 4px rgba(23,23,23,.05), 0 8px 16px rgba(23,23,23,.06), 0 16px 32px rgba(23,23,23,.08), 0 32px 64px rgba(23,23,23,.1)",
        "$description": "level 6, dragging: the item held under the pointer, the highest thing on screen (5 layers)"
      }
    },
    "dark": {
      "1": {
        "$value": "inset 0 1px 0 rgba(255,255,255,.03), 0 1px 1px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4)",
        "$description": "level 1, lifted: a control or row lifted under the pointer, a sticky bar edge (2 layers, plus a top-edge highlight: on black the LIGHT carries the level, the shadow only softens the edge)"
      },
      "2": {
        "$value": "inset 0 1px 0 rgba(255,255,255,.04), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 4px 10px rgba(0,0,0,.45)",
        "$description": "level 2, raised: popover, menu, toast (shadow.raised) (3 layers, plus a top-edge highlight: on black the LIGHT carries the level, the shadow only softens the edge)"
      },
      "3": {
        "$value": "inset 0 1px 0 rgba(255,255,255,.05), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.45), 0 6px 12px rgba(0,0,0,.45), 0 12px 24px rgba(0,0,0,.4)",
        "$description": "level 3, floating: hover card, floating toolbar, a composer over a conversation (4 layers, plus a top-edge highlight: on black the LIGHT carries the level, the shadow only softens the edge)"
      },
      "4": {
        "$value": "inset 0 1px 0 rgba(255,255,255,.06), 0 1px 2px rgba(0,0,0,.5), 0 3px 6px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.45)",
        "$description": "level 4, overlay: drawer, bottom sheet (shadow.overlay) (4 layers, plus a top-edge highlight: on black the LIGHT carries the level, the shadow only softens the edge)"
      },
      "5": {
        "$value": "inset 0 1px 0 rgba(255,255,255,.07), 0 1px 1px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.5), 0 6px 12px rgba(0,0,0,.5), 0 12px 24px rgba(0,0,0,.5), 0 24px 48px rgba(0,0,0,.45)",
        "$description": "level 5, modal: dialog, command palette (5 layers, plus a top-edge highlight: on black the LIGHT carries the level, the shadow only softens the edge)"
      },
      "6": {
        "$value": "inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.5), 0 8px 16px rgba(0,0,0,.5), 0 16px 32px rgba(0,0,0,.5), 0 32px 64px rgba(0,0,0,.5)",
        "$description": "level 6, dragging: the item held under the pointer, the highest thing on screen (5 layers, plus a top-edge highlight: on black the LIGHT carries the level, the shadow only softens the edge)"
      }
    },
    "none": {
      "$value": "none"
    }
  },
  "layout": {
    "$description": "Page-level layout decisions that change at the sm (672px) step, emitted responsively like the type roles. Authored in px like every scale here; the build writes rem.",
    "gutter": {
      "$description": "The page gutter: the inline padding between the screen edge and content on a surface that owns the page edge (TopNav bar, AppShell content, a full-width Banner, the Toast viewport). 16px on phones (user decision 2026-09-24), 24px from sm - the value AppShell and Toast already used. Emitted as --space-gutter; the Tailwind utility is px-gutter.",
      "mobile": "16px",
      "desktop": "24px"
    }
  },
  "type": {
    "$description": "Composite type roles. One step at 672px. Weight never exceeds semibold on a heading, and leading always loosens as size drops. PRODUCT roles are capped at 28px mobile / 48px desktop. Body is 16px at every width and never smaller on mobile; every heading stays larger than body at every width; no role is more than 2.5x larger on desktop than on mobile, so 200% text zoom holds (all three enforced by check_scale_rules in scripts/build.py, decided 2026-09-23). The billboard.* roles are the MARKETING extension above that cap and are the only roles allowed to exceed it - see their description.",
    "billboard": {
      "$description": "MARKETING ONLY. The product scale tops out at hero/48px because a 48px headline is already loud inside an application. A landing page needs to be louder than that, and the failure mode when it cannot be is well documented: someone writes a one-off 72px rule next to the system and the whole scale stops meaning anything. So the scale is EXTENDED here rather than forked - same family, same weight cap, same tracking direction, four rungs above hero. Named billboard rather than display because type.display is already a product role at 36px and renaming it after adoption would be a breaking change. A billboard role inside an authenticated product screen is a defect, not a bold choice.",
      "sm": {
        "$description": "Section headline on a marketing page.",
        "mobile": {
          "size": "32px",
          "leading": 1.16,
          "tracking": "-0.015em",
          "weight": 600
        },
        "desktop": {
          "size": "56px",
          "leading": 1.06,
          "tracking": "-0.025em",
          "weight": 600
        }
      },
      "md": {
        "$description": "A landing page hero.",
        "mobile": {
          "size": "36px",
          "leading": 1.14,
          "tracking": "-0.02em",
          "weight": 600
        },
        "desktop": {
          "size": "72px",
          "leading": 1.04,
          "tracking": "-0.03em",
          "weight": 600
        }
      },
      "lg": {
        "$description": "A campaign or launch hero.",
        "mobile": {
          "size": "40px",
          "leading": 1.12,
          "tracking": "-0.02em",
          "weight": 600
        },
        "desktop": {
          "size": "96px",
          "leading": 1.02,
          "tracking": "-0.03em",
          "weight": 600
        }
      },
      "xl": {
        "$description": "One statement, full bleed. Rarely the right answer. Mobile is 48px (was 44px until 2026-09-23) so the desktop/mobile ratio is 120/48 = 2.5. A fluid or stepped headline whose largest size is more than 2.5x its smallest defeats 200% browser text zoom (WCAG 1.4.4): zooming a narrow window drops the page into the mobile rung, so the text barely grows. Every billboard rung is kept at or below 2.5x (lg 96/40 = 2.4, md 72/36 = 2.0, sm 56/32 = 1.75). Leading 1.08 is the 48px step.",
        "mobile": {
          "size": "48px",
          "leading": 1.08,
          "tracking": "-0.025em",
          "weight": 600
        },
        "desktop": {
          "size": "120px",
          "leading": 1.0,
          "tracking": "-0.035em",
          "weight": 600
        }
      }
    },
    "hero": {
      "$description": "One per page. Marketing and landing heroes only.",
      "mobile": {
        "size": "28px",
        "leading": 1.22,
        "tracking": "-0.01em",
        "weight": 600
      },
      "desktop": {
        "size": "48px",
        "leading": 1.08,
        "tracking": "-0.02em",
        "weight": 600
      }
    },
    "display": {
      "$description": "A major statement below the hero. Mobile is 28px (was 24px until 2026-09-23): with body at 16px on every width, the heading ladder has to step up with it or display, h1 and h2 crowd the body size and the hierarchy stops reading. 28px is exactly the product mobile cap, so display now shares that rung with hero on mobile; hero stays 28px because the cap forbids more, and the two still differ on desktop (48 vs 36). Leading and tracking follow the size (28px pairs with leading.heading 1.22 and -0.01em, same as hero mobile).",
      "mobile": {
        "size": "28px",
        "leading": 1.22,
        "tracking": "-0.01em",
        "weight": 600
      },
      "desktop": {
        "size": "36px",
        "leading": 1.15,
        "tracking": "-0.015em",
        "weight": 600
      }
    },
    "h1": {
      "$description": "The page title. Exactly once. Mobile is 24px (was 20px until 2026-09-23): a 20px page title over 16px body is a 1.25x step, too small to read as the title of the page on a phone. Leading 1.27 is the 24px step.",
      "mobile": {
        "size": "24px",
        "leading": 1.27,
        "tracking": "-0.005em",
        "weight": 600
      },
      "desktop": {
        "size": "28px",
        "leading": 1.22,
        "tracking": "-0.01em",
        "weight": 600
      }
    },
    "h2": {
      "$description": "A major section within a page. Mobile is 20px (was 18px until 2026-09-23) so it stays clearly above 16px body and clearly below the 24px h1. Leading 1.33 is the 20px step.",
      "mobile": {
        "size": "20px",
        "leading": 1.33,
        "tracking": "0em",
        "weight": 600
      },
      "desktop": {
        "size": "24px",
        "leading": 1.27,
        "tracking": "-0.005em",
        "weight": 600
      }
    },
    "h3": {
      "$description": "A subsection. Mobile is 18px (was 16px until 2026-09-23): at 16px it was the same size as body, so a subsection heading was distinguishable only by weight. Leading 1.37 is the 18px step.",
      "mobile": {
        "size": "18px",
        "leading": 1.37,
        "tracking": "0em",
        "weight": 600
      },
      "desktop": {
        "size": "20px",
        "leading": 1.33,
        "tracking": "0em",
        "weight": 600
      }
    },
    "bodyLg": {
      "$description": "Lede paragraph.",
      "mobile": {
        "size": "16px",
        "leading": 1.5,
        "tracking": "0em",
        "weight": 400
      },
      "desktop": {
        "size": "18px",
        "leading": 1.5,
        "tracking": "0em",
        "weight": 400
      }
    },
    "body": {
      "$description": "Default prose. 16px at EVERY width (mobile was 15px until 2026-09-23). Body copy is never smaller on a phone than on a desktop: the phone is read at arm's length in worse light, and 16px is the floor GOV.UK, Adobe Spectrum, Apple HIG (17pt), Carbon and Polaris all set for running text. This is BODY COPY only - control text (buttons, inputs, menus) stays on font.size.base 15px on desktop.",
      "mobile": {
        "size": "16px",
        "leading": 1.55,
        "tracking": "0em",
        "weight": 400
      },
      "desktop": {
        "size": "16px",
        "leading": 1.55,
        "tracking": "0em",
        "weight": 400
      }
    },
    "bodySm": {
      "$description": "Supporting text, help text.",
      "mobile": {
        "size": "13px",
        "leading": 1.6,
        "tracking": "0em",
        "weight": 400
      },
      "desktop": {
        "size": "13px",
        "leading": 1.6,
        "tracking": "0em",
        "weight": 400
      }
    },
    "label": {
      "$description": "Form labels, control text.",
      "mobile": {
        "size": "14px",
        "leading": 1.2,
        "tracking": "0em",
        "weight": 600
      },
      "desktop": {
        "size": "14px",
        "leading": 1.2,
        "tracking": "0em",
        "weight": 600
      }
    },
    "eyebrow": {
      "$description": "Uppercase kicker. Not a heading, so bold is allowed.",
      "mobile": {
        "size": "12px",
        "leading": 1.2,
        "tracking": "0.08em",
        "weight": 700
      },
      "desktop": {
        "size": "12px",
        "leading": 1.2,
        "tracking": "0.08em",
        "weight": 700
      }
    },
    "caption": {
      "$description": "Captions, metadata, timestamps.",
      "mobile": {
        "size": "12px",
        "leading": 1.6,
        "tracking": "0em",
        "weight": 400
      },
      "desktop": {
        "size": "12px",
        "leading": 1.6,
        "tracking": "0em",
        "weight": 400
      }
    },
    "code": {
      "$description": "Inline code and code blocks.",
      "mobile": {
        "size": "13px",
        "leading": 1.5,
        "tracking": "0em",
        "weight": 400
      },
      "desktop": {
        "size": "14px",
        "leading": 1.5,
        "tracking": "0em",
        "weight": 400
      }
    }
  }
}
`,fe=`{
  "$schema": "https://tr.designtokens.org/format/",
  "$description": "Semantic colour tokens. GENERATED by scripts/generate_semantic.py. Names are identical across every theme; only the alias target changes.",
  "semantic": {
    "$type": "color",
    "sst-light": {
      "surface": {
        "page": {
          "$value": "{color.neutral.light.1}",
          "$description": "the page itself. White in light, true black in dark - the user's own shipping value."
        },
        "subtle": {
          "$value": "{color.neutral.light.2}",
          "$description": "a quietly differentiated region on the page"
        },
        "default": {
          "$value": "{color.neutral.light.1}",
          "$description": "cards and panels. NOTE the asymmetry, and it is deliberate: in LIGHT mode a card is the SAME white as the page and is separated by its border - that is what borders-over-shadows means, and it is what their references actually do. In DARK mode a card is LIGHTER than the page, because shadows do not register on black and lightness has to carry elevation instead. This is why dark mode is authored as a second value set and never as an inversion."
        },
        "hover": {
          "$value": "{color.neutral.light.2}",
          "$description": "a surface being hovered"
        },
        "active": {
          "$value": "{color.neutral.light.3}",
          "$description": "a surface being pressed or selected"
        },
        "raised": {
          "$value": "{color.neutral.light.1}",
          "$description": "popovers, menus, dialogs. Lighter again in dark mode - one more elevation step."
        },
        "raisedHover": {
          "$value": "{color.neutral.light.3}",
          "$description": "a row or control being hovered ON a raised surface. surface.hover cannot do this job in dark mode: it resolves to neutral 4, which is DARKER than surface.raised at neutral 5, so a menu item hovered on a popover got quieter instead of louder and surface.active is the same value as the surface itself. Elevation reverses the direction a hover has to move in, which is exactly why dark mode is authored rather than inverted, and why the raised layer needs its own pair."
        },
        "raisedActive": {
          "$value": "{color.neutral.light.4}",
          "$description": "a row or control being pressed on a raised surface"
        },
        "sunken": {
          "$value": "{color.neutral.light.3}",
          "$description": "wells, code blocks, inset regions. Inverts direction between modes: recessed means darker than the surface in light, and darker still in dark."
        },
        "inverse": {
          "$value": "{color.neutral.light.12}",
          "$description": "an inverted block, e.g. a tooltip"
        },
        "imageScrim": {
          "$value": "{color.scrim}",
          "$description": "the veil over a photograph that carries text. Identical in both themes, because the photograph is identical in both themes. Paired with content.onImage, and the pair is gated against the worst case the scrim can sit on rather than against the scrim colour itself - see the audit."
        },
        "overlayScrim": {
          "$value": "{color.overlayScrim.light}",
          "$description": "the veil a modal lays over the page - dialog, drawer, bottom sheet, command palette. Near-black in BOTH themes, so the page behind always goes DARKER. It replaces surface.inverse at opacity.scrim, which in dark mode is a light grey and turned the page grey instead of dimming it (user decision 2026-09-23). The alpha is in the colour: consumers paint it at full opacity. NOT surface.imageScrim, which is a veil under white text on a photograph and is gated on a different question. Gated by the OVERLAY SCRIM gate in build.py: it must darken every theme's page, card and text, and the dialog panel must stay lighter than the page it dims."
        },
        "inverseSunken": {
          "$value": "{color.neutral.light.11}",
          "$description": "an inset region INSIDE an inverted block: a code chip, a keyboard key, a well. Without it, a code chip on an inverted card keeps its normal-surface fill and renders as a hard black slab on a light inverted card - the loudest thing on a surface whose whole job is to be quiet. Paired with content.inverse, which clears 6.19:1 on it in light and 8.33:1 in dark."
        },
        "tray": {
          "$value": "{color.neutral.light.3}",
          "$description": "a recessed surface a RAISED control sits on, one step below it: the attachment tray tucked behind a ChatComposer. Neutral 3 in both modes, so it reads as grey and lower than surface.raised in light (#F5F5F5 under white) and in dark (#121212 under #212121). Not surface.sunken, which is neutral 2 in dark and all but vanishes on the black page (2026-09-27)."
        },
        "brandSubtle": {
          "$value": "{color.sst.light.3}",
          "$description": "a brand-tinted region"
        },
        "brandSolid": {
          "$value": "{color.sst.light.solidAction}",
          "$description": "A brand-coloured surface THAT CARRIES TEXT: table headers, hero panels, filled banners, selected rows. It resolves to the SOLVED brand fill, not the raw brand hex, because white on SSB's literal #1D925B is 3.95:1 and fails AA at normal text sizes - and a 15px table header is normal text, not large. For SST the solved value IS the brand hex (#0245B9 already clears 8.22:1), so nothing changes there; for SSB it is three lightness points deeper, which is the same shift the buttons already take. The literal, locked brand hex still exists untouched at the primitive layer (color.sst.*.9 / color.ssb.*.9) for the logo, illustration and decorative fills - the places where no text sits on it."
        },
        "disabled": {
          "$value": "{color.neutral.light.4}",
          "$description": "a disabled control's fill. Deliberately one step DEEPER than surface.sunken: it used to resolve to the same #F5F5F5 in light mode, so an inset well and a switched-off control were the same picture. That collision has now been hit three times - the code block reading as disabled, a verifying OTP field reading as disabled, and a sunken chip that could not be told from a dead one - so the two are held apart by the DISTINCT gate in build.py. It also lines up with action.disabled.bg, which was already neutral 4."
        },
        "code": {
          "$value": "{color.neutral.light.12}",
          "$description": "a code block. It needs its own value because surface.sunken and surface.disabled resolve to the SAME #F5F5F5 in light mode, so a snippet and a switched-off input were the identical grey and the code read as unavailable rather than as code. A code surface is dark in BOTH themes - the convention every developer already has - which also means a snippet never has to be re-syntax-highlighted for a light page."
        },
        "codeHead": {
          "$value": "{color.neutral.light.11}",
          "$description": "the filename bar above a code block. One step off the block itself, so the two read as one object with a header rather than as two stacked panels."
        }
      },
      "shadow": {
        "1": {
          "$value": "{shadow.light.1}",
          "$description": "lifted: a control or row lifted under the pointer, a sticky bar edge"
        },
        "2": {
          "$value": "{shadow.light.2}",
          "$description": "raised: popover, menu, toast"
        },
        "3": {
          "$value": "{shadow.light.3}",
          "$description": "floating: hover card, floating toolbar, a composer over a conversation"
        },
        "4": {
          "$value": "{shadow.light.4}",
          "$description": "overlay: drawer, bottom sheet"
        },
        "5": {
          "$value": "{shadow.light.5}",
          "$description": "modal: dialog, command palette"
        },
        "6": {
          "$value": "{shadow.light.6}",
          "$description": "dragging: the item held under the pointer"
        },
        "raised": {
          "$value": "{shadow.light.2}",
          "$description": "floating layer: popover, menu, toast (= shadow.2)"
        },
        "overlay": {
          "$value": "{shadow.light.4}",
          "$description": "modal layer: dialog, drawer, sheet (= shadow.4)"
        }
      },
      "content": {
        "primary": {
          "$value": "{color.neutral.light.12}",
          "$description": "body and heading text"
        },
        "secondary": {
          "$value": "{color.neutral.light.11}",
          "$description": "supporting text, captions, metadata. The quietest text level there is - there is no tertiary."
        },
        "disabled": {
          "$value": "{color.neutral.light.8}",
          "$description": "text in a disabled control. Exempt from contrast minima."
        },
        "inverse": {
          "$value": "{color.neutral.light.1}",
          "$description": "text on surface.inverse"
        },
        "code": {
          "$value": "{color.neutral.light.1}",
          "$description": "code on surface.code. The light end of whichever ramp the mode uses, because the code surface is dark in both."
        },
        "codeKeyword": {
          "$value": "{color.info.dark.11}",
          "$description": "def, return, while - the words the language reserves"
        },
        "codeFunction": {
          "$value": "{color.warning.dark.11}",
          "$description": "a function or method name at its call or definition site"
        },
        "codeString": {
          "$value": "{color.success.dark.11}",
          "$description": "a string literal"
        },
        "codeNumber": {
          "$value": "{color.accent2.dark.11}",
          "$description": "a numeric literal"
        },
        "codeComment": {
          "$value": "{color.neutral.dark.10}",
          "$description": "a comment. The quietest rung that still clears AA on both code surfaces - a comment that cannot be read is worse than no comment, because the author thinks it is there."
        },
        "codeHead": {
          "$value": "{color.neutral.light.4}",
          "$description": "the filename and meta in a code block's header. Quieter than the code itself - it is a label on the snippet, not part of it."
        },
        "inverseSecondary": {
          "$value": "{color.neutral.light.8}",
          "$description": "supporting text, captions and metadata on surface.inverse. Without it an inverted card has exactly one text colour, so a name and the timestamp under it carry equal weight and the hierarchy that exists on every other surface collapses. There is deliberately NO inverseTertiary: the next step down is 5.26:1 in light but 3.44:1 in dark, so it cannot be authored to pass in both, and a third rung that fails half the time is worse than two rungs that always hold."
        },
        "brand": {
          "$value": "{color.sst.light.11}",
          "$description": "brand-coloured text. See the philosophy note on when this is allowed."
        },
        "link": {
          "$value": "{color.sst.light.11}",
          "$description": "a link at rest"
        },
        "linkHover": {
          "$value": "{color.sst.light.12}",
          "$description": "a link being hovered"
        },
        "linkInverse": {
          "$value": "{color.sst.dark.11}",
          "$description": "a link at rest on surface.inverse. It reads the brand ramp of the OPPOSITE mode, because that is the ramp already solved for text on a surface of this lightness. This is the token whose absence is most visible: a link on an inverted card was falling back to content.inverse, which made it the exact colour of the body text beside it, leaving the underline as the only thing saying it was a link."
        },
        "linkInverseHover": {
          "$value": "{color.sst.dark.12}",
          "$description": "a link being hovered on surface.inverse. One step deeper, the same direction the normal link hover takes."
        },
        "linkOnBrandSolid": {
          "$value": "{color.sst.light.onSolidAction}",
          "$description": "a link on surface.brandSolid. It is WHITE - the same value as content.onBrandSolid - and that is a decision, not an oversight. The tightest brand fill in the system is SSB light, where white itself is only 4.51:1; every tint tested lands below 4.5 (neutral 2 = 4.33, neutral 3 = 4.14). So on a brand fill a link is distinguished by a permanent underline that thickens on hover, never by hue. The token exists so that a link on a brand fill has exactly one legal thing to point at - without it the obvious reach is content.link, which is brand-on-brand and unreadable."
        },
        "onImage": {
          "$value": "{color.onImage}",
          "$description": "text on a photograph, over surface.imageScrim. Always white, in every theme and both brands - see the primitive for why a theme-flipping value cannot work here."
        },
        "onBrandSolid": {
          "$value": "{color.sst.light.onSolidAction}",
          "$description": "text on surface.brandSolid. ALWAYS white, on both brands and in both modes - one rule, no exceptions. The surface is chosen to make that legible rather than the label being changed to suit the surface."
        }
      },
      "border": {
        "decorative": {
          "$value": "{color.neutral.light.6}",
          "$description": "cards, dividers, table rules. NOT an affordance, so it is exempt from the 3:1 rule."
        },
        "subtle": {
          "$value": "{color.neutral.light.6}",
          "$description": "the quietest separator"
        },
        "raised": {
          "$value": "{color.neutral.light.6}",
          "$description": "the border of a FLOATING layer - menu, toast, popover, drawer, command palette. In light it is border.decorative and nothing more. In DARK it has to be a step lighter, because those components sit on surface.raised and the decorative border resolves to neutral 6 against a neutral-5 ground: #242424 on #212121, 1.04:1, an invisible edge. Shadows cannot cover for it either - they barely register on black, which is the same reason lightness carries elevation here. Neutral 8 is the user's own live 'strong border' value, so this buys the edge back without inventing a hex. Same shape of fix as surface.raisedHover: the raised layer needs its own pair."
        },
        "control": {
          "$value": "{color.neutral.light.9}",
          "$description": "inputs, selects, checkboxes. This IS the affordance, so WCAG 1.4.11 applies: >=3:1 against the page. Solved, not guessed."
        },
        "controlHover": {
          "$value": "{color.neutral.light.10}",
          "$description": "a control border being hovered"
        },
        "strong": {
          "$value": "{color.neutral.light.10}",
          "$description": "a deliberately heavy separator"
        },
        "inert": {
          "$value": "{color.neutral.light.7}",
          "$description": "the unfilled part of a track: a slider rail, a progress trough, a meter's remainder. It has to read as present-but-inactive in BOTH themes, which nothing else in the set does - surface.active is invisible against a dark card, border.decorative nearly so, and border.control is an affordance weight that makes a rail look interactive. It is not an affordance, so the 3:1 rule does not apply to it; what it must not be is absent, because a track with no visible extent gives a filled bar nothing to be a fraction OF."
        },
        "brand": {
          "$value": "{color.sst.light.9}",
          "$description": "a brand-coloured edge: a selected card, the active tab, today in a calendar. Step 10 in DARK mode (2026-09-27): step 9 is the locked brand hex in both modes, and on black it was 2.55:1, under the 3:1 a selection indicator needs. Gated against the page, a card and a raised surface in every theme."
        },
        "focus": {
          "$value": "{color.sst.light.focusRing}",
          "$description": "the focus ring. 2px wide, 2px offset. Solved to clear 3:1 against every surface it can appear over."
        }
      },
      "action": {
        "primary": {
          "bg": {
            "$value": "{color.sst.light.solidAction}",
            "$description": "primary button fill. SOLVED against two constraints: label >=4.5:1, and fill >=3:1 against the page so the edge is perceivable."
          },
          "bgHover": {
            "$value": "{color.sst.light.solidActionHover}",
            "$description": "primary button, hovered. One step LIGHTER than rest (user decision 2026-09-23: hover activates, it does not dull). The label drops below 4.5:1 on most themes - a declared exception, see build.py."
          },
          "bgActive": {
            "$value": "{color.sst.light.solidActionActive}",
            "$description": "primary button, pressed. Darker than rest; label and 1.4.11 edge both hold."
          },
          "borderHover": {
            "$value": "{color.sst.light.solidActionHoverBorder}",
            "$description": "primary button edge, hovered. One step lighter than the hovered fill: a lit edge. Transparent at rest, so the 1px is reserved and hover causes no layout shift."
          },
          "fg": {
            "$value": "{color.sst.light.onSolidAction}",
            "$description": "primary button label. PAIRED - never override."
          }
        },
        "secondary": {
          "bg": {
            "$value": "{color.neutral.light.1}",
            "$description": "secondary button fill"
          },
          "bgHover": {
            "$value": "{color.sst.light.2}",
            "$description": "secondary button, hovered. A brand WASH, not a greyer grey: in light the old N3 read as dimming, and brand 2 is as luminous as the white rest but chromatic, so it reads as switched on. In dark, brand 6 - brand 4 measured lighter than the N3 rest (0.009 vs 0.006 luminance) but read as a darker navy on screen."
          },
          "bgActive": {
            "$value": "{color.sst.light.4}",
            "$description": "secondary button, pressed. DARKER than rest in both modes - in dark the old N5 was lighter than the N3 rest, so pressing brightened the button."
          },
          "fg": {
            "$value": "{color.neutral.light.12}",
            "$description": "secondary button label"
          },
          "border": {
            "$value": "{color.neutral.light.9}",
            "$description": "secondary button edge. 3:1, because the border is the only thing making it a button."
          },
          "borderHover": {
            "$value": "{color.sst.light.8}",
            "$description": "secondary button edge, hovered. A LIGHTER, brand-coloured edge than the grey rest border - the same 'lit edge' the solid buttons get. It is under 3:1 against the page in light; hover is transient and the rest edge carries 1.4.11."
          }
        },
        "tertiary": {
          "bg": {
            "$value": "{color.transparent}",
            "$description": "ghost button, no fill at rest"
          },
          "bgHover": {
            "$value": "{color.sst.light.2}",
            "$description": "ghost button, hovered. Same brand wash as secondary, for the same reason."
          },
          "bgActive": {
            "$value": "{color.sst.light.4}",
            "$description": "ghost button, pressed. Darker than hover. In dark nothing is darker than a transparent rest on black, so this is the floor."
          },
          "borderHover": {
            "$value": "{color.sst.light.8}",
            "$description": "ghost button edge, hovered. Transparent at rest, so the 1px is reserved."
          },
          "fg": {
            "$value": "{color.sst.light.11}",
            "$description": "ghost button label"
          }
        },
        "danger": {
          "bg": {
            "$value": "{color.danger.light.solidAction}",
            "$description": "destructive button fill"
          },
          "bgHover": {
            "$value": "{color.danger.light.solidActionHover}",
            "$description": "destructive button, hovered"
          },
          "bgActive": {
            "$value": "{color.danger.light.solidActionActive}",
            "$description": "destructive button, pressed"
          },
          "borderHover": {
            "$value": "{color.danger.light.solidActionHoverBorder}",
            "$description": "destructive button edge, hovered. Lighter than the hovered fill."
          },
          "fg": {
            "$value": "{color.danger.light.onSolidAction}",
            "$description": "destructive button label"
          }
        },
        "neutral": {
          "bgHover": {
            "$value": "{color.neutral.light.1}",
            "$description": "neutral button, hovered. White in light - brighter than the transparent rest over a subtle region, never a greyer grey. Lighter than the page in dark."
          },
          "bgActive": {
            "$value": "{color.neutral.light.4}",
            "$description": "neutral button, pressed. Darker than hover."
          },
          "borderHover": {
            "$value": "{color.neutral.light.8}",
            "$description": "neutral button edge, hovered. Lighter than the rest control border in light; in dark a step lighter than the hovered fill."
          }
        },
        "disabled": {
          "bg": {
            "$value": "{color.neutral.light.4}",
            "$description": "any disabled button fill"
          },
          "fg": {
            "$value": "{color.neutral.light.8}",
            "$description": "any disabled button label"
          },
          "border": {
            "$value": "{color.neutral.light.6}",
            "$description": "any disabled button edge"
          }
        }
      },
      "field": {
        "bg": {
          "$value": "{color.neutral.light.1}",
          "$description": "input fill at rest. White on light; lifted off black in dark."
        },
        "bgHover": {
          "$value": "{color.neutral.light.2}",
          "$description": "input fill, hovered"
        },
        "bgDisabled": {
          "$value": "{color.neutral.light.4}",
          "$description": "input fill, disabled. Follows surface.disabled exactly - a disabled input and a disabled anything-else are the same state and should not be two greys."
        },
        "border": {
          "$value": "{color.neutral.light.9}",
          "$description": "input edge at rest. 3:1 - the affordance."
        },
        "borderHover": {
          "$value": "{color.neutral.light.10}",
          "$description": "input edge, hovered"
        },
        "borderFocus": {
          "$value": "{color.sst.light.focusRing}",
          "$description": "input edge, focused"
        },
        "content": {
          "$value": "{color.neutral.light.12}",
          "$description": "text typed into the input"
        },
        "placeholder": {
          "$value": "{color.neutral.light.10}",
          "$description": "placeholder text"
        }
      },
      "accent1": {
        "surface": {
          "$value": "{color.accent1.light.3}",
          "$description": "a soft yellow region: a highlight block, a callout, the wash behind a pulled-out stat. In dark mode this is a deep amber, not a pale one - the region reads as yellow-tinted in both."
        },
        "border": {
          "$value": "{color.accent1.light.7}",
          "$description": "edge of an accent1 region. This is what gives a yellow fill a perceivable boundary, because the fill itself is only 1.42:1 against a white page and cannot provide one."
        },
        "content": {
          "$value": "{color.accent1.light.11}",
          "$description": "text on accent1.surface. It is a dark olive, not a yellow, and that is not a bug: a yellow that clears 4.5:1 as text has stopped being yellow. The BRIGHT value lives at accent1.solid, where it is a ground rather than ink."
        },
        "solid": {
          "$value": "{color.accent1.light.solidHighlight}",
          "$description": "THE bright yellow. Highlight markers, the one flag on a page, a 'new' pip, the swipe behind a headline word. Same hex in light and dark. It is NOT an action: it has no Action in its name, it fails 1.4.11 against a white page, and it must never be the only thing telling a user something is clickable."
        },
        "onSolid": {
          "$value": "{color.accent1.light.onSolidHighlight}",
          "$description": "the label on accent1.solid. Near-black, in BOTH modes and on BOTH brands, because the fill is the same yellow everywhere. Never white."
        }
      },
      "brandTint": {
        "surface": {
          "$value": "{color.brandTint.sst.surface}",
          "$description": "the supplied brand wash as a fill. Badges, highlight blocks, callouts. Identical in light and dark - this is how their existing dark pages already use it."
        },
        "content": {
          "$value": "{color.brandTint.sst.contentMax}",
          "$description": "text on brandTint.surface"
        },
        "border": {
          "$value": "{color.brandTint.sst.border}",
          "$description": "edge of a brandTint-filled surface"
        }
      },
      "accent2": {
        "surface": {
          "$value": "{color.accent2.light.3}",
          "$description": "a soft orange region"
        },
        "border": {
          "$value": "{color.accent2.light.7}",
          "$description": "edge of an accent2 region"
        },
        "content": {
          "$value": "{color.accent2.light.11}",
          "$description": "orange text. Highlight only, never body copy."
        },
        "solid": {
          "$value": "{color.accent2.light.solidAction}",
          "$description": "a solid orange fill that can carry a label"
        },
        "onSolid": {
          "$value": "{color.accent2.light.onSolidAction}",
          "$description": "the label on accent2.solid"
        }
      },
      "onImage": {
        "ink": {
          "$value": "{color.onImage}",
          "$description": "text and icons on a photograph's scrim (= content.onImage)"
        },
        "inkSecondary": {
          "$value": "{color.neutral.light.7}",
          "$description": "supporting text on a photograph's scrim. Gated against the worst case, the scrim over white"
        },
        "link": {
          "$value": "{color.onImage}",
          "$description": "a link on a photograph's scrim"
        },
        "linkHover": {
          "$value": "{color.onImage}",
          "$description": "a link on a photograph's scrim, hovered (the underline thickens)"
        },
        "action": {
          "fg": {
            "$value": "{color.neutral.light.12}",
            "$description": "label of the white action on a photograph"
          },
          "fgHover": {
            "$value": "{color.neutral.light.12}",
            "$description": "that label, hovered or pressed"
          },
          "bgHover": {
            "$value": "{color.sst.light.4}",
            "$description": "the white action, hovered: a brand wash"
          },
          "bgActive": {
            "$value": "{color.sst.light.6}",
            "$description": "the white action, pressed"
          }
        },
        "wash": {
          "bgHover": {
            "$value": "{color.neutral.light.10}",
            "$description": "an outline or ghost action on a photograph, hovered: an opaque grey the white ink holds on"
          },
          "bgActive": {
            "$value": "{color.neutral.light.12}",
            "$description": "an outline or ghost action on a photograph, pressed"
          }
        }
      },
      "glass": {
        "surface": {
          "$value": "{color.glass.page.light.rest}",
          "$description": "a glass control's tint on the page (mode-aware)"
        },
        "surfaceHover": {
          "$value": "{color.glass.page.light.hover}",
          "$description": "that tint, hovered"
        },
        "surfaceActive": {
          "$value": "{color.glass.page.light.active}",
          "$description": "that tint, pressed"
        },
        "onImage": {
          "surface": {
            "$value": "{color.glass.image.rest}",
            "$description": "a glass control's white frost over a photograph's scrim"
          },
          "surfaceHover": {
            "$value": "{color.glass.image.hover}",
            "$description": "that frost, hovered"
          },
          "surfaceActive": {
            "$value": "{color.glass.image.active}",
            "$description": "that frost, pressed (darker, not whiter)"
          }
        },
        "highlight": {
          "$value": "{color.onImage}",
          "$description": "the light on glass: the sheen and the rim. White in every mode, because light does not change colour with the theme"
        }
      },
      "status": {
        "success": {
          "surface": {
            "$value": "{color.success.light.3}",
            "$description": "success banner or badge fill"
          },
          "border": {
            "$value": "{color.success.light.7}",
            "$description": "success edge"
          },
          "content": {
            "$value": "{color.success.light.11}",
            "$description": "success text on success.surface"
          },
          "icon": {
            "$value": "{color.success.light.11}",
            "$description": "success icon"
          },
          "solid": {
            "$value": "{color.success.light.solidAction}",
            "$description": "solid success fill"
          },
          "onSolid": {
            "$value": "{color.success.light.onSolidAction}",
            "$description": "label on the solid success fill"
          }
        },
        "warning": {
          "surface": {
            "$value": "{color.warning.light.3}",
            "$description": "warning banner or badge fill"
          },
          "border": {
            "$value": "{color.warning.light.7}",
            "$description": "warning edge"
          },
          "content": {
            "$value": "{color.warning.light.11}",
            "$description": "warning text on warning.surface"
          },
          "icon": {
            "$value": "{color.warning.light.11}",
            "$description": "warning icon"
          },
          "solid": {
            "$value": "{color.warning.light.solidAction}",
            "$description": "solid warning fill"
          },
          "onSolid": {
            "$value": "{color.warning.light.onSolidAction}",
            "$description": "label on the solid warning fill"
          }
        },
        "danger": {
          "surface": {
            "$value": "{color.danger.light.3}",
            "$description": "danger banner or badge fill"
          },
          "border": {
            "$value": "{color.danger.light.7}",
            "$description": "danger edge"
          },
          "content": {
            "$value": "{color.danger.light.11}",
            "$description": "danger text on danger.surface"
          },
          "icon": {
            "$value": "{color.danger.light.11}",
            "$description": "danger icon"
          },
          "solid": {
            "$value": "{color.danger.light.solidAction}",
            "$description": "solid danger fill"
          },
          "onSolid": {
            "$value": "{color.danger.light.onSolidAction}",
            "$description": "label on the solid danger fill"
          }
        },
        "info": {
          "surface": {
            "$value": "{color.info.light.3}",
            "$description": "info banner or badge fill"
          },
          "border": {
            "$value": "{color.info.light.7}",
            "$description": "info edge"
          },
          "content": {
            "$value": "{color.info.light.11}",
            "$description": "info text on info.surface"
          },
          "icon": {
            "$value": "{color.info.light.11}",
            "$description": "info icon"
          },
          "solid": {
            "$value": "{color.info.light.solidAction}",
            "$description": "solid info fill"
          },
          "onSolid": {
            "$value": "{color.info.light.onSolidAction}",
            "$description": "label on the solid info fill"
          }
        }
      }
    },
    "sst-dark": {
      "surface": {
        "page": {
          "$value": "{color.neutral.dark.1}",
          "$description": "the page itself. White in light, true black in dark - the user's own shipping value."
        },
        "subtle": {
          "$value": "{color.neutral.dark.2}",
          "$description": "a quietly differentiated region on the page"
        },
        "default": {
          "$value": "{color.neutral.dark.3}",
          "$description": "cards and panels. NOTE the asymmetry, and it is deliberate: in LIGHT mode a card is the SAME white as the page and is separated by its border - that is what borders-over-shadows means, and it is what their references actually do. In DARK mode a card is LIGHTER than the page, because shadows do not register on black and lightness has to carry elevation instead. This is why dark mode is authored as a second value set and never as an inversion."
        },
        "hover": {
          "$value": "{color.neutral.dark.4}",
          "$description": "a surface being hovered"
        },
        "active": {
          "$value": "{color.neutral.dark.5}",
          "$description": "a surface being pressed or selected"
        },
        "raised": {
          "$value": "{color.neutral.dark.5}",
          "$description": "popovers, menus, dialogs. Lighter again in dark mode - one more elevation step."
        },
        "raisedHover": {
          "$value": "{color.neutral.dark.7}",
          "$description": "a row or control being hovered ON a raised surface. surface.hover cannot do this job in dark mode: it resolves to neutral 4, which is DARKER than surface.raised at neutral 5, so a menu item hovered on a popover got quieter instead of louder and surface.active is the same value as the surface itself. Elevation reverses the direction a hover has to move in, which is exactly why dark mode is authored rather than inverted, and why the raised layer needs its own pair."
        },
        "raisedActive": {
          "$value": "{color.neutral.dark.8}",
          "$description": "a row or control being pressed on a raised surface"
        },
        "sunken": {
          "$value": "{color.neutral.dark.2}",
          "$description": "wells, code blocks, inset regions. Inverts direction between modes: recessed means darker than the surface in light, and darker still in dark."
        },
        "inverse": {
          "$value": "{color.neutral.dark.12}",
          "$description": "an inverted block, e.g. a tooltip"
        },
        "imageScrim": {
          "$value": "{color.scrim}",
          "$description": "the veil over a photograph that carries text. Identical in both themes, because the photograph is identical in both themes. Paired with content.onImage, and the pair is gated against the worst case the scrim can sit on rather than against the scrim colour itself - see the audit."
        },
        "overlayScrim": {
          "$value": "{color.overlayScrim.dark}",
          "$description": "the veil a modal lays over the page - dialog, drawer, bottom sheet, command palette. Near-black in BOTH themes, so the page behind always goes DARKER. It replaces surface.inverse at opacity.scrim, which in dark mode is a light grey and turned the page grey instead of dimming it (user decision 2026-09-23). The alpha is in the colour: consumers paint it at full opacity. NOT surface.imageScrim, which is a veil under white text on a photograph and is gated on a different question. Gated by the OVERLAY SCRIM gate in build.py: it must darken every theme's page, card and text, and the dialog panel must stay lighter than the page it dims."
        },
        "inverseSunken": {
          "$value": "{color.neutral.dark.11}",
          "$description": "an inset region INSIDE an inverted block: a code chip, a keyboard key, a well. Without it, a code chip on an inverted card keeps its normal-surface fill and renders as a hard black slab on a light inverted card - the loudest thing on a surface whose whole job is to be quiet. Paired with content.inverse, which clears 6.19:1 on it in light and 8.33:1 in dark."
        },
        "tray": {
          "$value": "{color.neutral.dark.3}",
          "$description": "a recessed surface a RAISED control sits on, one step below it: the attachment tray tucked behind a ChatComposer. Neutral 3 in both modes, so it reads as grey and lower than surface.raised in light (#F5F5F5 under white) and in dark (#121212 under #212121). Not surface.sunken, which is neutral 2 in dark and all but vanishes on the black page (2026-09-27)."
        },
        "brandSubtle": {
          "$value": "{color.sst.dark.3}",
          "$description": "a brand-tinted region"
        },
        "brandSolid": {
          "$value": "{color.sst.dark.solidAction}",
          "$description": "A brand-coloured surface THAT CARRIES TEXT: table headers, hero panels, filled banners, selected rows. It resolves to the SOLVED brand fill, not the raw brand hex, because white on SSB's literal #1D925B is 3.95:1 and fails AA at normal text sizes - and a 15px table header is normal text, not large. For SST the solved value IS the brand hex (#0245B9 already clears 8.22:1), so nothing changes there; for SSB it is three lightness points deeper, which is the same shift the buttons already take. The literal, locked brand hex still exists untouched at the primitive layer (color.sst.*.9 / color.ssb.*.9) for the logo, illustration and decorative fills - the places where no text sits on it."
        },
        "disabled": {
          "$value": "{color.neutral.dark.4}",
          "$description": "a disabled control's fill. Deliberately one step DEEPER than surface.sunken: it used to resolve to the same #F5F5F5 in light mode, so an inset well and a switched-off control were the same picture. That collision has now been hit three times - the code block reading as disabled, a verifying OTP field reading as disabled, and a sunken chip that could not be told from a dead one - so the two are held apart by the DISTINCT gate in build.py. It also lines up with action.disabled.bg, which was already neutral 4."
        },
        "code": {
          "$value": "{color.neutral.dark.2}",
          "$description": "a code block. It needs its own value because surface.sunken and surface.disabled resolve to the SAME #F5F5F5 in light mode, so a snippet and a switched-off input were the identical grey and the code read as unavailable rather than as code. A code surface is dark in BOTH themes - the convention every developer already has - which also means a snippet never has to be re-syntax-highlighted for a light page."
        },
        "codeHead": {
          "$value": "{color.neutral.dark.4}",
          "$description": "the filename bar above a code block. One step off the block itself, so the two read as one object with a header rather than as two stacked panels."
        }
      },
      "shadow": {
        "1": {
          "$value": "{shadow.dark.1}",
          "$description": "lifted: a control or row lifted under the pointer, a sticky bar edge"
        },
        "2": {
          "$value": "{shadow.dark.2}",
          "$description": "raised: popover, menu, toast"
        },
        "3": {
          "$value": "{shadow.dark.3}",
          "$description": "floating: hover card, floating toolbar, a composer over a conversation"
        },
        "4": {
          "$value": "{shadow.dark.4}",
          "$description": "overlay: drawer, bottom sheet"
        },
        "5": {
          "$value": "{shadow.dark.5}",
          "$description": "modal: dialog, command palette"
        },
        "6": {
          "$value": "{shadow.dark.6}",
          "$description": "dragging: the item held under the pointer"
        },
        "raised": {
          "$value": "{shadow.dark.2}",
          "$description": "floating layer: popover, menu, toast (= shadow.2)"
        },
        "overlay": {
          "$value": "{shadow.dark.4}",
          "$description": "modal layer: dialog, drawer, sheet (= shadow.4)"
        }
      },
      "content": {
        "primary": {
          "$value": "{color.neutral.dark.12}",
          "$description": "body and heading text"
        },
        "secondary": {
          "$value": "{color.neutral.dark.11}",
          "$description": "supporting text, captions, metadata. The quietest text level there is - there is no tertiary."
        },
        "disabled": {
          "$value": "{color.neutral.dark.8}",
          "$description": "text in a disabled control. Exempt from contrast minima."
        },
        "inverse": {
          "$value": "{color.neutral.dark.1}",
          "$description": "text on surface.inverse"
        },
        "code": {
          "$value": "{color.neutral.dark.12}",
          "$description": "code on surface.code. The light end of whichever ramp the mode uses, because the code surface is dark in both."
        },
        "codeKeyword": {
          "$value": "{color.info.dark.11}",
          "$description": "def, return, while - the words the language reserves"
        },
        "codeFunction": {
          "$value": "{color.warning.dark.11}",
          "$description": "a function or method name at its call or definition site"
        },
        "codeString": {
          "$value": "{color.success.dark.11}",
          "$description": "a string literal"
        },
        "codeNumber": {
          "$value": "{color.accent2.dark.11}",
          "$description": "a numeric literal"
        },
        "codeComment": {
          "$value": "{color.neutral.dark.10}",
          "$description": "a comment. The quietest rung that still clears AA on both code surfaces - a comment that cannot be read is worse than no comment, because the author thinks it is there."
        },
        "codeHead": {
          "$value": "{color.neutral.dark.11}",
          "$description": "the filename and meta in a code block's header. Quieter than the code itself - it is a label on the snippet, not part of it."
        },
        "inverseSecondary": {
          "$value": "{color.neutral.dark.8}",
          "$description": "supporting text, captions and metadata on surface.inverse. Without it an inverted card has exactly one text colour, so a name and the timestamp under it carry equal weight and the hierarchy that exists on every other surface collapses. There is deliberately NO inverseTertiary: the next step down is 5.26:1 in light but 3.44:1 in dark, so it cannot be authored to pass in both, and a third rung that fails half the time is worse than two rungs that always hold."
        },
        "brand": {
          "$value": "{color.sst.dark.11}",
          "$description": "brand-coloured text. See the philosophy note on when this is allowed."
        },
        "link": {
          "$value": "{color.sst.dark.11}",
          "$description": "a link at rest"
        },
        "linkHover": {
          "$value": "{color.sst.dark.12}",
          "$description": "a link being hovered"
        },
        "linkInverse": {
          "$value": "{color.sst.light.11}",
          "$description": "a link at rest on surface.inverse. It reads the brand ramp of the OPPOSITE mode, because that is the ramp already solved for text on a surface of this lightness. This is the token whose absence is most visible: a link on an inverted card was falling back to content.inverse, which made it the exact colour of the body text beside it, leaving the underline as the only thing saying it was a link."
        },
        "linkInverseHover": {
          "$value": "{color.sst.light.12}",
          "$description": "a link being hovered on surface.inverse. One step deeper, the same direction the normal link hover takes."
        },
        "linkOnBrandSolid": {
          "$value": "{color.sst.dark.onSolidAction}",
          "$description": "a link on surface.brandSolid. It is WHITE - the same value as content.onBrandSolid - and that is a decision, not an oversight. The tightest brand fill in the system is SSB light, where white itself is only 4.51:1; every tint tested lands below 4.5 (neutral 2 = 4.33, neutral 3 = 4.14). So on a brand fill a link is distinguished by a permanent underline that thickens on hover, never by hue. The token exists so that a link on a brand fill has exactly one legal thing to point at - without it the obvious reach is content.link, which is brand-on-brand and unreadable."
        },
        "onImage": {
          "$value": "{color.onImage}",
          "$description": "text on a photograph, over surface.imageScrim. Always white, in every theme and both brands - see the primitive for why a theme-flipping value cannot work here."
        },
        "onBrandSolid": {
          "$value": "{color.sst.dark.onSolidAction}",
          "$description": "text on surface.brandSolid. ALWAYS white, on both brands and in both modes - one rule, no exceptions. The surface is chosen to make that legible rather than the label being changed to suit the surface."
        }
      },
      "border": {
        "decorative": {
          "$value": "{color.neutral.dark.6}",
          "$description": "cards, dividers, table rules. NOT an affordance, so it is exempt from the 3:1 rule."
        },
        "subtle": {
          "$value": "{color.neutral.dark.6}",
          "$description": "the quietest separator"
        },
        "raised": {
          "$value": "{color.neutral.dark.8}",
          "$description": "the border of a FLOATING layer - menu, toast, popover, drawer, command palette. In light it is border.decorative and nothing more. In DARK it has to be a step lighter, because those components sit on surface.raised and the decorative border resolves to neutral 6 against a neutral-5 ground: #242424 on #212121, 1.04:1, an invisible edge. Shadows cannot cover for it either - they barely register on black, which is the same reason lightness carries elevation here. Neutral 8 is the user's own live 'strong border' value, so this buys the edge back without inventing a hex. Same shape of fix as surface.raisedHover: the raised layer needs its own pair."
        },
        "control": {
          "$value": "{color.neutral.dark.9}",
          "$description": "inputs, selects, checkboxes. This IS the affordance, so WCAG 1.4.11 applies: >=3:1 against the page. Solved, not guessed."
        },
        "controlHover": {
          "$value": "{color.neutral.dark.10}",
          "$description": "a control border being hovered"
        },
        "strong": {
          "$value": "{color.neutral.dark.10}",
          "$description": "a deliberately heavy separator"
        },
        "inert": {
          "$value": "{color.neutral.dark.8}",
          "$description": "the unfilled part of a track: a slider rail, a progress trough, a meter's remainder. It has to read as present-but-inactive in BOTH themes, which nothing else in the set does - surface.active is invisible against a dark card, border.decorative nearly so, and border.control is an affordance weight that makes a rail look interactive. It is not an affordance, so the 3:1 rule does not apply to it; what it must not be is absent, because a track with no visible extent gives a filled bar nothing to be a fraction OF."
        },
        "brand": {
          "$value": "{color.sst.dark.10}",
          "$description": "a brand-coloured edge: a selected card, the active tab, today in a calendar. Step 10 in DARK mode (2026-09-27): step 9 is the locked brand hex in both modes, and on black it was 2.55:1, under the 3:1 a selection indicator needs. Gated against the page, a card and a raised surface in every theme."
        },
        "focus": {
          "$value": "{color.sst.dark.focusRing}",
          "$description": "the focus ring. 2px wide, 2px offset. Solved to clear 3:1 against every surface it can appear over."
        }
      },
      "action": {
        "primary": {
          "bg": {
            "$value": "{color.sst.dark.solidAction}",
            "$description": "primary button fill. SOLVED against two constraints: label >=4.5:1, and fill >=3:1 against the page so the edge is perceivable."
          },
          "bgHover": {
            "$value": "{color.sst.dark.solidActionHover}",
            "$description": "primary button, hovered. One step LIGHTER than rest (user decision 2026-09-23: hover activates, it does not dull). The label drops below 4.5:1 on most themes - a declared exception, see build.py."
          },
          "bgActive": {
            "$value": "{color.sst.dark.solidActionActive}",
            "$description": "primary button, pressed. Darker than rest; label and 1.4.11 edge both hold."
          },
          "borderHover": {
            "$value": "{color.sst.dark.solidActionHoverBorder}",
            "$description": "primary button edge, hovered. One step lighter than the hovered fill: a lit edge. Transparent at rest, so the 1px is reserved and hover causes no layout shift."
          },
          "fg": {
            "$value": "{color.sst.dark.onSolidAction}",
            "$description": "primary button label. PAIRED - never override."
          }
        },
        "secondary": {
          "bg": {
            "$value": "{color.neutral.dark.3}",
            "$description": "secondary button fill"
          },
          "bgHover": {
            "$value": "{color.sst.dark.6}",
            "$description": "secondary button, hovered. A brand WASH, not a greyer grey: in light the old N3 read as dimming, and brand 2 is as luminous as the white rest but chromatic, so it reads as switched on. In dark, brand 6 - brand 4 measured lighter than the N3 rest (0.009 vs 0.006 luminance) but read as a darker navy on screen."
          },
          "bgActive": {
            "$value": "{color.sst.dark.2}",
            "$description": "secondary button, pressed. DARKER than rest in both modes - in dark the old N5 was lighter than the N3 rest, so pressing brightened the button."
          },
          "fg": {
            "$value": "{color.neutral.dark.12}",
            "$description": "secondary button label"
          },
          "border": {
            "$value": "{color.neutral.dark.9}",
            "$description": "secondary button edge. 3:1, because the border is the only thing making it a button."
          },
          "borderHover": {
            "$value": "{color.sst.dark.10}",
            "$description": "secondary button edge, hovered. A LIGHTER, brand-coloured edge than the grey rest border - the same 'lit edge' the solid buttons get. It is under 3:1 against the page in light; hover is transient and the rest edge carries 1.4.11."
          }
        },
        "tertiary": {
          "bg": {
            "$value": "{color.transparent}",
            "$description": "ghost button, no fill at rest"
          },
          "bgHover": {
            "$value": "{color.sst.dark.6}",
            "$description": "ghost button, hovered. Same brand wash as secondary, for the same reason."
          },
          "bgActive": {
            "$value": "{color.sst.dark.2}",
            "$description": "ghost button, pressed. Darker than hover. In dark nothing is darker than a transparent rest on black, so this is the floor."
          },
          "borderHover": {
            "$value": "{color.sst.dark.10}",
            "$description": "ghost button edge, hovered. Transparent at rest, so the 1px is reserved."
          },
          "fg": {
            "$value": "{color.sst.dark.11}",
            "$description": "ghost button label"
          }
        },
        "danger": {
          "bg": {
            "$value": "{color.danger.dark.solidAction}",
            "$description": "destructive button fill"
          },
          "bgHover": {
            "$value": "{color.danger.dark.solidActionHover}",
            "$description": "destructive button, hovered"
          },
          "bgActive": {
            "$value": "{color.danger.dark.solidActionActive}",
            "$description": "destructive button, pressed"
          },
          "borderHover": {
            "$value": "{color.danger.dark.solidActionHoverBorder}",
            "$description": "destructive button edge, hovered. Lighter than the hovered fill."
          },
          "fg": {
            "$value": "{color.danger.dark.onSolidAction}",
            "$description": "destructive button label"
          }
        },
        "neutral": {
          "bgHover": {
            "$value": "{color.neutral.dark.5}",
            "$description": "neutral button, hovered. White in light - brighter than the transparent rest over a subtle region, never a greyer grey. Lighter than the page in dark."
          },
          "bgActive": {
            "$value": "{color.neutral.dark.2}",
            "$description": "neutral button, pressed. Darker than hover."
          },
          "borderHover": {
            "$value": "{color.neutral.dark.8}",
            "$description": "neutral button edge, hovered. Lighter than the rest control border in light; in dark a step lighter than the hovered fill."
          }
        },
        "disabled": {
          "bg": {
            "$value": "{color.neutral.dark.4}",
            "$description": "any disabled button fill"
          },
          "fg": {
            "$value": "{color.neutral.dark.8}",
            "$description": "any disabled button label"
          },
          "border": {
            "$value": "{color.neutral.dark.6}",
            "$description": "any disabled button edge"
          }
        }
      },
      "field": {
        "bg": {
          "$value": "{color.neutral.dark.3}",
          "$description": "input fill at rest. White on light; lifted off black in dark."
        },
        "bgHover": {
          "$value": "{color.neutral.dark.4}",
          "$description": "input fill, hovered"
        },
        "bgDisabled": {
          "$value": "{color.neutral.dark.4}",
          "$description": "input fill, disabled. Follows surface.disabled exactly - a disabled input and a disabled anything-else are the same state and should not be two greys."
        },
        "border": {
          "$value": "{color.neutral.dark.9}",
          "$description": "input edge at rest. 3:1 - the affordance."
        },
        "borderHover": {
          "$value": "{color.neutral.dark.10}",
          "$description": "input edge, hovered"
        },
        "borderFocus": {
          "$value": "{color.sst.dark.focusRing}",
          "$description": "input edge, focused"
        },
        "content": {
          "$value": "{color.neutral.dark.12}",
          "$description": "text typed into the input"
        },
        "placeholder": {
          "$value": "{color.neutral.dark.10}",
          "$description": "placeholder text"
        }
      },
      "accent1": {
        "surface": {
          "$value": "{color.accent1.dark.3}",
          "$description": "a soft yellow region: a highlight block, a callout, the wash behind a pulled-out stat. In dark mode this is a deep amber, not a pale one - the region reads as yellow-tinted in both."
        },
        "border": {
          "$value": "{color.accent1.dark.7}",
          "$description": "edge of an accent1 region. This is what gives a yellow fill a perceivable boundary, because the fill itself is only 1.42:1 against a white page and cannot provide one."
        },
        "content": {
          "$value": "{color.accent1.dark.11}",
          "$description": "text on accent1.surface. It is a dark olive, not a yellow, and that is not a bug: a yellow that clears 4.5:1 as text has stopped being yellow. The BRIGHT value lives at accent1.solid, where it is a ground rather than ink."
        },
        "solid": {
          "$value": "{color.accent1.dark.solidHighlight}",
          "$description": "THE bright yellow. Highlight markers, the one flag on a page, a 'new' pip, the swipe behind a headline word. Same hex in light and dark. It is NOT an action: it has no Action in its name, it fails 1.4.11 against a white page, and it must never be the only thing telling a user something is clickable."
        },
        "onSolid": {
          "$value": "{color.accent1.dark.onSolidHighlight}",
          "$description": "the label on accent1.solid. Near-black, in BOTH modes and on BOTH brands, because the fill is the same yellow everywhere. Never white."
        }
      },
      "brandTint": {
        "surface": {
          "$value": "{color.brandTint.sst.surface}",
          "$description": "the supplied brand wash as a fill. Badges, highlight blocks, callouts. Identical in light and dark - this is how their existing dark pages already use it."
        },
        "content": {
          "$value": "{color.brandTint.sst.contentMax}",
          "$description": "text on brandTint.surface"
        },
        "border": {
          "$value": "{color.brandTint.sst.border}",
          "$description": "edge of a brandTint-filled surface"
        }
      },
      "accent2": {
        "surface": {
          "$value": "{color.accent2.dark.3}",
          "$description": "a soft orange region"
        },
        "border": {
          "$value": "{color.accent2.dark.7}",
          "$description": "edge of an accent2 region"
        },
        "content": {
          "$value": "{color.accent2.dark.11}",
          "$description": "orange text. Highlight only, never body copy."
        },
        "solid": {
          "$value": "{color.accent2.dark.solidAction}",
          "$description": "a solid orange fill that can carry a label"
        },
        "onSolid": {
          "$value": "{color.accent2.dark.onSolidAction}",
          "$description": "the label on accent2.solid"
        }
      },
      "onImage": {
        "ink": {
          "$value": "{color.onImage}",
          "$description": "text and icons on a photograph's scrim (= content.onImage)"
        },
        "inkSecondary": {
          "$value": "{color.neutral.light.7}",
          "$description": "supporting text on a photograph's scrim. Gated against the worst case, the scrim over white"
        },
        "link": {
          "$value": "{color.onImage}",
          "$description": "a link on a photograph's scrim"
        },
        "linkHover": {
          "$value": "{color.onImage}",
          "$description": "a link on a photograph's scrim, hovered (the underline thickens)"
        },
        "action": {
          "fg": {
            "$value": "{color.neutral.light.12}",
            "$description": "label of the white action on a photograph"
          },
          "fgHover": {
            "$value": "{color.neutral.light.12}",
            "$description": "that label, hovered or pressed"
          },
          "bgHover": {
            "$value": "{color.sst.light.4}",
            "$description": "the white action, hovered: a brand wash"
          },
          "bgActive": {
            "$value": "{color.sst.light.6}",
            "$description": "the white action, pressed"
          }
        },
        "wash": {
          "bgHover": {
            "$value": "{color.neutral.light.10}",
            "$description": "an outline or ghost action on a photograph, hovered: an opaque grey the white ink holds on"
          },
          "bgActive": {
            "$value": "{color.neutral.light.12}",
            "$description": "an outline or ghost action on a photograph, pressed"
          }
        }
      },
      "glass": {
        "surface": {
          "$value": "{color.glass.page.dark.rest}",
          "$description": "a glass control's tint on the page (mode-aware)"
        },
        "surfaceHover": {
          "$value": "{color.glass.page.dark.hover}",
          "$description": "that tint, hovered"
        },
        "surfaceActive": {
          "$value": "{color.glass.page.dark.active}",
          "$description": "that tint, pressed"
        },
        "onImage": {
          "surface": {
            "$value": "{color.glass.image.rest}",
            "$description": "a glass control's white frost over a photograph's scrim"
          },
          "surfaceHover": {
            "$value": "{color.glass.image.hover}",
            "$description": "that frost, hovered"
          },
          "surfaceActive": {
            "$value": "{color.glass.image.active}",
            "$description": "that frost, pressed (darker, not whiter)"
          }
        },
        "highlight": {
          "$value": "{color.onImage}",
          "$description": "the light on glass: the sheen and the rim. White in every mode, because light does not change colour with the theme"
        }
      },
      "status": {
        "success": {
          "surface": {
            "$value": "{color.success.dark.3}",
            "$description": "success banner or badge fill"
          },
          "border": {
            "$value": "{color.success.dark.7}",
            "$description": "success edge"
          },
          "content": {
            "$value": "{color.success.dark.11}",
            "$description": "success text on success.surface"
          },
          "icon": {
            "$value": "{color.success.dark.11}",
            "$description": "success icon"
          },
          "solid": {
            "$value": "{color.success.dark.solidAction}",
            "$description": "solid success fill"
          },
          "onSolid": {
            "$value": "{color.success.dark.onSolidAction}",
            "$description": "label on the solid success fill"
          }
        },
        "warning": {
          "surface": {
            "$value": "{color.warning.dark.3}",
            "$description": "warning banner or badge fill"
          },
          "border": {
            "$value": "{color.warning.dark.7}",
            "$description": "warning edge"
          },
          "content": {
            "$value": "{color.warning.dark.11}",
            "$description": "warning text on warning.surface"
          },
          "icon": {
            "$value": "{color.warning.dark.11}",
            "$description": "warning icon"
          },
          "solid": {
            "$value": "{color.warning.dark.solidAction}",
            "$description": "solid warning fill"
          },
          "onSolid": {
            "$value": "{color.warning.dark.onSolidAction}",
            "$description": "label on the solid warning fill"
          }
        },
        "danger": {
          "surface": {
            "$value": "{color.danger.dark.3}",
            "$description": "danger banner or badge fill"
          },
          "border": {
            "$value": "{color.danger.dark.7}",
            "$description": "danger edge"
          },
          "content": {
            "$value": "{color.danger.dark.11}",
            "$description": "danger text on danger.surface"
          },
          "icon": {
            "$value": "{color.danger.dark.11}",
            "$description": "danger icon"
          },
          "solid": {
            "$value": "{color.danger.dark.solidAction}",
            "$description": "solid danger fill"
          },
          "onSolid": {
            "$value": "{color.danger.dark.onSolidAction}",
            "$description": "label on the solid danger fill"
          }
        },
        "info": {
          "surface": {
            "$value": "{color.info.dark.3}",
            "$description": "info banner or badge fill"
          },
          "border": {
            "$value": "{color.info.dark.7}",
            "$description": "info edge"
          },
          "content": {
            "$value": "{color.info.dark.11}",
            "$description": "info text on info.surface"
          },
          "icon": {
            "$value": "{color.info.dark.11}",
            "$description": "info icon"
          },
          "solid": {
            "$value": "{color.info.dark.solidAction}",
            "$description": "solid info fill"
          },
          "onSolid": {
            "$value": "{color.info.dark.onSolidAction}",
            "$description": "label on the solid info fill"
          }
        }
      }
    },
    "ssb-light": {
      "surface": {
        "page": {
          "$value": "{color.neutral.light.1}",
          "$description": "the page itself. White in light, true black in dark - the user's own shipping value."
        },
        "subtle": {
          "$value": "{color.neutral.light.2}",
          "$description": "a quietly differentiated region on the page"
        },
        "default": {
          "$value": "{color.neutral.light.1}",
          "$description": "cards and panels. NOTE the asymmetry, and it is deliberate: in LIGHT mode a card is the SAME white as the page and is separated by its border - that is what borders-over-shadows means, and it is what their references actually do. In DARK mode a card is LIGHTER than the page, because shadows do not register on black and lightness has to carry elevation instead. This is why dark mode is authored as a second value set and never as an inversion."
        },
        "hover": {
          "$value": "{color.neutral.light.2}",
          "$description": "a surface being hovered"
        },
        "active": {
          "$value": "{color.neutral.light.3}",
          "$description": "a surface being pressed or selected"
        },
        "raised": {
          "$value": "{color.neutral.light.1}",
          "$description": "popovers, menus, dialogs. Lighter again in dark mode - one more elevation step."
        },
        "raisedHover": {
          "$value": "{color.neutral.light.3}",
          "$description": "a row or control being hovered ON a raised surface. surface.hover cannot do this job in dark mode: it resolves to neutral 4, which is DARKER than surface.raised at neutral 5, so a menu item hovered on a popover got quieter instead of louder and surface.active is the same value as the surface itself. Elevation reverses the direction a hover has to move in, which is exactly why dark mode is authored rather than inverted, and why the raised layer needs its own pair."
        },
        "raisedActive": {
          "$value": "{color.neutral.light.4}",
          "$description": "a row or control being pressed on a raised surface"
        },
        "sunken": {
          "$value": "{color.neutral.light.3}",
          "$description": "wells, code blocks, inset regions. Inverts direction between modes: recessed means darker than the surface in light, and darker still in dark."
        },
        "inverse": {
          "$value": "{color.neutral.light.12}",
          "$description": "an inverted block, e.g. a tooltip"
        },
        "imageScrim": {
          "$value": "{color.scrim}",
          "$description": "the veil over a photograph that carries text. Identical in both themes, because the photograph is identical in both themes. Paired with content.onImage, and the pair is gated against the worst case the scrim can sit on rather than against the scrim colour itself - see the audit."
        },
        "overlayScrim": {
          "$value": "{color.overlayScrim.light}",
          "$description": "the veil a modal lays over the page - dialog, drawer, bottom sheet, command palette. Near-black in BOTH themes, so the page behind always goes DARKER. It replaces surface.inverse at opacity.scrim, which in dark mode is a light grey and turned the page grey instead of dimming it (user decision 2026-09-23). The alpha is in the colour: consumers paint it at full opacity. NOT surface.imageScrim, which is a veil under white text on a photograph and is gated on a different question. Gated by the OVERLAY SCRIM gate in build.py: it must darken every theme's page, card and text, and the dialog panel must stay lighter than the page it dims."
        },
        "inverseSunken": {
          "$value": "{color.neutral.light.11}",
          "$description": "an inset region INSIDE an inverted block: a code chip, a keyboard key, a well. Without it, a code chip on an inverted card keeps its normal-surface fill and renders as a hard black slab on a light inverted card - the loudest thing on a surface whose whole job is to be quiet. Paired with content.inverse, which clears 6.19:1 on it in light and 8.33:1 in dark."
        },
        "tray": {
          "$value": "{color.neutral.light.3}",
          "$description": "a recessed surface a RAISED control sits on, one step below it: the attachment tray tucked behind a ChatComposer. Neutral 3 in both modes, so it reads as grey and lower than surface.raised in light (#F5F5F5 under white) and in dark (#121212 under #212121). Not surface.sunken, which is neutral 2 in dark and all but vanishes on the black page (2026-09-27)."
        },
        "brandSubtle": {
          "$value": "{color.ssb.light.3}",
          "$description": "a brand-tinted region"
        },
        "brandSolid": {
          "$value": "{color.ssb.light.solidAction}",
          "$description": "A brand-coloured surface THAT CARRIES TEXT: table headers, hero panels, filled banners, selected rows. It resolves to the SOLVED brand fill, not the raw brand hex, because white on SSB's literal #1D925B is 3.95:1 and fails AA at normal text sizes - and a 15px table header is normal text, not large. For SST the solved value IS the brand hex (#0245B9 already clears 8.22:1), so nothing changes there; for SSB it is three lightness points deeper, which is the same shift the buttons already take. The literal, locked brand hex still exists untouched at the primitive layer (color.sst.*.9 / color.ssb.*.9) for the logo, illustration and decorative fills - the places where no text sits on it."
        },
        "disabled": {
          "$value": "{color.neutral.light.4}",
          "$description": "a disabled control's fill. Deliberately one step DEEPER than surface.sunken: it used to resolve to the same #F5F5F5 in light mode, so an inset well and a switched-off control were the same picture. That collision has now been hit three times - the code block reading as disabled, a verifying OTP field reading as disabled, and a sunken chip that could not be told from a dead one - so the two are held apart by the DISTINCT gate in build.py. It also lines up with action.disabled.bg, which was already neutral 4."
        },
        "code": {
          "$value": "{color.neutral.light.12}",
          "$description": "a code block. It needs its own value because surface.sunken and surface.disabled resolve to the SAME #F5F5F5 in light mode, so a snippet and a switched-off input were the identical grey and the code read as unavailable rather than as code. A code surface is dark in BOTH themes - the convention every developer already has - which also means a snippet never has to be re-syntax-highlighted for a light page."
        },
        "codeHead": {
          "$value": "{color.neutral.light.11}",
          "$description": "the filename bar above a code block. One step off the block itself, so the two read as one object with a header rather than as two stacked panels."
        }
      },
      "shadow": {
        "1": {
          "$value": "{shadow.light.1}",
          "$description": "lifted: a control or row lifted under the pointer, a sticky bar edge"
        },
        "2": {
          "$value": "{shadow.light.2}",
          "$description": "raised: popover, menu, toast"
        },
        "3": {
          "$value": "{shadow.light.3}",
          "$description": "floating: hover card, floating toolbar, a composer over a conversation"
        },
        "4": {
          "$value": "{shadow.light.4}",
          "$description": "overlay: drawer, bottom sheet"
        },
        "5": {
          "$value": "{shadow.light.5}",
          "$description": "modal: dialog, command palette"
        },
        "6": {
          "$value": "{shadow.light.6}",
          "$description": "dragging: the item held under the pointer"
        },
        "raised": {
          "$value": "{shadow.light.2}",
          "$description": "floating layer: popover, menu, toast (= shadow.2)"
        },
        "overlay": {
          "$value": "{shadow.light.4}",
          "$description": "modal layer: dialog, drawer, sheet (= shadow.4)"
        }
      },
      "content": {
        "primary": {
          "$value": "{color.neutral.light.12}",
          "$description": "body and heading text"
        },
        "secondary": {
          "$value": "{color.neutral.light.11}",
          "$description": "supporting text, captions, metadata. The quietest text level there is - there is no tertiary."
        },
        "disabled": {
          "$value": "{color.neutral.light.8}",
          "$description": "text in a disabled control. Exempt from contrast minima."
        },
        "inverse": {
          "$value": "{color.neutral.light.1}",
          "$description": "text on surface.inverse"
        },
        "code": {
          "$value": "{color.neutral.light.1}",
          "$description": "code on surface.code. The light end of whichever ramp the mode uses, because the code surface is dark in both."
        },
        "codeKeyword": {
          "$value": "{color.info.dark.11}",
          "$description": "def, return, while - the words the language reserves"
        },
        "codeFunction": {
          "$value": "{color.warning.dark.11}",
          "$description": "a function or method name at its call or definition site"
        },
        "codeString": {
          "$value": "{color.success.dark.11}",
          "$description": "a string literal"
        },
        "codeNumber": {
          "$value": "{color.accent2.dark.11}",
          "$description": "a numeric literal"
        },
        "codeComment": {
          "$value": "{color.neutral.dark.10}",
          "$description": "a comment. The quietest rung that still clears AA on both code surfaces - a comment that cannot be read is worse than no comment, because the author thinks it is there."
        },
        "codeHead": {
          "$value": "{color.neutral.light.4}",
          "$description": "the filename and meta in a code block's header. Quieter than the code itself - it is a label on the snippet, not part of it."
        },
        "inverseSecondary": {
          "$value": "{color.neutral.light.8}",
          "$description": "supporting text, captions and metadata on surface.inverse. Without it an inverted card has exactly one text colour, so a name and the timestamp under it carry equal weight and the hierarchy that exists on every other surface collapses. There is deliberately NO inverseTertiary: the next step down is 5.26:1 in light but 3.44:1 in dark, so it cannot be authored to pass in both, and a third rung that fails half the time is worse than two rungs that always hold."
        },
        "brand": {
          "$value": "{color.ssb.light.11}",
          "$description": "brand-coloured text. See the philosophy note on when this is allowed."
        },
        "link": {
          "$value": "{color.ssb.light.11}",
          "$description": "a link at rest"
        },
        "linkHover": {
          "$value": "{color.ssb.light.12}",
          "$description": "a link being hovered"
        },
        "linkInverse": {
          "$value": "{color.ssb.dark.11}",
          "$description": "a link at rest on surface.inverse. It reads the brand ramp of the OPPOSITE mode, because that is the ramp already solved for text on a surface of this lightness. This is the token whose absence is most visible: a link on an inverted card was falling back to content.inverse, which made it the exact colour of the body text beside it, leaving the underline as the only thing saying it was a link."
        },
        "linkInverseHover": {
          "$value": "{color.ssb.dark.12}",
          "$description": "a link being hovered on surface.inverse. One step deeper, the same direction the normal link hover takes."
        },
        "linkOnBrandSolid": {
          "$value": "{color.ssb.light.onSolidAction}",
          "$description": "a link on surface.brandSolid. It is WHITE - the same value as content.onBrandSolid - and that is a decision, not an oversight. The tightest brand fill in the system is SSB light, where white itself is only 4.51:1; every tint tested lands below 4.5 (neutral 2 = 4.33, neutral 3 = 4.14). So on a brand fill a link is distinguished by a permanent underline that thickens on hover, never by hue. The token exists so that a link on a brand fill has exactly one legal thing to point at - without it the obvious reach is content.link, which is brand-on-brand and unreadable."
        },
        "onImage": {
          "$value": "{color.onImage}",
          "$description": "text on a photograph, over surface.imageScrim. Always white, in every theme and both brands - see the primitive for why a theme-flipping value cannot work here."
        },
        "onBrandSolid": {
          "$value": "{color.ssb.light.onSolidAction}",
          "$description": "text on surface.brandSolid. ALWAYS white, on both brands and in both modes - one rule, no exceptions. The surface is chosen to make that legible rather than the label being changed to suit the surface."
        }
      },
      "border": {
        "decorative": {
          "$value": "{color.neutral.light.6}",
          "$description": "cards, dividers, table rules. NOT an affordance, so it is exempt from the 3:1 rule."
        },
        "subtle": {
          "$value": "{color.neutral.light.6}",
          "$description": "the quietest separator"
        },
        "raised": {
          "$value": "{color.neutral.light.6}",
          "$description": "the border of a FLOATING layer - menu, toast, popover, drawer, command palette. In light it is border.decorative and nothing more. In DARK it has to be a step lighter, because those components sit on surface.raised and the decorative border resolves to neutral 6 against a neutral-5 ground: #242424 on #212121, 1.04:1, an invisible edge. Shadows cannot cover for it either - they barely register on black, which is the same reason lightness carries elevation here. Neutral 8 is the user's own live 'strong border' value, so this buys the edge back without inventing a hex. Same shape of fix as surface.raisedHover: the raised layer needs its own pair."
        },
        "control": {
          "$value": "{color.neutral.light.9}",
          "$description": "inputs, selects, checkboxes. This IS the affordance, so WCAG 1.4.11 applies: >=3:1 against the page. Solved, not guessed."
        },
        "controlHover": {
          "$value": "{color.neutral.light.10}",
          "$description": "a control border being hovered"
        },
        "strong": {
          "$value": "{color.neutral.light.10}",
          "$description": "a deliberately heavy separator"
        },
        "inert": {
          "$value": "{color.neutral.light.7}",
          "$description": "the unfilled part of a track: a slider rail, a progress trough, a meter's remainder. It has to read as present-but-inactive in BOTH themes, which nothing else in the set does - surface.active is invisible against a dark card, border.decorative nearly so, and border.control is an affordance weight that makes a rail look interactive. It is not an affordance, so the 3:1 rule does not apply to it; what it must not be is absent, because a track with no visible extent gives a filled bar nothing to be a fraction OF."
        },
        "brand": {
          "$value": "{color.ssb.light.9}",
          "$description": "a brand-coloured edge: a selected card, the active tab, today in a calendar. Step 10 in DARK mode (2026-09-27): step 9 is the locked brand hex in both modes, and on black it was 2.55:1, under the 3:1 a selection indicator needs. Gated against the page, a card and a raised surface in every theme."
        },
        "focus": {
          "$value": "{color.ssb.light.focusRing}",
          "$description": "the focus ring. 2px wide, 2px offset. Solved to clear 3:1 against every surface it can appear over."
        }
      },
      "action": {
        "primary": {
          "bg": {
            "$value": "{color.ssb.light.solidAction}",
            "$description": "primary button fill. SOLVED against two constraints: label >=4.5:1, and fill >=3:1 against the page so the edge is perceivable."
          },
          "bgHover": {
            "$value": "{color.ssb.light.solidActionHover}",
            "$description": "primary button, hovered. One step LIGHTER than rest (user decision 2026-09-23: hover activates, it does not dull). The label drops below 4.5:1 on most themes - a declared exception, see build.py."
          },
          "bgActive": {
            "$value": "{color.ssb.light.solidActionActive}",
            "$description": "primary button, pressed. Darker than rest; label and 1.4.11 edge both hold."
          },
          "borderHover": {
            "$value": "{color.ssb.light.solidActionHoverBorder}",
            "$description": "primary button edge, hovered. One step lighter than the hovered fill: a lit edge. Transparent at rest, so the 1px is reserved and hover causes no layout shift."
          },
          "fg": {
            "$value": "{color.ssb.light.onSolidAction}",
            "$description": "primary button label. PAIRED - never override."
          }
        },
        "secondary": {
          "bg": {
            "$value": "{color.neutral.light.1}",
            "$description": "secondary button fill"
          },
          "bgHover": {
            "$value": "{color.ssb.light.2}",
            "$description": "secondary button, hovered. A brand WASH, not a greyer grey: in light the old N3 read as dimming, and brand 2 is as luminous as the white rest but chromatic, so it reads as switched on. In dark, brand 6 - brand 4 measured lighter than the N3 rest (0.009 vs 0.006 luminance) but read as a darker navy on screen."
          },
          "bgActive": {
            "$value": "{color.ssb.light.4}",
            "$description": "secondary button, pressed. DARKER than rest in both modes - in dark the old N5 was lighter than the N3 rest, so pressing brightened the button."
          },
          "fg": {
            "$value": "{color.neutral.light.12}",
            "$description": "secondary button label"
          },
          "border": {
            "$value": "{color.neutral.light.9}",
            "$description": "secondary button edge. 3:1, because the border is the only thing making it a button."
          },
          "borderHover": {
            "$value": "{color.ssb.light.8}",
            "$description": "secondary button edge, hovered. A LIGHTER, brand-coloured edge than the grey rest border - the same 'lit edge' the solid buttons get. It is under 3:1 against the page in light; hover is transient and the rest edge carries 1.4.11."
          }
        },
        "tertiary": {
          "bg": {
            "$value": "{color.transparent}",
            "$description": "ghost button, no fill at rest"
          },
          "bgHover": {
            "$value": "{color.ssb.light.2}",
            "$description": "ghost button, hovered. Same brand wash as secondary, for the same reason."
          },
          "bgActive": {
            "$value": "{color.ssb.light.4}",
            "$description": "ghost button, pressed. Darker than hover. In dark nothing is darker than a transparent rest on black, so this is the floor."
          },
          "borderHover": {
            "$value": "{color.ssb.light.8}",
            "$description": "ghost button edge, hovered. Transparent at rest, so the 1px is reserved."
          },
          "fg": {
            "$value": "{color.ssb.light.11}",
            "$description": "ghost button label"
          }
        },
        "danger": {
          "bg": {
            "$value": "{color.danger.light.solidAction}",
            "$description": "destructive button fill"
          },
          "bgHover": {
            "$value": "{color.danger.light.solidActionHover}",
            "$description": "destructive button, hovered"
          },
          "bgActive": {
            "$value": "{color.danger.light.solidActionActive}",
            "$description": "destructive button, pressed"
          },
          "borderHover": {
            "$value": "{color.danger.light.solidActionHoverBorder}",
            "$description": "destructive button edge, hovered. Lighter than the hovered fill."
          },
          "fg": {
            "$value": "{color.danger.light.onSolidAction}",
            "$description": "destructive button label"
          }
        },
        "neutral": {
          "bgHover": {
            "$value": "{color.neutral.light.1}",
            "$description": "neutral button, hovered. White in light - brighter than the transparent rest over a subtle region, never a greyer grey. Lighter than the page in dark."
          },
          "bgActive": {
            "$value": "{color.neutral.light.4}",
            "$description": "neutral button, pressed. Darker than hover."
          },
          "borderHover": {
            "$value": "{color.neutral.light.8}",
            "$description": "neutral button edge, hovered. Lighter than the rest control border in light; in dark a step lighter than the hovered fill."
          }
        },
        "disabled": {
          "bg": {
            "$value": "{color.neutral.light.4}",
            "$description": "any disabled button fill"
          },
          "fg": {
            "$value": "{color.neutral.light.8}",
            "$description": "any disabled button label"
          },
          "border": {
            "$value": "{color.neutral.light.6}",
            "$description": "any disabled button edge"
          }
        }
      },
      "field": {
        "bg": {
          "$value": "{color.neutral.light.1}",
          "$description": "input fill at rest. White on light; lifted off black in dark."
        },
        "bgHover": {
          "$value": "{color.neutral.light.2}",
          "$description": "input fill, hovered"
        },
        "bgDisabled": {
          "$value": "{color.neutral.light.4}",
          "$description": "input fill, disabled. Follows surface.disabled exactly - a disabled input and a disabled anything-else are the same state and should not be two greys."
        },
        "border": {
          "$value": "{color.neutral.light.9}",
          "$description": "input edge at rest. 3:1 - the affordance."
        },
        "borderHover": {
          "$value": "{color.neutral.light.10}",
          "$description": "input edge, hovered"
        },
        "borderFocus": {
          "$value": "{color.ssb.light.focusRing}",
          "$description": "input edge, focused"
        },
        "content": {
          "$value": "{color.neutral.light.12}",
          "$description": "text typed into the input"
        },
        "placeholder": {
          "$value": "{color.neutral.light.10}",
          "$description": "placeholder text"
        }
      },
      "accent1": {
        "surface": {
          "$value": "{color.accent1.light.3}",
          "$description": "a soft yellow region: a highlight block, a callout, the wash behind a pulled-out stat. In dark mode this is a deep amber, not a pale one - the region reads as yellow-tinted in both."
        },
        "border": {
          "$value": "{color.accent1.light.7}",
          "$description": "edge of an accent1 region. This is what gives a yellow fill a perceivable boundary, because the fill itself is only 1.42:1 against a white page and cannot provide one."
        },
        "content": {
          "$value": "{color.accent1.light.11}",
          "$description": "text on accent1.surface. It is a dark olive, not a yellow, and that is not a bug: a yellow that clears 4.5:1 as text has stopped being yellow. The BRIGHT value lives at accent1.solid, where it is a ground rather than ink."
        },
        "solid": {
          "$value": "{color.accent1.light.solidHighlight}",
          "$description": "THE bright yellow. Highlight markers, the one flag on a page, a 'new' pip, the swipe behind a headline word. Same hex in light and dark. It is NOT an action: it has no Action in its name, it fails 1.4.11 against a white page, and it must never be the only thing telling a user something is clickable."
        },
        "onSolid": {
          "$value": "{color.accent1.light.onSolidHighlight}",
          "$description": "the label on accent1.solid. Near-black, in BOTH modes and on BOTH brands, because the fill is the same yellow everywhere. Never white."
        }
      },
      "brandTint": {
        "surface": {
          "$value": "{color.brandTint.ssb.surface}",
          "$description": "the supplied brand wash as a fill. Badges, highlight blocks, callouts. Identical in light and dark - this is how their existing dark pages already use it."
        },
        "content": {
          "$value": "{color.brandTint.ssb.contentMax}",
          "$description": "text on brandTint.surface"
        },
        "border": {
          "$value": "{color.brandTint.ssb.border}",
          "$description": "edge of a brandTint-filled surface"
        }
      },
      "accent2": {
        "surface": {
          "$value": "{color.accent2.light.3}",
          "$description": "a soft orange region"
        },
        "border": {
          "$value": "{color.accent2.light.7}",
          "$description": "edge of an accent2 region"
        },
        "content": {
          "$value": "{color.accent2.light.11}",
          "$description": "orange text. Highlight only, never body copy."
        },
        "solid": {
          "$value": "{color.accent2.light.solidAction}",
          "$description": "a solid orange fill that can carry a label"
        },
        "onSolid": {
          "$value": "{color.accent2.light.onSolidAction}",
          "$description": "the label on accent2.solid"
        }
      },
      "onImage": {
        "ink": {
          "$value": "{color.onImage}",
          "$description": "text and icons on a photograph's scrim (= content.onImage)"
        },
        "inkSecondary": {
          "$value": "{color.neutral.light.7}",
          "$description": "supporting text on a photograph's scrim. Gated against the worst case, the scrim over white"
        },
        "link": {
          "$value": "{color.onImage}",
          "$description": "a link on a photograph's scrim"
        },
        "linkHover": {
          "$value": "{color.onImage}",
          "$description": "a link on a photograph's scrim, hovered (the underline thickens)"
        },
        "action": {
          "fg": {
            "$value": "{color.neutral.light.12}",
            "$description": "label of the white action on a photograph"
          },
          "fgHover": {
            "$value": "{color.neutral.light.12}",
            "$description": "that label, hovered or pressed"
          },
          "bgHover": {
            "$value": "{color.ssb.light.4}",
            "$description": "the white action, hovered: a brand wash"
          },
          "bgActive": {
            "$value": "{color.ssb.light.6}",
            "$description": "the white action, pressed"
          }
        },
        "wash": {
          "bgHover": {
            "$value": "{color.neutral.light.10}",
            "$description": "an outline or ghost action on a photograph, hovered: an opaque grey the white ink holds on"
          },
          "bgActive": {
            "$value": "{color.neutral.light.12}",
            "$description": "an outline or ghost action on a photograph, pressed"
          }
        }
      },
      "glass": {
        "surface": {
          "$value": "{color.glass.page.light.rest}",
          "$description": "a glass control's tint on the page (mode-aware)"
        },
        "surfaceHover": {
          "$value": "{color.glass.page.light.hover}",
          "$description": "that tint, hovered"
        },
        "surfaceActive": {
          "$value": "{color.glass.page.light.active}",
          "$description": "that tint, pressed"
        },
        "onImage": {
          "surface": {
            "$value": "{color.glass.image.rest}",
            "$description": "a glass control's white frost over a photograph's scrim"
          },
          "surfaceHover": {
            "$value": "{color.glass.image.hover}",
            "$description": "that frost, hovered"
          },
          "surfaceActive": {
            "$value": "{color.glass.image.active}",
            "$description": "that frost, pressed (darker, not whiter)"
          }
        },
        "highlight": {
          "$value": "{color.onImage}",
          "$description": "the light on glass: the sheen and the rim. White in every mode, because light does not change colour with the theme"
        }
      },
      "status": {
        "success": {
          "surface": {
            "$value": "{color.success.light.3}",
            "$description": "success banner or badge fill"
          },
          "border": {
            "$value": "{color.success.light.7}",
            "$description": "success edge"
          },
          "content": {
            "$value": "{color.success.light.11}",
            "$description": "success text on success.surface"
          },
          "icon": {
            "$value": "{color.success.light.11}",
            "$description": "success icon"
          },
          "solid": {
            "$value": "{color.success.light.solidAction}",
            "$description": "solid success fill"
          },
          "onSolid": {
            "$value": "{color.success.light.onSolidAction}",
            "$description": "label on the solid success fill"
          }
        },
        "warning": {
          "surface": {
            "$value": "{color.warning.light.3}",
            "$description": "warning banner or badge fill"
          },
          "border": {
            "$value": "{color.warning.light.7}",
            "$description": "warning edge"
          },
          "content": {
            "$value": "{color.warning.light.11}",
            "$description": "warning text on warning.surface"
          },
          "icon": {
            "$value": "{color.warning.light.11}",
            "$description": "warning icon"
          },
          "solid": {
            "$value": "{color.warning.light.solidAction}",
            "$description": "solid warning fill"
          },
          "onSolid": {
            "$value": "{color.warning.light.onSolidAction}",
            "$description": "label on the solid warning fill"
          }
        },
        "danger": {
          "surface": {
            "$value": "{color.danger.light.3}",
            "$description": "danger banner or badge fill"
          },
          "border": {
            "$value": "{color.danger.light.7}",
            "$description": "danger edge"
          },
          "content": {
            "$value": "{color.danger.light.11}",
            "$description": "danger text on danger.surface"
          },
          "icon": {
            "$value": "{color.danger.light.11}",
            "$description": "danger icon"
          },
          "solid": {
            "$value": "{color.danger.light.solidAction}",
            "$description": "solid danger fill"
          },
          "onSolid": {
            "$value": "{color.danger.light.onSolidAction}",
            "$description": "label on the solid danger fill"
          }
        },
        "info": {
          "surface": {
            "$value": "{color.info.light.3}",
            "$description": "info banner or badge fill"
          },
          "border": {
            "$value": "{color.info.light.7}",
            "$description": "info edge"
          },
          "content": {
            "$value": "{color.info.light.11}",
            "$description": "info text on info.surface"
          },
          "icon": {
            "$value": "{color.info.light.11}",
            "$description": "info icon"
          },
          "solid": {
            "$value": "{color.info.light.solidAction}",
            "$description": "solid info fill"
          },
          "onSolid": {
            "$value": "{color.info.light.onSolidAction}",
            "$description": "label on the solid info fill"
          }
        }
      }
    },
    "ssb-dark": {
      "surface": {
        "page": {
          "$value": "{color.neutral.dark.1}",
          "$description": "the page itself. White in light, true black in dark - the user's own shipping value."
        },
        "subtle": {
          "$value": "{color.neutral.dark.2}",
          "$description": "a quietly differentiated region on the page"
        },
        "default": {
          "$value": "{color.neutral.dark.3}",
          "$description": "cards and panels. NOTE the asymmetry, and it is deliberate: in LIGHT mode a card is the SAME white as the page and is separated by its border - that is what borders-over-shadows means, and it is what their references actually do. In DARK mode a card is LIGHTER than the page, because shadows do not register on black and lightness has to carry elevation instead. This is why dark mode is authored as a second value set and never as an inversion."
        },
        "hover": {
          "$value": "{color.neutral.dark.4}",
          "$description": "a surface being hovered"
        },
        "active": {
          "$value": "{color.neutral.dark.5}",
          "$description": "a surface being pressed or selected"
        },
        "raised": {
          "$value": "{color.neutral.dark.5}",
          "$description": "popovers, menus, dialogs. Lighter again in dark mode - one more elevation step."
        },
        "raisedHover": {
          "$value": "{color.neutral.dark.7}",
          "$description": "a row or control being hovered ON a raised surface. surface.hover cannot do this job in dark mode: it resolves to neutral 4, which is DARKER than surface.raised at neutral 5, so a menu item hovered on a popover got quieter instead of louder and surface.active is the same value as the surface itself. Elevation reverses the direction a hover has to move in, which is exactly why dark mode is authored rather than inverted, and why the raised layer needs its own pair."
        },
        "raisedActive": {
          "$value": "{color.neutral.dark.8}",
          "$description": "a row or control being pressed on a raised surface"
        },
        "sunken": {
          "$value": "{color.neutral.dark.2}",
          "$description": "wells, code blocks, inset regions. Inverts direction between modes: recessed means darker than the surface in light, and darker still in dark."
        },
        "inverse": {
          "$value": "{color.neutral.dark.12}",
          "$description": "an inverted block, e.g. a tooltip"
        },
        "imageScrim": {
          "$value": "{color.scrim}",
          "$description": "the veil over a photograph that carries text. Identical in both themes, because the photograph is identical in both themes. Paired with content.onImage, and the pair is gated against the worst case the scrim can sit on rather than against the scrim colour itself - see the audit."
        },
        "overlayScrim": {
          "$value": "{color.overlayScrim.dark}",
          "$description": "the veil a modal lays over the page - dialog, drawer, bottom sheet, command palette. Near-black in BOTH themes, so the page behind always goes DARKER. It replaces surface.inverse at opacity.scrim, which in dark mode is a light grey and turned the page grey instead of dimming it (user decision 2026-09-23). The alpha is in the colour: consumers paint it at full opacity. NOT surface.imageScrim, which is a veil under white text on a photograph and is gated on a different question. Gated by the OVERLAY SCRIM gate in build.py: it must darken every theme's page, card and text, and the dialog panel must stay lighter than the page it dims."
        },
        "inverseSunken": {
          "$value": "{color.neutral.dark.11}",
          "$description": "an inset region INSIDE an inverted block: a code chip, a keyboard key, a well. Without it, a code chip on an inverted card keeps its normal-surface fill and renders as a hard black slab on a light inverted card - the loudest thing on a surface whose whole job is to be quiet. Paired with content.inverse, which clears 6.19:1 on it in light and 8.33:1 in dark."
        },
        "tray": {
          "$value": "{color.neutral.dark.3}",
          "$description": "a recessed surface a RAISED control sits on, one step below it: the attachment tray tucked behind a ChatComposer. Neutral 3 in both modes, so it reads as grey and lower than surface.raised in light (#F5F5F5 under white) and in dark (#121212 under #212121). Not surface.sunken, which is neutral 2 in dark and all but vanishes on the black page (2026-09-27)."
        },
        "brandSubtle": {
          "$value": "{color.ssb.dark.3}",
          "$description": "a brand-tinted region"
        },
        "brandSolid": {
          "$value": "{color.ssb.dark.solidAction}",
          "$description": "A brand-coloured surface THAT CARRIES TEXT: table headers, hero panels, filled banners, selected rows. It resolves to the SOLVED brand fill, not the raw brand hex, because white on SSB's literal #1D925B is 3.95:1 and fails AA at normal text sizes - and a 15px table header is normal text, not large. For SST the solved value IS the brand hex (#0245B9 already clears 8.22:1), so nothing changes there; for SSB it is three lightness points deeper, which is the same shift the buttons already take. The literal, locked brand hex still exists untouched at the primitive layer (color.sst.*.9 / color.ssb.*.9) for the logo, illustration and decorative fills - the places where no text sits on it."
        },
        "disabled": {
          "$value": "{color.neutral.dark.4}",
          "$description": "a disabled control's fill. Deliberately one step DEEPER than surface.sunken: it used to resolve to the same #F5F5F5 in light mode, so an inset well and a switched-off control were the same picture. That collision has now been hit three times - the code block reading as disabled, a verifying OTP field reading as disabled, and a sunken chip that could not be told from a dead one - so the two are held apart by the DISTINCT gate in build.py. It also lines up with action.disabled.bg, which was already neutral 4."
        },
        "code": {
          "$value": "{color.neutral.dark.2}",
          "$description": "a code block. It needs its own value because surface.sunken and surface.disabled resolve to the SAME #F5F5F5 in light mode, so a snippet and a switched-off input were the identical grey and the code read as unavailable rather than as code. A code surface is dark in BOTH themes - the convention every developer already has - which also means a snippet never has to be re-syntax-highlighted for a light page."
        },
        "codeHead": {
          "$value": "{color.neutral.dark.4}",
          "$description": "the filename bar above a code block. One step off the block itself, so the two read as one object with a header rather than as two stacked panels."
        }
      },
      "shadow": {
        "1": {
          "$value": "{shadow.dark.1}",
          "$description": "lifted: a control or row lifted under the pointer, a sticky bar edge"
        },
        "2": {
          "$value": "{shadow.dark.2}",
          "$description": "raised: popover, menu, toast"
        },
        "3": {
          "$value": "{shadow.dark.3}",
          "$description": "floating: hover card, floating toolbar, a composer over a conversation"
        },
        "4": {
          "$value": "{shadow.dark.4}",
          "$description": "overlay: drawer, bottom sheet"
        },
        "5": {
          "$value": "{shadow.dark.5}",
          "$description": "modal: dialog, command palette"
        },
        "6": {
          "$value": "{shadow.dark.6}",
          "$description": "dragging: the item held under the pointer"
        },
        "raised": {
          "$value": "{shadow.dark.2}",
          "$description": "floating layer: popover, menu, toast (= shadow.2)"
        },
        "overlay": {
          "$value": "{shadow.dark.4}",
          "$description": "modal layer: dialog, drawer, sheet (= shadow.4)"
        }
      },
      "content": {
        "primary": {
          "$value": "{color.neutral.dark.12}",
          "$description": "body and heading text"
        },
        "secondary": {
          "$value": "{color.neutral.dark.11}",
          "$description": "supporting text, captions, metadata. The quietest text level there is - there is no tertiary."
        },
        "disabled": {
          "$value": "{color.neutral.dark.8}",
          "$description": "text in a disabled control. Exempt from contrast minima."
        },
        "inverse": {
          "$value": "{color.neutral.dark.1}",
          "$description": "text on surface.inverse"
        },
        "code": {
          "$value": "{color.neutral.dark.12}",
          "$description": "code on surface.code. The light end of whichever ramp the mode uses, because the code surface is dark in both."
        },
        "codeKeyword": {
          "$value": "{color.info.dark.11}",
          "$description": "def, return, while - the words the language reserves"
        },
        "codeFunction": {
          "$value": "{color.warning.dark.11}",
          "$description": "a function or method name at its call or definition site"
        },
        "codeString": {
          "$value": "{color.success.dark.11}",
          "$description": "a string literal"
        },
        "codeNumber": {
          "$value": "{color.accent2.dark.11}",
          "$description": "a numeric literal"
        },
        "codeComment": {
          "$value": "{color.neutral.dark.10}",
          "$description": "a comment. The quietest rung that still clears AA on both code surfaces - a comment that cannot be read is worse than no comment, because the author thinks it is there."
        },
        "codeHead": {
          "$value": "{color.neutral.dark.11}",
          "$description": "the filename and meta in a code block's header. Quieter than the code itself - it is a label on the snippet, not part of it."
        },
        "inverseSecondary": {
          "$value": "{color.neutral.dark.8}",
          "$description": "supporting text, captions and metadata on surface.inverse. Without it an inverted card has exactly one text colour, so a name and the timestamp under it carry equal weight and the hierarchy that exists on every other surface collapses. There is deliberately NO inverseTertiary: the next step down is 5.26:1 in light but 3.44:1 in dark, so it cannot be authored to pass in both, and a third rung that fails half the time is worse than two rungs that always hold."
        },
        "brand": {
          "$value": "{color.ssb.dark.11}",
          "$description": "brand-coloured text. See the philosophy note on when this is allowed."
        },
        "link": {
          "$value": "{color.ssb.dark.11}",
          "$description": "a link at rest"
        },
        "linkHover": {
          "$value": "{color.ssb.dark.12}",
          "$description": "a link being hovered"
        },
        "linkInverse": {
          "$value": "{color.ssb.light.11}",
          "$description": "a link at rest on surface.inverse. It reads the brand ramp of the OPPOSITE mode, because that is the ramp already solved for text on a surface of this lightness. This is the token whose absence is most visible: a link on an inverted card was falling back to content.inverse, which made it the exact colour of the body text beside it, leaving the underline as the only thing saying it was a link."
        },
        "linkInverseHover": {
          "$value": "{color.ssb.light.12}",
          "$description": "a link being hovered on surface.inverse. One step deeper, the same direction the normal link hover takes."
        },
        "linkOnBrandSolid": {
          "$value": "{color.ssb.dark.onSolidAction}",
          "$description": "a link on surface.brandSolid. It is WHITE - the same value as content.onBrandSolid - and that is a decision, not an oversight. The tightest brand fill in the system is SSB light, where white itself is only 4.51:1; every tint tested lands below 4.5 (neutral 2 = 4.33, neutral 3 = 4.14). So on a brand fill a link is distinguished by a permanent underline that thickens on hover, never by hue. The token exists so that a link on a brand fill has exactly one legal thing to point at - without it the obvious reach is content.link, which is brand-on-brand and unreadable."
        },
        "onImage": {
          "$value": "{color.onImage}",
          "$description": "text on a photograph, over surface.imageScrim. Always white, in every theme and both brands - see the primitive for why a theme-flipping value cannot work here."
        },
        "onBrandSolid": {
          "$value": "{color.ssb.dark.onSolidAction}",
          "$description": "text on surface.brandSolid. ALWAYS white, on both brands and in both modes - one rule, no exceptions. The surface is chosen to make that legible rather than the label being changed to suit the surface."
        }
      },
      "border": {
        "decorative": {
          "$value": "{color.neutral.dark.6}",
          "$description": "cards, dividers, table rules. NOT an affordance, so it is exempt from the 3:1 rule."
        },
        "subtle": {
          "$value": "{color.neutral.dark.6}",
          "$description": "the quietest separator"
        },
        "raised": {
          "$value": "{color.neutral.dark.8}",
          "$description": "the border of a FLOATING layer - menu, toast, popover, drawer, command palette. In light it is border.decorative and nothing more. In DARK it has to be a step lighter, because those components sit on surface.raised and the decorative border resolves to neutral 6 against a neutral-5 ground: #242424 on #212121, 1.04:1, an invisible edge. Shadows cannot cover for it either - they barely register on black, which is the same reason lightness carries elevation here. Neutral 8 is the user's own live 'strong border' value, so this buys the edge back without inventing a hex. Same shape of fix as surface.raisedHover: the raised layer needs its own pair."
        },
        "control": {
          "$value": "{color.neutral.dark.9}",
          "$description": "inputs, selects, checkboxes. This IS the affordance, so WCAG 1.4.11 applies: >=3:1 against the page. Solved, not guessed."
        },
        "controlHover": {
          "$value": "{color.neutral.dark.10}",
          "$description": "a control border being hovered"
        },
        "strong": {
          "$value": "{color.neutral.dark.10}",
          "$description": "a deliberately heavy separator"
        },
        "inert": {
          "$value": "{color.neutral.dark.8}",
          "$description": "the unfilled part of a track: a slider rail, a progress trough, a meter's remainder. It has to read as present-but-inactive in BOTH themes, which nothing else in the set does - surface.active is invisible against a dark card, border.decorative nearly so, and border.control is an affordance weight that makes a rail look interactive. It is not an affordance, so the 3:1 rule does not apply to it; what it must not be is absent, because a track with no visible extent gives a filled bar nothing to be a fraction OF."
        },
        "brand": {
          "$value": "{color.ssb.dark.10}",
          "$description": "a brand-coloured edge: a selected card, the active tab, today in a calendar. Step 10 in DARK mode (2026-09-27): step 9 is the locked brand hex in both modes, and on black it was 2.55:1, under the 3:1 a selection indicator needs. Gated against the page, a card and a raised surface in every theme."
        },
        "focus": {
          "$value": "{color.ssb.dark.focusRing}",
          "$description": "the focus ring. 2px wide, 2px offset. Solved to clear 3:1 against every surface it can appear over."
        }
      },
      "action": {
        "primary": {
          "bg": {
            "$value": "{color.ssb.dark.solidAction}",
            "$description": "primary button fill. SOLVED against two constraints: label >=4.5:1, and fill >=3:1 against the page so the edge is perceivable."
          },
          "bgHover": {
            "$value": "{color.ssb.dark.solidActionHover}",
            "$description": "primary button, hovered. One step LIGHTER than rest (user decision 2026-09-23: hover activates, it does not dull). The label drops below 4.5:1 on most themes - a declared exception, see build.py."
          },
          "bgActive": {
            "$value": "{color.ssb.dark.solidActionActive}",
            "$description": "primary button, pressed. Darker than rest; label and 1.4.11 edge both hold."
          },
          "borderHover": {
            "$value": "{color.ssb.dark.solidActionHoverBorder}",
            "$description": "primary button edge, hovered. One step lighter than the hovered fill: a lit edge. Transparent at rest, so the 1px is reserved and hover causes no layout shift."
          },
          "fg": {
            "$value": "{color.ssb.dark.onSolidAction}",
            "$description": "primary button label. PAIRED - never override."
          }
        },
        "secondary": {
          "bg": {
            "$value": "{color.neutral.dark.3}",
            "$description": "secondary button fill"
          },
          "bgHover": {
            "$value": "{color.ssb.dark.6}",
            "$description": "secondary button, hovered. A brand WASH, not a greyer grey: in light the old N3 read as dimming, and brand 2 is as luminous as the white rest but chromatic, so it reads as switched on. In dark, brand 6 - brand 4 measured lighter than the N3 rest (0.009 vs 0.006 luminance) but read as a darker navy on screen."
          },
          "bgActive": {
            "$value": "{color.ssb.dark.2}",
            "$description": "secondary button, pressed. DARKER than rest in both modes - in dark the old N5 was lighter than the N3 rest, so pressing brightened the button."
          },
          "fg": {
            "$value": "{color.neutral.dark.12}",
            "$description": "secondary button label"
          },
          "border": {
            "$value": "{color.neutral.dark.9}",
            "$description": "secondary button edge. 3:1, because the border is the only thing making it a button."
          },
          "borderHover": {
            "$value": "{color.ssb.dark.10}",
            "$description": "secondary button edge, hovered. A LIGHTER, brand-coloured edge than the grey rest border - the same 'lit edge' the solid buttons get. It is under 3:1 against the page in light; hover is transient and the rest edge carries 1.4.11."
          }
        },
        "tertiary": {
          "bg": {
            "$value": "{color.transparent}",
            "$description": "ghost button, no fill at rest"
          },
          "bgHover": {
            "$value": "{color.ssb.dark.6}",
            "$description": "ghost button, hovered. Same brand wash as secondary, for the same reason."
          },
          "bgActive": {
            "$value": "{color.ssb.dark.2}",
            "$description": "ghost button, pressed. Darker than hover. In dark nothing is darker than a transparent rest on black, so this is the floor."
          },
          "borderHover": {
            "$value": "{color.ssb.dark.10}",
            "$description": "ghost button edge, hovered. Transparent at rest, so the 1px is reserved."
          },
          "fg": {
            "$value": "{color.ssb.dark.11}",
            "$description": "ghost button label"
          }
        },
        "danger": {
          "bg": {
            "$value": "{color.danger.dark.solidAction}",
            "$description": "destructive button fill"
          },
          "bgHover": {
            "$value": "{color.danger.dark.solidActionHover}",
            "$description": "destructive button, hovered"
          },
          "bgActive": {
            "$value": "{color.danger.dark.solidActionActive}",
            "$description": "destructive button, pressed"
          },
          "borderHover": {
            "$value": "{color.danger.dark.solidActionHoverBorder}",
            "$description": "destructive button edge, hovered. Lighter than the hovered fill."
          },
          "fg": {
            "$value": "{color.danger.dark.onSolidAction}",
            "$description": "destructive button label"
          }
        },
        "neutral": {
          "bgHover": {
            "$value": "{color.neutral.dark.5}",
            "$description": "neutral button, hovered. White in light - brighter than the transparent rest over a subtle region, never a greyer grey. Lighter than the page in dark."
          },
          "bgActive": {
            "$value": "{color.neutral.dark.2}",
            "$description": "neutral button, pressed. Darker than hover."
          },
          "borderHover": {
            "$value": "{color.neutral.dark.8}",
            "$description": "neutral button edge, hovered. Lighter than the rest control border in light; in dark a step lighter than the hovered fill."
          }
        },
        "disabled": {
          "bg": {
            "$value": "{color.neutral.dark.4}",
            "$description": "any disabled button fill"
          },
          "fg": {
            "$value": "{color.neutral.dark.8}",
            "$description": "any disabled button label"
          },
          "border": {
            "$value": "{color.neutral.dark.6}",
            "$description": "any disabled button edge"
          }
        }
      },
      "field": {
        "bg": {
          "$value": "{color.neutral.dark.3}",
          "$description": "input fill at rest. White on light; lifted off black in dark."
        },
        "bgHover": {
          "$value": "{color.neutral.dark.4}",
          "$description": "input fill, hovered"
        },
        "bgDisabled": {
          "$value": "{color.neutral.dark.4}",
          "$description": "input fill, disabled. Follows surface.disabled exactly - a disabled input and a disabled anything-else are the same state and should not be two greys."
        },
        "border": {
          "$value": "{color.neutral.dark.9}",
          "$description": "input edge at rest. 3:1 - the affordance."
        },
        "borderHover": {
          "$value": "{color.neutral.dark.10}",
          "$description": "input edge, hovered"
        },
        "borderFocus": {
          "$value": "{color.ssb.dark.focusRing}",
          "$description": "input edge, focused"
        },
        "content": {
          "$value": "{color.neutral.dark.12}",
          "$description": "text typed into the input"
        },
        "placeholder": {
          "$value": "{color.neutral.dark.10}",
          "$description": "placeholder text"
        }
      },
      "accent1": {
        "surface": {
          "$value": "{color.accent1.dark.3}",
          "$description": "a soft yellow region: a highlight block, a callout, the wash behind a pulled-out stat. In dark mode this is a deep amber, not a pale one - the region reads as yellow-tinted in both."
        },
        "border": {
          "$value": "{color.accent1.dark.7}",
          "$description": "edge of an accent1 region. This is what gives a yellow fill a perceivable boundary, because the fill itself is only 1.42:1 against a white page and cannot provide one."
        },
        "content": {
          "$value": "{color.accent1.dark.11}",
          "$description": "text on accent1.surface. It is a dark olive, not a yellow, and that is not a bug: a yellow that clears 4.5:1 as text has stopped being yellow. The BRIGHT value lives at accent1.solid, where it is a ground rather than ink."
        },
        "solid": {
          "$value": "{color.accent1.dark.solidHighlight}",
          "$description": "THE bright yellow. Highlight markers, the one flag on a page, a 'new' pip, the swipe behind a headline word. Same hex in light and dark. It is NOT an action: it has no Action in its name, it fails 1.4.11 against a white page, and it must never be the only thing telling a user something is clickable."
        },
        "onSolid": {
          "$value": "{color.accent1.dark.onSolidHighlight}",
          "$description": "the label on accent1.solid. Near-black, in BOTH modes and on BOTH brands, because the fill is the same yellow everywhere. Never white."
        }
      },
      "brandTint": {
        "surface": {
          "$value": "{color.brandTint.ssb.surface}",
          "$description": "the supplied brand wash as a fill. Badges, highlight blocks, callouts. Identical in light and dark - this is how their existing dark pages already use it."
        },
        "content": {
          "$value": "{color.brandTint.ssb.contentMax}",
          "$description": "text on brandTint.surface"
        },
        "border": {
          "$value": "{color.brandTint.ssb.border}",
          "$description": "edge of a brandTint-filled surface"
        }
      },
      "accent2": {
        "surface": {
          "$value": "{color.accent2.dark.3}",
          "$description": "a soft orange region"
        },
        "border": {
          "$value": "{color.accent2.dark.7}",
          "$description": "edge of an accent2 region"
        },
        "content": {
          "$value": "{color.accent2.dark.11}",
          "$description": "orange text. Highlight only, never body copy."
        },
        "solid": {
          "$value": "{color.accent2.dark.solidAction}",
          "$description": "a solid orange fill that can carry a label"
        },
        "onSolid": {
          "$value": "{color.accent2.dark.onSolidAction}",
          "$description": "the label on accent2.solid"
        }
      },
      "onImage": {
        "ink": {
          "$value": "{color.onImage}",
          "$description": "text and icons on a photograph's scrim (= content.onImage)"
        },
        "inkSecondary": {
          "$value": "{color.neutral.light.7}",
          "$description": "supporting text on a photograph's scrim. Gated against the worst case, the scrim over white"
        },
        "link": {
          "$value": "{color.onImage}",
          "$description": "a link on a photograph's scrim"
        },
        "linkHover": {
          "$value": "{color.onImage}",
          "$description": "a link on a photograph's scrim, hovered (the underline thickens)"
        },
        "action": {
          "fg": {
            "$value": "{color.neutral.light.12}",
            "$description": "label of the white action on a photograph"
          },
          "fgHover": {
            "$value": "{color.neutral.light.12}",
            "$description": "that label, hovered or pressed"
          },
          "bgHover": {
            "$value": "{color.ssb.light.4}",
            "$description": "the white action, hovered: a brand wash"
          },
          "bgActive": {
            "$value": "{color.ssb.light.6}",
            "$description": "the white action, pressed"
          }
        },
        "wash": {
          "bgHover": {
            "$value": "{color.neutral.light.10}",
            "$description": "an outline or ghost action on a photograph, hovered: an opaque grey the white ink holds on"
          },
          "bgActive": {
            "$value": "{color.neutral.light.12}",
            "$description": "an outline or ghost action on a photograph, pressed"
          }
        }
      },
      "glass": {
        "surface": {
          "$value": "{color.glass.page.dark.rest}",
          "$description": "a glass control's tint on the page (mode-aware)"
        },
        "surfaceHover": {
          "$value": "{color.glass.page.dark.hover}",
          "$description": "that tint, hovered"
        },
        "surfaceActive": {
          "$value": "{color.glass.page.dark.active}",
          "$description": "that tint, pressed"
        },
        "onImage": {
          "surface": {
            "$value": "{color.glass.image.rest}",
            "$description": "a glass control's white frost over a photograph's scrim"
          },
          "surfaceHover": {
            "$value": "{color.glass.image.hover}",
            "$description": "that frost, hovered"
          },
          "surfaceActive": {
            "$value": "{color.glass.image.active}",
            "$description": "that frost, pressed (darker, not whiter)"
          }
        },
        "highlight": {
          "$value": "{color.onImage}",
          "$description": "the light on glass: the sheen and the rim. White in every mode, because light does not change colour with the theme"
        }
      },
      "status": {
        "success": {
          "surface": {
            "$value": "{color.success.dark.3}",
            "$description": "success banner or badge fill"
          },
          "border": {
            "$value": "{color.success.dark.7}",
            "$description": "success edge"
          },
          "content": {
            "$value": "{color.success.dark.11}",
            "$description": "success text on success.surface"
          },
          "icon": {
            "$value": "{color.success.dark.11}",
            "$description": "success icon"
          },
          "solid": {
            "$value": "{color.success.dark.solidAction}",
            "$description": "solid success fill"
          },
          "onSolid": {
            "$value": "{color.success.dark.onSolidAction}",
            "$description": "label on the solid success fill"
          }
        },
        "warning": {
          "surface": {
            "$value": "{color.warning.dark.3}",
            "$description": "warning banner or badge fill"
          },
          "border": {
            "$value": "{color.warning.dark.7}",
            "$description": "warning edge"
          },
          "content": {
            "$value": "{color.warning.dark.11}",
            "$description": "warning text on warning.surface"
          },
          "icon": {
            "$value": "{color.warning.dark.11}",
            "$description": "warning icon"
          },
          "solid": {
            "$value": "{color.warning.dark.solidAction}",
            "$description": "solid warning fill"
          },
          "onSolid": {
            "$value": "{color.warning.dark.onSolidAction}",
            "$description": "label on the solid warning fill"
          }
        },
        "danger": {
          "surface": {
            "$value": "{color.danger.dark.3}",
            "$description": "danger banner or badge fill"
          },
          "border": {
            "$value": "{color.danger.dark.7}",
            "$description": "danger edge"
          },
          "content": {
            "$value": "{color.danger.dark.11}",
            "$description": "danger text on danger.surface"
          },
          "icon": {
            "$value": "{color.danger.dark.11}",
            "$description": "danger icon"
          },
          "solid": {
            "$value": "{color.danger.dark.solidAction}",
            "$description": "solid danger fill"
          },
          "onSolid": {
            "$value": "{color.danger.dark.onSolidAction}",
            "$description": "label on the solid danger fill"
          }
        },
        "info": {
          "surface": {
            "$value": "{color.info.dark.3}",
            "$description": "info banner or badge fill"
          },
          "border": {
            "$value": "{color.info.dark.7}",
            "$description": "info edge"
          },
          "content": {
            "$value": "{color.info.dark.11}",
            "$description": "info text on info.surface"
          },
          "icon": {
            "$value": "{color.info.dark.11}",
            "$description": "info icon"
          },
          "solid": {
            "$value": "{color.info.dark.solidAction}",
            "$description": "solid info fill"
          },
          "onSolid": {
            "$value": "{color.info.dark.onSolidAction}",
            "$description": "label on the solid info fill"
          }
        }
      }
    }
  }
}
`,q=["sst-light","sst-dark","ssb-light","ssb-dark"],G={"sst-light":"SST light","sst-dark":"SST dark","ssb-light":"SSB light","ssb-dark":"SSB dark"};function ye(e){const n=e.replace(/\/\*[\s\S]*?\*\//g,""),t=[],o=[];let r="";for(let s=0;s<n.length;s+=1){const l=n[s];if(l==="{"){const c=r.trim().replace(/\s+/g," ");if(r="",c.startsWith("@"))o.push({prelude:c});else{const h={selector:c,at:o.filter(g=>!g.block).map(g=>g.prelude),decls:[]};t.push(h),o.push({prelude:c,block:h})}}else l==="}"?(W(r,o),r="",o.pop()):l===";"?(W(r,o),r=""):r+=l}return t}function W(e,n){const t=/^\s*(--[A-Za-z0-9_\\.-]+)\s*:\s*([\s\S]*?)\s*$/.exec(e);if(t)for(let o=n.length-1;o>=0;o-=1){const r=n[o].block;if(r){r.decls.push([t[1],t[2].replace(/\s+/g," ")]);return}}}function Fe(e){var r,s;const n=(r=/\[data-brand="?([a-z0-9]+)"?\]/.exec(e))==null?void 0:r[1],t=(s=/\[data-theme="?([a-z]+)"?\]/.exec(e))==null?void 0:s[1],o=(e.match(/\[/g)??[]).length;return{brand:n,theme:t,count:o}}function xe(e){const n=ye(e),t=n.filter(i=>i.selector===":root"&&i.at.length===0),o={};for(const i of t)for(const[u,y]of i.decls)o[u]=y;const r=n.filter(i=>i.at.length===0&&/\[data-(brand|theme)=/.test(i.selector)),s=new Set;for(const i of r)for(const[u]of i.decls)s.add(u);const l=Object.keys(o).filter(i=>s.has(i));for(const i of s)l.includes(i)||l.push(i);const c={};for(const i of q){const[u,y]=i.split("-"),v=[];r.forEach((p,b)=>{let x=-1;for(const le of p.selector.split(",")){const w=Fe(le);w.brand&&w.brand!==u||w.theme&&w.theme!==y||(x=Math.max(x,w.count))}x>=0&&v.push({count:x,order:b,block:p})}),v.sort((p,b)=>p.count-b.count||p.order-b.order);const F={};for(const p of l)o[p]!==void 0&&(F[p]=o[p]);for(const p of v)for(const[b,x]of p.block.decls)F[b]=x;c[i]=F}const h={};for(const[i,u]of Object.entries(o))s.has(i)||(h[i]=u);const g=[],d={};for(const i of n){if(i.selector!==":root"||i.at.length!==1)continue;const u=i.at[0],y=/min-width:\s*([\d.]+)px/.exec(u);y?g.push({minWidth:Number(y[1]),values:Object.fromEntries(i.decls)}):/prefers-reduced-motion/.test(u)&&Object.assign(d,Object.fromEntries(i.decls))}return g.sort((i,u)=>i.minWidth-u.minWidth),{semantic:l,themes:c,primitives:h,responsive:g,reducedMotion:d}}function Ye(e,n){return Object.keys(e).filter(t=>t.startsWith(n))}const we=[["font-weight",["font"]],["z-index",["z"]],["color",["bg","text","border"]],["spacing",["p","gap","m","w","h","size"]],["container",["max-w"]],["text",["text"]],["font",["font"]],["tracking",["tracking"]],["leading",["leading"]],["radius",["rounded"]],["ease",["ease"]],["shadow",["shadow"]],["opacity",["opacity"]],["animate",["animate"]]];function ke(e){const n={},t=e.replace(/\/\*[\s\S]*?\*\//g,""),o=/@theme\s+inline\s*\{/g;for(;o.exec(t);){let r=1,s=o.lastIndex,l="";for(;s<t.length&&r>0;s+=1){const c=t[s];c==="{"?r+=1:c==="}"&&(r-=1),r===1&&c!=="}"?l+=c:r===1&&c==="}"&&(l+=";")}for(const c of l.split(";")){const h=/^\s*--([A-Za-z0-9_\\.-]+)\s*:\s*var\((--[A-Za-z0-9-]+)\)\s*$/.exec(c);if(!h)continue;const g=h[1].replace(/\\/g,""),d=h[2],i=we.find(([v])=>g.startsWith(`${v}-`));if(!i)continue;const u=g.slice(i[0].length+1),y=i[1].map(v=>`${v}-${u}`);(n[d]??(n[d]=[])).push({namespace:i[0],key:u,classes:y})}}return n}function $e(e){const n={},t=e.replace(/\/\*[\s\S]*?\*\//g,"");for(const o of t.matchAll(/--breakpoint-([a-z0-9]+):\s*([^;]+);/g))n[o[1]]=o[2].trim();return n}function Ae(e){const n=e.replace(/\/\*[\s\S]*?\*\//g,""),t=[];for(const o of n.matchAll(/@utility\s+(type-[a-z0-9-]+)\s*\{([^}]*)\}/g)){const r=o[2].split(";").map(s=>/^\s*([a-z-]+)\s*:\s*(.+?)\s*$/.exec(s)).filter(s=>s!==null).map(s=>[s[1],s[2]]);t.push({name:o[1],declarations:r})}return t}function A(e){return`--${e.split(".").map(n=>n.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)).join("-")}`}const Se=/^\s*(SST|SSB)\s*\/\s*(LIGHT|DARK)\s*$/,Ee=/^\s*(PASS|FAIL|EXCP)\s+([\d.]+):1\s+\(min ([\d.]+)\)\s+(.*?)\s+([A-Za-z0-9]+\.[A-Za-z0-9.]+) on ([A-Za-z0-9]+\.[A-Za-z0-9.]+)(?:\s+\[([^\]]+)\])?\s*$/,K=/^\s*((?:sst|ssb)-(?:light|dark))\s+(.*)$/;function B(){return{"sst-light":[],"sst-dark":[],"ssb-light":[],"ssb-dark":[]}}function Be(e){const n=B(),t=B(),o=B(),r=B(),s=[];let l=null,c=null;for(const h of e.split(/\r?\n/)){const g=Se.exec(h);if(g){l=`${g[1].toLowerCase()}-${g[2].toLowerCase()}`,c="pairs";continue}if(/^OVERLAY SCRIM/.test(h))c="scrim";else if(/^GLASS/.test(h))c="glass";else if(/^DECLARED EXCEPTIONS/.test(h)){c="exceptions",s.push(h.trim());continue}if(c==="pairs"&&l){const d=Ee.exec(h);if(!d)continue;const i=d[4];n[l].push({status:d[1],ratio:Number(d[2]),min:Number(d[3]),label:i.replace(/\s*\[1\.4\.11\]\s*/," ").trim(),fg:A(d[5]),bg:A(d[6]),nonText:/\[1\.4\.11\]/.test(i),note:d[7]})}else if(c==="scrim"){const d=K.exec(h);if(!d)continue;const i=/^([A-Za-z0-9]+\.[A-Za-z0-9.]+)\s+(#[0-9A-Fa-f]+)\s*->\s*(#[0-9A-Fa-f]+)\s*$/.exec(d[2]);i?t[d[1]].push({token:A(i[1]),from:i[2],to:i[3]}):o[d[1]].push(d[2].trim().replace(/\s{3,}/g," · ").replace(/\s+/g," "))}else if(c==="glass"){const d=K.exec(h),i=d&&/^([A-Za-z0-9.]+)\s+worst\s+([\d.]+):1\s+over\s+(.+?)\s*$/.exec(d[2]);d&&i&&r[d[1]].push({token:A(i[1]),worst:Number(i[2]),over:i[3]})}else c==="exceptions"&&h.trim()&&s.push(h.trim())}return{pairings:n,scrim:t,scrimNotes:o,glass:r,exceptions:s}}const De=e=>typeof e=="object"&&e!==null&&!Array.isArray(e);function oe(e){const n=JSON.parse(e),t={},o={},r=(s,l,c)=>{var h;if("$value"in s){const g=l.join("."),d=A(g),i=t[d]??(t[d]={path:g,alias:{}});!i.description&&typeof s.$description=="string"&&(i.description=s.$description);const u=s.$value;typeof u=="string"&&/^\{.+\}$/.test(u)&&(i.alias[c]=u.slice(1,-1).replace(/^color\./,""));return}l.length&&typeof s.$description=="string"&&(o[h=l.join(".")]??(o[h]=s.$description));for(const[g,d]of Object.entries(s))g.startsWith("$")||!De(d)||(l.length===0&&q.includes(g)?r(d,[],g):l.length===0&&g==="semantic"?r(d,[],c):r(d,[...l,g],c))};return r(n,[],"default"),{tokens:t,groups:o}}function I(e){const n=/^(-?[\d.]+)(px|rem)$/.exec(e.trim());return n?n[2]==="rem"?Number(n[1])*16:Number(n[1]):null}function Te(e){return!!e&&/^(#[0-9a-f]{3,8}|rgba?\(|hsla?\(|oklch\(|transparent$)/i.test(e.trim())}function re(e){if(!e)return!1;const n=e.trim(),t=/^#([0-9a-f]{8}|[0-9a-f]{4})$/i.exec(n);if(t){const r=t[1].length===8?t[1].slice(6):t[1].slice(3);return r.toLowerCase()!==(r.length===2?"ff":"f")}const o=/^rgba\([^)]*,\s*([\d.]+)\s*\)$/.exec(n);return!!o&&Number(o[1])<1}function Ze(e){const n=[];let t=0,o="";for(const r of e)r==="("&&(t+=1),r===")"&&(t-=1),r===","&&t===0?(n.push(o.trim()),o=""):o+=r;return o.trim()&&n.push(o.trim()),n}function Je(e){const n=/cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/.exec(e);return n?[Number(n[1]),Number(n[2]),Number(n[3]),Number(n[4])]:null}const m=xe(be),Pe=ke(R),Qe=$e(R),en=Ae(R),Ie=Be(me),M=oe(fe),ie=oe(ve),Ce=Array.from(new Set([...m.semantic,...Object.keys(m.primitives),...m.responsive.flatMap(e=>Object.keys(e.values))]));function ze(e){var n,t;return((n=M.tokens[e])==null?void 0:n.description)??((t=ie.tokens[e])==null?void 0:t.description)}function nn(e){return ie.groups[e]??M.groups[e]}const j=Object.keys(M.tokens),U=e=>{const n=j.indexOf(e);return n===-1?j.length:n},tn=m.semantic.filter(e=>Te(m.themes["sst-light"][e])).sort((e,n)=>U(e)-U(n));function Ne(e,n){return Ie.pairings[e].filter(t=>t.fg===n||t.bg===n)}const se=a.createContext({theme:"sst-light",values:{},width:1024,reducedMotion:!1}),E=()=>a.useContext(se),He=typeof window>"u"?a.useEffect:a.useLayoutEffect;function _e(e){var s;const t=(e.closest("[data-brand]")??document.documentElement).getAttribute("data-brand")==="ssb"?"ssb":"sst",o=e.closest("[data-theme]");let r=o==null?void 0:o.getAttribute("data-theme");return r!=="light"&&r!=="dark"&&(r=(s=window.matchMedia)!=null&&s.call(window,"(prefers-color-scheme: dark)").matches?"dark":"light"),`${t}-${r}`}function Oe(e,n){for(const t in n)if(e[t]!==n[t])return!1;return!0}function Le(e,n){const[t,o]=a.useState(()=>({theme:"sst-light",values:{},width:typeof window>"u"?1024:window.innerWidth,reducedMotion:!1}));return He(()=>{var u,y;const r=e.current;if(!r)return;let s=0;const l=(u=window.matchMedia)==null?void 0:u.call(window,"(prefers-reduced-motion: reduce)"),c=()=>{const v=getComputedStyle(r),F={};for(const b of Ce)F[b]=v.getPropertyValue(b).trim();const p={theme:_e(r),values:F,width:window.innerWidth,reducedMotion:!!(l!=null&&l.matches)};o(b=>b.theme===p.theme&&b.width===p.width&&b.reducedMotion===p.reducedMotion&&Oe(b.values,p.values)?b:p)},h=()=>{cancelAnimationFrame(s),s=requestAnimationFrame(c)};c();const g=new MutationObserver(h);g.observe(document.documentElement,{attributes:!0,attributeFilter:["data-brand","data-theme"]});const d=r.closest("[data-brand]");d&&g.observe(d,{attributes:!0,attributeFilter:["data-brand","data-theme"]}),window.addEventListener("resize",h);const i=typeof ResizeObserver>"u"?null:new ResizeObserver(h);return i==null||i.observe(document.documentElement),(y=l==null?void 0:l.addEventListener)==null||y.call(l,"change",h),()=>{var v;cancelAnimationFrame(s),g.disconnect(),i==null||i.disconnect(),window.removeEventListener("resize",h),(v=l==null?void 0:l.removeEventListener)==null||v.call(l,"change",h)}},[n.brand,n.theme]),t}function X({globals:e,title:n,lede:t,children:o}){const r=a.useRef(null),s=Le(r,e);return a.createElement(se.Provider,{value:s},a.createElement("div",{ref:r,className:"mx-auto flex w-full max-w-[72rem] min-w-0 flex-col gap-12 pb-16"},a.createElement("header",{className:"flex flex-col gap-3"},a.createElement(P,{as:"p",size:"eyebrow"},"Foundations · ",G[s.theme]),a.createElement(P,{as:"h1"},n),a.createElement(f,{size:"lg",tone:"secondary",className:"max-w-measure"},t)),o))}function Y({title:e,description:n,children:t,level:o="h2"}){return a.createElement("section",{className:"flex min-w-0 flex-col gap-4"},a.createElement(ce,{gap:"2"},a.createElement(P,{as:o},e),n?a.createElement(f,{tone:"secondary",size:"sm",className:"max-w-measure"},n):null),t)}function S({name:e,label:n,nowrap:t=!1}){return a.createElement("span",{className:t?"inline-flex items-center gap-1":"inline-flex max-w-full min-w-0 items-center gap-1"},a.createElement(te,{className:t?"whitespace-nowrap [overflow-wrap:normal]":void 0},e),a.createElement(pe,{value:e,"aria-label":n??`Copy ${e}`}))}function D({name:e,prefer:n,nowrap:t=!1}){const o=Pe[e]??[];if(!o.length)return a.createElement(ae,{tone:"default",size:"sm"},"not a utility");const r=c=>(n?c.find(h=>h.startsWith(`${n}-`)):void 0)??c[0],[s,...l]=o.map(c=>r(c.classes));return a.createElement("span",{className:"inline-flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1"},a.createElement(S,{name:s,nowrap:t}),l.length?a.createElement(f,{as:"span",size:"xs",tone:"secondary"},"alias ",l.join(" · ")):null)}function C({name:e}){const{values:n,theme:t}=E(),o=n[e]||m.themes[t][e]||m.primitives[e]||"";return a.createElement(te,null,o)}const z={backgroundColor:"var(--surface-default)",backgroundImage:"linear-gradient(45deg, var(--border-inert) 25%, transparent 25%, transparent 75%, var(--border-inert) 75%), linear-gradient(45deg, var(--border-inert) 25%, transparent 25%, transparent 75%, var(--border-inert) 75%)",backgroundSize:"12px 12px",backgroundPosition:"0 0, 6px 6px"};function T({color:e,size:n="3.5rem",checker:t=!1,under:o}){const r=o?{background:o}:t?z:{};return a.createElement("span",{"aria-hidden":"true",className:"relative inline-block shrink-0 overflow-hidden rounded-md border border-border-decorative",style:{...r,width:n,height:n==="100%"?"2.5rem":n}},a.createElement("span",{className:"absolute inset-0",style:{background:e}}))}function N({name:e,render:n}){const{theme:t}=E();return a.createElement("ul",{className:"m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2 p-0"},q.map(o=>{const r=m.themes[o][e]??"",s=o===t;return a.createElement("li",{key:o,className:s?"flex min-w-0 items-center gap-2 rounded-md border border-border-strong px-2 py-1":"flex min-w-0 items-center gap-2 rounded-md border border-border-decorative px-2 py-1"},n?n(r,o):a.createElement(T,{color:r,size:"1.25rem",checker:re(r)}),a.createElement("span",{className:"flex min-w-0 flex-col"},a.createElement(f,{as:"span",size:"xs",tone:"secondary"},G[o],s?" (now)":""),a.createElement(f,{as:"span",size:"xs",className:"font-mono"},r)))}))}const Re={PASS:"PASS",FAIL:"FAIL",EXCP:"Hover exception"},qe={PASS:"success",FAIL:"danger",EXCP:"warning"};function H({pairing:e}){return a.createElement(ae,{tone:qe[e.status],size:"sm"},Re[e.status])}function _({pairing:e}){const n=/scrim|glass/.test(e.bg);return a.createElement("svg",{width:"44",height:"28",viewBox:"0 0 44 28","aria-hidden":"true",focusable:"false",className:"shrink-0"},n?a.createElement("rect",{x:"0",y:"0",width:"44",height:"28",rx:"4",style:{fill:"var(--color-neutral-light-1)"}}):null,a.createElement("rect",{x:"0.5",y:"0.5",width:"43",height:"27",rx:"4",style:{fill:`var(${e.bg})`,stroke:"var(--border-decorative)"}}),e.nonText?a.createElement("rect",{x:"10",y:"7",width:"24",height:"14",rx:"3",style:{fill:"none",stroke:`var(${e.fg})`,strokeWidth:2}}):a.createElement("text",{x:"22",y:"19",textAnchor:"middle",style:{fill:`var(${e.fg})`,fontFamily:"var(--font-family-sans)",fontSize:14,fontWeight:600}},"Aa"))}function O({pairing:e,subject:n}){const t=e.fg===n?"this":e.fg.slice(2),o=e.bg===n?"this":e.bg.slice(2);return a.createElement("li",{className:"flex min-w-0 items-center gap-2"},a.createElement(_,{pairing:e}),a.createElement("span",{className:"flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5"},a.createElement(f,{as:"span",size:"sm"},a.createElement("span",{className:"font-mono"},t)," on ",a.createElement("span",{className:"font-mono"},o)),a.createElement(f,{as:"span",size:"sm",className:"font-semibold tabular-nums"},e.ratio.toFixed(2),":1"),a.createElement(f,{as:"span",size:"xs",tone:"secondary"},"min ",e.min,e.nonText?" (UI boundary, 1.4.11)":""),a.createElement(H,{pairing:e})))}function Z({name:e}){const{theme:n}=E(),t=Ne(n,e);return t.length?a.createElement("div",{className:"flex min-w-0 flex-col gap-1"},a.createElement(f,{as:"span",size:"xs",tone:"secondary"},"Gated contrast, ",G[n]," (audit.txt)"),a.createElement("ul",{className:"m-0 flex list-none flex-col gap-1.5 p-0"},t.map((o,r)=>a.createElement(O,{key:`${o.fg}-${o.bg}-${r}`,pairing:o,subject:e})))):null}function J({name:e,description:n,visual:t,prefer:o,children:r,hideThemes:s=!1}){const{theme:l}=E(),c=e in m.themes[l];return a.createElement("li",{className:"grid min-w-0 grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-border-decorative py-4 last:border-b-0"},a.createElement("div",null,t??a.createElement(T,{color:`var(${e})`,checker:re(m.themes[l][e])})),a.createElement("div",{className:"flex min-w-0 flex-col gap-2"},a.createElement("div",{className:"flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1"},a.createElement(S,{name:e}),a.createElement(D,{name:e,prefer:o})),n?a.createElement(f,{size:"sm",tone:"secondary",className:"max-w-measure"},n):null,a.createElement(f,{size:"sm"},"Now: ",a.createElement(C,{name:e})),c&&!s?a.createElement(N,{name:e}):null,r))}function Q({children:e}){return a.createElement("ul",{className:"m-0 flex min-w-0 list-none flex-col p-0"},e)}function L(e){const n=I(e);return n!==null&&!e.endsWith("px")?`${e} · ${n}px`:e}function ee({caption:e,names:n,sample:t,sampleHead:o="Sample",prefer:r}){const{values:s}=E();return a.createElement(de,{density:"compact",scrollLabel:e},a.createElement(he,{visuallyHidden:!0},e),a.createElement(ge,null,a.createElement(V,null,a.createElement(k,null,"Token"),a.createElement(k,null,"Utility"),a.createElement(k,null,"Value"),t?a.createElement(k,null,o):null,a.createElement(k,null,"Description"))),a.createElement(ue,null,n.map(l=>a.createElement(V,{key:l},a.createElement($,null,a.createElement(S,{name:l,nowrap:!0})),a.createElement($,null,a.createElement(D,{name:l,prefer:r,nowrap:!0})),a.createElement($,null,a.createElement("span",{className:"font-mono text-sm whitespace-nowrap"},L(s[l]||m.primitives[l]||""))),t?a.createElement($,null,t(l)):null,a.createElement($,null,a.createElement(f,{as:"span",size:"sm",tone:"secondary"},ze(l)??"—"))))))}function ne(e,n){const t=m.primitives[e]??"",o=m.primitives[n]??"",r=I(t)??(Number.isFinite(Number.parseFloat(t))?Number.parseFloat(t):Number.POSITIVE_INFINITY),s=I(o)??(Number.isFinite(Number.parseFloat(o))?Number.parseFloat(o):Number.POSITIVE_INFINITY);return r-s||e.localeCompare(n)}try{X.displayName="FoundationPage",X.__docgenInfo={description:"",displayName:"FoundationPage",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{globals:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"globals",required:!0,tags:{},type:{name:"Globals"}},title:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"title",required:!0,tags:{},type:{name:"string"}},lede:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"lede",required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}try{Y.displayName="PageSection",Y.__docgenInfo={description:"",displayName:"PageSection",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"title",required:!0,tags:{},type:{name:"string"}},description:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"description",required:!1,tags:{},type:{name:"ReactNode"}},level:{defaultValue:{value:"h2"},declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"level",required:!1,tags:{},type:{name:"enum",raw:'"h2" | "h3"',value:[{value:'"h2"'},{value:'"h3"'}]}}},tags:{}}}catch{}try{S.displayName="CopyName",S.__docgenInfo={description:"A token or utility name you can copy.",displayName:"CopyName",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"name",required:!0,tags:{},type:{name:"string"}},label:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"label",required:!1,tags:{},type:{name:"string"}},nowrap:{defaultValue:{value:"false"},declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"nowrap",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}try{D.displayName="UtilityNames",D.__docgenInfo={description:"The Tailwind utility that reads a token (from theme.css), with the likeliest\nprefix for its role (`prefer`: `text-` for an ink, `border-` for an edge).\nA second theme name for the same token (a shadcn alias) is listed after it.\nUnmapped: says so.",displayName:"UtilityNames",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"name",required:!0,tags:{},type:{name:"string"}},prefer:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"prefer",required:!1,tags:{},type:{name:"string"}},nowrap:{defaultValue:{value:"false"},declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"nowrap",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}try{C.displayName="NowValue",C.__docgenInfo={description:"The value as the browser resolves it now, and in all four themes.",displayName:"NowValue",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"name",required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}try{T.displayName="Swatch",T.__docgenInfo={description:"Swatch of a colour token. Decorative: the label beside it names it.",displayName:"Swatch",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{color:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"Any CSS colour, usually `var(--token)`.",name:"color",required:!0,tags:{},type:{name:"string"}},size:{defaultValue:{value:"3.5rem"},declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"size",required:!1,tags:{},type:{name:"string"}},checker:{defaultValue:{value:"false"},declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"checker",required:!1,tags:{},type:{name:"boolean"}},under:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"Paint this underneath instead of the checkerboard (`var(--color-neutral-light-1)`).",name:"under",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}try{N.displayName="ThemeValues",N.__docgenInfo={description:"The token's value in each of the four themes, the current one marked.",displayName:"ThemeValues",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"name",required:!0,tags:{},type:{name:"string"}},render:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"render",required:!1,tags:{},type:{name:"((value: string, theme: ThemeKey) => ReactNode)"}}},tags:{}}}catch{}try{H.displayName="StatusBadge",H.__docgenInfo={description:"",displayName:"StatusBadge",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{pairing:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"pairing",required:!0,tags:{},type:{name:"Pairing"}}},tags:{}}}catch{}try{_.displayName="PairChip",_.__docgenInfo={description:`A pairing drawn as a picture: "Aa" in the foreground on the background, or a
ring for a 1.4.11 boundary. SVG and aria-hidden on purpose: the ratio and the
names are the text beside it. (A declared hover exception is below 4.5:1 by
decision; drawn as live text it would be reported as a new failure.)`,displayName:"PairChip",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{pairing:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"pairing",required:!0,tags:{},type:{name:'Pick<Pairing, "fg" | "bg" | "nonText">'}}},tags:{}}}catch{}try{O.displayName="PairingLine",O.__docgenInfo={description:'"content-secondary on surface-tray — 5.68:1 PASS", as one line.',displayName:"PairingLine",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{pairing:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"pairing",required:!0,tags:{},type:{name:"Pairing"}},subject:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"subject",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}try{Z.displayName="ContrastFor",Z.__docgenInfo={description:"The gated pairings a token takes part in, in the current theme.",displayName:"ContrastFor",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"name",required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}try{J.displayName="TokenRow",J.__docgenInfo={description:"One token: visual, names, utilities, description, the live value. `visual`\ndefaults to a colour swatch.",displayName:"TokenRow",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"name",required:!0,tags:{},type:{name:"string"}},description:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"description",required:!1,tags:{},type:{name:"string"}},visual:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"visual",required:!1,tags:{},type:{name:"ReactNode"}},prefer:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"prefer",required:!1,tags:{},type:{name:"string"}},hideThemes:{defaultValue:{value:"false"},declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"hideThemes",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}try{Q.displayName="TokenList",Q.__docgenInfo={description:"",displayName:"TokenList",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{},tags:{}}}catch{}try{L.displayName="withPx",L.__docgenInfo={description:"`1.25rem` → `1.25rem · 20px`; anything else unchanged.",displayName:"withPx",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{},tags:{}}}catch{}try{ee.displayName="ScaleTable",ee.__docgenInfo={description:`A non-colour scale (radius, z-index, weights…): token, utility, the value
now, a sample, and the source's description. Scrolls inside itself when
narrow.`,displayName:"ScaleTable",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{caption:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"caption",required:!0,tags:{},type:{name:"string"}},prefer:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"Utility prefix to show first (`h` for a control height).",name:"prefer",required:!1,tags:{},type:{name:"string"}},names:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"names",required:!0,tags:{},type:{name:"string[]"}},sample:{defaultValue:null,declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"sample",required:!1,tags:{},type:{name:"((name: string) => ReactNode)"}},sampleHead:{defaultValue:{value:"Sample"},declarations:[{fileName:"path0/src/foundations/_lib/ui.tsx",name:"TypeLiteral"}],description:"",name:"sampleHead",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}try{ne.displayName="byValue",ne.__docgenInfo={description:"Sort token names by their px value (lengths), else numerically, else by name.",displayName:"byValue",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{},tags:{}}}catch{}try{z.displayName="CHECKER",z.__docgenInfo={description:"A checkerboard, so a translucent token shows its alpha.",displayName:"CHECKER",filePath:"/vercel/path0/src/foundations/_lib/ui.tsx",methods:[],props:{},tags:{}}}catch{}export{S as C,X as F,Y as P,T as S,Q as T,D as U,Ie as a,G as b,_ as c,H as d,M as e,ne as f,nn as g,ee as h,Qe as i,I as j,en as k,L as l,J as m,Z as n,Pe as o,Ze as p,ze as q,q as r,tn as s,m as t,E as u,Je as v,Ye as w};
