import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'

/** Pathless auth guard: every page under it needs a session. Each page renders AppLayout. */
export const Route = createFileRoute('/_protected')({
  beforeLoad: ({ context }) => {
    if (!context.auth.getUser()) {
      throw redirect({ to: '/sign-in' })
    }
  },
  component: () => <Outlet />,
})
