import { useEffect, useRef, useState } from 'react'
import { Maximize2, Monitor, Smartphone, Tablet } from 'lucide-react'
import { CodeBlock } from '@/components/code-block'
import { PaletteMenu } from '@/components/palette-menu'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'

/** Frame widths. `null` means the full width of the available space. */
export const previewViewports = [
  { id: 'mobile', label: 'Mobile', width: 375, icon: Smartphone },
  { id: 'tablet', label: 'Tablet', width: 768, icon: Tablet },
  { id: 'desktop', label: 'Desktop', width: null, icon: Monitor },
] as const

export type PreviewViewport = (typeof previewViewports)[number]['id']

export function isPreviewViewport(value: unknown): value is PreviewViewport {
  return previewViewports.some((v) => v.id === value)
}

export function viewportWidth(viewport: PreviewViewport): number | null {
  return previewViewports.find((v) => v.id === viewport)?.width ?? null
}

/** Bare demo page, embedded by the preview frame. */
export function previewPath(name: string) {
  return `/preview/${name}`
}

/** Fullscreen page: the bare demo in a frame with its own viewport switcher. */
export function fullscreenPath(name: string, viewport: PreviewViewport) {
  return `/fullscreen/${name}?viewport=${viewport}`
}

const MIN_FRAME_HEIGHT = 240

export interface ViewportToggleProps {
  value: PreviewViewport
  onChange: (viewport: PreviewViewport) => void
  className?: string
}

/** Mobile / tablet / desktop switcher. Hidden below `md`, where the frame is full width anyway. */
export function ViewportToggle({ value, onChange, className }: ViewportToggleProps) {
  return (
    <ToggleGroup
      type="single"
      size="sm"
      variant="outline"
      spacing={0}
      aria-label="Preview viewport"
      value={value}
      onValueChange={(next) => {
        if (isPreviewViewport(next)) onChange(next)
      }}
      className={cn('hidden md:flex', className)}
    >
      {previewViewports.map((v) => (
        <ToggleGroupItem
          key={v.id}
          value={v.id}
          aria-label={v.label}
          title={v.width ? `${v.label} (${v.width}px)` : `${v.label} (full width)`}
        >
          <v.icon aria-hidden="true" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export interface ComponentPreviewProps {
  /** Registry item name: the demo is loaded from `/preview/<name>`. */
  name: string
  /** Human-readable item title, for the frame's accessible name. */
  title: string
  /** Source of the registry item itself. */
  source: string
  /** Language of `source` for highlighting; `tsx` unless the item is a stylesheet. */
  sourceLanguage?: string
  /** Source of the demo shown in the preview tab. */
  demoSource: string
  /** Fixed frame height in px; the demo then scrolls inside the frame (full-page demos). */
  height?: number
}

export function ComponentPreview({
  name,
  title,
  source,
  sourceLanguage = 'tsx',
  demoSource,
  height,
}: ComponentPreviewProps) {
  const [viewport, setViewport] = useState<PreviewViewport>('desktop')

  return (
    <Tabs defaultValue="preview" className="gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="demo">Demo code</TabsTrigger>
          <TabsTrigger value="source">Component source</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-1">
          <PaletteMenu />
          <ViewportToggle value={viewport} onChange={setViewport} />
          <Button asChild variant="ghost" size="icon-sm" aria-label="Open fullscreen preview">
            <a href={fullscreenPath(name, viewport)} target="_blank" rel="noreferrer">
              <Maximize2 aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
      <TabsContent value="preview">
        {height ? (
          <div style={{ height }}>
            <PreviewFrame name={name} title={title} width={viewportWidth(viewport)} fill />
          </div>
        ) : (
          <PreviewFrame name={name} title={title} width={viewportWidth(viewport)} />
        )}
      </TabsContent>
      <TabsContent value="demo">
        <CodeBlock language="tsx" code={demoSource} />
      </TabsContent>
      <TabsContent value="source">
        <CodeBlock language={sourceLanguage} code={source} />
      </TabsContent>
    </Tabs>
  )
}

export interface PreviewFrameProps {
  name: string
  title: string
  /** Frame width in px, or `null` for the full available width. */
  width: number | null
  /** Fill the parent's height and scroll inside the frame, instead of growing with the demo. */
  fill?: boolean
  className?: string
}

export function PreviewFrame({ name, title, width, fill = false, className }: PreviewFrameProps) {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(MIN_FRAME_HEIGHT)
  const [loaded, setLoaded] = useState(false)

  // Same-origin frame: follow the embedded document's height so the page never scrolls twice.
  useEffect(() => {
    const frame = frameRef.current
    if (fill || !frame || !loaded || typeof ResizeObserver === 'undefined') return
    const doc = frame.contentDocument
    if (!doc) return
    const measure = () => setHeight(Math.max(MIN_FRAME_HEIGHT, doc.documentElement.scrollHeight))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(doc.documentElement)
    if (doc.body) observer.observe(doc.body)
    return () => observer.disconnect()
  }, [fill, loaded, width])

  return (
    <div
      data-slot="preview-frame"
      data-viewport-width={width ?? 'full'}
      className={cn(
        'bg-muted/40 flex justify-center overflow-hidden rounded-xl border',
        fill && 'h-full',
        className,
      )}
    >
      <div
        className={cn(
          'max-w-full shrink-0 transition-[width] duration-300 ease-out motion-reduce:transition-none',
          fill && 'h-full',
        )}
        style={{ width: width ? `${width}px` : '100%' }}
      >
        <iframe
          ref={frameRef}
          src={previewPath(name)}
          title={`Preview of ${title}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={cn('bg-background block w-full border-0', fill && 'h-full')}
          style={fill ? undefined : { height }}
        />
      </div>
    </div>
  )
}
