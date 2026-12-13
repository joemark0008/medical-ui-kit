import {
  Fragment,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Clock, Hospital, MapPin, Phone, Video } from 'lucide-react'
import { TriageBadge } from '@/components/triage-badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  appointmentModalityLabel,
  appointmentStatusLabel,
  formatAge,
  formatDateTime,
  formatDuration,
  formatTime,
  initials,
  toDate,
  type Appointment,
  type AppointmentModality,
  type AppointmentPatient,
  type AppointmentStatus,
  type PatientSex,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Status and modality words live in `@/lib/medkit`; edit the tones, icons and the
 * sex words here to match your schedule system.
 */
export type AppointmentStatusTone = 'neutral' | 'active' | 'muted'

/**
 * Tone per status, always shown next to the word. `active` = the visit is happening (medkit
 * normal colour), `muted` = the slot did not happen, `neutral` = still to come or done. The
 * card never infers "late" or "overdue" from the clock: the status is the record's.
 */
export const appointmentStatusTone: Record<AppointmentStatus, AppointmentStatusTone> = {
  scheduled: 'neutral',
  confirmed: 'neutral',
  'checked-in': 'active',
  'in-progress': 'active',
  completed: 'neutral',
  cancelled: 'muted',
  'no-show': 'muted',
}

export const appointmentSexLabel: Record<PatientSex, string> = {
  female: 'Female',
  male: 'Male',
  other: 'Other',
  unknown: 'Sex unknown',
}

/** Accessible name fallback when the patient is hidden or absent and there is no type. */
export const defaultAppointmentLabel = 'Appointment'

/** Icon per modality, always shown next to (or with an sr-only) modality word. */
export const appointmentModalityIcon: Record<AppointmentModality, typeof Video> = {
  'in-person': Hospital,
  video: Video,
  phone: Phone,
}

/** Status colours from medkit-theme; the badge always carries the status word. */
export const appointmentStatusToneClass: Record<AppointmentStatusTone, string> = {
  neutral: '',
  active: 'border-medkit-normal/40 bg-medkit-normal-soft text-medkit-normal',
  muted: 'text-muted-foreground',
}

/**
 * Looks of the card. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. To add a look, add a key here.
 */
export const appointmentCardVariants = cva('relative flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for embedding in a sheet, a popover or a page section. */
      plain: 'rounded-xl',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
    },
    /** One row (time, patient, status): for schedule lists. */
    dense: {
      true: 'gap-2 p-3',
      false: 'gap-3 p-4',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type AppointmentCardVariant = NonNullable<
  VariantProps<typeof appointmentCardVariants>['variant']
>

export interface AppointmentCardProps
  extends
    Omit<ComponentProps<'section'>, 'onSelect'>,
    VariantProps<typeof appointmentCardVariants> {
  appointment: Appointment
  /** Reference date for the patient's age; defaults to today. Pass a fixed date in tests. */
  now?: Date
  /** IANA zone for the times. Defaults to the viewer's. */
  timeZone?: string
  /** Leave the patient out, for patient-facing screens where they are implicit. */
  hidePatient?: boolean
  /** Makes the whole card interactive (click, Enter, Space). */
  onSelect?: (appointment: Appointment) => void
  /** Rendered at the end of the header row; clicks inside it do not select the card. */
  actions?: ReactNode
  /** Show placeholder shapes instead of the appointment. */
  loading?: boolean
}

function stop(event: SyntheticEvent) {
  event.stopPropagation()
}

export function AppointmentCard({
  appointment,
  now,
  timeZone,
  hidePatient = false,
  onSelect,
  actions,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: AppointmentCardProps) {
  const look: AppointmentCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(appointmentCardVariants({ variant: look, dense: isDense }), className)

  if (loading) {
    return (
      <section
        data-slot="appointment-card"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading appointment"
        className={rootClass}
        {...props}
      >
        <div className="flex items-center gap-3">
          <Skeleton className="size-4 shrink-0 rounded-full" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="ml-auto h-5 w-20 rounded-4xl" />
          {actions ? (
            <div className="flex shrink-0 items-center gap-1" onClick={stop} onKeyDown={stop}>
              {actions}
            </div>
          ) : null}
        </div>
        {isDense ? null : (
          <>
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 shrink-0 rounded-full" />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-3 w-1/4" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </>
        )}
      </section>
    )
  }

  const status = appointment.status ?? 'scheduled'
  const tone = appointmentStatusTone[status]
  const time = appointmentTime(appointment, timeZone)
  const patient = hidePatient ? undefined : appointment.patient
  const who = patient?.name || appointment.type || defaultAppointmentLabel
  const Modality = appointment.modality ? appointmentModalityIcon[appointment.modality] : null
  const modalityWord = appointment.modality ? appointmentModalityLabel[appointment.modality] : ''
  const facts = isDense ? [] : appointmentFacts(appointment)

  const interactive = Boolean(onSelect)

  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(appointment)
    }
  }

  const statusBadge = (
    <Badge
      variant="outline"
      data-slot="appointment-status"
      data-tone={tone}
      className={cn('shrink-0', appointmentStatusToneClass[tone])}
    >
      {appointmentStatusLabel[status]}
    </Badge>
  )

  const actionsSlot = actions ? (
    <div
      data-slot="appointment-card-actions"
      className="flex shrink-0 items-center gap-1"
      onClick={stop}
      onKeyDown={stop}
    >
      {actions}
    </div>
  ) : null

  return (
    <section
      data-slot="appointment-card"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      aria-label={`${who}, ${time.full}`}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect?.(appointment) : undefined}
      onKeyDown={interactive ? keyDown : undefined}
      className={cn(
        rootClass,
        tone === 'muted' && 'text-muted-foreground',
        interactive &&
          'hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px]',
      )}
      {...props}
    >
      {isDense ? (
        <div className="flex items-center gap-3">
          <Clock aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
          <h3 className="shrink-0 text-sm font-semibold tabular-nums" title={time.full}>
            <time dateTime={time.iso}>{time.short}</time>
          </h3>
          <span className="flex min-w-0 flex-1 items-center gap-2">
            {patient ? (
              <>
                <span className="truncate font-medium" title={patient.name}>
                  {patient.name}
                </span>
                {patient.triageLevel ? <TriageBadge level={patient.triageLevel} dense /> : null}
              </>
            ) : appointment.type ? (
              <span className="truncate" title={appointment.type}>
                {appointment.type}
              </span>
            ) : null}
          </span>
          {Modality ? (
            <span className="text-muted-foreground shrink-0">
              <Modality aria-hidden="true" className="size-4" />
              <span className="sr-only">{modalityWord}</span>
            </span>
          ) : null}
          {statusBadge}
          {actionsSlot}
        </div>
      ) : (
        <>
          <div className="flex items-start gap-3">
            <Clock aria-hidden="true" className="text-muted-foreground mt-1 size-4 shrink-0" />
            <h3
              className="min-w-0 flex-1 text-base leading-tight font-semibold tabular-nums"
              title={time.full}
            >
              <time dateTime={time.iso}>{time.full}</time>
            </h3>
            {statusBadge}
            {actionsSlot}
          </div>

          {patient ? <PatientLine patient={patient} now={now} /> : null}

          {facts.length > 0 ? (
            <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
              {facts.map(({ label, value, icon: Icon }) => (
                <Fragment key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="flex min-w-0 items-center gap-1.5">
                    {Icon ? (
                      <Icon
                        aria-hidden="true"
                        className="text-muted-foreground size-3.5 shrink-0"
                      />
                    ) : null}
                    <span className="truncate" title={value}>
                      {value}
                    </span>
                  </dd>
                </Fragment>
              ))}
            </dl>
          ) : null}
        </>
      )}
    </section>
  )
}

