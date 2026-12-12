import registry from '../../registry.json'

/** A full base palette for light and dark, as a `theme-<name>` registry item ships it. */
export interface ThemePreset {
  /** `teal`, `navy`, ...: the item name without `theme-`. */
  name: PresetName
  title: string
  description: string
  light: Record<string, string>
  dark: Record<string, string>
}

export type PresetName = 'teal' | 'navy' | 'warm' | 'slate'

/** The house palette: what the site shows when no preset is chosen. */
export const DEFAULT_PRESET: PresetName = 'teal'

const PREFIX = 'theme-'

interface ThemeItem {
  name: string
  type: string
  title?: string
  description?: string
  cssVars?: { light?: Record<string, string>; dark?: Record<string, string> }
}

/** The presets in registry order, the default first. */
export const presets: ThemePreset[] = (registry.items as ThemeItem[])
  .filter((item) => item.type === 'registry:theme' && item.name.startsWith(PREFIX))
  .map((item) => ({
    name: item.name.slice(PREFIX.length) as PresetName,
    title: item.title ?? item.name,
    description: item.description ?? '',
    light: item.cssVars?.light ?? {},
    dark: item.cssVars?.dark ?? {},
  }))

export const presetNames: PresetName[] = presets.map((preset) => preset.name)

export function isPresetName(value: unknown): value is PresetName {
  return typeof value === 'string' && (presetNames as string[]).includes(value)
}

export function findPreset(name: PresetName): ThemePreset {
  const preset = presets.find((candidate) => candidate.name === name)
  if (!preset) throw new Error(`Unknown preset: ${name}`)
  return preset
}
