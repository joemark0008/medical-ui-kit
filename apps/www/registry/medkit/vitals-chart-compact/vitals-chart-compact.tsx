import { useId } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import { Line, LineChart, ReferenceArea, YAxis } from 'recharts'
import {
  formatRange,
  formatVitalValue,
  vitalDefinitions,
  type VitalDefinition,
  type VitalStatus,
} from '@/components/vitals-card'
import {
  assessPoints,
  describePoint,
  valueDomain,
  vitalStatusColor,
  type AssessedPoint,
  type VitalsChartProps,
} from '@/components/vitals-chart'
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
import { formatDate, formatDateTime, formatTime } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Vitals Chart, compact design: the same `VitalPoint` readings and props as `vitals-chart`, as a
 * dashboard tile. The latest value is large with its status in words and the change since the
 * reading before; a small trend line sits on the reference band; the lowest and highest values
 * of the period close the tile. The readings table is there for screen readers (or shown with
 * `showTable`).
 */

const wordClass: Record<VitalStatus, string> = {
  unknown: 'text-muted-foreground',
  normal: 'text-medkit-normal',
  abnormal: 'text-medkit-abnormal',
  critical: 'text-medkit-critical',
}

/**
 * Looks of the tile. A variant changes the frame only: value, trend, words and table are the
 * same in every one. The same keys as `vitalsChartVariants`, so the two designs swap freely.
 * To add a look, add a key here.
 */
