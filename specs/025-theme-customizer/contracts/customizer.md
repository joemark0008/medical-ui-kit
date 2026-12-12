# Contracts

## `src/lib/color.ts`

`hexToRgb`, `rgbToHex`, `hexToHsl`, `hslToHex`, `luminance`, `contrast(a,b)`, `mix(a,b,t)`,
`shade(hex,t)` (toward black), `tint(hex,t)` (toward white), `isHex(value)`.

## `src/lib/customizer.ts`

```ts
export type RadiusScale = 'tight' | 'soft' | 'round'
export type FontChoice = 'plex' | 'system'
export interface Design { preset: PresetName; primary: string; radius: RadiusScale; sans: FontChoice; mono: FontChoice }
export const radiusScales: Record<RadiusScale, Record<'sm'|'md'|'lg'|'xl'|'2xl', string>>
export const fontStacks: Record<'sans'|'mono', Record<FontChoice, string>>
export function defaultDesign(preset?: PresetName): Design
export function parseDesign(search: Record<string, unknown>): Design
export function designSearch(design: Design): Record<string, string>   // omits defaults
export function deriveTheme(design: Design): { light: Record<string,string>; dark: Record<string,string> }
export function contrastReport(theme): { light: number; dark: number }  // primary-foreground on primary
export function designCss(design: Design, flavour: 'snippet' | 'site'): string
export function previewStyle(design: Design, mode: 'light'|'dark'): CSSProperties-like record
```

## `src/lib/theme.ts` additions

`CUSTOM_STORAGE_KEY = 'medkit-custom'`, `readCustom(): StoredCustom | null`,
`setCustom(design, css)` (stores, sets preset `custom`, applies), preset name `'custom'`
accepted by `readPreset` only when a stored custom exists; `applyTheme()` upserts
`<style id="medkit-custom-theme">` with the stored css when preset is `custom`, removes it otherwise.

## Route `/docs/customizer`

Search params per data-model. Regions: "Design" controls (preset ToggleGroup, colour input +
hex Input labelled "Primary", radius ToggleGroup, sans/mono ToggleGroups), "Preview"
(light/dark ToggleGroup, labelled region with the components), "Result" (contrast lines, CSS
CodeBlock, buttons "Apply to this site" (aria-pressed) and "Reset" (visible while custom in force)).
