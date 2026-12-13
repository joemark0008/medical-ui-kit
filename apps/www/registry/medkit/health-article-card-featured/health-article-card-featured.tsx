import { useId, type KeyboardEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  healthArticleCardCopy,
  healthArticleMetaLines,
  type HealthArticleCardProps,
  type HealthArticleListProps,
} from '@/components/health-article-card'
import type { HealthArticle } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Health Article Card, featured design: the same `HealthArticle` as `health-article-card`, for
 * the lead story of a health-information page. The image fills the card and the topic, linked
 * title, summary and meta sit on a scrim at the bottom. The scrim is the card's own surface
 * token (a short fade, then 95 % opaque behind the text), so the text keeps the contrast of the
 * theme over any photo, light or dark. Without an image the card is a solid surface. The title
 * link covers the whole card (or, with `onSelect`, the card is the control and the link stays
 * on the title).
 *
 * `HealthArticleListFeatured` is the list companion: the first article as a wide lead, the rest
 * as featured cards in a grid.
 */

/**
 * Looks of the card. A variant changes surfaces only; content, semantics and behaviour are the
 * same in every one. Each look pairs a surface token with its text token, and the scrim uses
 * the same surface, which is what keeps the text readable. The root carries `data-variant`
 * and `data-dense`. To add a look, add a key here.
 */
