# Quickstart: verify theming docs and dark mode

Prerequisites: `cd apps/www`, Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`).

1. `npx vitest run src/lib src/components/theme-toggle.test.tsx src/routes/docs/theming.test.tsx`
   → all green; the token parser test proves every token has light and dark values and a role.
2. `npm run typecheck && npx eslint src` → clean.
3. Live site (dev container serves `https://medical-ui-kit.joemarkgimeno.com`):
   - Open `/docs/theming`: seven sections in the contract order, copy buttons on every snippet,
     token table with swatches.
   - Header: Theme menu → Dark. Page, embedded preview and `/fullscreen/vitals-card` go dark
     at once. Reload: no light flash (screenshot with `--virtual-time-budget=0` shows dark).
   - Theme → System with the OS set to light: back to light. Clear `localStorage` → System.
   - Sidebar Getting started shows Installation, Theming, Brand; header shows Theming.
4. Headless check: `zenika/alpine-chrome --screenshot` of `/docs/theming` at 1280×900 and
   420×900 in both modes (set the preference via `--virtual-time-budget` after injecting
   `localStorage` is not possible headlessly; instead use `--force-dark-mode` off and check the
   `prefers-color-scheme` path with `--enable-features=WebContentsForceDark` or simply trust
   the unit tests plus a manual browser check).
