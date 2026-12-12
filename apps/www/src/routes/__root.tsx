import { useEffect } from 'react'
import { Outlet, createRootRoute, useMatches } from '@tanstack/react-router'
import { SiteHeader } from '@/components/site-header'
import { applyTheme, subscribe } from '@/lib/theme'
import { site } from '@/site'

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
  // Every document of the site, the bare preview pages included, follows the stored theme and
  // the OS preference; the inline script in index.html already applied it before first paint.
  useEffect(() => {
    applyTheme()
    return subscribe(() => {})
  }, [])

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
          <span className="flex items-center gap-3">
            <span>MIT licensed</span>
            <a
              href={site.sponsor}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground underline-offset-4 transition-colors hover:underline"
            >
              Buy me a coffee
            </a>
          </span>
        </div>
      </footer>
    </div>
  )
}
