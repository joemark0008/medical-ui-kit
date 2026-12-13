import { useId } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Bar, CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis } from 'recharts'
import {
  FluidEntryForm,
  balanceWord,
  entriesInPeriod,
  fluidBalanceLabel,
  groupByShift,
  periodText,
  type FluidBalanceProps,
} from '@/components/fluid-balance'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  type ChartConfig,
} from '@/components/ui/chart'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  fluidDirectionLabel,
  fluidsByKind,
  formatDateTime,
  formatMl,
  formatTime,
  minutesSinceMidnight,
  summarizeFluids,
  toDate,
  type DateInput,
  type FluidEntry,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Fluid Balance, chart design: the same `FluidEntry` records and props as `fluid-balance`, drawn
 * on the shadcn chart primitive. Intake per hour (or per shift with `groupBy="shift"`) rises as
 * a bar above zero, output falls below it, and a line carries the running balance. The totals
 * and the balance in words sit above the plot; a table with every bucket is there for screen
 * readers.
 */

/** Words of the chart, on top of `fluidBalanceLabel` from the base item. */
export const fluidBalanceChartLabel = {
  period: 'Period',
  net: 'Net (mL)',
  intake: 'Intake (mL)',
  output: 'Output (mL)',
  running: 'Running balance (mL)',
  byHour: 'by hour',
  byShift: 'by shift',
  intakeSeries: 'Intake',
  outputSeries: 'Output',
  runningSeries: 'Running balance',
} as const

/**
 * Looks of the chart. A variant changes the frame and the plot bands only: the summary, plot,
 * words and table are the same in every one. The same keys as `fluidBalanceVariants`, so the
 * two designs swap freely. To add a look, add a key here.
 */
