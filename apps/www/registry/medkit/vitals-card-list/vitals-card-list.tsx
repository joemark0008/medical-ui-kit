import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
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
  RangeBar,
  Sparkline,
  assessReading,
  formatDelta,
  formatRange,
  formatVitalValue,
  statusLabel,
  summarizeVitals,
  vitalDefinitions,
  type VitalDefinition,
  type VitalKind,
  type VitalReading,
  type VitalStatus,
  type VitalsSummary,
} from '@/components/vitals-card'
import { formatDateTime } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Vitals Card, list design: the same `VitalReading[]` as `vitals-card`, one compact row per
 * vital for sidebars, side panels and handover lists. Status, reference defaults and
 * overrides come from `vitals-card`, so both designs always agree on what is high or low.
 * Reference ranges are presentation defaults: validate them for your population.
 */

/**
 * Looks of the card. A variant changes surfaces only; rows, words and behaviour are the same
 * in every one. The root carries `data-variant` and `data-dense`. To add a look, add a key here.
 */
export const vitalsCardListVariants = cva('pb-0', {
  variants: {
    variant: {
      /** A framed card, the house default. */
      default: '',
      /** No card chrome: for embedding in a sidebar or panel that already has one. */
      flush: 'rounded-none bg-transparent pt-0 shadow-none ring-0',
    },
    /** Tighter rows, a smaller value and no sparkline. Content is otherwise identical. */
    dense: {
      true: 'gap-2',
      false: 'gap-3',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type VitalsCardListVariant = NonNullable<
  VariantProps<typeof vitalsCardListVariants>['variant']
>

const wordClass: Record<VitalStatus, string> = {
  unknown: '',
  normal: 'text-medkit-normal',
  abnormal: 'text-medkit-abnormal',
  critical: 'text-medkit-critical',
}

const isPair = (value: VitalReading['value']): value is { systolic: number; diastolic: number } =>
  typeof value === 'object'

export interface VitalRowProps extends ComponentProps<'div'> {
  reading: VitalReading
  /** Definition to format and assess against; defaults to the built-in one for `reading.kind`. */
  definition?: VitalDefinition
  timeZone?: string
  dense?: boolean
}

/**
 * One vital as a row: label and time, value with unit, reference bar, change and sparkline,
 * status word. On a narrow container the row wraps into three short lines. Renders `dt`/`dd`,
 * so wrap it in a `dl`.
 */
export function VitalRow({
  reading,
  definition,
  timeZone,
  dense = false,
  className,
  ...props
}: VitalRowProps) {
  const def = definition ?? vitalDefinitions[reading.kind as VitalKind]
  const label = reading.label ?? def?.label ?? reading.kind
  const unit = reading.unit ?? def?.unit ?? ''
  const digits = def?.fractionDigits
  const assessment = assessReading(reading, def)
  const word = statusLabel(assessment)
  const value = reading.value
  const delta = formatDelta(value, reading.previous, digits)
  const bp = isPair(value)
  const range = reading.range ?? def?.range
  const reference = bp
    ? [
        formatRange(reading.range ?? def?.systolic, digits),
        formatRange(reading.range ?? def?.diastolic, digits),
      ]
        .filter(Boolean)
        .join(' / ')
    : formatRange(range, digits)
  const showSparkline = !dense && !bp && (reading.history?.length ?? 0) >= 2

  return (
    <div
      data-slot="vital-row"
      data-status={assessment.status}
      className={cn(
        'grid items-center gap-x-3 gap-y-1 border-b px-(--card-spacing) last:border-b-0',
        // narrow: label | status / value | change / bar | time
        "grid-cols-[minmax(0,1fr)_auto] [grid-template-areas:'label_status''value_trend''bar_time']",
        // wide: label+time | value | bar | change | status
        "@md/vitals:grid-cols-[minmax(0,1fr)_auto_minmax(3.5rem,6rem)_auto_5.5rem] @md/vitals:[grid-template-areas:'label_value_bar_trend_status''time_value_bar_trend_status']",
        dense ? 'py-1.5' : 'py-2.5',
        'data-[status=abnormal]:shadow-[inset_3px_0_0_var(--color-medkit-abnormal)]',
        'data-[status=critical]:bg-medkit-critical-soft data-[status=critical]:shadow-[inset_3px_0_0_var(--color-medkit-critical)]',
        className,
      )}
      {...props}
    >
      <dt className="text-muted-foreground truncate text-xs font-medium [grid-area:label]">
        {label}
      </dt>
      <dd className="flex items-baseline gap-1 [grid-area:value] @md/vitals:justify-end">
        <span
          className={cn(
            'leading-none font-semibold tracking-tight tabular-nums',
            dense ? 'text-base' : 'text-lg',
          )}
        >
          {formatVitalValue(value, digits)}
        </span>
        {unit ? <span className="text-muted-foreground text-xs">{unit}</span> : null}
      </dd>
      <dd
        className="flex min-h-1.5 flex-col justify-center gap-1 [grid-area:bar]"
        title={reference ? `Reference ${reference}` : undefined}
      >
        {bp ? (
          <>
            <RangeBar
              value={value.systolic}
              range={reading.range ?? def?.systolic}
              status={assessment.status}
              label={`${label} systolic`}
              fractionDigits={digits}
            />
            <RangeBar
              value={value.diastolic}
              range={reading.range ?? def?.diastolic}
              status={assessment.status}
              label={`${label} diastolic`}
              fractionDigits={digits}
            />
          </>
        ) : (
          <RangeBar
            value={value}
            range={range}
            status={assessment.status}
            label={label}
            fractionDigits={digits}
          />
        )}
      </dd>
      <dd className="flex items-center justify-end gap-2 [grid-area:trend]">
        {delta ? (
          <span
            data-slot="vital-delta"
            className="text-muted-foreground text-xs tabular-nums"
            title="Change from the previous reading"
          >
            <span className="sr-only">Change </span>
            {delta}
          </span>
        ) : null}
        {showSparkline ? (
          <Sparkline values={reading.history as number[]} status={assessment.status} />
        ) : null}
      </dd>
      <dd
        data-slot="vital-status"
        className={cn(
          'text-right text-xs font-semibold [grid-area:status]',
          wordClass[assessment.status],
        )}
      >
        {word}
      </dd>
      <dd className="text-muted-foreground text-right text-[11px] tabular-nums [grid-area:time] @md/vitals:text-left">
        {reading.takenAt ? formatDateTime(reading.takenAt, 'en-GB', timeZone) : null}
      </dd>
    </div>
  )
}

function SummaryLine({ summary }: { summary: VitalsSummary }) {
  const parts: ReactNode[] = []
  if (summary.critical)
    parts.push(
      <span key="c" className="text-medkit-critical font-semibold">
        {summary.critical} critical
      </span>,
    )
  if (summary.abnormal)
    parts.push(
      <span key="a" className="text-medkit-abnormal font-semibold">
        {summary.abnormal} out of range
      </span>,
    )
  if (parts.length === 0) {
    if (summary.normal === 0) return null
    parts.push(
      <span key="n" className="text-medkit-normal font-semibold">
        All within range
      </span>,
    )
  }
  return (
    <div data-slot="vitals-summary" className="flex flex-wrap items-center gap-x-2 text-xs">
      {parts.map((part, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 ? (
            <span aria-hidden="true" className="text-muted-foreground">
              ·
            </span>
          ) : null}
          {part}
        </span>
      ))}
    </div>
  )
}

export interface VitalsCardListProps
  extends Omit<ComponentProps<typeof Card>, 'title'>, VariantProps<typeof vitalsCardListVariants> {
  vitals: VitalReading[]
  title?: ReactNode
  /** When the set was taken; shown under the title. */
  takenAt?: string | Date
  /** Rendered at the end of the header (buttons, menus). */
  actions?: ReactNode
  /** Per-kind overrides merged over the defaults, e.g. paediatric ranges. */
  definitions?: Partial<Record<VitalKind | (string & {}), Partial<VitalDefinition>>>
  loading?: boolean
  /** Placeholder rows while loading (same name as on `VitalsCard`, so the designs swap). */
  loadingTiles?: number
  emptyMessage?: ReactNode
  timeZone?: string
}

export function VitalsCardList({
  vitals,
  title = 'Vital signs',
  takenAt,
  actions,
  definitions,
  loading = false,
  loadingTiles = 6,
  emptyMessage = 'No vitals recorded',
  timeZone,
  variant = 'default',
  dense = false,
  className,
  ...props
}: VitalsCardListProps) {
  function definitionFor(kind: string): VitalDefinition | undefined {
    const base = vitalDefinitions[kind as VitalKind]
    const override = definitions?.[kind]
    if (!base && !override) return undefined
    const merged: Partial<VitalDefinition> = { ...base, ...override }
    return { ...merged, label: merged.label ?? kind, unit: merged.unit ?? '' }
  }

  const summary = loading ? null : summarizeVitals(vitals, definitionFor)
  const isDense = dense ?? false

  return (
    <Card
      data-slot="vitals-card-list"
      data-variant={variant}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      size={isDense ? 'sm' : 'default'}
      className={cn(vitalsCardListVariants({ variant, dense: isDense }), className)}
      {...props}
    >
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {takenAt ? (
          <CardDescription>Taken {formatDateTime(takenAt, 'en-GB', timeZone)}</CardDescription>
        ) : null}
        {summary ? <SummaryLine summary={summary} /> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="@container/vitals border-t px-0">
        {loading ? (
          <div>
            {Array.from({ length: loadingTiles }, (_, i) => (
              <div
                key={i}
                data-slot="vital-row-skeleton"
                className={cn(
                  'flex items-center gap-3 border-b px-(--card-spacing) last:border-b-0',
                  isDense ? 'py-2' : 'py-3',
                )}
              >
                <Skeleton className="h-3 w-24" />
                <Skeleton className="ml-auto h-4 w-12" />
                <Skeleton className="h-1.5 w-16 rounded-full" />
              </div>
            ))}
          </div>
        ) : vitals.length === 0 ? (
          <p className="text-muted-foreground py-8 text-center text-sm">{emptyMessage}</p>
        ) : (
          <dl>
            {vitals.map((reading, index) => (
              <VitalRow
                key={`${reading.kind}-${index}`}
                reading={reading}
                definition={definitionFor(reading.kind)}
                timeZone={timeZone}
                dense={isDense}
              />
            ))}
          </dl>
        )}
      </CardContent>
    </Card>
  )
}
