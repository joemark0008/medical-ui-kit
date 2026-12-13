import type { AppUser } from '@/lib/medkit'
import { readSession, useSession } from '@/lib/auth-client'
import { defaultUser } from '@/data/people'

/** The signed-in person, kept current; falls back to the demo user. */
export function useCurrentUser(): AppUser {
  return useSession() ?? defaultUser
}

/** The signed-in person outside React (loaders, `beforeLoad`), or null when signed out. */
export function getCurrentUser(): AppUser | null {
  return readSession()
}
