import type { ComponentProps, KeyboardEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  formatStatDelta,
  formatStatValue,
  statToneLabel,
  statTrendLabel,
  trendOf,
  type Stat,
  type StatTone,
  type StatTrend,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Stat Card: one KPI figure for a dashboard tile. Label, value with unit, the change since a
 * reference with a trend icon and word, a tone in words when the figure needs attention, and
 * an optional hint. The whole tile is a button when `onSelect` is given.
 */

/**
 * Looks of the tile. A variant changes the surface and ring only; content, semantics and
 * behaviour are the same in every one. To add a look, add a key here.
 */
export const statCardVariants = cva('gap-2', {
  variants: {
    variant: {
      /** Card surface with a hairline ring, the house default. */
      default: '',
      /** No surface or ring: for tiles laid on a panel that already has one. */
      plain: 'bg-transparent ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent',
    },
    /** Tighter padding and a smaller figure. */
    dense: {
      true: '[--card-spacing:--spacing(3)] gap-1',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type StatCardVariant = NonNullable<VariantProps<typeof statCardVariants>['variant']>

export interface StatCardProps
  extends Omit<ComponentProps<typeof Card>, 'onSelect'>, VariantProps<typeof statCardVariants> {
  stat: Stat
  /** Makes the tile a button (click, Enter, Space). */
  onSelect?: (stat: Stat) => void
  /** Placeholders instead of the figure. */
  loading?: boolean
}

/** Tone treatments from medkit-theme; the tone is always also a word in the badge. */
const toneBadge: Record<StatTone, string> = {
  neutral: '',
  normal: 'border-medkit-normal/40 bg-medkit-normal-soft text-medkit-normal',
  abnormal: 'border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal',
  critical: 'border-medkit-critical/40 bg-medkit-critical-soft text-medkit-critical',
}

const toneRule: Record<StatTone, string> = {
  neutral: '',
  normal: '',
  abnormal: 'shadow-[inset_3px_0_0_var(--color-medkit-abnormal)]',
  critical: 'shadow-[inset_3px_0_0_var(--color-medkit-critical)]',
}

const trendIcon: Record<StatTrend, typeof TrendingUp> = {
  up: TrendingUp,
  down: TrendingDown,
  flat: Minus,
}

export function StatCard({
  stat,
  onSelect,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: StatCardProps) {
  const look: StatCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const tone: StatTone = stat.tone ?? 'neutral'
  const trend = stat.trend ?? trendOf(stat.delta)
  const TrendIcon = trend ? trendIcon[trend] : null
  const interactive = Boolean(onSelect) && !loading

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(stat)
    }
  }

  return (
    <Card
      data-slot="stat-card"
      data-variant={look}
      data-dense={isDense || undefined}
      data-tone={tone}
      role={interactive ? 'button' : 'region'}
      aria-label={stat.label}
      aria-busy={loading || undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect?.(stat) : undefined}
      onKeyDown={interactive ? keyDown : undefined}
      className={cn(
        statCardVariants({ variant: look, dense: isDense }),
        toneRule[tone],
        interactive &&
          'hover:bg-muted/50 focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px]',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardDescription>{stat.label}</CardDescription>
        {tone !== 'neutral' ? (
          <CardAction>
            <Badge variant="outline" className={toneBadge[tone]}>
              {statToneLabel[tone]}
            </Badge>
          </CardAction>
        ) : null}
        <CardTitle className={cn('font-semibold tabular-nums', isDense ? 'text-xl' : 'text-2xl')}>
          {loading ? (
            <Skeleton className="h-7 w-20" />
          ) : (
            <>
              {formatStatValue(stat.value)}
              {stat.unit ? (
                <span className="text-muted-foreground ml-1 text-sm font-normal">{stat.unit}</span>
              ) : null}
            </>
          )}
        </CardTitle>
      </CardHeader>
      {stat.delta !== undefined || stat.hint || loading ? (
        <CardContent className="text-muted-foreground flex flex-col gap-0.5 text-xs">
          {loading ? (
            <Skeleton className="h-3 w-28" />
          ) : (
            <>
              {stat.delta !== undefined && trend && TrendIcon ? (
                <p className="flex items-center gap-1">
                  <TrendIcon aria-hidden="true" className="size-3.5 shrink-0" />
                  <span className="sr-only">{statTrendLabel[trend]}, </span>
                  <span className="text-foreground font-medium tabular-nums">
                    {formatStatDelta(stat.delta, stat.unit)}
                  </span>
                  {stat.deltaLabel ? <span>{stat.deltaLabel}</span> : null}
                </p>
              ) : null}
              {stat.hint ? <p>{stat.hint}</p> : null}
            </>
          )}
        </CardContent>
      ) : null}
    </Card>
  )
}
