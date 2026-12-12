# Contract: theme preference (`apps/www/src/lib/theme.ts`)

```ts
export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'
export const THEME_STORAGE_KEY = 'medkit-theme'

export function readPreference(): ThemePreference // storage → value; invalid/missing/throwing → 'system'
export function resolveTheme(p: ThemePreference, systemDark: boolean): ResolvedTheme
export function getResolvedTheme(): ResolvedTheme // readPreference + matchMedia
export function setPreference(p: ThemePreference): void // store (errors ignored), apply, notify
export function applyTheme(): void // html.dark class, color-scheme, theme-color meta
export function subscribe(listener: () => void): () => void // storage event + matchMedia change + local set
```

Inline script in `index.html` (plain JS, same semantics as `readPreference` + `applyTheme`):
runs before any stylesheet is applied; must never throw (try/catch around storage).

Hook `useThemePreference(): { preference, resolved, set }` in
`apps/www/src/hooks/use-theme-preference.ts`, built on `useSyncExternalStore(subscribe, …)`.

Component `<ThemeToggle />`: button named "Theme" opening a menu with `menuitemradio`
Light / Dark / System; the checked item equals `preference`.
