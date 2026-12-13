import { Outlet, createFileRoute } from '@tanstack/react-router'
import { SiteLayout } from '@/layout/SiteLayout'
import { NotFound } from '@/components/not-found'

/** Pathless public layout: every page inside the site header and footer. */
export const Route = createFileRoute('/_public')({
  component: () => (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  ),
  // A missing doctor or article keeps the header and footer.
  notFoundComponent: () => (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  ),
})
