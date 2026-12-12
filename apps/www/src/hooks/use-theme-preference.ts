import * as React from 'react'
import { DEFAULT_PRESET, type PresetName } from '@/lib/presets'
import {
  getResolvedTheme,
  readPreference,
  readPreset,
  setPreference,
  setPreset,
  subscribe,
  type ResolvedTheme,
  type ThemePreference,
} from '@/lib/theme'

function getServerPreference(): ThemePreference {
  return 'system'
}

function getServerResolved(): ResolvedTheme {
  return 'light'
}

function getServerPreset(): PresetName {
  return DEFAULT_PRESET
}

/** The reader's theme preference and what it resolves to, live across documents and OS changes. */
export function useThemePreference() {
  const preference = React.useSyncExternalStore(subscribe, readPreference, getServerPreference)
  const resolved = React.useSyncExternalStore(subscribe, getResolvedTheme, getServerResolved)
  const preset = React.useSyncExternalStore(subscribe, readPreset, getServerPreset)
  return { preference, resolved, preset, set: setPreference, setPreset }
}
