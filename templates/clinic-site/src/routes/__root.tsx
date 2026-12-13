import { useEffect } from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { SiteLayout } from '@/layout/SiteLayout'
import { NotFound } from '@/components/not-found'
import { applyTheme } from '@/theme/appearance'

export const Route = createRootRoute({
  component: RootLayout,
  // Unknown paths keep the header and footer.
  notFoundComponent: () => (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  ),
})

function RootLayout() {
  // index.html applied the stored appearance before paint; keep it current after mount.
  useEffect(() => {
    applyTheme()
  }, [])
  return <Outlet />
}
