// Mock sign-in: a flag in localStorage and the signed-in person. Replace with your identity
// provider (the shape the app needs is just `AppUser`).
import { useSyncExternalStore } from 'react'
import type { AppUser } from '@/lib/medkit'
import { defaultUser } from '@/data/people'

const KEY = 'session'
const listeners = new Set<() => void>()

// useSyncExternalStore needs a stable snapshot: parse once per stored string.
let cached: { raw: string | null; user: AppUser | null } = { raw: null, user: null }

export function readSession(): AppUser | null {
  let raw: string | null
  try {
    raw = localStorage.getItem(KEY)
  } catch {
    raw = null
  }
  if (raw !== cached.raw) {
    let user: AppUser | null
    try {
      user = raw ? (JSON.parse(raw) as AppUser) : null
    } catch {
      user = null
    }
    cached = { raw, user }
  }
  return cached.user
}

export function signIn(name?: string): AppUser {
  const user: AppUser = name?.trim() ? { ...defaultUser, name: name.trim() } : defaultUser
  try {
    localStorage.setItem(KEY, JSON.stringify(user))
  } catch {
    /* storage blocked: the session lasts for this page */
  }
  for (const listener of listeners) listener()
  return user
}

export function signOut(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useSession(): AppUser | null {
  return useSyncExternalStore(subscribe, readSession, () => null)
}
