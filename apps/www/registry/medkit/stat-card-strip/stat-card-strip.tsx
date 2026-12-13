import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { StatDelta, StatMeter, StatToneWord } from '@/components/stat-card'
import { formatStatValue, type Stat, type StatTone } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Stat Card, strip design: several `Stat` figures in one card, divided by hairline rules,
 * for the top of ward and ED dashboards. Each cell has the tile's content (label, tone word,
 * figure, change chip, meter, hint) built from the same parts as `stat-card`. One row on wide
 * containers, three columns from medium, two on narrow ones.
 */

/**
 * Looks of the strip. A variant changes the surface only; cells, words and behaviour are the
 * same in every one. The root carries `data-variant` and `data-dense`. To add a look, add a key.
 */
export const statCardStripVariants = cva('@container/strip gap-0 py-0', {
  variants: {
    variant: {
      /** A framed card, the house default. */
      default: '',
      /** No card chrome: for a strip laid on a page header or a panel that has one. */
      plain: 'rounded-none bg-transparent ring-0',
    },
    /** Tighter cells and a smaller figure. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type StatCardStripVariant = NonNullable<
  VariantProps<typeof statCardStripVariants>['variant']
>

const toneRule: Record<StatTone, string> = {
  neutral: '',
  normal: '',
  abnormal: 'shadow-[inset_0_2px_0_var(--color-medkit-abnormal)]',
  critical: 'shadow-[inset_0_2px_0_var(--color-medkit-critical)]',
}

export interface StatCardStripProps
  extends
    Omit<ComponentProps<typeof Card>, 'onSelect' | 'title'>,
    VariantProps<typeof statCardStripVariants> {
  stats: Stat[]
  /** Optional heading above the cells. */
  title?: ReactNode
  /** Accessible name of the list. Defaults to "Key figures". */
  label?: string
  /** Cell marked as current (matched on `id`, falling back to `label`). */
  selectedId?: string
  /** Makes cells selectable: the label becomes a button that covers the cell. */
  onSelect?: (stat: Stat) => void
  loading?: boolean
  /** Placeholder cells while loading. Defaults to 4. */
  loadingStats?: number
  emptyMessage?: ReactNode
}

const listClass =
  '-mr-px -mb-px grid grid-cols-2 @xl/strip:grid-cols-3 @4xl/strip:auto-cols-fr @4xl/strip:grid-flow-col @4xl/strip:grid-cols-none'
const cellClass = 'relative flex flex-col gap-2 border-r border-b p-(--card-spacing)'

export function StatCardStrip({
  stats,
  title,
  label = 'Key figures',
  selectedId,
  onSelect,
  loading = false,
  loadingStats = 4,
  emptyMessage = 'No figures to show',
  variant,
  dense,
  className,
  ...props
}: StatCardStripProps) {
  const look: StatCardStripVariant = variant ?? 'default'
  const isDense = dense ?? false

  return (
    <Card
      data-slot="stat-card-strip"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(statCardStripVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      {title ? (
        <CardHeader className="border-b py-(--card-spacing)">
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      ) : null}
      {loading ? (
        <ul aria-label={label} className={listClass}>
          {Array.from({ length: loadingStats }, (_, i) => (
            <li key={i} data-slot="stat-cell-skeleton" className={cellClass}>
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-7 w-16" />
              <Skeleton className="h-1.5 w-full rounded-full" />
            </li>
          ))}
        </ul>
      ) : stats.length === 0 ? (
        <p className="text-muted-foreground py-8 text-center text-sm">{emptyMessage}</p>
      ) : (
        <ul aria-label={label} className={listClass}>
          {stats.map((stat, index) => {
            const key = stat.id ?? stat.label
            const tone: StatTone = stat.tone ?? 'neutral'
            const current = selectedId !== undefined && selectedId === key
            return (
              <li
                key={`${key}-${index}`}
                data-slot="stat-cell"
                data-tone={tone}
                data-selected={current || undefined}
                aria-current={current || undefined}
                className={cn(
                  cellClass,
                  toneRule[tone],
                  onSelect && 'hover:bg-muted/50 transition-colors',
                  current &&
                    "bg-accent/60 after:bg-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:content-['']",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  {onSelect ? (
                    <button
                      type="button"
                      onClick={() => onSelect(stat)}
                      className="text-muted-foreground focus-visible:after:ring-ring/50 text-left text-xs font-medium tracking-wide uppercase outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-[3px] focus-visible:after:ring-inset"
                    >
                      {stat.label}
                    </button>
                  ) : (
                    <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                      {stat.label}
                    </p>
                  )}
                  <StatToneWord tone={tone} className="shrink-0" />
                </div>
                <p
                  className={cn(
                    'leading-none font-semibold tracking-tight tabular-nums',
                    isDense ? 'text-xl' : 'text-2xl',
                  )}
                >
                  {formatStatValue(stat.value)}
                  {stat.unit ? (
                    <span className="text-muted-foreground ml-1 text-sm font-normal tracking-normal">
                      {stat.unit}
                    </span>
                  ) : null}
                </p>
                <StatDelta stat={stat} />
                <StatMeter stat={stat} className="mt-auto" />
                {stat.hint ? <p className="text-muted-foreground text-xs">{stat.hint}</p> : null}
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
