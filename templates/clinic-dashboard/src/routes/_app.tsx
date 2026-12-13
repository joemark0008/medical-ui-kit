import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { readSession } from '@/lib/session'

/** Pathless layout: every page under it needs a session. */
export const Route = createFileRoute('/_app')({
  beforeLoad: () => {
    if (!readSession()) {
      throw redirect({ to: '/sign-in' })
    }
  },
  component: Outlet,
})
