import type { ComponentProps, ReactNode } from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatDateTime } from '@/lib/medkit'
import { cn } from '@/lib/utils'

export type VitalStatus = 'normal' | 'abnormal' | 'critical' | 'unknown'
export type VitalFlag = 'low' | 'high' | 'none'

export interface VitalRange {
  low?: number
  high?: number
  criticalLow?: number
  criticalHigh?: number
}

export interface VitalDefinition {
  label: string
  unit: string
  /** Range for a single-number reading. */
  range?: VitalRange
  /** Ranges for a blood-pressure reading. */
  systolic?: VitalRange
  diastolic?: VitalRange
  fractionDigits?: number
}

export type VitalKind =
  | 'bloodPressure'
  | 'heartRate'
  | 'respiratoryRate'
  | 'temperature'
  | 'spo2'
  | 'glucose'
  | 'painScore'
  | 'weight'
  | 'height'
  | 'bmi'

/**
 * Default adult, resting reference values. They are presentation defaults only: validate them
 * for your population and setting, and override per reading (`range`), per card
 * (`definitions`) or by passing `status` from your own rules.
 */
export const vitalDefinitions: Record<VitalKind, VitalDefinition> = {
  bloodPressure: {
    label: 'Blood pressure',
    unit: 'mmHg',
    systolic: { low: 90, high: 139, criticalLow: 80, criticalHigh: 180 },
    diastolic: { low: 60, high: 89, criticalLow: 50, criticalHigh: 120 },
  },
  heartRate: {
    label: 'Heart rate',
    unit: 'bpm',
    range: { low: 60, high: 100, criticalLow: 40, criticalHigh: 130 },
  },
  respiratoryRate: {
    label: 'Respiratory rate',
    unit: '/min',
    range: { low: 12, high: 20, criticalLow: 8, criticalHigh: 30 },
  },
  temperature: {
    label: 'Temperature',
    unit: '°C',
    range: { low: 36, high: 37.5, criticalLow: 35, criticalHigh: 40 },
    fractionDigits: 1,
  },
  spo2: { label: 'SpO₂', unit: '%', range: { low: 95, criticalLow: 90 } },
  glucose: {
    label: 'Blood glucose',
    unit: 'mg/dL',
    range: { low: 70, high: 140, criticalLow: 54, criticalHigh: 250 },
  },
  painScore: { label: 'Pain score', unit: '/10', range: { high: 3, criticalHigh: 7 } },
  weight: { label: 'Weight', unit: 'kg', fractionDigits: 1 },
  height: { label: 'Height', unit: 'cm' },
  bmi: { label: 'BMI', unit: 'kg/m²', range: { low: 18.5, high: 24.9 }, fractionDigits: 1 },
}

export interface BloodPressureValue {
  systolic: number
  diastolic: number
}

export interface VitalReading {
  /** A built-in kind, or any string for a custom vital (then give `label` and `unit`). */
  kind: VitalKind | (string & {})
  value: number | BloodPressureValue
  label?: string
  unit?: string
  takenAt?: string | Date
  /** Overrides the definition's range for this reading. */
  range?: VitalRange
  /** Overrides the assessment entirely, e.g. from your own rules engine. */
  status?: VitalStatus
  /** The reading before this one; shown as a signed change. */
  previous?: number | BloodPressureValue
  /** Recent numeric values, oldest first, drawn as a sparkline (not for blood pressure). */
  history?: number[]
}

export interface VitalAssessment {
  status: VitalStatus
  flag: VitalFlag
}

export function assessVital(value: number, range?: VitalRange): VitalAssessment {
  if (!range) return { status: 'unknown', flag: 'none' }
  if (range.criticalLow !== undefined && value < range.criticalLow)
    return { status: 'critical', flag: 'low' }
  if (range.criticalHigh !== undefined && value > range.criticalHigh)
    return { status: 'critical', flag: 'high' }
  if (range.low !== undefined && value < range.low) return { status: 'abnormal', flag: 'low' }
  if (range.high !== undefined && value > range.high) return { status: 'abnormal', flag: 'high' }
  return { status: 'normal', flag: 'none' }
}

