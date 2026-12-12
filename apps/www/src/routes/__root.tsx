import { Outlet, createRootRoute } from '@tanstack/react-router'
import { SiteHeader } from '@/components/site-header'

export const Route = createRootRoute({
  component: () => (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>
      <footer className="text-muted-foreground border-t px-4 py-6 text-center text-xs">
        MedKit is a UI library, not a medical device. All demo data is fictional. MIT licensed.
      </footer>
    </div>
  ),
  notFoundComponent: () => (
    <div className="py-20 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
    </div>
  ),
})