export const fluidBalanceChartVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-4 data-dense:p-3',
      /** No frame or background: for a sheet or page section that is already framed. */
      plain: '',
      /** Framed, with alternate value bands tinted behind the bars. */
      striped: 'bg-card text-card-foreground rounded-xl border p-4 data-dense:p-3',
    },
    /** Shorter plot, smaller type. Content is identical. */
    dense: {
      true: 'gap-2 text-xs [--fluid-chart-height:9rem]',
      false: 'gap-3 text-sm [--fluid-chart-height:14rem]',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type FluidBalanceChartVariant = NonNullable<
  VariantProps<typeof fluidBalanceChartVariants>['variant']
>

/** One bar position: an hour or a shift, its volumes and the balance so far. */
export interface FluidBucket {
  key: string
  /** Short axis label ("08:00", "Day 07:00–19:00"). */
  tick: string
  /** Full label for the tooltip and the table. */
  label: string
  intakeMl: number
  outputMl: number
  /** Output as a negative number, so its bar falls below zero. */
  outputBar: number
  netMl: number
  runningMl: number
}

const HOUR = 3600000

function floorHour(value: DateInput, timeZone?: string): number {
  const date = toDate(value)
  const minutes = minutesSinceMidnight(date, timeZone)
  return (
    date.getTime() -
    (minutes % 60) * 60000 -
    date.getUTCSeconds() * 1000 -
    date.getUTCMilliseconds()
  )
}

export interface BucketOptions {
  groupBy?: 'none' | 'shift'
  shifts?: readonly string[]
  shiftNames?: readonly string[]
  periodStart?: DateInput
  periodEnd?: DateInput
  timeZone?: string
  locale?: string
}

/**
 * Buckets entries by hour (every hour of the period, empty ones included) or by shift, with
 * the running balance at the end of each. Entries outside the period are left out.
 */
export function bucketFluids(
  entries: readonly FluidEntry[],
  {
    groupBy = 'none',
    shifts = ['07:00', '19:00'],
    shiftNames = fluidBalanceLabel.shiftNames,
    periodStart,
    periodEnd,
    timeZone,
    locale = 'en-GB',
  }: BucketOptions = {},
): FluidBucket[] {
  const inPeriod = entriesInPeriod(entries, periodStart, periodEnd)
  const raw: { key: string; tick: string; label: string; entries: FluidEntry[] }[] = []
  if (groupBy === 'shift') {
    for (const group of groupByShift(inPeriod, shifts, timeZone, shiftNames)) {
      raw.push({
        key: group.key,
        tick: group.label.split(',')[0] ?? group.label,
        label: group.label,
        entries: group.entries,
      })
    }
  } else if (inPeriod.length > 0 || (periodStart && periodEnd)) {
    const first = periodStart ?? inPeriod[0]!.at
    const start = floorHour(first, timeZone)
    const end = periodEnd
      ? toDate(periodEnd).getTime()
      : floorHour(inPeriod[inPeriod.length - 1]!.at, timeZone) + HOUR
    for (let t = start; t < end; t += HOUR) {
      const from = new Date(t)
      raw.push({
        key: String(t),
        tick: formatTime(from, locale, timeZone),
        label: `${formatDateTime(from, locale, timeZone)}–${formatTime(new Date(t + HOUR), locale, timeZone)}`,
        entries: inPeriod.filter((entry) => {
          const at = toDate(entry.at).getTime()
          return at >= t && at < t + HOUR
        }),
      })
    }
  }
  let running = 0
  return raw.map(({ entries: bucket, ...rest }) => {
    const summary = summarizeFluids(bucket)
    running += summary.balanceMl
    return {
      ...rest,
      intakeMl: summary.intakeMl,
      outputMl: summary.outputMl,
      outputBar: -summary.outputMl,
      netMl: summary.balanceMl,
      runningMl: running,
    }
  })
}

const chartConfig = {
  intakeMl: { label: fluidBalanceChartLabel.intakeSeries, color: 'var(--chart-1)' },
  outputBar: { label: fluidBalanceChartLabel.outputSeries, color: 'var(--chart-5)' },
  runningMl: { label: fluidBalanceChartLabel.runningSeries, color: 'var(--color-foreground)' },
} satisfies ChartConfig

function BucketTooltip({
  active,
  payload,
  locale,
}: {
  active?: boolean
  payload?: { payload: FluidBucket }[]
  locale: string
}) {
  const bucket = payload?.[0]?.payload
  if (!active || !bucket) return null
  const rows: [string, string, string?][] = [
    [fluidBalanceChartLabel.intakeSeries, formatMl(bucket.intakeMl, false, locale)],
    [fluidBalanceChartLabel.outputSeries, formatMl(bucket.outputMl, false, locale)],
    [
      fluidBalanceChartLabel.runningSeries,
      formatMl(bucket.runningMl, true, locale),
      balanceWord(bucket.runningMl),
    ],
  ]
  return (
    <div
      data-slot="fluid-balance-chart-tooltip"
      className="border-border/50 bg-background grid min-w-40 gap-1 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl"
    >
      <span className="text-muted-foreground">{bucket.label}</span>
      {rows.map(([name, value, word]) => (
        <span key={name} className="flex items-baseline justify-between gap-3">
          <span>{name}</span>
          <span className="text-foreground font-mono font-medium tabular-nums">
            {value}
            {word ? <span className="text-muted-foreground ml-1 font-sans">{word}</span> : null}
          </span>
        </span>
      ))}
    </div>
  )
}

/**
 * The same props as `FluidBalance`, so a page swaps designs without reshaping data. `onSelect`
 * is accepted for that reason; the chart has no entry rows to select.
 */
export type FluidBalanceChartProps = Omit<FluidBalanceProps, 'variant' | 'dense'> &
  VariantProps<typeof fluidBalanceChartVariants>

export function FluidBalanceChart({
  entries,
  periodStart,
  periodEnd,
  timeZone,
  locale = 'en-GB',
  groupBy = 'none',
  shifts = ['07:00', '19:00'],
  shiftNames = fluidBalanceLabel.shiftNames,
  onAdd,
  onSelect: _onSelect,
  showTotalsByKind = true,
  title = fluidBalanceLabel.title,
  actions,
  now,
  loading = false,
  emptyMessage = fluidBalanceLabel.empty,
  variant,
  dense,
  className,
  ...props
}: FluidBalanceChartProps) {
  const id = useId()
  const look: FluidBalanceChartVariant = variant ?? 'default'
  const isDense = dense ?? false
  const root = {
    'data-slot': 'fluid-balance-chart',
    'data-variant': look,
    'data-dense': isDense || undefined,
    className: cn(fluidBalanceChartVariants({ variant: look, dense: isDense }), className),
  }
  const titleText = typeof title === 'string' ? title : fluidBalanceLabel.title

  if (loading) {
    return (
      <section aria-busy="true" aria-label={`Loading ${titleText}`} {...root} {...props}>
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-(--fluid-chart-height) w-full" />
      </section>
    )
  }

  const inPeriod = entriesInPeriod(entries, periodStart, periodEnd)
  const summary = summarizeFluids(inPeriod)
  const word = balanceWord(summary.balanceMl)
  const period = periodText(inPeriod, periodStart, periodEnd, locale, timeZone)
  const buckets = bucketFluids(inPeriod, {
    groupBy,
    shifts,
    shiftNames,
    periodStart,
    periodEnd,
    timeZone,
    locale,
  })
  const byKind = fluidsByKind(inPeriod)
  const per = groupBy === 'shift' ? fluidBalanceChartLabel.byShift : fluidBalanceChartLabel.byHour
  const balanceText = `${fluidBalanceLabel.balance} ${formatMl(summary.balanceMl, true, locale)}, ${word}`
  const description = `${titleText} ${per}${period ? `, ${period}` : ''}. ${fluidBalanceLabel.intakeTotal} ${formatMl(summary.intakeMl, false, locale)}, ${fluidBalanceLabel.outputTotal.toLowerCase()} ${formatMl(summary.outputMl, false, locale)}. ${balanceText}.`
  const tickWidth = groupBy === 'shift' ? 96 : 36

  return (
    <section aria-labelledby={`${id}-title`} data-balance={word} {...root} {...props}>
      <header className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3
            id={`${id}-title`}
            className={cn('leading-tight font-semibold', isDense ? 'text-sm' : 'text-base')}
          >
            {title}
          </h3>
          {period ? (
            <p data-slot="fluid-balance-period" className="text-muted-foreground text-xs">
              {period}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
      </header>

      <dl
        data-slot="fluid-balance-summary"
        className="grid grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] gap-3"
      >
        <SummaryItem
          label={fluidBalanceLabel.intakeTotal}
          value={formatMl(summary.intakeMl, false, locale)}
          dense={isDense}
        />
        <SummaryItem
          label={fluidBalanceLabel.outputTotal}
          value={formatMl(summary.outputMl, false, locale)}
          dense={isDense}
        />
        <SummaryItem
          label={fluidBalanceLabel.balance}
          value={formatMl(summary.balanceMl, true, locale)}
          word={word}
          dense={isDense}
        />
      </dl>

      {inPeriod.length === 0 ? (
        <p data-slot="fluid-balance-empty" className="text-muted-foreground">
          {emptyMessage}
        </p>
      ) : (
        <>
          <div role="img" aria-label={description} data-slot="fluid-balance-chart-plot">
            <ChartContainer
              config={chartConfig}
              className="aspect-auto h-(--fluid-chart-height) w-full"
            >
              <ComposedChart
                data={buckets}
                stackOffset="sign"
                margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                  horizontalFill={
                    look === 'striped' ? ['var(--color-muted)', 'transparent'] : undefined
                  }
                  fillOpacity={look === 'striped' ? 0.6 : undefined}
                />
                <XAxis
                  dataKey="tick"
                  tickLine={false}
                  axisLine={false}
                  minTickGap={tickWidth / 3}
                  interval="preserveStartEnd"
                />
                <YAxis
                  width={52}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value: number) =>
                    new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)
                  }
                />
                <ReferenceLine y={0} stroke="var(--color-border)" />
                <ChartTooltip
                  cursor={{ fill: 'var(--color-muted)', fillOpacity: 0.5 }}
                  content={<BucketTooltip locale={locale} />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey="intakeMl"
                  stackId="io"
                  fill="var(--color-intakeMl)"
                  radius={[3, 3, 0, 0]}
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="outputBar"
                  stackId="io"
                  fill="var(--color-outputBar)"
                  radius={[3, 3, 0, 0]}
                  isAnimationActive={false}
                />
                <Line
                  dataKey="runningMl"
                  type="linear"
                  stroke="var(--color-runningMl)"
                  strokeWidth={2}
                  dot={buckets.length <= 12 ? { r: 2.5 } : false}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ChartContainer>
          </div>

          <Table data-slot="fluid-balance-chart-table" className="sr-only">
            <TableCaption>{description}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>{fluidBalanceChartLabel.period}</TableHead>
                <TableHead>{fluidBalanceChartLabel.intake}</TableHead>
                <TableHead>{fluidBalanceChartLabel.output}</TableHead>
                <TableHead>{fluidBalanceChartLabel.net}</TableHead>
                <TableHead>{fluidBalanceChartLabel.running}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {buckets.map((bucket) => (
                <TableRow key={bucket.key}>
                  <TableHead scope="row">{bucket.label}</TableHead>
                  <TableCell>{formatMl(bucket.intakeMl, false, locale)}</TableCell>
                  <TableCell>{formatMl(bucket.outputMl, false, locale)}</TableCell>
                  <TableCell>{formatMl(bucket.netMl, true, locale)}</TableCell>
                  <TableCell>
                    {formatMl(bucket.runningMl, true, locale)}, {balanceWord(bucket.runningMl)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}

      {showTotalsByKind && byKind.length > 0 ? (
        <Table data-slot="fluid-balance-by-kind" className="w-auto min-w-64 text-xs">
          <TableCaption className="text-foreground caption-top mb-1 text-left text-xs font-medium">
            {fluidBalanceLabel.byKind}
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="h-7">{fluidBalanceLabel.kind}</TableHead>
              <TableHead className="h-7">{fluidBalanceLabel.direction}</TableHead>
              <TableHead className="h-7 text-right">{fluidBalanceLabel.entries}</TableHead>
              <TableHead className="h-7 text-right">{fluidBalanceLabel.volume}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {byKind.map((total) => (
              <TableRow key={total.kind} data-direction={total.direction}>
                <TableCell className="py-1">{total.label}</TableCell>
                <TableCell className="text-muted-foreground py-1">
                  {fluidDirectionLabel[total.direction]}
                </TableCell>
                <TableCell className="py-1 text-right tabular-nums">{total.count}</TableCell>
                <TableCell className="py-1 text-right font-mono tabular-nums">
                  {formatMl(total.volumeMl, false, locale)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : null}

      {onAdd ? <FluidEntryForm onAdd={onAdd} now={now} dense={isDense} /> : null}
    </section>
  )
}

function SummaryItem({
  label,
  value,
  word,
  dense,
}: {
  label: string
  value: string
  word?: string
  dense: boolean
}) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <dt className="text-muted-foreground text-xs">{label}</dt>
      <dd className="flex flex-wrap items-baseline gap-x-1.5">
        <span className={cn('font-mono font-semibold tabular-nums', dense ? 'text-sm' : 'text-xl')}>
          {value}
        </span>
        {word ? <span className="text-muted-foreground text-xs">{word}</span> : null}
      </dd>
    </div>
  )
}
