import * as React from 'react'
import {
  getResolvedTheme,
  readPreference,
  setPreference,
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

/** The reader's theme preference and what it resolves to, live across documents and OS changes. */
export function useThemePreference() {
  const preference = React.useSyncExternalStore(subscribe, readPreference, getServerPreference)
  const resolved = React.useSyncExternalStore(subscribe, getResolvedTheme, getServerResolved)
  return { preference, resolved, set: setPreference }
}
