import { Outlet, createRootRoute, useMatches } from '@tanstack/react-router'
import { SiteHeader } from '@/components/site-header'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => (
    <div className="py-20 text-center">
      <p className="type-eyebrow">404</p>
      <h1 className="type-title mt-2">Page not found</h1>
    </div>
  ),
})

function RootLayout() {
  // Preview pages (embedded in iframes) and the fullscreen page have no header or footer.
  const bare = useMatches({
    select: (matches) =>
      matches.some(
        (match) => match.routeId === '/preview/$name' || match.routeId === '/fullscreen/$name',
      ),
  })
  if (bare) return <Outlet />

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>
      <footer className="border-t">
        <div className="text-muted-foreground mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-xs sm:px-6">
          <span>MedKit is a UI library, not a medical device. All demo data is fictional.</span>
          <span>MIT licensed</span>
        </div>
      </footer>
    </div>
  )
}
