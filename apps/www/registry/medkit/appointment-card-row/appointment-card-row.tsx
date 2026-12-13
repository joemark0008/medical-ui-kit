import type { ComponentProps, KeyboardEvent, ReactNode, SyntheticEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { MapPin } from 'lucide-react'
import {
  appointmentModalityIcon,
  appointmentStatusTone,
  appointmentStatusToneClass,
  defaultAppointmentLabel,
} from '@/components/appointment-card'
import { TriageBadge } from '@/components/triage-badge'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  appointmentModalityLabel,
  appointmentStatusLabel,
  formatDateTime,
  formatDuration,
  formatTime,
  toDate,
  type Appointment,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Appointment Card, row design: the same `Appointment` record as `appointment-card`, as one
 * ticket-like row for dense worklists. A bold time column on the left (start, end, duration);
 * the patient, type, modality, location, provider and reason to the right on one line that
 * wraps on narrow containers; the status word and actions at the end.
 */

/**
 * Looks of the row. A variant changes the surface only; content, semantics and behaviour are
 * the same in every one. The root carries `data-variant` and `data-dense`. To add a look, add a
 * key here.
 */
export const appointmentCardRowVariants = cva(
  '@container/appt-row relative min-w-0 overflow-hidden text-sm',
  {
    variants: {
      variant: {
        /** A framed ticket on the card surface with a tinted time stub, the house default. */
        default: 'bg-card text-card-foreground rounded-lg border shadow-xs',
        /** No frame, a bottom rule only: rows stacked straight into a worklist. */
        plain: 'border-b',
        /** Border only, no surface fill or shadow. */
        outline: 'rounded-lg border',
      },
      /** Tighter padding, a smaller time and no reason or note. Same structure. */
      dense: { true: '', false: '' },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type AppointmentCardRowVariant = NonNullable<
  VariantProps<typeof appointmentCardRowVariants>['variant']
>

export interface AppointmentCardRowProps
  extends
    Omit<ComponentProps<'section'>, 'onSelect'>,
    VariantProps<typeof appointmentCardRowVariants> {
  appointment: Appointment
  /** Kept for parity with `appointment-card`; the row shows no age. */
  now?: Date
  /** IANA zone for the times. Defaults to the viewer's. */
  timeZone?: string
  /** Leave the patient out, for patient-facing screens where they are implicit. */
  hidePatient?: boolean
  /** Makes the whole row interactive (click, Enter, Space). */
  onSelect?: (appointment: Appointment) => void
  /** Rendered at the end of the row; clicks inside it do not select the row. */
  actions?: ReactNode
  /** Show placeholder shapes instead of the appointment. */
  loading?: boolean
}

/** The pieces of the time column. */
export interface AppointmentRowTime {
  /** "08:30", or the raw value when the start is malformed. */
  start: string
  /** "09:00", with the date when the end falls on another day. */
  end?: string
  /** "30 min" */
  duration?: string
  /** "12 Dec 2026, 08:30 – 09:00 (30 min)", the accessible name and tooltip. */
  full: string
  /** ISO start for the `time` element. */
  iso?: string
}

function sameDay(a: Date, b: Date, timeZone?: string): boolean {
  const day = new Intl.DateTimeFormat('en-CA', { dateStyle: 'short', timeZone })
  return day.format(a) === day.format(b)
}

/** Splits an appointment's times for the column. Malformed times show raw, never "Invalid Date". */
export function appointmentRowTime(
  appointment: Appointment,
  timeZone?: string,
): AppointmentRowTime {
  let start: Date
  try {
    start = toDate(appointment.start)
  } catch {
    const raw = String(appointment.start)
    return { start: raw, full: raw }
  }
  const iso = start.toISOString()
  const startFull = formatDateTime(start, 'en-GB', timeZone)
  const startTime = formatTime(start, 'en-GB', timeZone)
  let end: Date | undefined
  try {
    end = appointment.end === undefined ? undefined : toDate(appointment.end)
  } catch {
    end = undefined
  }
  if (!end) return { start: startTime, full: startFull, iso }
  const endText = sameDay(start, end, timeZone)
    ? formatTime(end, 'en-GB', timeZone)
    : formatDateTime(end, 'en-GB', timeZone)
  const duration = formatDuration(start, end)
  return {
    start: startTime,
    end: endText,
    duration,
    full: `${startFull} – ${endText} (${duration})`,
    iso,
  }
}

function stop(event: SyntheticEvent) {
  event.stopPropagation()
}

export function AppointmentCardRow({
  appointment,
  now: _now,
  timeZone,
  hidePatient = false,
  onSelect,
  actions,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: AppointmentCardRowProps) {
  const look: AppointmentCardRowVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(appointmentCardRowVariants({ variant: look, dense: isDense }), className)
  const stub = cn(
    'flex shrink-0 flex-col justify-center border-r tabular-nums',
    look === 'default' && 'bg-muted/50',
    isDense ? 'w-18 gap-0 px-2.5 py-1.5' : 'w-22 gap-0.5 px-3 py-2.5',
  )
  const body = cn(
    'flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1',
    isDense ? 'px-3 py-1.5' : 'px-4 py-2.5',
  )

  const actionsSlot = actions ? (
    <div
      data-slot="appointment-card-row-actions"
      className="flex shrink-0 items-center gap-1"
      onClick={stop}
      onKeyDown={stop}
    >
      {actions}
    </div>
  ) : null

  if (loading) {
    return (
      <section
        data-slot="appointment-card-row"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading appointment"
        className={rootClass}
        {...props}
      >
        <div className="flex items-stretch">
          <div className={stub}>
            <Skeleton className="h-5 w-12" />
            <Skeleton className="mt-1 h-3 w-10" />
          </div>
          <div className={body}>
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-48" />
            <Skeleton className="ml-auto h-5 w-20 rounded-4xl" />
            {actionsSlot}
          </div>
        </div>
      </section>
    )
  }

  const status = appointment.status ?? 'scheduled'
  const tone = appointmentStatusTone[status]
  const time = appointmentRowTime(appointment, timeZone)
  const patient = hidePatient ? undefined : appointment.patient
  const who = patient?.name || appointment.type || defaultAppointmentLabel
  const Modality = appointment.modality ? appointmentModalityIcon[appointment.modality] : null
  const provider = appointment.provider
    ? [appointment.provider.name, appointment.provider.role].filter(Boolean).join(', ')
    : undefined
  const interactive = Boolean(onSelect)

  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(appointment)
    }
  }

  const fact = (term: string, value: ReactNode, extra?: string) => (
    <div className={cn('flex min-w-0 items-center gap-1.5', extra)}>
      <dt className="sr-only">{term}</dt>
      <dd className="flex min-w-0 items-center gap-1.5">{value}</dd>
    </div>
  )

  return (
    <section
      data-slot="appointment-card-row"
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
      <div className="flex items-stretch">
        <div data-slot="appointment-card-row-time" className={stub} title={time.full}>
          <h3 className={cn('leading-tight font-bold', isDense ? 'text-base' : 'text-lg')}>
            <time dateTime={time.iso}>{time.start}</time>
          </h3>
          {time.end ? (
            <span className="text-muted-foreground text-xs leading-tight">
              <span aria-hidden="true">– </span>
              <span className="sr-only">until </span>
              <span>{time.end}</span>
            </span>
          ) : null}
          {time.duration ? (
            <span className="text-muted-foreground text-xs leading-tight">
              <span>{time.duration}</span>
            </span>
          ) : null}
        </div>

        <div className={body}>
          <dl className="flex min-w-0 flex-1 basis-56 flex-wrap items-center gap-x-3 gap-y-1">
            {patient
              ? fact(
                  'Patient',
                  <>
                    <span className="font-semibold [overflow-wrap:anywhere]">{patient.name}</span>
                    {patient.triageLevel ? <TriageBadge level={patient.triageLevel} dense /> : null}
                  </>,
                )
              : null}
            {appointment.type
              ? fact(
                  'Type',
                  <span className={cn(!patient && 'font-semibold')}>{appointment.type}</span>,
                )
              : null}
            {appointment.modality && Modality
              ? fact(
                  'Modality',
                  <>
                    <Modality aria-hidden="true" className="text-muted-foreground size-3.5" />
                    <span>{appointmentModalityLabel[appointment.modality]}</span>
                  </>,
                  'text-muted-foreground',
                )
              : null}
            {appointment.location
              ? fact(
                  'Location',
                  <>
                    <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                    <span>{appointment.location}</span>
                  </>,
                  'text-muted-foreground',
                )
              : null}
            {provider ? fact('Provider', <span>{provider}</span>, 'text-muted-foreground') : null}
            {!isDense && appointment.reason
              ? fact('Reason', <span>{appointment.reason}</span>, 'text-muted-foreground')
              : null}
            {!isDense && appointment.note
              ? fact(
                  'Note',
                  <span className="italic">{appointment.note}</span>,
                  'text-muted-foreground',
                )
              : null}
          </dl>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Badge
              variant="outline"
              data-slot="appointment-status"
              data-tone={tone}
              className={cn('shrink-0', appointmentStatusToneClass[tone])}
            >
              {appointmentStatusLabel[status]}
            </Badge>
            {actionsSlot}
          </div>
        </div>
      </div>
    </section>
  )
}
