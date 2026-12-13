import { NotFound } from '@/components/not-found'
import { useDocumentTitle } from '@/lib/seo'

/** Catch-all page inside the layout, so unknown paths keep the header and footer. */
export function NotFoundPage() {
  useDocumentTitle('Page not found')
  return <NotFound />
}
