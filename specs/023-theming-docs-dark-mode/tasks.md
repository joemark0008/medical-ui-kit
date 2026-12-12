# Tasks: Theming docs page and dark mode toggle

**Input**: Design documents from `/specs/023-theming-docs-dark-mode/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md
**Tests**: included (the constitution makes tests mandatory for every behaviour change).
Paths are relative to `apps/www/`.

## Phase 1: Setup

- [x] T001 (matchMedia is stubbed per test in theme.test.ts instead of in setup.ts) Confirm `dropdown-menu` and `button` exist in src/components/ui (they do; no `shadcn add` needed) and that `src/test/setup.ts` stubs `matchMedia`; extend the stub so a test can flip `matches` and fire `change` listeners

## Phase 2: Foundational (blocks US1 and US2)

- [x] T002 Theme preference store in src/lib/theme.ts per contracts/theme-preference.md: `THEME_STORAGE_KEY`, `readPreference` (data-model.md `ThemePreference.preference`: invalid/missing/throwing storage → `system`), `resolveTheme`, `getResolvedTheme` (data-model.md `ThemePreference.resolved`), `setPreference`, `applyTheme` (html `dark` class, `color-scheme`, `theme-color` meta), `subscribe` (storage event, matchMedia change, local listeners)
- [x] T003 [P] Tests in src/lib/theme.test.ts: default `system`; invalid value → `system`; storage throwing → `system` and no error; `resolveTheme` matrix; `setPreference('dark')` adds the class and notifies; storage event from another document re-applies; OS change re-resolves only when `system`
- [x] T004 [P] Hook src/hooks/use-theme-preference.ts on `useSyncExternalStore(subscribe, getSnapshot)` returning `{ preference, resolved, set }`

## Phase 3: User Story 2 - Light / Dark / System toggle (P1)

**Goal**: header control switches the site, previews and fullscreen; persisted; no flash.
**Independent test**: choose Dark, reload (no light frame), open a component page: preview and fullscreen are dark.

- [x] T005 [US2] Inline no-flash script in index.html `<head>` (plain JS, try/catch, same semantics as `readPreference` + `applyTheme`; sets class and `color-scheme` before the module script)
- [x] T006 [US2] src/components/theme-toggle.tsx: `Button` (icon, `aria-label="Theme"`, Sun/Moon by `resolved`) opening `DropdownMenu` with `DropdownMenuRadioGroup` Light / Dark / System bound to the hook
- [x] T007 [P] [US2] Tests in src/components/theme-toggle.test.tsx via `getByRole('button', { name: 'Theme' })` and `menuitemradio`: System checked by default; choosing Dark sets `aria-checked`, adds `dark` to `<html>` and writes storage; keyboard open + arrow + Enter works
- [x] T008 [US2] Mount `<ThemeToggle />` in src/components/site-header.tsx (right-hand group, before the GitHub button)
- [x] T009 [US2] src/components/code-viewer.tsx: take `resolved` from `useThemePreference` instead of reading `classList` once; theme `vs-dark` / `vs`
- [x] T010 [US2] Ensure preview and fullscreen pages subscribe too: call the hook (or `subscribe`+`applyTheme`) once at the root in src/routes/__root.tsx so every document, bare pages included, follows storage and OS changes

## Phase 4: User Story 1 - Theming page (P1)

**Goal**: `/docs/theming` with seven sections, copyable snippets and a token table derived from tokens.css.
**Independent test**: open the page; copy a snippet; every `--medkit-*` and base colour token is in the table with light and dark swatches.

- [x] T011 [US1] Token parser src/lib/tokens.ts: import `@/styles/tokens.css?raw`, parse `:root` and `.dark` blocks into `TokenRow[]` (data-model.md `TokenRow.name/light/dark/layer`; `layer` is `status` for `medkit-*`), exported `colorTokens`
- [x] T012 [P] [US1] Tests in src/lib/tokens.test.ts: every parsed token has both values; the six `medkit-*` tokens are present with the values in registry.json `cssVars`; `primary` light is `#0f766e`
- [x] T013 [US1] Page src/routes/docs/theming.tsx per contracts/theming-page.md: header (eyebrow Docs, display title), sections `#layers #colours #fonts #radius #dark-mode #npm #tokens` in that order with `h2` ids, `CodeBlock` snippets (CSS override of `--primary` and `--medkit-critical` in `:root`/`.dark`; `@theme inline` fonts with a `@fontsource` import example; radius override; `.dark` on `<html>` plus the `@custom-variant`; `@import '@joemark0008/medkit/theme.css'`), radius table from theme.css values, token table (Token | Role | Light | Dark, swatches, grouped by layer, data-model.md `TokenRow.role` from a `roles` map in the page) and the non-colour-cue note; uses `site` for package name and namespace
- [x] T014 [P] [US1] Tests in src/routes/docs/-theming.test.tsx (the `-` prefix keeps the router from treating it as a route) (render the route component directly, as other docs tests would): the seven headings in order; a `Copy code` button per snippet; table rows for `primary` and `medkit-critical` with both values; every token in `colorTokens` has a non-empty role cell
- [x] T015 [US1] `tsr generate` picks up the route (`npm run typecheck`) and the page is reachable at /docs/theming in the dev container

## Phase 5: User Story 3 - Links (P2)

- [x] T016 [P] [US3] src/components/components-sidebar.tsx: Getting started lists Installation, Theming, Brand; add the link to the existing sidebar test's expectations
- [x] T017 [P] [US3] src/components/site-header.tsx: nav entry `Theming` (`/docs/theming`) after Docs, before Brand
- [x] T018 [P] [US3] src/routes/docs/installation.tsx: step 2 ends with a sentence linking to Theming for colours and fonts

## Phase 6: Polish

- [x] T019 Gates: `npm run typecheck`, `npx eslint src`, `npx prettier --check`, `npx vitest run` all green in apps/www
- [x] T020 Live check per quickstart.md on the dev site: screenshots of /docs/theming (desktop and mobile), dark mode across site, preview and fullscreen; no light flash on reload
- [x] T021 (README line; ROADMAP unchanged, it lists registry items only) README/ROADMAP: mention the Theming page under docs (one line); no changeset (packages/react unchanged); commit and push to `staging`

## Dependencies

- T002 → T004 → T006/T009/T010; T005 independent of React code. US2 (phase 3) needs phase 2.
- T011 → T013 → T014/T015. US1 needs only T001 (CodeBlock exists). US1 and US2 can be built in parallel after phase 2.
- US3 needs the route from T013 for links to typecheck.

## Parallel example

After T002: T003, T004, T005, T011, T012 in parallel. After T006 and T013: T007, T014, T016, T017, T018 in parallel.

## MVP

Phase 2 + Phase 3 (the toggle) is shippable on its own; Phase 4 follows the same day.
