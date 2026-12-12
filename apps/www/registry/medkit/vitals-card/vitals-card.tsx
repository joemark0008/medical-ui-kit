import type { ComponentProps, ReactNode } from 'react'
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

const statusClass: Record<VitalStatus, string> = {
  unknown: 'border-l-border',
  normal: 'border-l-medkit-normal',
  abnormal: 'border-l-medkit-abnormal',
  critical: 'border-l-medkit-critical',
}

const badgeClass: Record<VitalStatus, string> = {
  unknown: '',
  normal: 'bg-medkit-normal-soft text-medkit-normal border-transparent',
  abnormal: 'bg-medkit-abnormal-soft text-medkit-abnormal border-transparent',
  critical: 'bg-medkit-critical-soft text-medkit-critical border-transparent',
}

export interface VitalSignProps extends ComponentProps<'div'> {
  reading: VitalReading
  /** Definition to format and assess against; defaults to the built-in one for `reading.kind`. */
  definition?: VitalDefinition
  /** Time zone for `takenAt`; defaults to the viewer's. */
  timeZone?: string
}

/** One vital-sign tile: label, value with unit, status in words and colour, time taken. */
export function VitalSign({ reading, definition, timeZone, className, ...props }: VitalSignProps) {
  const def = definition ?? vitalDefinitions[reading.kind as VitalKind]
  const label = reading.label ?? def?.label ?? reading.kind
  const unit = reading.unit ?? def?.unit ?? ''
  const assessment = assessReading(reading, def)
  const text = statusLabel(assessment)

  return (
    <div
      data-slot="vital-sign"
      data-status={assessment.status}
      className={cn(
        'bg-card flex flex-col gap-1 rounded-lg border border-l-[3px] p-3',
        statusClass[assessment.status],
        className,
      )}
      {...props}
    >
      <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
      <dd className="flex items-baseline gap-1">
        <span className="text-2xl leading-none font-semibold tabular-nums">
          {formatVitalValue(reading.value, def?.fractionDigits)}
        </span>
        {unit ? <span className="text-muted-foreground text-sm">{unit}</span> : null}
      </dd>
      {text || reading.takenAt ? (
        <dd className="flex flex-wrap items-center gap-2 text-xs">
          {text ? (
            <Badge variant="outline" className={cn('font-semibold', badgeClass[assessment.status])}>
              {text}
            </Badge>
          ) : null}
          {reading.takenAt ? (
            <span className="text-muted-foreground">
              {formatDateTime(reading.takenAt, 'en-GB', timeZone)}
            </span>
          ) : null}
        </dd>
      ) : null}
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

  return (
    <Card
      data-slot="vitals-card"
      aria-busy={loading || undefined}
      className={cn('gap-4', className)}
      {...props}
    >
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {takenAt ? (
          <CardDescription>Taken {formatDateTime(takenAt, 'en-GB', timeZone)}</CardDescription>
        ) : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: loadingTiles }, (_, i) => (
              <Skeleton key={i} className="h-20 rounded-lg" />
            ))}
          </div>
        ) : vitals.length === 0 ? (
          <p className="text-muted-foreground py-6 text-center text-sm">{emptyMessage}</p>
        ) : (
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
