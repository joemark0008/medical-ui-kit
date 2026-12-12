import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import {
  PreviewFrame,
  ViewportToggle,
  isPreviewViewport,
  viewportWidth,
  type PreviewViewport,
} from '@/components/component-preview'
import { PaletteMenu } from '@/components/palette-menu'
import { Button } from '@/components/ui/button'
import { findDocsItem } from '@/docs/registry'

interface FullscreenSearch {
  viewport?: PreviewViewport
}

/** Fullscreen preview: the demo in a frame that fills the window, with the viewport switcher. */
export const Route = createFileRoute('/fullscreen/$name')({
  validateSearch: (search: Record<string, unknown>): FullscreenSearch =>
    isPreviewViewport(search.viewport) ? { viewport: search.viewport } : {},
  loader: ({ params }) => {
    if (!findDocsItem(params.name)) throw notFound()
  },
  component: FullscreenPage,
})

function FullscreenPage() {
  const { name } = Route.useParams()
  const { viewport = 'desktop' } = Route.useSearch()
  const navigate = Route.useNavigate()
  const item = findDocsItem(name)
  if (!item) return null

  return (
    <div className="flex h-svh flex-col">
      <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3 sm:gap-3 sm:px-4">
        <Button asChild variant="ghost" size="sm">
          <Link to="/components/$name" params={{ name }}>
            <ArrowLeft aria-hidden="true" data-icon="inline-start" />
            Docs
          </Link>
        </Button>
        <h1 className="truncate text-sm font-semibold">{item.title}</h1>
        <span className="type-eyebrow hidden sm:inline">preview</span>
        <PaletteMenu className="ml-auto" />
        <ViewportToggle
          value={viewport}
          onChange={(next) => navigate({ search: { viewport: next }, replace: true })}
        />
      </header>
      <main className="bg-muted/40 min-h-0 flex-1 p-3 sm:p-4">
        <PreviewFrame name={name} title={item.title} width={viewportWidth(viewport)} fill />
      </main>
    </div>
  )
}
