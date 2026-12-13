import {
  Fragment,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Biohazard, HeartPulse, ShieldAlert, ShieldCheck, TriangleAlert } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { formatAge, formatDate, initials, type Patient, type PatientSex } from '@/lib/medkit'
import { cn } from '@/lib/utils'

export type PatientCardCodeStatus = 'full' | 'dnr' | 'dni' | 'dnr-dni' | 'comfort'
export type PatientCardPrecaution = 'contact' | 'droplet' | 'airborne' | 'protective'

/**
 * The shared `Patient` record from `@/lib/medkit` (name, mrn, dateOfBirth, sex, photoUrl,
 * allergies) plus the flags and facts the card shows. An empty `allergies` list renders "No
 * known allergies"; omit it to show no allergy flag.
 */
export interface PatientCardPatient extends Patient {
  /** Resuscitation status. Anything but `full` is shown as critical. */
  codeStatus?: PatientCardCodeStatus
  /** Isolation precautions in force, one flag each. */
  precautions?: PatientCardPrecaution[]
  /** Short free-text alerts ("Falls risk", "Interpreter needed"), shown in source order. */
  alerts?: string[]
  primaryCareProvider?: string
  /** Insurance or payer name. */
  payer?: string
  /** The patient's own contact details. */
  contact?: { phone?: string; email?: string }
}

/*
 * Vocabulary. Edit the labels here to match your record system.
 */
export const sexLabel: Record<PatientSex, string> = {
  female: 'Female',
  male: 'Male',
  other: 'Other',
  unknown: 'Sex unknown',
}

export const codeStatusLabel: Record<PatientCardCodeStatus, string> = {
  full: 'Full code',
  dnr: 'DNR',
  dni: 'DNI',
  'dnr-dni': 'DNR/DNI',
  comfort: 'Comfort care',
}

/** Short forms for tight spaces (the wristband design's segments). */
export const precautionShortLabel: Record<PatientCardPrecaution, string> = {
  contact: 'Contact',
  droplet: 'Droplet',
  airborne: 'Airborne',
  protective: 'Protective',
}

export const precautionLabel: Record<PatientCardPrecaution, string> = {
  contact: 'Contact precautions',
  droplet: 'Droplet precautions',
  airborne: 'Airborne precautions',
  protective: 'Protective isolation',
}

/**
 * Looks of the card. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. To add a look, add a key here.
 */