const severity: Record<VitalStatus, number> = { unknown: 0, normal: 1, abnormal: 2, critical: 3 }

function worse(a: VitalAssessment, b: VitalAssessment): VitalAssessment {
  return severity[b.status] > severity[a.status] ? b : a
}

function isBloodPressure(value: VitalReading['value']): value is BloodPressureValue {
  return typeof value === 'object'
}

export function assessReading(
  reading: VitalReading,
  definition?: VitalDefinition,
): VitalAssessment {
  if (reading.status) return { status: reading.status, flag: 'none' }
  if (isBloodPressure(reading.value)) {
    const systolic = assessVital(reading.value.systolic, reading.range ?? definition?.systolic)
    const diastolic = assessVital(reading.value.diastolic, reading.range ?? definition?.diastolic)
    return worse(systolic, diastolic)
  }
  return assessVital(reading.value, reading.range ?? definition?.range)
}

export function formatVitalValue(value: VitalReading['value'], fractionDigits = 0): string {
  const fmt = new Intl.NumberFormat('en', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
  if (isBloodPressure(value)) return `${fmt.format(value.systolic)}/${fmt.format(value.diastolic)}`
  return fmt.format(value)
}

export function statusLabel({ status, flag }: VitalAssessment): string | null {
  if (status === 'unknown') return null
  if (status === 'normal') return 'Normal'
  const base =
    status === 'critical'
      ? 'Critical'
      : flag === 'low'
        ? 'Low'
        : flag === 'high'
          ? 'High'
          : 'Abnormal'
  if (status === 'critical' && flag !== 'none') return `${base} ${flag}`
  return base
}

/**
 * The span a reference range is drawn over: the critical bounds when given, otherwise the
 * normal band padded by half its width. Returns null when the range has no normal bound.
 */
export function rangeDomain(range?: VitalRange): { min: number; max: number } | null {
  if (!range) return null
  const { low, high, criticalLow, criticalHigh } = range
  if (low === undefined && high === undefined) return null
  if (low !== undefined && high !== undefined) {
    const pad = (high - low) / 2
    return { min: criticalLow ?? low - pad, max: criticalHigh ?? high + pad }
  }
  if (low !== undefined) {
    const pad = criticalLow !== undefined ? low - criticalLow : Math.max(low * 0.05, 1)
    return { min: criticalLow ?? low - pad, max: low + pad }
  }
  const h = high as number
  const pad = criticalHigh !== undefined ? criticalHigh - h : Math.max(h * 0.5, 1)
  const max = criticalHigh ?? h + pad
  return { min: h >= 0 ? Math.max(0, h - pad) : h - pad, max }
}

/** Where `value` sits on the range bar, 0–100, clamped to the ends. */
export function rangePosition(value: number, range?: VitalRange): number | null {
  const domain = rangeDomain(range)
  if (!domain || domain.max <= domain.min) return null
  const pct = ((value - domain.min) / (domain.max - domain.min)) * 100
  return Math.min(100, Math.max(0, pct))
}

export function formatRange(range?: VitalRange, fractionDigits = 0): string | null {
  if (!range || (range.low === undefined && range.high === undefined)) return null
  const f = (n: number) => formatVitalValue(n, fractionDigits)
  if (range.low !== undefined && range.high !== undefined) return `${f(range.low)}–${f(range.high)}`
  if (range.low !== undefined) return `≥ ${f(range.low)}`
  return `≤ ${f(range.high as number)}`
}

export function formatDelta(
  value: VitalReading['value'],
  previous: VitalReading['previous'],
  fractionDigits = 0,
): string | null {
  if (previous === undefined) return null
  const one = (now: number, before: number) => {
    const diff = now - before
    const text = formatVitalValue(Math.abs(diff), fractionDigits)
    if (Number(text) === 0) return '±0'
    return `${diff > 0 ? '+' : '−'}${text}`
  }
  if (isBloodPressure(value)) {
    if (!isBloodPressure(previous)) return null
    return `${one(value.systolic, previous.systolic)}/${one(value.diastolic, previous.diastolic)}`
  }
  if (isBloodPressure(previous)) return null
  return one(value, previous)
}

const markerClass: Record<VitalStatus, string> = {
  unknown: 'bg-muted-foreground',
  normal: 'bg-medkit-normal',
  abnormal: 'bg-medkit-abnormal',
  critical: 'bg-medkit-critical',
}

const wordClass: Record<VitalStatus, string> = {
  unknown: '',
  normal: 'text-medkit-normal',
  abnormal: 'text-medkit-abnormal',
  critical: 'text-medkit-critical',
}

/**
 * A reference-range bar, read like a small ruler: the muted track spans the critical limits,
 * the green band is the normal range with its limits printed under its edges, and the marker
 * sits at the value in the status colour. Screen readers get the value and range as one
 * sentence; the printed limits are hidden from them.
 */
export function RangeBar({
  value,
  range,
  status,
  label,
  fractionDigits,
  showLimits = true,
  className,
}: {
  value: number
  range?: VitalRange
  status: VitalStatus
  label: string
  fractionDigits?: number
  /** Print the normal limits under the band. Defaults to true. */
  showLimits?: boolean
  className?: string
}) {
  const domain = rangeDomain(range)
  const position = rangePosition(value, range)
  if (!domain || position === null) return null
  const span = domain.max - domain.min
  const bandStart = (((range?.low ?? domain.min) - domain.min) / span) * 100
  const bandEnd = (((range?.high ?? domain.max) - domain.min) / span) * 100
  const text = formatRange(range, fractionDigits)
  const limits = [
    range?.low !== undefined ? { at: bandStart, value: range.low } : null,
    range?.high !== undefined ? { at: bandEnd, value: range.high } : null,
  ].filter((limit) => limit !== null)
  return (
    <div
      data-slot="range-bar"
      role="img"
      aria-label={`${label} ${formatVitalValue(value, fractionDigits)}, normal range ${text}`}
      className={cn('flex w-full flex-col gap-0.5', className)}
    >
      <div className="bg-muted relative h-1.5 w-full rounded-full">
        <div
          className="bg-medkit-normal/30 absolute inset-y-0 rounded-full"
          style={{ left: `${bandStart}%`, width: `${Math.max(0, bandEnd - bandStart)}%` }}
        />
        <div
          data-slot="range-marker"
          className={cn(
            'absolute top-1/2 h-3 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full',
            markerClass[status],
          )}
          style={{ left: `${position}%` }}
        />
      </div>
      {showLimits && limits.length > 0 ? (
        <div
          data-slot="range-limits"
          aria-hidden="true"
          className="text-muted-foreground relative h-3 text-[10px] leading-3 tabular-nums"
        >
          {limits.map((limit) => (
            <span
              key={limit.at}
              className={cn(
                'absolute top-0 whitespace-nowrap',
                // keep the end labels inside the bar
                limit.at < 8 ? '' : limit.at > 92 ? '-translate-x-full' : '-translate-x-1/2',
              )}
              style={{ left: `${limit.at}%` }}
            >
              {formatVitalValue(limit.value, fractionDigits)}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** A tiny line of recent values; the last point takes the status colour. */
export function Sparkline({
  values,
  status,
  className,
}: {
  values: number[]
  status: VitalStatus
  className?: string
}) {
  if (values.length < 2) return null
  const w = 48
  const h = 16
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const points = values.map((v, i) => [
    (i / (values.length - 1)) * (w - 2) + 1,
    h - 1 - ((v - min) / range) * (h - 2),
  ])
  const [lx, ly] = points[points.length - 1]
  const stroke: Record<VitalStatus, string> = {
    unknown: 'var(--color-muted-foreground)',
    normal: 'var(--color-medkit-normal)',
    abnormal: 'var(--color-medkit-abnormal)',
    critical: 'var(--color-medkit-critical)',
  }
  return (
    <svg
      data-slot="sparkline"
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      aria-hidden="true"
      className={cn('text-muted-foreground/60 shrink-0', className)}
    >
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}
      />
      <circle cx={lx} cy={ly} r={1.75} fill={stroke[status]} />
    </svg>
  )
}

/** Systolic and diastolic range bars, each named with a short visible label. */
export function BloodPressureBars({
  value,
  definition,
  range,
  status,
  label,
  fractionDigits,
  showLimits,
}: {
  value: BloodPressureValue
  definition?: VitalDefinition
  /** One range for both, overriding the definition's systolic/diastolic ranges. */
  range?: VitalRange
  status: VitalStatus
  label: string
  fractionDigits?: number
  showLimits?: boolean
}) {
  const parts = [
    { short: 'Sys', name: 'systolic', value: value.systolic, range: range ?? definition?.systolic },
    {
      short: 'Dia',
      name: 'diastolic',
      value: value.diastolic,
      range: range ?? definition?.diastolic,
    },
  ]
  return (
    <>
      {parts.map((part) =>
        rangeDomain(part.range) ? (
          <div key={part.name} className="flex items-start gap-1.5">
            <span
              aria-hidden="true"
              className="text-muted-foreground w-5 shrink-0 text-[10px] leading-[6px] font-medium"
            >
              {part.short}
            </span>
            <RangeBar
              value={part.value}
              range={part.range}
              status={status}
              label={`${label} ${part.name}`}
              fractionDigits={fractionDigits}
              showLimits={showLimits}
            />
          </div>
        ) : null,
      )}
    </>
  )
}

export interface VitalSignProps extends ComponentProps<'div'> {
  reading: VitalReading
  /** Definition to format and assess against; defaults to the built-in one for `reading.kind`. */
  definition?: VitalDefinition
  /** Time zone for `takenAt`; defaults to the viewer's. */
  timeZone?: string
}

/**
 * One reading in the chart: label and status word, the value with unit and change, the
 * reference-range bar with the normal limits printed under it, then the time. Renders `dt`/`dd`, so wrap it in a
 * `dl`.
 */
export function VitalSign({ reading, definition, timeZone, className, ...props }: VitalSignProps) {
  const def = definition ?? vitalDefinitions[reading.kind as VitalKind]
  const label = reading.label ?? def?.label ?? reading.kind
  const unit = reading.unit ?? def?.unit ?? ''
  const digits = def?.fractionDigits
  const assessment = assessReading(reading, def)
  const word = statusLabel(assessment)
  const value = reading.value
  const delta = formatDelta(value, reading.previous, digits)
  const bp = isBloodPressure(value)

  return (
    <div
      data-slot="vital-sign"
      data-status={assessment.status}
      className={cn(
        'bg-card flex flex-col gap-2 p-3 group-data-[size=sm]/card:p-2.5',
        'data-[status=abnormal]:shadow-[inset_0_2px_0_var(--color-medkit-abnormal)]',
        'data-[status=critical]:bg-medkit-critical-soft data-[status=critical]:shadow-[inset_0_2px_0_var(--color-medkit-critical)]',
        className,
      )}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-2">
        <dt className="text-muted-foreground truncate text-xs font-medium">{label}</dt>
        {word ? (
          <dd
            data-slot="vital-status"
            className={cn('shrink-0 text-xs font-semibold', wordClass[assessment.status])}
          >
            {word}
          </dd>
        ) : null}
      </div>
      <dd className="flex items-baseline gap-1.5">
        <span className="text-[26px] leading-none font-semibold tracking-tight tabular-nums group-data-[size=sm]/card:text-[22px]">
          {formatVitalValue(reading.value, digits)}
        </span>
        {unit ? <span className="text-muted-foreground text-xs">{unit}</span> : null}
        {delta ? (
          <span
            data-slot="vital-delta"
            className="text-muted-foreground ml-auto text-xs tabular-nums"
            title="Change from the previous reading"
          >
            <span className="sr-only">Change </span>
            {delta}
          </span>
        ) : null}
        {!bp && reading.history ? (
          <Sparkline
            values={reading.history}
            status={assessment.status}
            className={cn(!delta && 'ml-auto')}
          />
        ) : null}
      </dd>
      {isBloodPressure(value) ? (
        <dd className="flex flex-col gap-1">
          <BloodPressureBars
            value={value}
            definition={def}
            range={reading.range}
            status={assessment.status}
            label={label}
            fractionDigits={digits}
          />
        </dd>
      ) : (reading.range ?? def?.range) ? (
        <dd>
          <RangeBar
            value={value}
            range={reading.range ?? def?.range}
            status={assessment.status}
            label={label}
            fractionDigits={digits}
          />
        </dd>
      ) : null}
      {reading.takenAt ? (
        <dd className="text-muted-foreground text-right text-[11px] tabular-nums">
          {formatDateTime(reading.takenAt, 'en-GB', timeZone)}
        </dd>
      ) : null}
    </div>
  )
}

export interface VitalsSummary {
  critical: number
  abnormal: number
  normal: number
  unknown: number
}

export function summarizeVitals(
  vitals: VitalReading[],
  definitionFor: (kind: string) => VitalDefinition | undefined,
): VitalsSummary {
  const summary: VitalsSummary = { critical: 0, abnormal: 0, normal: 0, unknown: 0 }
  for (const reading of vitals)
    summary[assessReading(reading, definitionFor(reading.kind)).status]++
  return summary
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

export interface VitalsCardProps extends Omit<ComponentProps<typeof Card>, 'title'> {
  vitals: VitalReading[]
  title?: ReactNode
  /** When the set was taken; shown under the title. */
  takenAt?: string | Date
  /** Rendered at the end of the header (buttons, menus). */
  actions?: ReactNode
  /** Per-kind overrides merged over the defaults, e.g. paediatric ranges. */
  definitions?: Partial<Record<VitalKind | (string & {}), Partial<VitalDefinition>>>
  loading?: boolean
  loadingTiles?: number
  emptyMessage?: ReactNode
  timeZone?: string
}

const gridClass =
  '@container/vitals -mr-px grid grid-cols-1 border-t @sm/vitals:grid-cols-2 @2xl/vitals:grid-cols-3 *:border-t *:border-r *:-mt-px'

export function VitalsCard({
  vitals,
  title = 'Vital signs',
  takenAt,
  actions,
  definitions,
  loading = false,
  loadingTiles = 6,
  emptyMessage = 'No vitals recorded',
  timeZone,
  className,
  ...props
}: VitalsCardProps) {
  function definitionFor(kind: string): VitalDefinition | undefined {
    const base = vitalDefinitions[kind as VitalKind]
    const override = definitions?.[kind]
    if (!base && !override) return undefined
    const merged: Partial<VitalDefinition> = { ...base, ...override }
    return { ...merged, label: merged.label ?? kind, unit: merged.unit ?? '' }
  }

  const summary = loading ? null : summarizeVitals(vitals, definitionFor)

  return (
    <Card
      data-slot="vitals-card"
      aria-busy={loading || undefined}
      className={cn('gap-3 pb-0', className)}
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
      <CardContent className="@container/vitals px-0">
        {loading ? (
          <div className={gridClass}>
            {Array.from({ length: loadingTiles }, (_, i) => (
              <div key={i} data-slot="vital-sign-skeleton" className="flex flex-col gap-2.5 p-3">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-1.5 w-full rounded-full" />
              </div>
            ))}
          </div>
        ) : vitals.length === 0 ? (
          <p className="text-muted-foreground border-t py-8 text-center text-sm">{emptyMessage}</p>
        ) : (
          <dl className={gridClass}>
            {vitals.map((reading, index) => (
              <VitalSign
                key={`${reading.kind}-${index}`}
                reading={reading}
                definition={definitionFor(reading.kind)}
                timeZone={timeZone}
              />
            ))}
          </dl>
        )}
      </CardContent>
    </Card>
  )
}
