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
const DARK_QUERY = '(prefers-color-scheme: dark)'

const preferences: readonly ThemePreference[] = ['light', 'dark', 'system']

export function isThemePreference(value: unknown): value is ThemePreference {
  return typeof value === 'string' && (preferences as readonly string[]).includes(value)
}

/** Choices made in this document when storage refused to keep them (private mode, quota). */
let unstored: ThemePreference | null = null
let unstoredPreset: PresetName | null = null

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

/** The stored preset; anything missing, unknown or unreadable counts as the default. */
export function readPreset(): PresetName {
  if (unstoredPreset) return unstoredPreset
  try {
    const stored = window.localStorage.getItem(PRESET_STORAGE_KEY)
    return isPresetName(stored) ? stored : DEFAULT_PRESET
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
export function setPreset(preset: PresetName) {
  try {
    window.localStorage.setItem(PRESET_STORAGE_KEY, preset)
    unstoredPreset = null
  } catch {
    unstoredPreset = preset
  }
  applyTheme()
  notify()
}

/**
 * Follow changes made in this document, in other documents of the site (storage event) and in
 * the OS preference (media query); each re-applies the appearance before the listener runs.
 */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener)

  function onStorage(event: StorageEvent) {
    if (event.key !== null && event.key !== THEME_STORAGE_KEY && event.key !== PRESET_STORAGE_KEY) {
      return
    }
    unstored = null
    unstoredPreset = null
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
