import { Outlet, createFileRoute } from '@tanstack/react-router'
import { SiteLayout } from '@/components/site-layout'
import { NotFound } from '@/components/not-found'

export const Route = createFileRoute('/_site')({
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
