import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '@/components/not-found'
import { useDocumentTitle } from '@/lib/seo'

/** Catch-all inside the layout, so unknown paths keep the header and footer. */
export const Route = createFileRoute('/_site/$')({ component: NotFoundPage })

function NotFoundPage() {
  useDocumentTitle('Page not found')
  return <NotFound />
}