export const patientCardVariants = cva('relative flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for embedding in a sheet, a popover or a page section. */
      plain: 'rounded-xl',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
    },
    /** Tighter spacing, smaller avatar, no date of birth line and no facts: for long lists. */
    dense: {
      true: 'gap-2 p-3',
      false: 'gap-3 p-4',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type PatientCardVariant = NonNullable<VariantProps<typeof patientCardVariants>['variant']>

export interface PatientCardProps
  extends Omit<ComponentProps<'section'>, 'onSelect'>, VariantProps<typeof patientCardVariants> {
  patient: PatientCardPatient
  /** Reference date for the age; defaults to today. Pass a fixed date in tests and snapshots. */
  now?: Date
  /** Makes the whole card interactive (click, Enter, Space). */
  onSelect?: (patient: PatientCardPatient) => void
  /** Rendered at the end of the identity row; clicks inside it do not select the card. */
  actions?: ReactNode
  /** Show placeholder shapes instead of the patient. */
  loading?: boolean
  /** Allergen names listed in the allergy flag before "+N". */
  maxAllergies?: number
}

export type PatientCardFlagTone = 'critical' | 'abnormal' | 'neutral'

/** Status colours from medkit-theme; every flag also carries its kind and value as text. */
const flagTone: Record<PatientCardFlagTone, string> = {
  critical: 'border-medkit-critical/40 bg-medkit-critical-soft text-medkit-critical',
  abnormal: 'border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal',
  neutral: 'text-muted-foreground',
}

function stop(event: SyntheticEvent) {
  event.stopPropagation()
}

export function PatientCard({
  patient,
  now,
  onSelect,
  actions,
  loading = false,
  maxAllergies = 3,
  variant,
  dense,
  className,
  ...props
}: PatientCardProps) {
  const look: PatientCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(patientCardVariants({ variant: look, dense: isDense }), className)

  if (loading) {
    return (
      <section
        data-slot="patient-card"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading patient"
        className={rootClass}
        {...props}
      >
        <div className="flex items-center gap-3">
          <Skeleton className={cn('shrink-0 rounded-full', isDense ? 'size-8' : 'size-10')} />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-5 w-24 rounded-4xl" />
          <Skeleton className="h-5 w-16 rounded-4xl" />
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

  const interactive = Boolean(onSelect)

  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(patient)
    }
  }

  const flags = patientFlags(patient, maxAllergies)
  const facts = isDense ? [] : patientFacts(patient)

  return (
    <section
      data-slot="patient-card"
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
      <div className="flex items-start gap-3">
        <Avatar className={cn('shrink-0', isDense ? 'size-8' : 'size-10')}>
          <AvatarImage src={patient.photoUrl} alt="" />
          <AvatarFallback className={isDense ? 'text-xs' : undefined}>
            {initials(patient.name)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3
              className={cn(
                'max-w-full min-w-0 truncate leading-tight font-semibold',
                !isDense && 'text-base',
              )}
              title={patient.name}
            >
              {patient.name}
            </h3>
            {patient.sex ? <Badge variant="outline">{sexLabel[patient.sex]}</Badge> : null}
            {isDense && age ? <span className="text-muted-foreground text-xs">{age}</span> : null}
          </div>
          <dl className="text-muted-foreground mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
            <div className="flex gap-1">
              <dt>MRN</dt>
              <dd className="text-foreground font-mono">{patient.mrn}</dd>
            </div>
            {isDense ? null : (
              <div className="flex gap-1">
                <dt>DOB</dt>
                <dd className="text-foreground">
                  {dob}
                  {age ? <span className="text-muted-foreground"> ({age})</span> : null}
                </dd>
              </div>
            )}
          </dl>
        </div>

        {actions ? (
          <div className="flex shrink-0 items-center gap-1" onClick={stop} onKeyDown={stop}>
            {actions}
          </div>
        ) : null}
      </div>

      {flags.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {flags.map((flag) => (
            <Flag key={flag.id} {...flag} dense={isDense} />
          ))}
        </div>
      ) : null}

      {facts.length > 0 ? (
        <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
          {facts.map(([label, value]) => (
            <Fragment key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="truncate" title={value}>
                {value}
              </dd>
            </Fragment>
          ))}
        </dl>
      ) : null}
    </section>
  )
}

/** One safety flag as both designs show it. */
export interface PatientCardFlag {
  id: string
  /** The flag's kind, read before the value by assistive technology. */
  kind: string
  /** Shown before the value when the value alone would not name the kind. */
  prefix?: string
  value: string
  /** The value in as few words as possible ("Airborne"), for tight spaces. */
  short: string
  tone: PatientCardFlagTone
  icon: typeof ShieldAlert
  title?: string
}

/**
 * The patient's safety flags in display order: code status, allergies, precautions, alerts.
 * Full code and "No known allergies" come back as `neutral`.
 */
export function patientFlags(patient: PatientCardPatient, maxAllergies = 3): PatientCardFlag[] {
  const flags: PatientCardFlag[] = []

  if (patient.codeStatus) {
    flags.push({
      id: 'code',
      kind: 'Code status',
      value: codeStatusLabel[patient.codeStatus],
      short: codeStatusLabel[patient.codeStatus],
      tone: patient.codeStatus === 'full' ? 'neutral' : 'critical',
      icon: HeartPulse,
    })
  }

  if (patient.allergies) {
    if (patient.allergies.length === 0) {
      flags.push({
        id: 'allergies',
        kind: 'Allergies',
        value: 'No known allergies',
        short: 'NKA',
        tone: 'neutral',
        icon: ShieldCheck,
      })
    } else {
      const shown = patient.allergies.slice(0, Math.max(0, maxAllergies))
      const more = patient.allergies.length - shown.length
      flags.push({
        id: 'allergies',
        kind: 'Allergies',
        prefix: 'Allergies',
        value: more > 0 ? `${shown.join(', ')} +${more}` : shown.join(', '),
        short: more > 0 ? `${shown.join(', ')} +${more}` : shown.join(', '),
        tone: 'abnormal',
        icon: ShieldAlert,
        title: patient.allergies.join(', '),
      })
    }
  }

  for (const precaution of patient.precautions ?? []) {
    flags.push({
      id: `precaution-${precaution}`,
      kind: 'Precautions',
      value: precautionLabel[precaution],
      short: precautionShortLabel[precaution],
      tone: 'abnormal',
      icon: Biohazard,
    })
  }

  ;(patient.alerts ?? []).forEach((alert, index) => {
    flags.push({
      id: `alert-${index}`,
      kind: 'Alert',
      prefix: 'Alert',
      value: alert,
      short: alert,
      tone: 'abnormal',
      icon: TriangleAlert,
      title: alert,
    })
  })

  return flags
}

function patientFacts(patient: PatientCardPatient): [string, string][] {
  const facts: [string, string][] = []
  if (patient.primaryCareProvider) facts.push(['PCP', patient.primaryCareProvider])
  if (patient.payer) facts.push(['Payer', patient.payer])
  if (patient.contact?.phone) facts.push(['Phone', patient.contact.phone])
  if (patient.contact?.email) facts.push(['Email', patient.contact.email])
  return facts
}

function Flag({
  kind,
  prefix,
  value,
  tone,
  icon: Icon,
  title,
  dense,
}: PatientCardFlag & { dense: boolean }) {
  // Hidden kind for assistive technology only when the visible text does not already name it.
  const hiddenKind = prefix ? undefined : kind
  return (
    <Badge
      variant="outline"
      data-tone={tone}
      title={title}
      className={cn(
        'max-w-full',
        dense ? '' : 'h-auto min-h-5 py-0.5 text-left whitespace-normal',
        flagTone[tone],
      )}
    >
      <Icon aria-hidden="true" />
      {hiddenKind ? <span className="sr-only">{hiddenKind}: </span> : null}
      <span className={cn('min-w-0', dense && 'truncate')}>
        {prefix ? <span className="font-normal opacity-80">{prefix}: </span> : null}
        {value}
      </span>
    </Badge>
  )
}
