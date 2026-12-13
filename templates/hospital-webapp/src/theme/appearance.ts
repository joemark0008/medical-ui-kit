// Light / dark / system appearance, stored in localStorage under "theme".
// index.html applies the same rule before the first paint; keep the two in step.
import { useSyncExternalStore } from 'react'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
const listeners = new Set<() => void>()

export function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : 'system'
  } catch {
    return 'system'
  }
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference !== 'system') return preference
  return typeof matchMedia === 'function' && matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

/** Put the appearance on the document: the `dark` class and `color-scheme`. */
export function applyTheme(): ResolvedTheme {
  const resolved = resolveTheme(readPreference())
  document.documentElement.classList.toggle('dark', resolved === 'dark')
  document.documentElement.style.colorScheme = resolved
  return resolved
}

export function setPreference(preference: ThemePreference): void {
  try {
    if (preference === 'system') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, preference)
  } catch {
    /* storage blocked: the choice lasts for this page */
  }
  applyTheme()
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  const query = typeof matchMedia === 'function' ? matchMedia(DARK_QUERY) : null
  const onChange = () => {
    applyTheme()
    listener()
  }
  query?.addEventListener('change', onChange)
  return () => {
    listeners.delete(listener)
    query?.removeEventListener('change', onChange)
  }
}

/** The stored preference and the appearance in force, kept current across tabs and the OS. */
export function useTheme(): {
  preference: ThemePreference
  resolved: ResolvedTheme
  set: (preference: ThemePreference) => void
} {
  const preference = useSyncExternalStore(subscribe, readPreference, () => 'system' as const)
  const resolved = useSyncExternalStore(
    subscribe,
    () => resolveTheme(readPreference()),
    () => 'light' as const,
  )
  return { preference, resolved, set: setPreference }
}
