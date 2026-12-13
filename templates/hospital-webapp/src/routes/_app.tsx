import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { readSession } from '@/lib/session'

/** Every page under this layout needs a session; the frame itself is rendered per page. */
export const Route = createFileRoute('/_app')({
  beforeLoad: () => {
    if (!readSession()) {
      throw redirect({ to: '/sign-in' })
    }
  },
  component: () => <Outlet />,
})
