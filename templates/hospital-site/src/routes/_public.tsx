import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '@/components/not-found'
import { SiteLayout } from '@/layout/SiteLayout'

/** Pathless public layout: the emergency strip, header and footer around every page. */
export const Route = createFileRoute('/_public')({
  component: SiteLayout,
  notFoundComponent: NotFound,
})
