import { useId, type CSSProperties } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Line, LineChart, XAxis, YAxis } from 'recharts'
import { Button } from '@/components/ui/button'
import { ChartContainer } from '@/components/ui/chart'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  ageDomain,
  describePercentile,
  formatGrowthValue,
  growthChartLabel,
  growthSexLabel,
  measurementsFor,
  ordinal,
  percentilePosition,
  type AssessedMeasurement,
  type GrowthChartProps,
  type PercentilePosition,
} from '@/components/growth-chart'
import {
  formatAgeMonths,
  formatDate,
  growthMeasureLabel,
  growthMeasureUnit,
  type GrowthReference,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Growth Chart, compact design: the same props and reference data as `growth-chart`, as a
 * summary. One tile per measure the references cover (weight, length/height, head
 * circumference, BMI) with the latest value, its percentile in words ("50th percentile"), the
 * change since the previous visit and a small sparkline of the percentile over time. Every
 * reading is in a table for screen readers (shown on request). The percentile is an
 * interpolated display aid, not a clinical calculation.
 */

export const growthChartCompactLabel = {
  title: 'Growth summary',
  first: 'First measurement',
  since: 'since',
  was: 'was',
  trend: 'Percentile over time',
  measure: 'Measure',
  value: 'Value',
  view: 'View',
  belowWord: 'Below',
  aboveWord: 'Above',
  outsideWord: 'Outside the reference',
} as const

/**
 * Looks of the summary. A variant changes the frame only: tiles, words and table are the same
 * in every one. The root carries `data-variant` and `data-dense`. To add a look, add a key here.
 */
export const growthChartCompactVariants = cva('@container/growth flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground ring-foreground/10 rounded-xl ring-1',
      /** No frame, no surface: the tiles sit on the page. */
      plain: '',
      /** Ring only, no surface fill. */
      outline: 'ring-foreground/10 rounded-xl ring-1',
    },
    /** Smaller tiles and sparkline, tighter spacing. Content is identical. */
    dense: {
      true: 'gap-2 p-3 text-xs [--growth-spark-height:1.75rem]',
      false: 'gap-3 p-4 text-sm [--growth-spark-height:2.5rem]',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type GrowthChartCompactVariant = NonNullable<
  VariantProps<typeof growthChartCompactVariants>['variant']
>

export type GrowthChartCompactProps = Omit<GrowthChartProps, 'variant'> &
  VariantProps<typeof growthChartCompactVariants>

/** "50th percentile", "Below 3rd percentile", "Above 97th percentile", "Outside the reference". */
export function percentileWords(position: PercentilePosition): string {
  const word = growthChartLabel.percentile.toLowerCase()
  switch (position.kind) {
    case 'about':
      return `${ordinal(position.percentile)} ${word}`
    case 'below':
      return `${growthChartCompactLabel.belowWord} ${ordinal(position.percentile)} ${word}`
    case 'above':
      return `${growthChartCompactLabel.aboveWord} ${ordinal(position.percentile)} ${word}`
    default:
      return growthChartCompactLabel.outsideWord
  }
}

/** The percentile as a number for the sparkline; undefined outside the reference. */
function percentileValue(position: PercentilePosition): number | undefined {
  return position.kind === 'outside' ? undefined : position.percentile
}

/** "+1.0 kg since 9 m (was 45th percentile)", or "First measurement". */
export function describeChange(
  latest: AssessedMeasurement,
  previous: AssessedMeasurement | undefined,
  unit: string,
): string {
  if (!previous) return growthChartCompactLabel.first
  const delta = latest.value - previous.value
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : '±'
  return `${sign}${formatGrowthValue(Math.abs(delta), unit)} ${growthChartCompactLabel.since} ${formatAgeMonths(previous.ageMonths)} (${growthChartCompactLabel.was} ${percentileWords(previous.position)})`
}

function orderedReferences(available: GrowthReference[], measure?: string): GrowthReference[] {
  const first = available.find((r) => r.measure === measure)
  return first ? [first, ...available.filter((r) => r !== first)] : available
}

export function GrowthChartCompact({
  measurements,
  reference,
  references,
  measure,
  ageRange,
  locale = 'en-GB',
  height,
  title = growthChartCompactLabel.title,
  actions,
  onSelect,
  showPercentileTable = false,
  loading = false,
  variant,
  dense,
  className,
  style,
  ...props
}: GrowthChartCompactProps) {
  const id = useId()
  const look: GrowthChartCompactVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(growthChartCompactVariants({ variant: look, dense: isDense }), className)
  const rootStyle =
    height !== undefined
      ? ({ ...style, '--growth-spark-height': `${height}px` } as CSSProperties)
      : style
  const root = {
    'data-slot': 'growth-chart-compact',
    'data-variant': look,
    'data-dense': isDense || undefined,
    className: rootClass,
    style: rootStyle,
  }

  const available = orderedReferences(references ?? (reference ? [reference] : []), measure)
  const tiles = available.map((ref) => {
    const data: AssessedMeasurement[] = measurementsFor(measurements, ref.measure)
      .map((m) => ({ ...m, position: percentilePosition(ref, m.ageMonths, m.value) }))
      .sort((a, b) => a.ageMonths - b.ageMonths)
    return {
      ref,
      data,
      unit: growthMeasureUnit[ref.measure],
      name: growthMeasureLabel[ref.measure],
    }
  })
  const sources = [
    ...new Set(
      available
        .filter((r) => r.source)
        .map((r) => {
          const sex = growthSexLabel[r.sex]
          return `${r.source}${sex ? ` (${sex})` : ''}`
        }),
    ),
  ]
  const tileClass = cn(
    'flex min-w-0 flex-col rounded-lg border',
    isDense ? 'gap-1 p-2' : 'gap-1.5 p-3',
  )
  const gridClass = cn(
    'grid gap-3 @md/growth:grid-cols-2 @3xl/growth:grid-cols-4',
    isDense && 'gap-2',
  )

  if (loading) {
    return (
      <section
        {...root}
        aria-busy="true"
        aria-label={typeof title === 'string' ? `Loading ${title}` : 'Loading'}
        {...props}
      >
        <Skeleton className="h-5 w-40" />
        <div className={gridClass}>
          {Array.from({ length: Math.max(available.length, 2) }, (_, i) => (
            <Skeleton key={i} className={cn(isDense ? 'h-20' : 'h-28', 'w-full rounded-lg')} />
          ))}
        </div>
      </section>
    )
  }

  const hasData = tiles.some((t) => t.data.length > 0)
  const rows = tiles.flatMap((t) => t.data.map((m) => ({ ...t, m })))
  const hasDates = rows.some((r) => r.m.takenAt)
  const hasNotes = rows.some((r) => r.m.note)

  return (
    <section {...root} aria-labelledby={`${id}-title`} {...props}>
      <header className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <h3
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', !isDense && 'text-base')}
        >
          {title}
        </h3>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </header>

      {tiles.length === 0 || !hasData ? (
        <p data-slot="growth-empty" className="text-muted-foreground">
          {growthChartLabel.empty}
        </p>
      ) : (
        <ul className={gridClass}>
          {tiles.map(({ ref, data, unit, name }) => {
            const latest = data[data.length - 1]
            const previous = data[data.length - 2]
            const headingId = `${id}-${ref.measure}`
            if (!latest) {
              return (
                <li key={ref.measure} aria-labelledby={headingId} className={tileClass}>
                  <h4 id={headingId} className="text-muted-foreground font-medium">
                    {name}
                  </h4>
                  <p className="text-muted-foreground">{growthChartLabel.empty}</p>
                </li>
              )
            }
            const position = latest.position
            const offCurve = position.kind !== 'about'
            const latestPct = percentileValue(position)
            const previousPct = previous ? percentileValue(previous.position) : undefined
            const Trend =
              latestPct === undefined || previousPct === undefined || latestPct === previousPct
                ? ArrowRight
                : latestPct > previousPct
                  ? ArrowUpRight
                  : ArrowDownRight
            const spark = data
              .map((m) => ({ ageMonths: m.ageMonths, percentile: percentileValue(m.position) }))
              .filter(
                (p): p is { ageMonths: number; percentile: number } => p.percentile !== undefined,
              )
            const [ageMin, ageMax] = ageDomain(ref, data, ageRange)
            return (
              <li
                key={ref.measure}
                data-measure={ref.measure}
                data-position={position.kind}
                aria-labelledby={headingId}
                className={tileClass}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 id={headingId} className="text-muted-foreground font-medium">
                    {name}
                  </h4>
                  {onSelect ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      aria-label={`${growthChartCompactLabel.view} ${name.toLowerCase()}`}
                      onClick={() => onSelect(latest)}
                    >
                      {growthChartCompactLabel.view}
                    </Button>
                  ) : null}
                </div>
                <p className="flex flex-wrap items-baseline gap-x-1.5">
                  <span
                    data-slot="growth-value"
                    className={cn(
                      'font-mono font-semibold tabular-nums',
                      isDense ? 'text-base' : 'text-xl',
                    )}
                  >
                    {formatGrowthValue(latest.value, unit)}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {growthChartLabel.at} {formatAgeMonths(latest.ageMonths)}
                  </span>
                </p>
                <p
                  data-slot="growth-percentile"
                  className={cn('font-medium', offCurve && 'text-medkit-abnormal')}
                >
                  {percentileWords(position)}
                </p>
                <p
                  data-slot="growth-change"
                  className="text-muted-foreground flex items-start gap-1 text-xs"
                >
                  {previous ? (
                    <Trend aria-hidden="true" className="mt-px size-3.5 shrink-0" />
                  ) : null}
                  <span>{describeChange(latest, previous, unit)}</span>
                </p>
                {spark.length > 1 ? (
                  <div
                    role="img"
                    data-slot="growth-sparkline"
                    aria-label={`${growthChartCompactLabel.trend}: ${spark.map((p) => ordinal(p.percentile)).join(', ')}`}
                  >
                    <ChartContainer
                      config={{ percentile: { label: growthChartLabel.percentile } }}
                      className="aspect-auto h-(--growth-spark-height) w-full"
                    >
                      <LineChart data={spark} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                        <XAxis dataKey="ageMonths" type="number" domain={[ageMin, ageMax]} hide />
                        <YAxis type="number" domain={[0, 100]} hide />
                        <Line
                          dataKey="percentile"
                          type="monotone"
                          stroke="var(--color-primary)"
                          strokeWidth={1.5}
                          dot={false}
                          isAnimationActive={false}
                        />
                      </LineChart>
                    </ChartContainer>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}

      {sources.length ? (
        <p data-slot="growth-source" className="text-muted-foreground text-xs">
          {growthChartLabel.reference}: {sources.join('; ')}
        </p>
      ) : null}

      {rows.length ? (
        <div
          data-slot="growth-table-wrap"
          className={showPercentileTable ? 'overflow-hidden rounded-lg border' : 'sr-only'}
        >
          <Table data-slot="growth-table">
            <caption className="sr-only">
              {typeof title === 'string' ? title : growthChartCompactLabel.title}:{' '}
              {growthChartLabel.measurements}
            </caption>
            <TableHeader>
              <TableRow>
                <TableHead>{growthChartCompactLabel.measure}</TableHead>
                <TableHead>{growthChartLabel.age}</TableHead>
                <TableHead className="text-right">{growthChartCompactLabel.value}</TableHead>
                <TableHead>{growthChartLabel.percentile}</TableHead>
                {hasDates ? <TableHead>{growthChartLabel.date}</TableHead> : null}
                {hasNotes ? <TableHead>{growthChartLabel.note}</TableHead> : null}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(({ ref, name, unit, m }, index) => (
                <TableRow
                  key={`${ref.measure}-${m.ageMonths}-${index}`}
                  data-position={m.position.kind}
                >
                  <TableCell>{name}</TableCell>
                  <TableCell>{formatAgeMonths(m.ageMonths)}</TableCell>
                  <TableCell className="text-right font-mono tabular-nums">
                    {formatGrowthValue(m.value, unit)}
                  </TableCell>
                  <TableCell>{describePercentile(m.position)}</TableCell>
                  {hasDates ? (
                    <TableCell className="text-muted-foreground">
                      {m.takenAt ? formatDate(m.takenAt, locale) : '—'}
                    </TableCell>
                  ) : null}
                  {hasNotes ? (
                    <TableCell className="text-muted-foreground">{m.note ?? ''}</TableCell>
                  ) : null}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : null}
    </section>
  )
}
