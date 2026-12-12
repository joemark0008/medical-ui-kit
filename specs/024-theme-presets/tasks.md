# Tasks: Theme presets

**Input**: `/specs/024-theme-presets/` (plan, spec, research, data-model, contracts, quickstart)
**Tests**: included (constitution). Paths relative to the repository root unless noted.

## Phase 1: Setup

- [x] T001 `apps/www/tsconfig.json`: `resolveJsonModule: true`; `.gitignore`: `apps/www/src/styles/presets.css`

## Phase 2: Foundational

- [x] T002 Four `theme-*` items in `apps/www/registry.json` after `medkit-theme` (data-model.md `ThemePreset.name/title/description/light/dark`; `registryDependencies: ["@medkit/medkit-theme"]`, `categories: ["theme"]`), teal copied from tokens.css, navy/warm/slate designed per plan
- [x] T003 [P] `apps/www/src/lib/preset-css.ts` + `preset-css.test.ts` per contracts/presets.md (site and npm flavours)
- [x] T004 [P] `apps/www/src/lib/presets.ts` + `presets.test.ts`: list from registry.json; tests for teal = tokens.css, same keys both modes = tokens.css base keys, no `medkit-*`, AA contrast on the five pairs, primary hue ≥ 30° from the three status colours (same mode)
- [x] T005 `scripts/build-presets.mjs` (`--site`, `--npm`), wired into `apps/www/package.json` `registry:build` and `packages/react/package.json` `build:css`; `apps/www/src/styles/app.css` imports `./presets.css` after `tokens.css`

## Phase 3: User Story 1 - install a preset (P1)

- [x] T006 [US1] `packages/react/package.json`: `exports["./themes/*.css"]`; README themes paragraph; `.changeset/theme-presets.md` (minor)
- [x] T007 [US1] `npm run registry:build -w apps/www` produces `public/r/theme-*.json` with cssVars; `npm run build -w packages/react` produces `dist/themes/*.css`

## Phase 4: User Story 2 - preview on the docs site (P1)

- [x] T008 [US2] `apps/www/src/lib/theme.ts` + tests: `PRESET_STORAGE_KEY`, `readPreset`, `setPreset`, `applyTheme` sets/removes `data-preset`, `subscribe` reacts to both keys (data-model.md `PresetChoice.preset`)
- [x] T009 [US2] `apps/www/index.html` inline script sets `data-preset` from storage before paint
- [x] T010 [US2] `apps/www/src/hooks/use-theme-preference.ts`: `preset`, `setPreset`
- [x] T011 [US2] `apps/www/src/components/preset-card.tsx` + test per contracts (swatches for current appearance, install CodeBlock, Preview button with `aria-pressed`)
- [x] T012 [US2] `apps/www/src/components/theme-toggle.tsx` + test: Appearance and Palette groups
- [x] T013 [US2] `apps/www/src/routes/docs/theming.tsx` + test: `#presets` section between dark mode and npm, four cards
- [x] T014 [US2] `apps/www/src/routes/docs/brand.tsx`: swatches use documented hex (FR-013)

## Phase 5: User Story 3 - presets in the component lists (P2)

- [x] T015 [US3] `apps/www/src/demos/theme-{teal,navy,warm,slate}.tsx`; `apps/www/src/docs/registry.tsx`: category `theme` (last) and four entries (type `theme`, source = npm CSS from `presetCss`, usage = `@import` line, props `[]`)
- [x] T016 [US3] `apps/www/src/routes/components/$name.tsx`: hide Usage/Props for theme items; language `css` for the source tab (check `component-preview.tsx` for the language prop)

## Phase 6: Polish

- [x] T017 Gates: vitest, typecheck, eslint, prettier; registry build; npm build
- [x] T018 Live check per quickstart.md with the CDP script (navy on page, preview and fullscreen; reload; Default restores)
- [x] T019 ROADMAP/README rows for the four theme items; commit and push to `staging`

## Dependencies

T002 → T004, T005, T007, T011+. T003 → T005, T015. T008 → T009–T013. US1 and US2 independent after phase 2.