export const vitalsChartCompactVariants = cva('flex min-w-0 flex-col rounded-xl', {
  variants: {
    variant: {
      /** Framed tile on the card surface, the house default. */
      default: 'bg-card text-card-foreground ring-foreground/10 ring-1',
      /** No frame, no surface: for a dashboard cell that is already framed. */
      plain: '',
      /** Ring only, no surface fill. */
      outline: 'ring-foreground/10 ring-1',
    },
    /** Smaller value and a shorter trend line. Content is identical. */
    dense: {
      true: 'gap-1.5 p-3 [--vitals-spark-height:2rem]',
      false: 'gap-2 p-4 [--vitals-spark-height:3rem]',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type VitalsChartCompactVariant = NonNullable<
  VariantProps<typeof vitalsChartCompactVariants>['variant']
>

/** The change from the reading before the latest: direction word and signed amount. */
export interface VitalChange {
  direction: 'up' | 'down' | 'same'
  delta: number
  since: AssessedPoint
}

/** Change of the latest reading against the one before, or null with fewer than two. */
export function vitalChange(points: AssessedPoint[]): VitalChange | null {
  const latest = points[points.length - 1]
  const before = points[points.length - 2]
  if (!latest || !before) return null
  const delta = latest.value - before.value
  return { direction: delta > 0 ? 'up' : delta < 0 ? 'down' : 'same', delta, since: before }
}

const changeIcon = { up: TrendingUp, down: TrendingDown, same: Minus }
const changeWord = { up: 'Up', down: 'Down', same: 'No change' }

function SparkDot({ cx, cy, payload }: { cx?: number; cy?: number; payload?: AssessedPoint }) {
  if (cx === undefined || cy === undefined || !payload) return null
  if (payload.status === 'normal' || payload.status === 'unknown') return null
  return (
    <circle
      data-slot="vitals-point"
      data-status={payload.status}
      cx={cx}
      cy={cy}
      r={2.5}
      fill={vitalStatusColor[payload.status]}
      stroke="none"
    />
  )
}

export type VitalsChartCompactProps = Omit<VitalsChartProps, 'variant' | 'dense'> &
  VariantProps<typeof vitalsChartCompactVariants>

export function VitalsChartCompact({
  kind,
  points,
  label,
  unit,
  range,
  fractionDigits,
  timeZone,
  title,
  actions,
  showTable = false,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: VitalsChartCompactProps) {
  const titleId = useId()
  const captionId = useId()
  const look: VitalsChartCompactVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(vitalsChartCompactVariants({ variant: look, dense: isDense }), className)

  const definition: VitalDefinition | undefined = (
    vitalDefinitions as Record<string, VitalDefinition>
  )[kind]
  const name = label ?? definition?.label ?? kind
  const unitText = unit ?? definition?.unit ?? ''
  const digits = fractionDigits ?? definition?.fractionDigits ?? 0
  const refRange = range ?? definition?.range
  const data = assessPoints(points, refRange)
  const first = data[0]
  const latest = data[data.length - 1]
  const [yMin, yMax] = valueDomain(data, refRange)
  const rangeText = formatRange(refRange, digits)
  const change = vitalChange(data)
  const lowest = data.reduce<AssessedPoint | undefined>(
    (min, p) => (!min || p.value < min.value ? p : min),
    undefined,
  )
  const highest = data.reduce<AssessedPoint | undefined>(
    (max, p) => (!max || p.value > max.value ? p : max),
    undefined,
  )
  const withUnit = (value: number) => `${formatVitalValue(value, digits)} ${unitText}`.trim()
  const when = (point: AssessedPoint) =>
    latest && formatDate(point.at) === formatDate(latest.at)
      ? formatTime(point.at, 'en-GB', timeZone)
      : formatDateTime(point.at, 'en-GB', timeZone)
  const changeText = change
    ? change.direction === 'same'
      ? `${changeWord.same} since ${when(change.since)}`
      : `${changeWord[change.direction]} ${withUnit(Math.abs(change.delta))} since ${when(change.since)}`
    : null

  const caption =
    latest && first
      ? [
          `${name}, ${data.length} ${data.length === 1 ? 'reading' : 'readings'} from ${formatDateTime(first.at, 'en-GB', timeZone)} to ${formatDateTime(latest.at, 'en-GB', timeZone)}.`,
          `Latest ${describePoint(latest, unitText, digits)}.`,
          changeText ? `${changeText}.` : null,
          lowest && highest
            ? `Lowest ${withUnit(lowest.value)}, highest ${withUnit(highest.value)}.`
            : null,
          rangeText ? `Reference ${rangeText} ${unitText}.` : null,
        ]
          .filter(Boolean)
          .join(' ')
      : `${name}: no readings.`

  const root = {
    'data-slot': 'vitals-chart-compact',
    'data-variant': look,
    'data-dense': isDense || undefined,
    className: rootClass,
  }

  if (loading) {
    return (
      <figure aria-busy="true" aria-label={`Loading ${name}`} {...root} {...props}>
        <Skeleton className="h-4 w-24" />
        <Skeleton className={isDense ? 'h-6 w-20' : 'h-8 w-28'} />
        <Skeleton className="h-(--vitals-spark-height) w-full" />
      </figure>
    )
  }

  const ChangeIcon = change ? changeIcon[change.direction] : null

  return (
    <figure
      aria-labelledby={titleId}
      aria-describedby={captionId}
      data-status={latest?.status}
      {...root}
      {...props}
    >
      <header className="flex min-w-0 items-start justify-between gap-2">
        <h3
          id={titleId}
          className={cn(
            'text-muted-foreground min-w-0 leading-tight font-medium',
            isDense ? 'text-xs' : 'text-sm',
          )}
        >
          {title ?? name}
        </h3>
        {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
      </header>

      {latest ? (
        <>
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span
              data-slot="vitals-latest-value"
              className={cn(
                'font-mono font-semibold tracking-tight tabular-nums',
                isDense ? 'text-xl' : 'text-3xl',
              )}
            >
              {formatVitalValue(latest.value, digits)}
            </span>
            {unitText ? <span className="text-muted-foreground text-xs">{unitText}</span> : null}
            {latest.word ? (
              <span
                data-slot="vitals-latest-status"
                className={cn('text-xs font-semibold', wordClass[latest.status])}
              >
                {latest.word}
              </span>
            ) : null}
          </p>
          {change && ChangeIcon ? (
            <p
              data-slot="vitals-change"
              data-direction={change.direction}
              className="text-muted-foreground flex items-center gap-1 text-xs"
            >
              <ChangeIcon aria-hidden="true" className="size-3.5 shrink-0" />
              <span>{changeText}</span>
            </p>
          ) : null}

          <div aria-hidden="true" data-slot="vitals-spark">
            <ChartContainer
              config={{ value: { label: name } }}
              className="aspect-auto h-(--vitals-spark-height) w-full"
            >
              <LineChart data={data} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
                <YAxis hide domain={[yMin, yMax]} />
                {refRange?.low !== undefined && refRange?.high !== undefined ? (
                  <ReferenceArea
                    y1={refRange.low}
                    y2={refRange.high}
                    fill="var(--color-medkit-normal)"
                    fillOpacity={0.12}
                    stroke="none"
                  />
                ) : null}
                <Line
                  dataKey="value"
                  type="monotone"
                  stroke="var(--color-primary)"
                  strokeWidth={1.5}
                  dot={<SparkDot />}
                  isAnimationActive={false}
                />
              </LineChart>
            </ChartContainer>
          </div>

          <dl
            data-slot="vitals-extremes"
            className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs"
          >
            {lowest ? (
              <div className="flex gap-1">
                <dt>Min</dt>
                <dd className="text-foreground font-mono tabular-nums">{withUnit(lowest.value)}</dd>
              </div>
            ) : null}
            {highest ? (
              <div className="flex gap-1">
                <dt>Max</dt>
                <dd className="text-foreground font-mono tabular-nums">
                  {withUnit(highest.value)}
                </dd>
              </div>
            ) : null}
            {rangeText && !isDense ? (
              <div className="flex gap-1">
                <dt>Ref</dt>
                <dd>{rangeText}</dd>
              </div>
            ) : null}
          </dl>
        </>
      ) : (
        <p data-slot="vitals-empty" className="text-muted-foreground text-sm">
          No readings
        </p>
      )}

      <figcaption id={captionId} className="sr-only">
        {caption}
      </figcaption>

      {data.length ? (
        <div
          data-slot="vitals-table-wrap"
          className={showTable ? 'overflow-hidden rounded-lg border' : 'sr-only'}
        >
          <Table data-slot="vitals-table" className={isDense ? 'text-xs' : undefined}>
            <caption className="sr-only">{name} readings</caption>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead className="text-right">
                  {unitText ? `${name} (${unitText})` : name}
                </TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((point) => (
                <TableRow key={point.t} data-status={point.status}>
                  <TableCell>{formatDateTime(point.at, 'en-GB', timeZone)}</TableCell>
                  <TableCell className="text-right font-mono tabular-nums">
                    {formatVitalValue(point.value, digits)}
                  </TableCell>
                  <TableCell className={cn(point.word && wordClass[point.status])}>
                    {point.word ?? '—'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : null}
    </figure>
  )
}
