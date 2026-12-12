/**
 * The docs site's appearance: the reader's stored preference (light, dark or follow the OS)
 * and the appearance it resolves to. Framework-free so the inline script in index.html, the
 * React hook and the tests share one definition.
 *
 * Every page of the site, the embedded previews included, is a same-origin document that reads
 * the same storage key: a change in one document reaches the others through the `storage`
 * event, so no messaging between frames is needed.
 */
import { DEFAULT_PRESET, isPresetName, type PresetName } from '@/lib/presets'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'medkit-theme'
/** The palette preset previewed on the site; absent or unknown means the house palette. */
export const PRESET_STORAGE_KEY = 'medkit-preset'
/** A design from the customizer applied to the site: `{ design, css }`. */
export const CUSTOM_STORAGE_KEY = 'medkit-custom'
const CUSTOM_STYLE_ID = 'medkit-custom-theme'

/** A preset name, or `custom` while a stored customizer design is in force. */
export type PaletteChoice = PresetName | 'custom'

export interface StoredCustom {
  /** The customizer's design; validated by the customizer, opaque here. */
  design: Record<string, unknown>
  /** The design's stylesheet, scoped to `[data-preset="custom"]`. */
  css: string
}

export function isPaletteChoice(value: unknown): value is PaletteChoice {
  return value === 'custom' || isPresetName(value)
}
const DARK_QUERY = '(prefers-color-scheme: dark)'

const preferences: readonly ThemePreference[] = ['light', 'dark', 'system']

export function isThemePreference(value: unknown): value is ThemePreference {
  return typeof value === 'string' && (preferences as readonly string[]).includes(value)
}

/** Choices made in this document when storage refused to keep them (private mode, quota). */
let unstored: ThemePreference | null = null
let unstoredPreset: PaletteChoice | null = null
let unstoredCustom: StoredCustom | null = null

/** The stored customizer design, or null when there is none or it is unreadable. */
export function readCustom(): StoredCustom | null {
  if (unstoredCustom) return unstoredCustom
  try {
    const raw = window.localStorage.getItem(CUSTOM_STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof (parsed as StoredCustom).css === 'string' &&
      typeof (parsed as StoredCustom).design === 'object'
    ) {
      return parsed as StoredCustom
    }
    return null
  } catch {
    return null
  }
}

/** The stored preference; anything missing, unknown or unreadable counts as `system`. */
export function readPreference(): ThemePreference {
  if (unstored) return unstored
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isThemePreference(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

/**
 * The stored palette; anything missing, unknown or unreadable counts as the default, and
 * `custom` only counts while a stored design exists.
 */
export function readPreset(): PaletteChoice {
  const stored = unstoredPreset ?? readStoredPreset()
  if (stored === 'custom') return readCustom() ? 'custom' : DEFAULT_PRESET
  return stored
}

function readStoredPreset(): PaletteChoice {
  try {
    const stored = window.localStorage.getItem(PRESET_STORAGE_KEY)
    return isPaletteChoice(stored) ? stored : DEFAULT_PRESET
  } catch {
    return DEFAULT_PRESET
  }
}

export function resolveTheme(preference: ThemePreference, systemDark: boolean): ResolvedTheme {
  if (preference === 'system') return systemDark ? 'dark' : 'light'
  return preference
}

function darkQuery(): MediaQueryList | null {
  return typeof window.matchMedia === 'function' ? window.matchMedia(DARK_QUERY) : null
}

export function getResolvedTheme(): ResolvedTheme {
  return resolveTheme(readPreference(), darkQuery()?.matches ?? false)
}

/** Put the resolved appearance on the document: the `dark` class, `color-scheme`, theme-color. */
export function applyTheme(): ResolvedTheme {
  const resolved = getResolvedTheme()
  const root = document.documentElement
  root.classList.toggle('dark', resolved === 'dark')
  root.style.colorScheme = resolved
  const preset = readPreset()
  if (preset === DEFAULT_PRESET) delete root.dataset.preset
  else root.dataset.preset = preset
  let style = document.getElementById(CUSTOM_STYLE_ID)
  if (preset === 'custom') {
    const custom = readCustom()
    if (!style) {
      style = document.createElement('style')
      style.id = CUSTOM_STYLE_ID
      document.head.appendChild(style)
    }
    if (style.textContent !== custom?.css) style.textContent = custom?.css ?? ''
  } else {
    style?.remove()
  }
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  const canvas = getComputedStyle(root).getPropertyValue('--background').trim()
  if (meta && canvas) meta.content = canvas
  return resolved
}

const listeners = new Set<() => void>()

function notify() {
  for (const listener of listeners) listener()
}

/** Store the preference (storage failures are ignored), apply it and tell subscribers. */
export function setPreference(preference: ThemePreference) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference)
    unstored = null
  } catch {
    unstored = preference // the choice still applies for this page load
  }
  applyTheme()
  notify()
}

/** Store the preset (storage failures are ignored), apply it and tell subscribers. */
export function setPreset(preset: PaletteChoice) {
  try {
    window.localStorage.setItem(PRESET_STORAGE_KEY, preset)
    unstoredPreset = null
  } catch {
    unstoredPreset = preset
  }
  applyTheme()
  notify()
}

/** Store a customizer design, make it the palette in force, apply and tell subscribers. */
export function setCustom(design: Record<string, unknown>, css: string) {
  const custom: StoredCustom = { design, css }
  try {
    window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(custom))
    unstoredCustom = null
  } catch {
    unstoredCustom = custom
  }
  setPreset('custom')
}

/**
 * Follow changes made in this document, in other documents of the site (storage event) and in
 * the OS preference (media query); each re-applies the appearance before the listener runs.
 */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener)

  function onStorage(event: StorageEvent) {
    if (
      event.key !== null &&
      event.key !== THEME_STORAGE_KEY &&
      event.key !== PRESET_STORAGE_KEY &&
      event.key !== CUSTOM_STORAGE_KEY
    ) {
      return
    }
    unstored = null
    unstoredPreset = null
    unstoredCustom = null
    applyTheme()
    listener()
  }
  function onSystemChange() {
    applyTheme()
    listener()
  }

  window.addEventListener('storage', onStorage)
  const query = darkQuery()
  query?.addEventListener('change', onSystemChange)

  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
    query?.removeEventListener('change', onSystemChange)
  }
}