interface TimeText {
  /** "12 Dec 2026, 08:30 – 09:00 (30 min)" */
  full: string
  /** "08:30 – 09:00", for the dense row. */
  short: string
  /** ISO start for the `time` element; absent when the start is malformed. */
  iso?: string
}

/** Same calendar day in the display zone, so the end can read as a time of day. */
function sameDay(a: Date, b: Date, timeZone?: string): boolean {
  const day = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone,
  })
  return day.format(a) === day.format(b)
}

// Times come from records and may be malformed: show the raw value rather than "Invalid Date".
function appointmentTime(appointment: Appointment, timeZone?: string): TimeText {
  let start: Date
  try {
    start = toDate(appointment.start)
  } catch {
    const raw = String(appointment.start)
    return { full: raw, short: raw }
  }
  const iso = start.toISOString()
  const startFull = formatDateTime(start, 'en-GB', timeZone)
  const startShort = formatTime(start, 'en-GB', timeZone)
  let end: Date | undefined
  try {
    end = appointment.end === undefined ? undefined : toDate(appointment.end)
  } catch {
    end = undefined
  }
  if (!end) return { full: startFull, short: startShort, iso }
  const endText = sameDay(start, end, timeZone)
    ? formatTime(end, 'en-GB', timeZone)
    : formatDateTime(end, 'en-GB', timeZone)
  return {
    full: `${startFull} – ${endText} (${formatDuration(start, end)})`,
    short: `${startShort} – ${endText}`,
    iso,
  }
}

interface FactSpec {
  label: string
  value: string
  icon?: typeof Video
}

function appointmentFacts(appointment: Appointment): FactSpec[] {
  const facts: FactSpec[] = []
  if (appointment.type) facts.push({ label: 'Type', value: appointment.type })
  if (appointment.modality)
    facts.push({
      label: 'Modality',
      value: appointmentModalityLabel[appointment.modality],
      icon: appointmentModalityIcon[appointment.modality],
    })
  if (appointment.location)
    facts.push({ label: 'Location', value: appointment.location, icon: MapPin })
  if (appointment.provider)
    facts.push({
      label: 'Provider',
      value: appointment.provider.role
        ? `${appointment.provider.name}, ${appointment.provider.role}`
        : appointment.provider.name,
    })
  if (appointment.reason) facts.push({ label: 'Reason', value: appointment.reason })
  if (appointment.note) facts.push({ label: 'Note', value: appointment.note })
  return facts
}

function PatientLine({ patient, now }: { patient: AppointmentPatient; now?: Date }) {
  let age: string | undefined
  try {
    age = formatAge(patient.dateOfBirth, now)
  } catch {
    age = undefined
  }
  const details = [patient.mrn, age, patient.sex ? appointmentSexLabel[patient.sex] : undefined]
    .filter(Boolean)
    .join(' · ')

  return (
    <div data-slot="appointment-patient" className="flex items-center gap-3">
      <Avatar className="shrink-0">
        <AvatarImage src={patient.photoUrl} alt="" />
        <AvatarFallback className="text-xs">{initials(patient.name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="truncate font-medium" title={patient.name}>
            {patient.name}
          </span>
          {patient.triageLevel ? <TriageBadge level={patient.triageLevel} dense /> : null}
        </div>
        <p className="text-muted-foreground text-xs">{details}</p>
      </div>
    </div>
  )
}
