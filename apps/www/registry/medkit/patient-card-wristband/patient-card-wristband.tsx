import type { ComponentProps, KeyboardEvent, ReactNode, SyntheticEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Biohazard, HeartPulse, ShieldAlert, TriangleAlert } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import {
  patientFlags,
  sexLabel,
  type PatientCardFlag,
  type PatientCardFlagTone,
  type PatientCardPatient,
} from '@/components/patient-card'
import { formatAge, formatDate, initials } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Patient Card, wristband design: the same `PatientCardPatient` as `patient-card`, laid out
 * like a hospital ID band for positive identification at the bedside, in worklists and on
 * labels. The name large, identifiers on one line, and the safety flags as coloured end
 * segments, each with an icon, a heading and the value in words. Flags, order and vocabulary
 * come from `patient-card`, so both designs always say the same thing.
 *
 * It draws no barcode: pass your own scannable one in `barcode`.
 */

/**
 * Looks of the band. A variant changes the surface only; content, semantics and behaviour are
 * the same in every one. The root carries `data-variant` and `data-dense`. To add a look, add
 * a key here.
 */
export const patientCardWristbandVariants = cva(
  '@container/band relative min-w-0 overflow-hidden rounded-2xl',
  {
    variants: {
      variant: {
        /** A framed band on the card surface, the house default. */
        default: 'bg-card text-card-foreground border shadow-xs',
        /** No frame or surface: for embedding in a sheet, header or label preview. */
        plain: '',
      },
      /** Tighter spacing and a smaller name. Content is identical. */
      dense: {
        true: 'text-xs',
        false: 'text-sm',
      },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type PatientCardWristbandVariant = NonNullable<
  VariantProps<typeof patientCardWristbandVariants>['variant']
>

export interface PatientCardWristbandProps
  extends
    Omit<ComponentProps<'section'>, 'onSelect'>,
    VariantProps<typeof patientCardWristbandVariants> {
  patient: PatientCardPatient
  /** Reference date for the age; defaults to today. Pass a fixed date in tests and snapshots. */
  now?: Date
  /** Makes the whole band interactive (click, Enter, Space). */
  onSelect?: (patient: PatientCardPatient) => void
  /** Rendered after the identity; clicks inside it do not select the band. */
  actions?: ReactNode
  /** Your own scannable barcode or QR code for the MRN. The band never draws one. */
  barcode?: ReactNode
  /** Show placeholder shapes instead of the patient. */
  loading?: boolean
  /** Allergen names listed in the allergy segment before "+N". */
  maxAllergies?: number
}

/** Segment headings: one word each, upper-cased by the style. Edit to match your wards. */
export const wristbandHeading: Record<string, string> = {
  code: 'Code',
  allergies: 'Allergy',
  precaution: 'Isolation',
  alert: 'Alert',
}

const segmentTone: Record<PatientCardFlagTone, string> = {
  critical: 'bg-medkit-critical-soft text-medkit-critical',
  abnormal: 'bg-medkit-abnormal-soft text-medkit-abnormal',
  neutral: 'text-muted-foreground',
}

const segmentIcon: Record<string, typeof ShieldAlert> = {
  code: HeartPulse,
  allergies: ShieldAlert,
  precaution: Biohazard,
  alert: TriangleAlert,
}

/** "precaution-airborne" → "precaution"; "alert-0" → "alert". */
function flagGroup(flag: PatientCardFlag): string {
  return flag.id.split('-')[0] ?? flag.id
}

function stop(event: SyntheticEvent) {
  event.stopPropagation()
}

export function PatientCardWristband({
  patient,
  now,
  onSelect,
  actions,
  barcode,
  loading = false,
  maxAllergies = 3,
  variant,
  dense,
  className,
  ...props
}: PatientCardWristbandProps) {
  const look: PatientCardWristbandVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(patientCardWristbandVariants({ variant: look, dense: isDense }), className)
  const pad = isDense ? 'px-3 py-2' : 'px-4 py-3'

  if (loading) {
    return (
      <section
        data-slot="patient-card-wristband"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading patient"
        className={rootClass}
        {...props}
      >
        <div className="flex">
          <div className={cn('flex flex-1 flex-col gap-2', pad)}>
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <Skeleton className="m-2 w-24 rounded-xl" />
        </div>
      </section>
    )
  }

  // Dates come from records and may be malformed: show the raw value rather than "NaN".
  let dob = String(patient.dateOfBirth)
  let age: string | undefined
  try {
    dob = formatDate(patient.dateOfBirth)
    age = formatAge(patient.dateOfBirth, now)
  } catch {
    age = undefined
  }

  const flags = patientFlags(patient, maxAllergies)
  const segments = flags.filter((flag) => flag.tone !== 'neutral')
  const neutral = flags.filter((flag) => flag.tone === 'neutral')
  const interactive = Boolean(onSelect)

  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(patient)
    }
  }

  return (
    <section
      data-slot="patient-card-wristband"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-label={patient.name}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect?.(patient) : undefined}
      onKeyDown={interactive ? keyDown : undefined}
      className={cn(
        rootClass,
        interactive &&
          'hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px]',
      )}
      {...props}
    >
      <div className="flex h-full flex-col @xl/band:flex-row">
        <div className={cn('flex min-w-0 flex-1 items-center gap-3', pad)}>
          {patient.photoUrl ? (
            <Avatar className={cn('shrink-0', isDense ? 'size-8' : 'size-10')}>
              <AvatarImage src={patient.photoUrl} alt="" />
              <AvatarFallback>{initials(patient.name)}</AvatarFallback>
            </Avatar>
          ) : null}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3
              className={cn(
                'truncate leading-tight font-bold tracking-tight',
                isDense ? 'text-base' : 'text-xl',
              )}
              title={patient.name}
            >
              {patient.name}
            </h3>
            <dl className="text-muted-foreground flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-xs">
              <div className="flex gap-1">
                <dt>MRN</dt>
                <dd className="text-foreground font-mono font-semibold tracking-wide">
                  {patient.mrn}
                </dd>
              </div>
              <div className="flex gap-1">
                <dt>DOB</dt>
                <dd className="text-foreground tabular-nums">
                  {dob}
                  {age ? <span className="text-muted-foreground"> ({age})</span> : null}
                </dd>
              </div>
              {patient.sex ? (
                <div className="flex gap-1">
                  <dt className="sr-only">Sex</dt>
                  <dd className="text-foreground">{sexLabel[patient.sex]}</dd>
                </div>
              ) : null}
              {neutral.map((flag) => (
                <div key={flag.id} className="flex gap-1">
                  <dt className="sr-only">{flag.kind}</dt>
                  <dd>{flag.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {barcode ? (
            <div data-slot="wristband-barcode" className="hidden shrink-0 @md/band:block">
              {barcode}
            </div>
          ) : null}
          {actions ? (
            <div className="flex shrink-0 items-center gap-1" onClick={stop} onKeyDown={stop}>
              {actions}
            </div>
          ) : null}
        </div>

        {segments.length > 0 ? (
          <ul
            aria-label="Safety flags"
            className="flex flex-wrap border-t @xl/band:flex-nowrap @xl/band:border-t-0 @xl/band:border-l"
          >
            {segments.map((flag) => {
              const group = flagGroup(flag)
              const Icon = segmentIcon[group] ?? TriangleAlert
              return (
                <li
                  key={flag.id}
                  data-tone={flag.tone}
                  title={flag.title ?? flag.value}
                  className={cn(
                    '-mt-px flex min-w-0 flex-auto flex-col justify-center gap-0.5 border-t border-l @xl/band:mt-0 @xl/band:border-t-0 first:border-l-0 @xl/band:max-w-52 @xl/band:min-w-24 @xl/band:first:border-l-0',
                    isDense ? 'px-2.5 py-1.5' : 'px-3 py-2',
                    segmentTone[flag.tone],
                  )}
                >
                  <span className="flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase">
                    <Icon aria-hidden="true" className="size-3 shrink-0" />
                    {wristbandHeading[group] ?? flag.kind}
                    <span className="sr-only">: </span>
                  </span>
                  <span className="text-xs leading-snug font-medium [overflow-wrap:break-word]">
                    {flag.short}
                  </span>
                </li>
              )
            })}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
