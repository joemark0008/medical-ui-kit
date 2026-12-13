import { useId, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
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
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  formatAgeMonths,
  formatDate,
  growthMeasureLabel,
  growthMeasureUnit,
  interpolateCurve,
  percentileOf,
  type GrowthCurve,
  type GrowthMeasure,
  type GrowthMeasurement,
  type GrowthReference,
  type PatientSex,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const growthChartLabel = {
  forAge: 'for age',
  measure: 'Measure',
  age: 'Age',
  percentile: 'Percentile',
  date: 'Date',
  note: 'Note',
  latest: 'Latest',
  reference: 'Reference',
  about: 'about the',
  below: 'below the',
  above: 'above the',
  outside: 'outside the reference',
  of: 'of',
  at: 'at',
  empty: 'No measurements yet',
  measurements: 'measurements',
} as const

/** Word for the sex a reference covers, after its source. */
export const growthSexLabel: Record<PatientSex, string> = {
  female: 'girls',
  male: 'boys',
  other: '',
  unknown: '',
}

/**
 * Looks of the chart. A variant changes the frame only: the plot, words and table are the
 * same in every one. To add a look, add a key here.
 */
export const growthChartVariants = cva('flex min-w-0 flex-col rounded-xl', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground ring-foreground/10 ring-1',
      /** No frame, no surface: for a tile that is already framed. */
      plain: '',
      /** Ring only, no surface fill. */
      outline: 'ring-foreground/10 ring-1',
    },
    /** Shorter plot, tighter spacing; the table is shown only on request. */
    dense: {
      true: 'gap-2 p-3 [--growth-chart-height:11rem]',
      false: 'gap-3 p-4 [--growth-chart-height:17rem]',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type GrowthChartVariant = NonNullable<VariantProps<typeof growthChartVariants>['variant']>

/** "1st", "2nd", "3rd", "11th", "50th". */
export function ordinal(n: number): string {
  const rem100 = Math.abs(n) % 100
  const rem10 = rem100 % 10
  const suffix =
    rem100 >= 11 && rem100 <= 13
      ? 'th'
      : rem10 === 1
        ? 'st'
        : rem10 === 2
          ? 'nd'
          : rem10 === 3
            ? 'rd'
            : 'th'
  return `${n}${suffix}`
}

export type PercentilePosition =
  | { kind: 'about'; percentile: number }
  | { kind: 'below'; percentile: number }
  | { kind: 'above'; percentile: number }
  | { kind: 'outside' }

/**
 * Where a value sits against the reference at an age: about a percentile between the curves,
 * below the lowest or above the highest curve, or outside the ages the reference covers.
 * A display aid, not a clinical calculation.
 */
export function percentilePosition(
  reference: Pick<GrowthReference, 'curves'>,
  ageMonths: number,
  value: number,
): PercentilePosition {
  const estimate = percentileOf(reference, ageMonths, value)
  if (estimate === undefined) return { kind: 'outside' }
  const sorted = [...reference.curves].sort((a, b) => a.percentile - b.percentile)
  const lowest = sorted[0]!
  const highest = sorted[sorted.length - 1]!
  const low = interpolateCurve(lowest, ageMonths)
  const high = interpolateCurve(highest, ageMonths)
  if (low !== undefined && value < low) return { kind: 'below', percentile: lowest.percentile }
  if (high !== undefined && value > high) return { kind: 'above', percentile: highest.percentile }
  return { kind: 'about', percentile: estimate }
}

/** "about the 60th percentile", "below the 3rd percentile", "outside the reference". */
export function describePercentile(position: PercentilePosition): string {
  switch (position.kind) {
    case 'about':
      return `${growthChartLabel.about} ${ordinal(position.percentile)} ${growthChartLabel.percentile.toLowerCase()}`
    case 'below':
      return `${growthChartLabel.below} ${ordinal(position.percentile)} ${growthChartLabel.percentile.toLowerCase()}`
    case 'above':
      return `${growthChartLabel.above} ${ordinal(position.percentile)} ${growthChartLabel.percentile.toLowerCase()}`
    default:
      return growthChartLabel.outside
  }
}

/** "~60th", "<3rd", ">97th", "—" for the table column. */
export function shortPercentile(position: PercentilePosition): string {
  switch (position.kind) {
    case 'about':
      return `~${ordinal(position.percentile)}`
    case 'below':
      return `<${ordinal(position.percentile)}`
    case 'above':
      return `>${ordinal(position.percentile)}`
    default:
      return '—'
  }
}

/** Values of a measure: "8.2 kg". Up to one decimal, trailing zero dropped. */
export function formatGrowthValue(value: number, unit: string): string {
  const text = Number.isInteger(value) ? String(value) : value.toFixed(1)
  return unit ? `${text} ${unit}` : text
}

/** The age span to draw: the override, the reference's, or the span of its curves and the readings. */
export function ageDomain(
  reference: Pick<GrowthReference, 'curves' | 'ageRange'>,
  measurements: readonly GrowthMeasurement[],
  override?: [number, number],
): [number, number] {
  if (override) return override
  if (reference.ageRange) return reference.ageRange
  const ages = [
    ...reference.curves.flatMap((curve) => curve.points.map((p) => p.ageMonths)),
    ...measurements.map((m) => m.ageMonths),
  ]
  if (ages.length === 0) return [0, 24]
  const min = Math.min(...ages)
  const max = Math.max(...ages)
  return [min, max === min ? min + 1 : max]
}

export type GrowthMeasurements =
  GrowthMeasurement[] | Partial<Record<GrowthMeasure, GrowthMeasurement[]>>

/** A measurement with where it sits against the reference. */
export interface AssessedMeasurement extends GrowthMeasurement {
  position: PercentilePosition
}

/** The readings for one measure: the flat list, or that measure's list. */
export function measurementsFor(
  measurements: GrowthMeasurements,
  measure: GrowthMeasure,
): GrowthMeasurement[] {
  return Array.isArray(measurements) ? measurements : (measurements[measure] ?? [])
}

function curveStroke(curve: GrowthCurve, curves: GrowthCurve[]): { width: number; dash?: string } {
  const percentiles = curves.map((c) => c.percentile).sort((a, b) => a - b)
  const median = percentiles[Math.floor(percentiles.length / 2)]
  if (curve.percentile === median || curve.percentile === 50) return { width: 1.5 }
  const outer =
    curve.percentile === percentiles[0] || curve.percentile === percentiles[percentiles.length - 1]
  return outer ? { width: 1, dash: '4 3' } : { width: 1 }
}

function CurveEndLabel({
  x,
  y,
  index,
  last,
  text,
}: {
  x?: number
  y?: number
  index?: number
  last: number
  text: string
}) {
  if (index !== last || x === undefined || y === undefined) return null
  return (
    <text
      x={x + 4}
      y={y}
      dy={3}
      fontSize={10}
      fill="var(--color-muted-foreground)"
      textAnchor="start"
    >
      {text}
    </text>
  )
}

function MeasurementTooltip({
  active,
  payload,
  unit,
}: {
  active?: boolean
  payload?: { dataKey?: string | number; payload: AssessedMeasurement }[]
  unit: string
}) {
  const point = payload?.find((entry) => entry.dataKey === 'measured')?.payload
  if (!active || !point) return null
  return (
    <div
      data-slot="growth-tooltip"
      className="border-border/50 bg-background rounded-lg border px-2.5 py-1.5 text-xs shadow-xl"
    >
      {formatAgeMonths(point.ageMonths)}: {formatGrowthValue(point.value, unit)},{' '}
      {describePercentile(point.position)}
    </div>
  )
}

export interface GrowthChartProps
  extends
    Omit<ComponentProps<'section'>, 'title' | 'onSelect'>,
    VariantProps<typeof growthChartVariants> {
  /** Readings by age; or one list per measure when `references` holds several. */
  measurements: GrowthMeasurements
  /** The reference to plot the readings against (curves, source). */
  reference?: GrowthReference
  /** Several references: a "Measure" switch picks one. */
  references?: GrowthReference[]
  /** The measure shown first; defaults to the first reference's. */
  measure?: GrowthMeasure
  /** Age span to draw, in months; defaults to the reference's. */
  ageRange?: [number, number]
  locale?: string
  /** Plot height in pixels; defaults to the variant's. */
  height?: number
  title?: ReactNode
  actions?: ReactNode
  onSelect?: (measurement: GrowthMeasurement) => void
  /** The readings table under the plot (default: shown unless dense; it is always there for screen readers). */
  showPercentileTable?: boolean
  loading?: boolean
}

/**
 * A child's measurements plotted over the percentile curves of a reference the application
 * supplies, with every reading in a table and the latest one in words. MedKit ships no
 * reference data; the percentile is an interpolated display aid, not a clinical calculation.
 */
export function GrowthChart({
  measurements,
  reference,
  references,
  measure,
  ageRange,
  locale = 'en-GB',
  height,
  title,
  actions,
  onSelect,
  showPercentileTable,
  loading = false,
  variant,
  dense,
  className,
  style,
  ...props
}: GrowthChartProps) {
  const id = useId()
  const look: GrowthChartVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(growthChartVariants({ variant: look, dense: isDense }), className)
  const rootStyle =
    height !== undefined
      ? ({ ...style, '--growth-chart-height': `${height}px` } as CSSProperties)
      : style

  const available: GrowthReference[] = references ?? (reference ? [reference] : [])
  const first = available.find((r) => r.measure === measure) ?? available[0]
  const [chosenMeasure, setChosenMeasure] = useState<GrowthMeasure | undefined>(first?.measure)
  const current =
    available.find((r) => r.measure === chosenMeasure) ??
    first ??
    ({
      measure: measure ?? 'weight',
      sex: 'unknown',
      source: '',
      curves: [],
    } satisfies GrowthReference)
  const currentMeasure = current.measure
  const unit = growthMeasureUnit[currentMeasure]
  const name = growthMeasureLabel[currentMeasure]
  const heading = title ?? `${name} ${growthChartLabel.forAge}`

  const data: AssessedMeasurement[] = measurementsFor(measurements, currentMeasure)
    .map((m) => ({ ...m, position: percentilePosition(current, m.ageMonths, m.value) }))
    .sort((a, b) => a.ageMonths - b.ageMonths)
  const latest = data[data.length - 1]
  const [ageMin, ageMax] = ageDomain(current, data, ageRange)
  const sexWord = growthSexLabel[current.sex]
  const sourceText = current.source ? `${current.source}${sexWord ? ` (${sexWord})` : ''}` : ''
  const latestText = latest
    ? `${growthChartLabel.latest}: ${formatGrowthValue(latest.value, unit)} ${growthChartLabel.at} ${formatAgeMonths(latest.ageMonths)}, ${describePercentile(latest.position)}${sourceText ? ` ${growthChartLabel.of} ${sourceText}` : ''}.`
    : null
  const caption = latest
    ? `${name}, ${data.length} ${data.length === 1 ? 'measurement' : 'measurements'} from ${formatAgeMonths(data[0]!.ageMonths)} to ${formatAgeMonths(latest.ageMonths)}. ${latestText}`
    : `${name}: ${growthChartLabel.empty.toLowerCase()}.`
  const tableVisible = showPercentileTable ?? !isDense
  const hasDates = data.some((m) => m.takenAt)
  const hasNotes = data.some((m) => m.note)

  if (loading) {
    return (
      <section
        data-slot="growth-chart"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label={typeof heading === 'string' ? `Loading ${heading}` : 'Loading'}
        className={rootClass}
        style={rootStyle}
        {...props}
      >
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-(--growth-chart-height) w-full" />
      </section>
    )
  }

  return (
    <section
      data-slot="growth-chart"
      data-variant={look}
      data-dense={isDense || undefined}
      data-measure={currentMeasure}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-caption`}
      className={rootClass}
      style={rootStyle}
      {...props}
    >
      <header className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3
            id={`${id}-title`}
            className={cn('leading-tight font-semibold', !isDense && 'text-base')}
          >
            {heading}
          </h3>
          {latest ? (
            <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
              <span className="font-mono font-medium tabular-nums">
                {formatGrowthValue(latest.value, unit)}
              </span>
              <span className="text-muted-foreground text-xs">
                {formatAgeMonths(latest.ageMonths)}, {describePercentile(latest.position)}
              </span>
            </p>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {available.length > 1 ? (
            <ToggleGroup
              type="single"
              size="sm"
              variant="outline"
              spacing={0}
              aria-label={growthChartLabel.measure}
              value={currentMeasure}
              onValueChange={(value) => {
                if (value) setChosenMeasure(value as GrowthMeasure)
              }}
            >
              {available.map((r) => (
                <ToggleGroupItem key={r.measure} value={r.measure}>
                  {growthMeasureLabel[r.measure]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          ) : null}
          {actions}
        </div>
      </header>

      {data.length ? (
        <div role="img" aria-label={caption} data-slot="growth-plot">
          <ChartContainer
            config={{ measured: { label: name } }}
            className="h-(--growth-chart-height) aspect-auto w-full"
          >
            <LineChart margin={{ top: 8, right: 36, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="ageMonths"
                type="number"
                domain={[ageMin, ageMax]}
                tickLine={false}
                axisLine={false}
                minTickGap={24}
                tickFormatter={(value: number) => formatAgeMonths(value)}
              />
              <YAxis
                dataKey="value"
                type="number"
                domain={['auto', 'auto']}
                width={44}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value: number) => formatGrowthValue(value, '')}
              />
              <ChartTooltip
                cursor={{ stroke: 'var(--color-border)' }}
                content={<MeasurementTooltip unit={unit} />}
              />
              {current.curves.map((curve) => {
                const stroke = curveStroke(curve, current.curves)
                return (
                  <Line
                    key={curve.percentile}
                    data={curve.points}
                    dataKey="value"
                    name={`P${curve.percentile}`}
                    type="monotone"
                    stroke="var(--color-muted-foreground)"
                    strokeOpacity={0.6}
                    strokeWidth={stroke.width}
                    strokeDasharray={stroke.dash}
                    dot={false}
                    activeDot={false}
                    isAnimationActive={false}
                    label={
                      <CurveEndLabel last={curve.points.length - 1} text={`P${curve.percentile}`} />
                    }
                  />
                )
              })}
              <Line
                data={data}
                dataKey="value"
                name="measured"
                id="measured"
                type="monotone"
                stroke="var(--color-primary)"
                strokeWidth={2}
                dot={{ r: 4, fill: 'var(--color-primary)', strokeWidth: 0 }}
                activeDot={{
                  r: 6,
                  strokeWidth: 2,
                  stroke: 'var(--color-background)',
                  onClick: onSelect
                    ? (...args: unknown[]) => {
                        const hit = args.find(
                          (arg): arg is { payload: AssessedMeasurement } =>
                            typeof arg === 'object' &&
                            arg !== null &&
                            'payload' in arg &&
                            typeof (arg as { payload?: unknown }).payload === 'object',
                        )
                        if (hit) onSelect(hit.payload)
                      }
                    : undefined,
                }}
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </div>
      ) : (
        <p data-slot="growth-empty" className="text-muted-foreground text-sm">
          {growthChartLabel.empty}
        </p>
      )}

      <p id={`${id}-caption`} className="sr-only">
        {caption}
      </p>

      {latest ? (
        <p data-slot="growth-latest" className={cn('text-sm', isDense && 'text-xs')}>
          {latestText}
        </p>
      ) : null}
      {sourceText ? (
        <p data-slot="growth-source" className="text-muted-foreground text-xs">
          {growthChartLabel.reference}: {sourceText}
        </p>
      ) : null}

      {data.length ? (
        <div
          data-slot="growth-table-wrap"
          className={tableVisible ? 'overflow-hidden rounded-lg border' : 'sr-only'}
        >
          <Table data-slot="growth-table">
            <caption className="sr-only">
              {name} {growthChartLabel.measurements}
            </caption>
            <TableHeader>
              <TableRow>
                <TableHead>{growthChartLabel.age}</TableHead>
                <TableHead className="text-right">{unit ? `${name} (${unit})` : name}</TableHead>
                <TableHead>{growthChartLabel.percentile}</TableHead>
                {hasDates ? <TableHead>{growthChartLabel.date}</TableHead> : null}
                {hasNotes ? <TableHead>{growthChartLabel.note}</TableHead> : null}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((m, index) => (
                <TableRow
                  key={`${m.ageMonths}-${index}`}
                  data-position={m.position.kind}
                  tabIndex={onSelect ? 0 : undefined}
                  onClick={onSelect ? () => onSelect(m) : undefined}
                  onKeyDown={
                    onSelect
                      ? (event) => {
                          if (event.target !== event.currentTarget) return
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            onSelect(m)
                          }
                        }
                      : undefined
                  }
                  className={cn(
                    onSelect && 'focus-visible:bg-muted/50 cursor-pointer outline-none',
                  )}
                >
                  <TableCell>{formatAgeMonths(m.ageMonths)}</TableCell>
                  <TableCell className="text-right font-mono tabular-nums">
                    {formatGrowthValue(m.value, '')}
                  </TableCell>
                  <TableCell>
                    <span aria-hidden="true">{shortPercentile(m.position)}</span>
                    <span className="sr-only">{describePercentile(m.position)}</span>
                  </TableCell>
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