export const healthArticleCardFeaturedVariants = cva(
  'group/featured relative isolate flex min-w-0 flex-col justify-end overflow-hidden rounded-xl',
  {
    variants: {
      variant: {
        /** Card surface and border, the house default. */
        default:
          'bg-card text-card-foreground border shadow-sm [--featured-surface:var(--card)] [&_[data-meta]]:text-muted-foreground',
        /** Inverted: dark surface and light text in light mode (and the reverse in dark). */
        inverse:
          'bg-foreground text-background shadow-sm [--featured-surface:var(--foreground)] [&_[data-meta]]:text-background/80',
        /** Page background, no frame. */
        plain:
          'bg-muted text-foreground [--featured-surface:var(--background)] [&_[data-meta]]:text-muted-foreground',
      },
      dense: {
        true: '',
        false: '',
      },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type HealthArticleCardFeaturedVariant = NonNullable<
  VariantProps<typeof healthArticleCardFeaturedVariants>['variant']
>

export type HealthArticleCardFeaturedProps = Omit<HealthArticleCardProps, 'variant' | 'dense'> &
  VariantProps<typeof healthArticleCardFeaturedVariants>

// The layout keeps its meaning from the base: vertical is a tall card, horizontal a wide banner.
// Content taller than the ratio grows the card instead of being cut.
const shapeClass = {
  vertical: { image: 'aspect-[4/5] sm:aspect-[4/3]', solid: 'min-h-56' },
  horizontal: { image: 'aspect-[4/5] sm:aspect-[21/9]', solid: 'min-h-48' },
}

export function HealthArticleCardFeatured({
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
}: HealthArticleCardFeaturedProps) {
  const look: HealthArticleCardFeaturedVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const Heading = `h${headingLevel}` as const
  const withImage = showImage && Boolean(article.imageUrl)
  const pad = isDense ? 'p-3' : 'p-5'
  const rootClass = cn(
    healthArticleCardFeaturedVariants({ variant: look, dense: isDense }),
    loading || withImage ? shapeClass[layout].image : shapeClass[layout].solid,
    className,
  )

  if (loading) {
    return (
      <article
        data-slot="health-article-card-featured"
        data-variant={look}
        data-dense={isDense || undefined}
        data-layout={layout}
        aria-busy="true"
        aria-label={healthArticleCardCopy.loading}
        className={rootClass}
        {...props}
      >
        <Skeleton className="absolute inset-0 -z-10 rounded-none" />
        <div className={cn('flex flex-col gap-2', pad)}>
          <Skeleton className="bg-background/60 h-5 w-24" />
          <Skeleton className="bg-background/60 h-6 w-3/4" />
          <Skeleton className="bg-background/60 h-3 w-1/2" />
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
      data-slot="health-article-card-featured"
      data-variant={look}
      data-dense={isDense || undefined}
      data-layout={layout}
      data-image={withImage || undefined}
      aria-labelledby={`${id}-title`}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect?.(article) : undefined}
      onKeyDown={interactive ? keyDown : undefined}
      className={cn(
        rootClass,
        'has-[a:focus-visible]:ring-ring/50 has-[a:focus-visible]:ring-[3px]',
        interactive &&
          'focus-visible:ring-ring/50 cursor-pointer outline-none focus-visible:ring-[3px]',
      )}
      {...props}
    >
      {withImage ? (
        <img
          src={article.imageUrl}
          alt={article.imageAlt ?? ''}
          className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-300 group-hover/featured:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover/featured:scale-100"
        />
      ) : null}
      {withImage ? (
        <div
          aria-hidden="true"
          data-slot="health-article-card-featured-fade"
          className="h-16 shrink-0 bg-linear-to-t from-(--featured-surface)/95 to-transparent"
        />
      ) : null}
      <div
        data-slot="health-article-card-featured-scrim"
        className={cn(
          'flex min-w-0 flex-col',
          withImage && 'bg-(--featured-surface)/95',
          pad,
          isDense ? 'gap-1.5' : 'gap-2',
          withImage && 'pt-0',
        )}
      >
        {article.topic ? (
          <div>
            <Badge variant="secondary">{article.topic}</Badge>
          </div>
        ) : null}
        <Heading
          id={`${id}-title`}
          className={cn(
            'leading-tight font-semibold tracking-tight text-balance',
            isDense ? 'text-lg' : layout === 'horizontal' ? 'text-2xl' : 'text-xl',
          )}
        >
          <a
            href={article.href}
            className={cn(
              'underline-offset-4 outline-none hover:underline focus-visible:underline',
              // The link covers the card, unless the card itself is the control (onSelect).
              !interactive && "after:absolute after:inset-0 after:content-['']",
            )}
            onClick={interactive ? (event) => event.stopPropagation() : undefined}
          >
            {article.title}
          </a>
        </Heading>
        {article.summary && !isDense ? (
          <p data-meta="" className="line-clamp-2 text-sm">
            {article.summary}
          </p>
        ) : null}
        {meta.length > 0 ? (
          <ul data-meta="" className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
            {meta.map((line) => (
              <li key={line.key}>{line.node}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}

export type HealthArticleListFeaturedProps = Omit<HealthArticleListProps, 'variant' | 'dense'> &
  VariantProps<typeof healthArticleCardFeaturedVariants>

const columnClass: Record<1 | 2 | 3, string> = {
  1: '',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
}

/**
 * The first article as a wide lead across the row, the rest as featured cards in a grid;
 * "No articles yet" when the list is empty.
 */
export function HealthArticleListFeatured({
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
}: HealthArticleListFeaturedProps) {
  const cardProps = { headingLevel, showImage, onSelect, variant, dense }
  const items: (HealthArticle | null)[] = loadingCount
    ? Array.from({ length: loadingCount }, () => null)
    : max === undefined
      ? articles
      : articles.slice(0, Math.max(0, max))
  if (items.length === 0) {
    return <p className="text-muted-foreground text-sm">{healthArticleCardCopy.empty}</p>
  }
  return (
    <ul
      data-slot="health-article-list-featured"
      className={cn('grid gap-3', columnClass[columns], className)}
      {...props}
    >
      {items.map((article, index) => {
        const lead = index === 0 && columns > 1
        return (
          <li
            key={article?.id ?? `loading-${index}`}
            data-lead={lead || undefined}
            className={cn('flex min-w-0', lead && 'col-span-full')}
          >
            <HealthArticleCardFeatured
              article={article ?? { id: String(index), title: '', href: '#' }}
              loading={article === null}
              layout={lead ? 'horizontal' : (layout ?? 'vertical')}
              className="flex-1"
              {...cardProps}
            />
          </li>
        )
      })}
    </ul>
  )
}
