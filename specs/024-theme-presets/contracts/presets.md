# Contracts

## `apps/www/src/lib/preset-css.ts` (pure, no imports; shared with the Node script)

```ts
export type PresetVars = { light: Record<string, string>; dark: Record<string, string> }
export function presetCss(name: string, vars: PresetVars, flavour: 'site' | 'npm'): string
// site: `[data-preset="name"] { --x: v; ... }\n.dark[data-preset="name"] { ... }`
// npm:  header comment, `:root { ... }\n.dark { ... }`
```

## `apps/www/src/lib/presets.ts`

```ts
export type PresetName = 'teal' | 'navy' | 'warm' | 'slate'
export const DEFAULT_PRESET: PresetName = 'teal'
export const presets: ThemePreset[] // registry order, teal first
export const presetNames: PresetName[]
export function isPresetName(v: unknown): v is PresetName
export function findPreset(name: PresetName): ThemePreset
```

## `apps/www/src/lib/theme.ts` additions

```ts
export const PRESET_STORAGE_KEY = 'medkit-preset'
export function readPreset(): PresetName // unknown/missing/throwing → 'teal'
export function setPreset(name: PresetName): void
// applyTheme() also sets/removes html[data-preset]; subscribe() reacts to both keys
```

## `scripts/build-presets.mjs`

`node scripts/build-presets.mjs --site <file>` and/or `--npm <dir>`; reads
`apps/www/registry.json`, writes the site stylesheet (all presets) and one npm file per preset.
Exit 1 when a `theme-*` item lacks `cssVars.light`/`dark`.

## Registry items

`theme-<name>`: `type: registry:theme`, `title`, `description`, `registryDependencies:
["@medkit/medkit-theme"]`, `cssVars: { light, dark }`, `categories: ["theme"]`.

## npm

`@joemark0008/medkit/themes/<name>.css` for each preset (`exports["./themes/*.css"]`).

## UI

- `<PresetCard preset="navy" />`: heading (title), description, four swatches labelled
  Canvas, Surface, Primary, Accent (values for the current appearance), install `CodeBlock`,
  button "Preview on this site" (`aria-pressed`, text "Previewing" when active).
- Theme menu: group "Appearance" (Light/Dark/System) and group "Palette" (Default, Navy,
  Warm, Slate) as `menuitemradio`s.
- Theming page: section `#presets` "Presets" between `#dark-mode` and `#npm`.
