import type { AppUser } from '@/lib/medkit'
import { readSession } from '@/lib/auth-client'

/** Router context: every route's `beforeLoad` reads the session through `context.auth`. */
export interface RouterAuthContext {
  auth: { getUser: () => AppUser | null }
}

export const authContext: RouterAuthContext = { auth: { getUser: readSession } }
