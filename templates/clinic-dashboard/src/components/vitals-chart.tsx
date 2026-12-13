import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts'
import {
  assessVital,
  formatRange,
  formatVitalValue,
  statusLabel,
  vitalDefinitions,
  type VitalDefinition,
  type VitalKind,
  type VitalRange,
  type VitalStatus,
} from '@/components/vitals-card'
import { ChartContainer, ChartTooltip } from '@/components/ui/chart'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatDate, formatDateTime, formatTime, toDate, type DateInput } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/** One reading of a single-number vital. Blood pressure is two charts (systolic, diastolic). */
export interface VitalPoint {
  at: DateInput
  value: number
  /** Overrides the assessment for this point, e.g. from your own rules. */
  status?: VitalStatus
}

/*
 * Colours. The line is the primary ink; points take the status colour and the tooltip and
 * table always carry the status word, so colour is never the only cue.
 */
export const vitalStatusColor: Record<VitalStatus, string> = {
  unknown: 'var(--color-muted-foreground)',
  normal: 'var(--color-medkit-normal)',
  abnormal: 'var(--color-medkit-abnormal)',
  critical: 'var(--color-medkit-critical)',
}

const wordClass: Record<VitalStatus, string> = {
  unknown: 'text-muted-foreground',
  normal: 'text-medkit-normal',
  abnormal: 'text-medkit-abnormal',
  critical: 'text-medkit-critical',
}

/**
 * Looks of the chart. A variant changes the frame only: the plot, caption, words and table
 * are the same in every one. To add a look, add a key here.
 */
export const vitalsChartVariants = cva('flex min-w-0 flex-col rounded-xl', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground ring-foreground/10 ring-1',
      /** No frame, no surface: for a dashboard tile that is already framed. */
      plain: '',
      /** Ring only, no surface fill. */
      outline: 'ring-foreground/10 ring-1',
    },
    /** Shorter plot, one-line header: for dashboards with many charts. */
    dense: {
      true: 'gap-2 p-3 [--vitals-chart-height:9rem]',
      false: 'gap-3 p-4 [--vitals-chart-height:13.75rem]',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type VitalsChartVariant = NonNullable<VariantProps<typeof vitalsChartVariants>['variant']>

export interface AssessedPoint extends VitalPoint {
  t: number
  status: VitalStatus
  word: string | null
}

/** Points in time order with each one's status (the override, or the range assessment). */
export function assessPoints(points: VitalPoint[], range?: VitalRange): AssessedPoint[] {
  return points
    .map((point) => {
      const assessment = point.status
        ? { status: point.status, flag: 'none' as const }
        : assessVital(point.value, range)
      return {
        ...point,
        t: toDate(point.at).getTime(),
        status: assessment.status,
        word: statusLabel(assessment),
      }
    })
    .sort((a, b) => a.t - b.t)
}

/** The y span: the readings and the reference bounds, padded by a tenth. */
export function valueDomain(points: AssessedPoint[], range?: VitalRange): [number, number] {
  const values = points.map((p) => p.value)
  for (const bound of [range?.low, range?.high, range?.criticalLow, range?.criticalHigh])
    if (bound !== undefined) values.push(bound)
  if (values.length === 0) return [0, 1]
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pad = (max - min || Math.abs(max) || 1) / 10
  return [min - pad, max + pad]
}

/** "102 bpm, High" for the caption, the tooltip and the table. */
export function describePoint(point: AssessedPoint, unit: string, fractionDigits = 0): string {
  const value = `${formatVitalValue(point.value, fractionDigits)} ${unit}`.trim()
  return point.word ? `${value}, ${point.word}` : value
}

function StatusDot({ cx, cy, payload }: { cx?: number; cy?: number; payload?: AssessedPoint }) {
  if (cx === undefined || cy === undefined || !payload) return null
  return (
    <circle
      data-slot="vitals-point"
      data-status={payload.status}
      cx={cx}
      cy={cy}
      r={payload.status === 'normal' || payload.status === 'unknown' ? 3.5 : 5}
      fill={vitalStatusColor[payload.status]}
      stroke="var(--color-background)"
      strokeWidth={2}
    />
  )
}

function PointTooltip({
  active,
  payload,
  unit,
  fractionDigits,
  timeZone,
}: {
  active?: boolean
  payload?: { payload: AssessedPoint }[]
  unit: string
  fractionDigits: number
  timeZone?: string
}) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null
  return (
    <div
      data-slot="vitals-tooltip"
      className="border-border/50 bg-background grid min-w-32 gap-1 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl"
    >
      <span className="text-muted-foreground">{formatDateTime(point.at, 'en-GB', timeZone)}</span>
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-foreground font-mono text-sm font-medium tabular-nums">
          {formatVitalValue(point.value, fractionDigits)} {unit}
        </span>
        {point.word ? (
          <span className={cn('font-semibold', wordClass[point.status])}>{point.word}</span>
        ) : null}
      </span>
    </div>
  )
}

