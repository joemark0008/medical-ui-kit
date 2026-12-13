import * as React from 'react'
import { DEFAULT_PRESET } from '@/lib/presets'
import {
  CUSTOM_STORAGE_KEY,
  getResolvedTheme,
  readCustom,
  readPreference,
  readPreset,
  setCustom,
  setPreference,
  setPreset,
  subscribe,
  type PaletteChoice,
  type ResolvedTheme,
  type StoredCustom,
  type ThemePreference,
} from '@/lib/theme'

function getServerPreference(): ThemePreference {
  return 'system'
}

function getServerResolved(): ResolvedTheme {
  return 'light'
}

function getServerPreset(): PaletteChoice {
  return DEFAULT_PRESET
}

// localStorage returns a new string each read; keep one parsed object per raw value so the
// snapshot stays referentially stable for useSyncExternalStore.
let lastRaw: string | null | undefined
let lastCustom: StoredCustom | null = null
function getCustomSnapshot(): StoredCustom | null {
  let raw: string | null
  try {
    raw = window.localStorage.getItem(CUSTOM_STORAGE_KEY)
  } catch {
    raw = null
  }
  if (raw !== lastRaw) {
    lastRaw = raw
    lastCustom = readCustom()
  }
  return lastCustom
}

function getServerCustom(): StoredCustom | null {
  return null
}

/** The reader's theme preference and what it resolves to, live across documents and OS changes. */
export function useThemePreference() {
  const preference = React.useSyncExternalStore(subscribe, readPreference, getServerPreference)
  const resolved = React.useSyncExternalStore(subscribe, getResolvedTheme, getServerResolved)
  const preset = React.useSyncExternalStore(subscribe, readPreset, getServerPreset)
  const custom = React.useSyncExternalStore(subscribe, getCustomSnapshot, getServerCustom)
  return { preference, resolved, preset, custom, set: setPreference, setPreset, setCustom }
}
