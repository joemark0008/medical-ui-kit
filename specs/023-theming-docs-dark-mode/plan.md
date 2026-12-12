# Implementation Plan: Theming docs page and dark mode toggle

**Branch**: `023-theming-docs-dark-mode` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/023-theming-docs-dark-mode/spec.md`

## Summary

Docs-site only, no registry change. (1) A theme preference store (`light` | `dark` |
`system`) in `src/lib/theme.ts` with a no-flash inline script in `index.html`, a
`useThemePreference` hook on `useSyncExternalStore`, and a `ThemeToggle` dropdown (radio
items) in the site header. Preview and fullscreen iframes are same-origin documents that run
the same inline script and listen to the `storage` event, so they switch with the parent
without messaging. (2) A `/docs/theming` route that explains the two token layers, colour,
font, radius and dark-mode overrides, and the npm `theme.css`, with `CodeBlock` snippets and
a token table parsed at build time from `src/styles/tokens.css` (`?raw`) so it cannot drift.
(3) Links: sidebar Getting started, header Docs nav, Installation page.

## Technical Context

**Language/Version**: TypeScript strict, React 19, Node 22
**Primary Dependencies**: Vite 8, TanStack Router (file routes), Tailwind 4, shadcn
`dropdown-menu` + `button` (already in `src/components/ui`), lucide icons
**Storage**: `localStorage` key `medkit-theme`; absent or invalid → `system`
**Testing**: Vitest + Testing Library (jsdom); `matchMedia` is stubbed in `src/test/setup.ts`
**Target Platform**: docs site at medical-ui-kit.joemarkgimeno.com, evergreen browsers
**Project Type**: web docs site (`apps/www`)
**Performance Goals**: first paint already in the resolved appearance; switch < 1 s
**Constraints**: no registry item or `packages/react` change; nothing under `src/` imported by
registry code; dark values are the existing `.dark` block, unchanged
**Scale/Scope**: 1 route, 1 lib module, 1 hook, 1 header control, 1 inline script, 3 link edits

## Constitution Check

- I/II/V: no new registry item; the docs reuse stock shadcn `dropdown-menu`; one preference
  module, one hook, no abstraction beyond that. ✔
- II: the theming page tells consumers to override tokens, never to edit component colours;
  it repeats the "status colour + non-colour cue" rule (FR-004). ✔
- III: toggle is a labelled `menuitemradio` group with `aria-checked`; copy buttons already
  labelled; tests use `getByRole`. ✔
- IV: snippets contain CSS only; no patient data. ✔
- Registry rule "tokens mirrored in app.css": the token table reads `tokens.css` itself, so
  the docs follow the mirror automatically. ✔

Post-design re-check: unchanged, no violations.

## Project Structure

### Documentation (this feature)

```text
specs/023-theming-docs-dark-mode/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── theme-preference.md   # store API, storage key, inline script behaviour
│   └── theming-page.md       # page sections, token table columns, link placements
└── tasks.md                  # /speckit-tasks
```

### Source Code (repository root)

```text
apps/www/
├── index.html                             # + inline no-flash script (before the module)
└── src/
    ├── lib/
    │   ├── theme.ts                       # preference store: read/write/resolve/subscribe/apply
    │   ├── theme.test.ts
    │   ├── tokens.ts                      # parse tokens.css ?raw → TokenRow[] (light + dark)
    │   └── tokens.test.ts
    ├── hooks/
    │   └── use-theme-preference.ts        # useSyncExternalStore over lib/theme
    ├── components/
    │   ├── theme-toggle.tsx               # DropdownMenu radio: Light / Dark / System
    │   ├── theme-toggle.test.tsx
    │   ├── site-header.tsx                # + ThemeToggle, + Theming in nav
    │   ├── components-sidebar.tsx         # + Theming link in Getting started
    │   └── code-viewer.tsx                # follow the preference instead of reading once
    └── routes/
        └── docs/
            ├── theming.tsx                # the page
            ├── theming.test.tsx           # sections, copy, token table
            └── installation.tsx           # + link to Theming
```

**Structure Decision**: all in `apps/www/src`; `lib/` for framework-free logic (testable
without React), `hooks/` for the subscription, `components/` for UI, `routes/docs/` for the
page, as the existing Installation and Brand pages do.

## Design notes

- **Resolution**: `resolve(pref, mql.matches)` → `'light' | 'dark'`. `apply()` toggles the
  `dark` class on `<html>` and sets `color-scheme`. The inline script in `index.html` is the
  same logic in plain JS (kept tiny, no import); `theme.ts` runs it again on load, so the two
  cannot disagree for long and a stale script only costs one frame.
- **Cross-document sync**: `storage` event (fires in every other same-origin document, iframes
  included) → `apply()`. In the writing document, `set()` applies directly. System mode: each
  document subscribes to `matchMedia('(prefers-color-scheme: dark)')` `change`.
- **Hook**: `useThemePreference()` returns `{ preference, resolved, set }` through
  `useSyncExternalStore` (snapshot = stored preference string + resolved appearance), so no
  `setState` in effects (lint rule `react-hooks/set-state-in-effect`).
- **Monaco**: `code-viewer.tsx` currently reads the class once; it takes `resolved` from the
  hook so open code blocks re-theme on switch.
- **Token table**: `tokens.ts` parses `:root { ... }` and `.dark { ... }` blocks with a regex
  over `--name: value;` pairs, joins by name, and attaches role text and layer from a small
  map in the page (`roles` keyed by token name; unknown tokens still show with an empty role,
  and a test asserts every parsed token has a role so the map stays complete).
- **Header nav**: Docs entry stays; Theming is added as its own top-level entry next to Brand
  (both are docs pages already listed that way), which satisfies "reachable from the Docs
  navigation" without a dropdown.
- **theme-color meta**: updated by `apply()` to the canvas colour of the resolved mode so the
  mobile chrome matches.

## Complexity Tracking

None.
