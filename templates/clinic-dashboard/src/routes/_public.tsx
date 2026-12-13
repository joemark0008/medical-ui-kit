import { Outlet, createFileRoute } from '@tanstack/react-router'

/** Pathless public layout: the signed-out pages, centred on a muted background. */
export const Route = createFileRoute('/_public')({
  component: () => (
    <main className="bg-muted/40 flex min-h-svh items-center justify-center p-4">
      <Outlet />
    </main>
  ),
})
