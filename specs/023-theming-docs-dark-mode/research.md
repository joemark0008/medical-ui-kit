# Research: Theming docs page and dark mode toggle

## No-flash dark mode on a Vite SPA

- **Decision**: an inline `<script>` in `index.html` `<head>`, before the stylesheet-bearing
  module, reads `localStorage.medkit-theme`, resolves `system` with `matchMedia`, and sets
  `document.documentElement.classList` plus `style.colorScheme` before first paint.
- **Rationale**: the stylesheet selects dark via `.dark` (`@custom-variant dark (&:is(.dark *))`
  in `theme.css`); anything that runs after React mounts paints one light frame first. The
  script is ~10 lines and has no dependencies, so it stays inline.
- **Alternatives**: `prefers-color-scheme` media query only (no manual override, rejected by
  the spec); a blocking render in React (still flashes the background); SSR (site is a SPA).

## Keeping iframes in sync

- **Decision**: no `postMessage`. The preview and fullscreen pages are same-origin documents
  that run the same inline script on load and subscribe to the `storage` event, which the
  browser fires in every other document of the origin when `localStorage` changes.
- **Rationale**: zero coupling between parent and child pages; a preview opened directly in a
  tab behaves identically (spec edge case). The writer document does not receive its own
  `storage` event, so `set()` applies locally first.
- **Alternatives**: `postMessage` to each iframe (needs refs, fails for the standalone case);
  a `?theme=` query param (does not track live changes).

## Preference control

- **Decision**: shadcn `dropdown-menu` with a `DropdownMenuRadioGroup` of three
  `DropdownMenuRadioItem`s (Light, Dark, System) behind an icon `Button` whose icon shows the
  resolved appearance (Sun / Moon) and whose accessible name is "Theme".
- **Rationale**: a radio group exposes the current choice (`menuitemradio` + `aria-checked`,
  FR-011); three-way state does not fit a single toggle button; the primitive is already in
  `src/components/ui`. Never hand-write a menu (CLAUDE.md).
- **Alternatives**: a `toggle-group` of three icons (takes header space on mobile); a cycling
  button (hides the state and needs three clicks to reach a value).

## Deriving the token table from the stylesheet

- **Decision**: import `src/styles/tokens.css?raw` and parse the `:root` and `.dark` blocks at
  module load into `{ name, light, dark }` rows; the page supplies role and layer text.
- **Rationale**: FR-005 forbids drift; the constitution already names `tokens.css`/`app.css` as
  the docs mirror of `medkit-theme`, so reading it is the single source. A unit test asserts
  the parser finds every `--medkit-*` token with both values, and that the role map covers
  every parsed token.
- **Alternatives**: a hand-written array (drifts); reading computed styles at runtime (needs
  both modes rendered, and is not testable in jsdom).

## Monaco in dark mode

- **Decision**: `code-viewer.tsx` takes the resolved appearance from `useThemePreference`
  instead of reading `classList` once, and passes `vs-dark` / `vs` accordingly.
- **Rationale**: otherwise an open code block keeps the wrong theme after a switch.

## Storage failures

- **Decision**: all `localStorage` access is wrapped; read failure → `system`, write failure is
  ignored after applying in memory. Invalid stored values are treated as absent.
- **Rationale**: spec edge cases (private mode, corrupted value).
