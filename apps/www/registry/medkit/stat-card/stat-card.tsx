import type { ComponentProps, KeyboardEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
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
  statMeter,
  statToneLabel,
  statTrendLabel,
  trendOf,
  type Stat,
  type StatTone,
  type StatTrend,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Stat Card: one KPI figure for a dashboard tile. Label and tone word, the figure with its
 * unit, the change as a chip with its period, a meter against capacity (`max`) or `target`,
 * and an optional hint. The whole tile is a button when `onSelect` is given.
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

/** Tone colours from medkit-theme; the tone is always also a word. */
const toneText: Record<StatTone, string> = {
  neutral: '',
  normal: 'text-medkit-normal',
  abnormal: 'text-medkit-abnormal',
  critical: 'text-medkit-critical',
}

const toneFill: Record<StatTone, string> = {
  neutral: 'bg-primary',
  normal: 'bg-medkit-normal',
  abnormal: 'bg-medkit-abnormal',
  critical: 'bg-medkit-critical',
}

/** A rule along the top edge, as on the vitals tiles, for figures that need attention. */
const toneRule: Record<StatTone, string> = {
  neutral: '',
  normal: '',
  abnormal: 'shadow-[inset_0_2px_0_var(--color-medkit-abnormal)]',
  critical: 'shadow-[inset_0_2px_0_var(--color-medkit-critical)]',
}

const trendIcon: Record<StatTrend, typeof TrendingUp> = {
  up: TrendingUp,
  down: TrendingDown,
  flat: Minus,
}

/** The tone as a dot and a word ("Critical"); nothing for `neutral`. */
export function StatToneWord({ tone, className }: { tone: StatTone; className?: string }) {
  if (tone === 'neutral') return null
  return (
    <span
      data-slot="stat-tone"
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-semibold',
        toneText[tone],
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      {statToneLabel[tone]}
    </span>
  )
}

/** The change as a small chip with a trend icon, followed by its period ("since 08:00"). */
export function StatDelta({ stat, className }: { stat: Stat; className?: string }) {
  const trend = stat.trend ?? trendOf(stat.delta)
  if (stat.delta === undefined || !trend) return null
  const Icon = trendIcon[trend]
  return (
    <p
      data-slot="stat-delta"
      className={cn('text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs', className)}
    >
      <span className="bg-muted text-foreground inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-medium tabular-nums">
        <Icon aria-hidden="true" className="size-3.5 shrink-0" />
        <span className="sr-only">{statTrendLabel[trend]}, </span>
        <span>{formatStatDelta(stat.delta, stat.unit)}</span>
      </span>
      {stat.deltaLabel ? <span>{stat.deltaLabel}</span> : null}
    </p>
  )
}

/**
 * The figure against its capacity (`max`) or `target`: a bar filled to the value in the tone
 * colour, a tick at the target, and the target and capacity in words underneath. Nothing
 * when the stat has neither or its value is not a number.
 */
export function StatMeter({ stat, className }: { stat: Stat; className?: string }) {
  const scale = statMeter(stat)
  if (!scale) return null
  const tone: StatTone = stat.tone ?? 'neutral'
  const pct = (n: number) => `${Math.min(100, Math.max(0, (n / scale.max) * 100))}%`
  const capacity = stat.max !== undefined && stat.max > 0
  const unit = stat.unit ? ` ${stat.unit}` : ''
  return (
    <div data-slot="stat-meter" className={cn('flex flex-col gap-1', className)}>
      <div
        role="meter"
        aria-label={stat.label}
        aria-valuemin={scale.min}
        aria-valuemax={scale.max}
        aria-valuenow={scale.value}
        aria-valuetext={scale.text}
        className="bg-muted relative h-1.5 w-full rounded-full"
      >
        <div
          className={cn('absolute inset-y-0 left-0 rounded-full', toneFill[tone])}
          style={{ width: pct(scale.value) }}
        />
        {scale.target !== undefined ? (
          <div
            data-slot="stat-target"
            className="bg-foreground absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full"
            style={{ left: pct(scale.target) }}
          />
        ) : null}
      </div>
      <div
        aria-hidden="true"
        className="text-muted-foreground flex justify-between gap-2 text-[11px] tabular-nums"
      >
        <span>
          {scale.target !== undefined
            ? `Target ${formatStatValue(scale.target)}${capacity ? '' : unit}`
            : null}
        </span>
        <span>{capacity ? `of ${formatStatValue(scale.max)}${unit}` : null}</span>
      </div>
    </div>
  )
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
        <CardDescription className="text-xs font-medium tracking-wide uppercase">
          {stat.label}
        </CardDescription>
        {tone !== 'neutral' ? (
          <CardAction>
            <StatToneWord tone={tone} />
          </CardAction>
        ) : null}
        <CardTitle
          className={cn(
            'pt-1 font-semibold tracking-tight tabular-nums',
            isDense ? 'text-2xl' : 'text-3xl',
          )}
        >
          {loading ? (
            <Skeleton className="h-8 w-20" />
          ) : (
            <>
              {formatStatValue(stat.value)}
              {stat.unit ? (
                <span className="text-muted-foreground ml-1 text-sm font-normal tracking-normal">
                  {stat.unit}
                </span>
              ) : null}
            </>
          )}
        </CardTitle>
      </CardHeader>
      {loading ? (
        <CardContent className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-1.5 w-full rounded-full" />
        </CardContent>
      ) : stat.delta !== undefined || stat.hint || statMeter(stat) ? (
        <CardContent className="flex flex-col gap-2.5">
          <StatDelta stat={stat} />
          <StatMeter stat={stat} />
          {stat.hint ? <p className="text-muted-foreground text-xs">{stat.hint}</p> : null}
        </CardContent>
      ) : null}
    </Card>
  )
}
