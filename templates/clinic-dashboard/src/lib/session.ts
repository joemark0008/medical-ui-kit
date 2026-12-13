// Mock sign-in: a flag and the signed-in user in localStorage. Replace with your auth.
import { useSyncExternalStore } from 'react'
import type { AppUser } from '@/lib/medkit'
import { defaultUser } from '@/data/clinic'

const KEY = 'session'
const listeners = new Set<() => void>()

// useSyncExternalStore needs a stable snapshot: parse once per stored string.
let cachedRaw: string | null = null
let cachedUser: AppUser | null = null

export function readSession(): AppUser | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw !== cachedRaw) {
      cachedRaw = raw
      cachedUser = raw ? (JSON.parse(raw) as AppUser) : null
    }
    return cachedUser
  } catch {
    return null
  }
}

export function signIn(email: string): AppUser {
  const user: AppUser = { ...defaultUser, email: email || defaultUser.email }
  try {
    localStorage.setItem(KEY, JSON.stringify(user))
  } catch {
    /* storage blocked */
  }
  for (const listener of listeners) listener()
  return user
}

export function signOut(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* storage blocked */
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useSession(): AppUser | null {
  return useSyncExternalStore(subscribe, readSession, () => null)
}
