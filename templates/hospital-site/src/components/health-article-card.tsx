import { useId, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { formatDate, type HealthArticle } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Copy. Edit here to match the site's voice or language.
 */
export const healthArticleCardCopy = {
  /** "Medically reviewed by Dr. A. Reyes on 2 Nov 2026". */
  reviewed: (by: string, date?: string) =>
    date ? `Medically reviewed by ${by} on ${date}` : `Medically reviewed by ${by}`,
  /** "Updated 2 Nov 2026". */
  updated: (date: string) => `Updated ${date}`,
  /** "4 min read". */
  readingTime: (minutes: number) => `${minutes} min read`,
  readingTimeLabel: 'Reading time',
  byline: (author: string) => `By ${author}`,
  empty: 'No articles yet',
  loading: 'Loading article',
}

export type HealthArticleCardLayout = 'vertical' | 'horizontal'

/**
 * Looks of the card. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. To add a look, add a key here.
 */
export const healthArticleCardVariants = cva('relative flex min-w-0 overflow-hidden', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface. */
      plain: 'rounded-xl',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
    },
    dense: {
      true: '',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type HealthArticleCardVariant = NonNullable<
  VariantProps<typeof healthArticleCardVariants>['variant']
>

export interface HealthArticleCardProps
  extends
    Omit<ComponentProps<'article'>, 'onSelect'>,
    VariantProps<typeof healthArticleCardVariants> {
  article: HealthArticle
  /** Image above the text (default) or beside it. */
  layout?: HealthArticleCardLayout
  headingLevel?: 2 | 3 | 4
  /** Show `imageUrl` when given. Defaults to true. */
  showImage?: boolean
  /** Makes the whole card interactive in addition to the title link. */
  onSelect?: (article: HealthArticle) => void
  /** Placeholder shapes instead of the article. */
  loading?: boolean
}

export function HealthArticleCard({
  article,
  layout = 'vertical',
  headingLevel = 3,
  showImage = true,
  onSelect,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: HealthArticleCardProps) {
  const look: HealthArticleCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const Heading = `h${headingLevel}` as const
  const horizontal = layout === 'horizontal'
  const rootClass = cn(
    healthArticleCardVariants({ variant: look, dense: isDense }),
    horizontal ? 'flex-row' : 'flex-col',
    className,
  )

  if (loading) {
    return (
      <article
        data-slot="health-article-card"
        data-variant={look}
        data-dense={isDense || undefined}
        data-layout={layout}
        aria-busy="true"
        aria-label={healthArticleCardCopy.loading}
        className={rootClass}
        {...props}
      >
        {showImage ? (
          <Skeleton
            className={cn('shrink-0 rounded-none', horizontal ? 'w-1/3' : 'aspect-video w-full')}
          />
        ) : null}
        <div className={cn('flex min-w-0 flex-1 flex-col gap-2', isDense ? 'p-3' : 'p-4')}>
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </article>
    )
  }

  const interactive = Boolean(onSelect)
  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(article)
    }
  }

  const meta = healthArticleMetaLines(article)

  return (
    <article
      data-slot="health-article-card"
      data-variant={look}
      data-dense={isDense || undefined}
      data-layout={layout}
      aria-labelledby={`${id}-title`}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect?.(article) : undefined}
      onKeyDown={interactive ? keyDown : undefined}
      className={cn(
        rootClass,
        interactive &&
          'hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px]',
      )}
      {...props}
    >
      {showImage && article.imageUrl ? (
        <img
          src={article.imageUrl}
          alt={article.imageAlt ?? ''}
          className={cn(
            'shrink-0 object-cover',
            horizontal ? 'w-1/3 self-stretch' : 'aspect-video w-full',
          )}
        />
      ) : null}
      <div className={cn('flex min-w-0 flex-1 flex-col', isDense ? 'gap-1.5 p-3' : 'gap-2 p-4')}>
        {article.topic ? (
          <div>
            <Badge variant="secondary">{article.topic}</Badge>
          </div>
        ) : null}
        <Heading
          id={`${id}-title`}
          className={cn('leading-snug font-semibold', isDense ? 'text-base' : 'text-lg')}
        >
          <a
            href={article.href}
            className="underline-offset-4 outline-none hover:underline focus-visible:underline"
            onClick={interactive ? (event) => event.stopPropagation() : undefined}
          >
            {article.title}
          </a>
        </Heading>
        {article.summary && !isDense ? (
          <p className="text-muted-foreground line-clamp-3 text-sm">{article.summary}</p>
        ) : null}
        {meta.length > 0 ? (
          <ul className="text-muted-foreground mt-auto flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
            {meta.map((line) => (
              <li key={line.key}>{line.node}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}

function safeDate(value: HealthArticle['publishedAt']): string | undefined {
  if (!value) return undefined
  try {
    return formatDate(value)
  } catch {
    return String(value)
  }
}

/** The meta line of an article: byline, "Medically reviewed by", updated date, reading time. */
export function healthArticleMetaLines(article: HealthArticle): { key: string; node: ReactNode }[] {
  const lines: { key: string; node: ReactNode }[] = []
  if (article.author)
    lines.push({ key: 'author', node: healthArticleCardCopy.byline(article.author) })
  if (article.reviewedBy) {
    lines.push({
      key: 'reviewed',
      node: healthArticleCardCopy.reviewed(article.reviewedBy, safeDate(article.reviewedAt)),
    })
  }
  const published = safeDate(article.publishedAt)
  if (published) lines.push({ key: 'published', node: healthArticleCardCopy.updated(published) })
  if (article.readingMinutes) {
    lines.push({
      key: 'reading',
      node: (
        <>
          <span className="sr-only">{healthArticleCardCopy.readingTimeLabel}: </span>
          {healthArticleCardCopy.readingTime(article.readingMinutes)}
        </>
      ),
    })
  }
  return lines
}

export interface HealthArticleListProps
  extends
    Omit<ComponentProps<'ul'>, 'children' | 'onSelect'>,
    Pick<
      HealthArticleCardProps,
      'layout' | 'headingLevel' | 'showImage' | 'onSelect' | 'variant' | 'dense'
    > {
  articles: HealthArticle[]
  /** Columns on wide viewports, 1 to 3. */
  columns?: 1 | 2 | 3
  /** Show at most this many articles. */
  max?: number
  /** Number of placeholder cards instead of articles. */
  loadingCount?: number
}

const columnClass: Record<1 | 2 | 3, string> = {
  1: '',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
}

/** A grid of cards; "No articles yet" when the list is empty. */
export function HealthArticleList({
  articles,
  columns = 3,
  max,
  loadingCount,
  layout,
  headingLevel,
  showImage,
  onSelect,
  variant,
  dense,
  className,
  ...props
}: HealthArticleListProps) {
  const cardProps = { layout, headingLevel, showImage, onSelect, variant, dense }
  if (loadingCount) {
    return (
      <ul
        data-slot="health-article-list"
        className={cn('grid gap-3', columnClass[columns], className)}
        {...props}
      >
        {Array.from({ length: loadingCount }, (_, index) => (
          <li key={index} className="flex min-w-0">
            <HealthArticleCard
              article={{ id: String(index), title: '', href: '#' }}
              loading
              className="flex-1"
              {...cardProps}
            />
          </li>
        ))}
      </ul>
    )
  }
  const shown = max === undefined ? articles : articles.slice(0, Math.max(0, max))
  if (shown.length === 0) {
    return <p className="text-muted-foreground text-sm">{healthArticleCardCopy.empty}</p>
  }
  return (
    <ul
      data-slot="health-article-list"
      className={cn('grid gap-3', columnClass[columns], className)}
      {...props}
    >
      {shown.map((article) => (
        <li key={article.id} className="flex min-w-0">
          <HealthArticleCard article={article} className="flex-1" {...cardProps} />
        </li>
      ))}
    </ul>
  )
}
