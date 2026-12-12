# Implementation Plan: Theme presets

**Branch**: `024-theme-presets` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

Four `registry:theme` items (`theme-teal`, `theme-navy`, `theme-warm`, `theme-slate`) whose
`cssVars.light` / `cssVars.dark` in `apps/www/registry.json` are the single source. A shared
pure function `presetCss(name, cssVars)` (`apps/www/src/lib/preset-css.ts`, no imports) turns
one item into CSS: `:root`/`.dark` for the npm stylesheet, `[data-preset="x"]` /
`.dark[data-preset="x"]` for the docs site. A Node script (`scripts/build-presets.mjs`, type
stripping) writes `apps/www/src/styles/presets.css` (git-ignored, run by `registry:build`)
and `packages/react/dist/themes/<name>.css` (run by `build:css`). The docs site reads the
same registry.json (`resolveJsonModule`) for the preset list, cards and swatches; the theme
store gains a `medkit-preset` key applied as `data-preset` on `<html>` by the inline script,
`applyTheme` and the storage event, so previews and fullscreen follow. Tests enforce: teal
equals tokens.css, every base token in both modes, no status tokens, AA contrast, hue
distance from status colours, generator output.

## Technical Context

Same stack as 023. New: `resolveJsonModule` in `apps/www/tsconfig.json`; Node 22.24 runs
`.ts` imports natively (type stripping) for the build script. No new dependencies.

## Constitution Check

- I/II: theme items only; no component edits; tokens stay the vocabulary. ✔
- II (status colours): presets never set `medkit-*`; a test asserts it. ✔
- III: preset controls are radio menu items and a labelled button with `aria-pressed`. ✔
- V: one data source, one generator, one card component. ✔
- Registry rule "tokens declared in medkit-theme and mirrored in app.css": presets extend
  this with generation instead of a second hand-written copy. ✔
- Every item ships with tests, registry entry, docs entry, demo, npm export (here: a CSS
  export per preset in `package.json` `exports`), changeset. ✔

## Project Structure

```text
scripts/build-presets.mjs                      # node: registry.json → presets.css / themes/*.css
apps/www/
├── registry.json                              # + theme-teal/navy/warm/slate (cssVars)
├── tsconfig.json                              # + resolveJsonModule
├── index.html                                 # inline script also sets data-preset
├── package.json                               # registry:build runs the generator first
└── src/
    ├── lib/
    │   ├── preset-css.ts  (+ .test.ts)        # pure: cssVars → CSS (site or npm flavour)
    │   ├── presets.ts     (+ .test.ts)        # list from registry.json; validation tests
    │   └── theme.ts       (+ .test.ts)        # + preset preference, data-preset
    ├── hooks/use-theme-preference.ts          # + preset, setPreset
    ├── styles/app.css                         # @import './presets.css' after tokens.css
    ├── components/
    │   ├── preset-card.tsx (+ .test.tsx)      # card: swatches, install, Preview on this site
    │   └── theme-toggle.tsx (+ test)          # second radio group: Default + presets
    ├── demos/theme-{teal,navy,warm,slate}.tsx # <PresetCard preset="navy" />
    ├── docs/registry.tsx                      # category 'theme' + four entries (type 'theme')
    ├── routes/components/$name.tsx            # theme items: no Usage/Props, CSS source tab
    └── routes/docs/{theming,brand}.tsx        # Presets section; brand swatches use hex
packages/react/
├── package.json                               # exports ./themes/*.css; build:css runs generator
└── README.md                                  # themes paragraph
.changeset/theme-presets.md                    # minor
```

## Design notes

- **CSS generation**: tokens emitted in registry order; `theme` cssVars not needed (the base
  tokens are already registered by shadcn's `@theme inline`). Site flavour selector pair:
  `[data-preset="navy"]` and `.dark[data-preset="navy"]`, imported after `tokens.css`, so
  the preset's light block beats `:root` and `.dark`, and its dark block beats all.
- **Default**: `teal` is "Default" in the UI and means no `data-preset`; `theme-teal` CSS
  still ships for consumers. A test asserts its cssVars equal `tokens.css` base tokens.
- **Store**: `readPreset()` validates against `presetNames`; `setPreset()` mirrors
  `setPreference`; `applyTheme()` sets or removes `dataset.preset`; the storage listener
  reacts to both keys. Inline script copies any `[a-z-]+` value to `data-preset` (unknown
  names match no CSS, harmless until the app clears them).
- **Brand page**: swatches use their documented hex, not `var(--token)` (FR-013).
- **Contrast**: WCAG relative luminance in the test; pairs: foreground/background,
  card-foreground/card, primary-foreground/primary, muted-foreground/background,
  accent-foreground/accent, both modes, ≥ 4.5. Hue distance of `primary` from the three
  status colours (same mode) ≥ 25° in HSL (the house teal is 26° from the normal green).
- **Docs page for a theme item**: `$name.tsx` hides Usage and Props when `type === 'theme'`;
  the preview iframe shows the card; the "Component source" tab shows the npm CSS.
- **Palettes** (light / dark primary): navy `#1e40af` / `#7ea2ff`; warm plum `#7e22ce` /
  `#c084fc` on sand `#f8f5ef`; slate `#334155` / `#a3b0c2`. Exact values tuned until the
  tests pass; dark surfaces tinted to the hue.

## Complexity Tracking

None.