export interface VitalsChartProps
  extends Omit<ComponentProps<'figure'>, 'title'>, VariantProps<typeof vitalsChartVariants> {
  /** A built-in kind (label, unit and range from `vitalDefinitions`) or any string with `label`/`unit`. */
  kind: VitalKind | (string & {})
  points: VitalPoint[]
  label?: string
  unit?: string
  /** Overrides the definition's reference range; the band and bounds are drawn from it. */
  range?: VitalRange
  fractionDigits?: number
  timeZone?: string
  /** Chart title. Defaults to the vital's label. */
  title?: ReactNode
  actions?: ReactNode
  /** Show the readings table under the plot (it is always there for screen readers). */
  showTable?: boolean
  loading?: boolean
}

export function VitalsChart({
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
}: VitalsChartProps) {
  const titleId = useId()
  const captionId = useId()
  const look: VitalsChartVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(vitalsChartVariants({ variant: look, dense: isDense }), className)

  const definition: VitalDefinition | undefined = (
    vitalDefinitions as Record<string, VitalDefinition>
  )[kind]
  const name = label ?? definition?.label ?? kind
  const unitText = unit ?? definition?.unit ?? ''
  const digits = fractionDigits ?? definition?.fractionDigits ?? 0
  const refRange = range ?? definition?.range
  const data = assessPoints(points, refRange)
  const latest = data[data.length - 1]
  const [yMin, yMax] = valueDomain(data, refRange)
  const rangeText = formatRange(refRange, digits)
  const sameDay = data.length > 1 && formatDate(data[0]!.at) === formatDate(latest!.at)

  const caption = latest
    ? [
        `${name}, ${data.length} ${data.length === 1 ? 'reading' : 'readings'} from ${formatDateTime(data[0]!.at, 'en-GB', timeZone)} to ${formatDateTime(latest.at, 'en-GB', timeZone)}.`,
        `Latest ${describePoint(latest, unitText, digits)}.`,
        rangeText ? `Reference ${rangeText} ${unitText}.` : null,
      ]
        .filter(Boolean)
        .join(' ')
    : `${name}: no readings.`

  if (loading) {
    return (
      <figure
        data-slot="vitals-chart"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label={`Loading ${name}`}
        className={rootClass}
        {...props}
      >
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-(--vitals-chart-height) w-full" />
      </figure>
    )
  }

  return (
    <figure
      aria-labelledby={titleId}
      aria-describedby={captionId}
      data-slot="vitals-chart"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={latest?.status}
      className={rootClass}
      {...props}
    >
      <header className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 id={titleId} className={cn('leading-tight font-semibold', !isDense && 'text-base')}>
            {title ?? name}
          </h3>
          {latest ? (
            <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
              <span className="font-mono font-medium tabular-nums">
                {formatVitalValue(latest.value, digits)} {unitText}
              </span>
              {latest.word ? (
                <span
                  data-slot="vitals-latest-status"
                  className={cn('text-xs font-semibold', wordClass[latest.status])}
                >
                  {latest.word}
                </span>
              ) : null}
              {!isDense ? (
                <span className="text-muted-foreground text-xs">
                  {formatDateTime(latest.at, 'en-GB', timeZone)}
                  {rangeText ? ` · Reference ${rangeText}` : ''}
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
      </header>

      {data.length ? (
        <div role="img" aria-label={caption} data-slot="vitals-plot">
          <ChartContainer
            config={{ value: { label: name } }}
            className="h-(--vitals-chart-height) aspect-auto w-full"
          >
            <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="t"
                type="number"
                scale="time"
                domain={['dataMin', 'dataMax']}
                tickLine={false}
                axisLine={false}
                minTickGap={32}
                tickFormatter={(value: number) =>
                  sameDay
                    ? formatTime(new Date(value), 'en-GB', timeZone)
                    : formatDate(new Date(value))
                }
              />
              <YAxis
                domain={[yMin, yMax]}
                width={44}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value: number) => formatVitalValue(value, digits)}
              />
              {refRange?.low !== undefined && refRange?.high !== undefined ? (
                <ReferenceArea
                  y1={refRange.low}
                  y2={refRange.high}
                  fill="var(--color-medkit-normal)"
                  fillOpacity={0.12}
                  stroke="none"
                />
              ) : null}
              {refRange?.criticalLow !== undefined ? (
                <ReferenceLine
                  y={refRange.criticalLow}
                  stroke="var(--color-medkit-critical)"
                  strokeDasharray="4 4"
                  strokeOpacity={0.6}
                />
              ) : null}
              {refRange?.criticalHigh !== undefined ? (
                <ReferenceLine
                  y={refRange.criticalHigh}
                  stroke="var(--color-medkit-critical)"
                  strokeDasharray="4 4"
                  strokeOpacity={0.6}
                />
              ) : null}
              <ChartTooltip
                cursor={{ stroke: 'var(--color-border)' }}
                content={
                  <PointTooltip unit={unitText} fractionDigits={digits} timeZone={timeZone} />
                }
              />
              <Line
                dataKey="value"
                type="monotone"
                stroke="var(--color-primary)"
                strokeWidth={2}
                dot={<StatusDot />}
                activeDot={{ r: 6, strokeWidth: 2, stroke: 'var(--color-background)' }}
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </div>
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
          <Table data-slot="vitals-table">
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
