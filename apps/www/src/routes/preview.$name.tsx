import { createFileRoute, notFound } from '@tanstack/react-router'
import { cn } from '@/lib/utils'
import { findDocsItem } from '@/docs/registry'

/**
 * Bare demo page, without the site chrome. The component page embeds it in an iframe so the
 * viewport switcher (mobile / tablet / desktop) drives real media and container queries.
 */
export const Route = createFileRoute('/preview/$name')({
  loader: ({ params }) => {
    if (!findDocsItem(params.name)) throw notFound()
  },
  component: PreviewPage,
})

function PreviewPage() {
  const { name } = Route.useParams()
  const item = findDocsItem(name)
  if (!item) return null
  const Demo = item.demo
  // Inside the iframe the frame grows with the content; standalone, fill the window.
  const framed = typeof window !== 'undefined' && window.self !== window.top
  // Full-page demos (shells, sidebars) fill the viewport edge to edge.
  if (item.previewHeight) {
    return (
      <div data-preview={item.name} className="bg-background h-svh overflow-auto">
        <Demo />
      </div>
    )
  }

  return (
    <div data-preview={item.name} className={cn('bg-dotgrid p-4 sm:p-6', !framed && 'min-h-svh')}>
      <Demo />
    </div>
  )
}
