import { useEffect } from 'react'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import type { RouterAuthContext } from '@/context/auth'
import { applyTheme } from '@/theme/appearance'

export const Route = createRootRouteWithContext<RouterAuthContext>()({
  component: RootLayout,
  notFoundComponent: () => (
    <main className="py-20 text-center">
      <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">404</p>
      <h1 className="mt-2 text-xl font-semibold">Page not found</h1>
    </main>
  ),
})

function RootLayout() {
  // index.html applied the stored appearance before paint; keep it current after mount.
  useEffect(() => {
    applyTheme()
  }, [])
  return <Outlet />
}
