import { Fragment, useId, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Hospital, Phone, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  clockOf,
  dayLabel,
  defaultScheduleBlockLabel,
  deriveResources,
  layoutBlocks,
  parseClock,
  scheduleFallbackColumn,
  scheduleStatusTone,
  slotInstant,
  timeOf,
  type ScheduleBlock,
  type ScheduleBlockTone,
  type ScheduleGridProps,
} from '@/components/schedule-grid'
import {
  appointmentModalityLabel,
  appointmentStatusLabel,
  dayKey,
  formatTime,
  minutesSinceMidnight,
  type Appointment,
  type AppointmentModality,
  type ScheduleResource,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Schedule Grid, agenda design: the same appointments, resources and props as `schedule-grid`,
 * as a list instead of a time grid. Appointments are grouped by time slot (or by column with
 * `groupBy="resource"`), one ruled row each: time range, patient and visit type, column and
 * modality, and the status in words. Rows stack on a narrow container, so it reads on a phone.
 */

/**
 * Looks of the agenda. A variant changes the frame and the row bands only: groups, rows, words
 * and behaviour are the same in every one. The same keys as `scheduleGridVariants`, so the two
 * designs swap freely. To add a look, add a key here.
 */
export const scheduleGridAgendaVariants = cva('@container/agenda flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for a page that is the agenda. */
      plain: '',
      /** Framed, with alternate rows tinted so a long list stays readable. */
      striped: 'bg-card text-card-foreground rounded-xl border shadow-sm',
    },
    /** Tighter rows; the visit type joins the patient line. Content is identical. */
    dense: {
      true: 'gap-2 p-3 text-xs',
      false: 'gap-3 p-4 text-sm',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ScheduleGridAgendaVariant = NonNullable<
  VariantProps<typeof scheduleGridAgendaVariants>['variant']
>

export type ScheduleGridAgendaGroupBy = 'time' | 'resource'

const modalityIcon: Record<AppointmentModality, typeof Video> = {
  'in-person': Hospital,
  video: Video,
  phone: Phone,
}

const toneRow: Record<ScheduleBlockTone, string> = {
  neutral: 'border-l-primary',
  active: 'border-l-medkit-normal',
  muted: 'border-l-muted-foreground/40 text-muted-foreground',
}

const toneStatus: Record<ScheduleBlockTone, string> = {
  neutral: 'border-border text-foreground',
  active: 'border-transparent bg-medkit-normal-soft text-medkit-normal',
  muted: 'border-transparent bg-muted text-muted-foreground',
}

export interface ScheduleGridAgendaProps
  extends
    Omit<ScheduleGridProps, 'variant' | 'dense'>,
    VariantProps<typeof scheduleGridAgendaVariants> {
  /** Group rows by time slot (default) or by column (clinician, room, device). */
  groupBy?: ScheduleGridAgendaGroupBy
}

interface AgendaRow {
  block: ScheduleBlock
  column: ScheduleResource
}

interface AgendaGroup {
  key: string
  heading: ReactNode
  rows: AgendaRow[]
  /** Free slots in this group, bookable when `onSlotSelect` is set. */
  free: { column: ScheduleResource; minute: number }[]
}

export function ScheduleGridAgenda({
  appointments,
  resources,
  date,
  timeZone,
  title = 'Schedule',
  dayStart = '08:00',
  dayEnd = '18:00',
  slotMinutes,
  now,
  onSelect,
  onSlotSelect,
  resourceOf,
  loading = false,
  emptyMessage,
  groupBy = 'time',
  variant,
  dense,
  className,
  ...props
}: ScheduleGridAgendaProps) {
  const titleId = useId()
  const dateId = useId()
  const look: ScheduleGridAgendaVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(scheduleGridAgendaVariants({ variant: look, dense: isDense }), className)
  const root = {
    'data-slot': 'schedule-grid-agenda',
    'data-variant': look,
    'data-dense': isDense || undefined,
    'data-group-by': groupBy,
    className: rootClass,
  }

  if (loading) {
    return (
      <section aria-busy="true" aria-label="Loading schedule" {...root} {...props}>
        <Skeleton className="h-5 w-40" />
        {Array.from({ length: 2 }, (_, g) => (
          <div key={g} className="flex flex-col gap-2">
            <Skeleton className="h-4 w-16" />
            {Array.from({ length: 3 }, (_, r) => (
              <Skeleton key={r} className={isDense ? 'h-8' : 'h-12'} />
            ))}
          </div>
        ))}
      </section>
    )
  }

  const day = dayKey(date, timeZone)
  const slot = slotMinutes ?? 60
  const startMin = parseClock(dayStart)
  const endMin = Math.max(parseClock(dayEnd), startMin + slot)

  const today = appointments.filter((appointment) => {
    try {
      return dayKey(appointment.start, timeZone) === day
    } catch {
      return false
    }
  })
  const columns = resources ?? deriveResources(today)
  const columnOf = (appointment: Appointment): ScheduleResource | undefined => {
    const wanted = resourceOf ? resourceOf(appointment) : appointment.provider?.name
    if (wanted !== undefined) {
      return columns.find((r) => r.id === wanted) ?? columns.find((r) => r.name === wanted)
    }
    if (resources) return undefined
    return columns.length === 1
      ? columns[0]
      : columns.find((r) => r.id === scheduleFallbackColumn.unassigned)
  }
  const perColumn = new Map<string, Appointment[]>()
  for (const appointment of today) {
    const column = columnOf(appointment)
    if (!column) continue
    const list = perColumn.get(column.id) ?? []
    list.push(appointment)
    perColumn.set(column.id, list)
  }
  const layout = { dayStart: startMin, dayEnd: endMin, slotMinutes: slot, timeZone }
  const rowsByColumn = new Map(
    columns.map((column) => [
      column.id,
      layoutBlocks(perColumn.get(column.id) ?? [], layout).map((block) => ({ block, column })),
    ]),
  )
  const slots: number[] = []
  for (let m = startMin; m < endMin; m += slot) slots.push(m)
  const isFree = (column: ScheduleResource, minute: number) =>
    !(rowsByColumn.get(column.id) ?? []).some(
      ({ block }) => block.startMinutes < minute + slot && block.endMinutes > minute,
    )
  const byStart = (a: AgendaRow, b: AgendaRow) =>
    a.block.startMinutes - b.block.startMinutes ||
    columns.indexOf(a.column) - columns.indexOf(b.column)

  const groups: AgendaGroup[] = []
  if (groupBy === 'resource') {
    for (const column of columns) {
      const rows = rowsByColumn.get(column.id) ?? []
      if (rows.length === 0 && !onSlotSelect) continue
      groups.push({
        key: column.id,
        heading: (
          <>
            <span className="min-w-0 font-semibold [overflow-wrap:anywhere]">{column.name}</span>
            {column.kind ? (
              <span className="text-muted-foreground text-xs">{column.kind}</span>
            ) : null}
          </>
        ),
        rows: [...rows].sort(byStart),
        free: onSlotSelect
          ? slots.filter((m) => isFree(column, m)).map((minute) => ({ column, minute }))
          : [],
      })
    }
  } else {
    const all = columns.flatMap((column) => rowsByColumn.get(column.id) ?? []).sort(byStart)
    for (const minute of slots) {
      const rows = all.filter(
        ({ block }) => block.startMinutes >= minute && block.startMinutes < minute + slot,
      )
      if (rows.length === 0 && !onSlotSelect) continue
      const label = `${clockOf(minute)}–${clockOf(Math.min(minute + slot, endMin))}`
      groups.push({
        key: String(minute),
        heading: <span className="font-semibold tabular-nums">{label}</span>,
        rows,
        free: onSlotSelect
          ? columns.filter((column) => isFree(column, minute)).map((column) => ({ column, minute }))
          : [],
      })
    }
  }

  const nowMin = now && dayKey(now, timeZone) === day ? minutesSinceMidnight(now, timeZone) : -1
  const showNow = now !== undefined && nowMin >= startMin && nowMin < endMin
  const nowMarker = showNow ? (
    <li
      data-slot="schedule-now"
      className="text-medkit-abnormal flex items-center gap-2 py-0.5 text-xs font-semibold"
    >
      <span className="tabular-nums">
        Now <time dateTime={now.toISOString()}>{formatTime(now, 'en-GB', timeZone)}</time>
      </span>
      <span aria-hidden="true" className="bg-medkit-abnormal h-0.5 flex-1 rounded-full" />
    </li>
  ) : null
  /** Time view: one marker before the first row that starts after now. Column view: one per list. */
  const firstAfterNow = (rows: AgendaRow[]) => rows.find(({ block }) => block.startMinutes > nowMin)
  const globalAfter =
    groupBy === 'time' && showNow ? firstAfterNow(groups.flatMap((g) => g.rows)) : undefined
  const lastGroupWithRows = [...groups].reverse().find((g) => g.rows.length > 0)

  const empty = today.length === 0
  let stripe = 0

  return (
    <section aria-labelledby={`${titleId} ${dateId}`} {...root} {...props}>
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 id={titleId} className={cn('leading-tight font-semibold', !isDense && 'text-base')}>
          {title}
        </h3>
        <p id={dateId} className="text-muted-foreground">
          <time dateTime={day}>{dayLabel(day)}</time>
        </p>
      </header>

      {empty ? (
        <p data-slot="schedule-empty" className="text-muted-foreground">
          {emptyMessage ?? `No appointments on ${dayLabel(day)}`}
        </p>
      ) : null}

      {groups.map((group) => {
        const headingId = `${titleId}-${group.key}`
        const after =
          groupBy === 'time'
            ? globalAfter && group.rows.includes(globalAfter)
              ? globalAfter
              : undefined
            : showNow
              ? firstAfterNow(group.rows)
              : undefined
        const nowAtEnd =
          showNow &&
          group.rows.length > 0 &&
          (groupBy === 'time' ? !globalAfter && group === lastGroupWithRows : !after)
        return (
          <div key={group.key} data-slot="schedule-agenda-group" className="flex flex-col gap-1">
            <h4
              id={headingId}
              className={cn(
                'flex flex-wrap items-baseline gap-x-2 border-b pb-1',
                !isDense && 'text-sm',
              )}
            >
              {group.heading}
            </h4>
            {group.rows.length > 0 ? (
              <ul aria-labelledby={headingId} className="flex flex-col gap-1">
                {group.rows.map((row, index) => {
                  const striped = look === 'striped' && stripe++ % 2 === 1
                  return (
                    <Fragment key={row.block.appointment.id ?? `${row.column.id}-${index}`}>
                      {row === after ? nowMarker : null}
                      <AgendaRowView
                        row={row}
                        timeZone={timeZone}
                        dense={isDense}
                        showColumn={groupBy === 'time'}
                        striped={striped}
                        onSelect={onSelect}
                      />
                    </Fragment>
                  )
                })}
                {nowAtEnd ? nowMarker : null}
              </ul>
            ) : null}
            {group.free.length > 0 && onSlotSelect ? (
              <div data-slot="schedule-agenda-free" className="flex flex-wrap items-center gap-1.5">
                <span className="text-muted-foreground text-xs">Free</span>
                {group.free.map(({ column, minute }) => (
                  <Button
                    key={`${column.id}-${minute}`}
                    type="button"
                    variant="outline"
                    size="xs"
                    data-slot="schedule-slot"
                    aria-label={`Book ${column.name} at ${clockOf(minute)}`}
                    onClick={() => onSlotSelect(column, slotInstant(day, minute, timeZone))}
                  >
                    {groupBy === 'time' ? column.name : clockOf(minute)}
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
        )
      })}
    </section>
  )
}

interface AgendaRowViewProps {
  row: AgendaRow
  timeZone?: string
  dense: boolean
  showColumn: boolean
  striped: boolean
  onSelect?: (appointment: Appointment) => void
}

function AgendaRowView({
  row,
  timeZone,
  dense,
  showColumn,
  striped,
  onSelect,
}: AgendaRowViewProps) {
  const { block, column } = row
  const { appointment } = block
  const status = appointment.status ?? 'scheduled'
  const tone = scheduleStatusTone[status]
  const statusWord = appointmentStatusLabel[status]
  const range = `${timeOf(appointment.start, timeZone, block.startMinutes)}–${
    appointment.end !== undefined
      ? timeOf(appointment.end, timeZone, block.endMinutes)
      : clockOf(block.endMinutes)
  }`
  const patient = appointment.patient?.name
  const who = patient || appointment.type || defaultScheduleBlockLabel
  const name = [patient || defaultScheduleBlockLabel, appointment.type, range, statusWord]
    .filter(Boolean)
    .join(', ')
  const Modality = appointment.modality ? modalityIcon[appointment.modality] : null
  const modalityWord = appointment.modality ? appointmentModalityLabel[appointment.modality] : ''
  const showWhere = showColumn || Modality

  const body = (
    <span
      className={cn(
        'grid w-full grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 text-left',
        '@xl/agenda:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,11rem)_7rem]',
        dense ? 'gap-y-0' : 'gap-y-0.5',
      )}
    >
      <span className="order-1 font-medium tabular-nums">{range}</span>
      <span className="order-2 justify-self-end @xl/agenda:order-4">
        <span
          data-slot="schedule-agenda-status"
          data-tone={tone}
          className={cn(
            'inline-flex items-center rounded-full border px-2 text-xs font-medium whitespace-nowrap',
            dense ? 'py-0' : 'py-0.5',
            toneStatus[tone],
          )}
        >
          {statusWord}
        </span>
      </span>
      <span
        className={cn(
          'order-3 col-span-2 flex min-w-0 @xl/agenda:order-2 @xl/agenda:col-span-1',
          dense ? 'flex-row flex-wrap gap-x-1.5' : 'flex-col',
        )}
      >
        <span className="font-medium [overflow-wrap:anywhere]">{who}</span>
        {appointment.type && patient ? (
          <span className="text-muted-foreground">
            {dense ? <span aria-hidden="true">· </span> : null}
            {appointment.type}
          </span>
        ) : null}
      </span>
      {showWhere ? (
        <span className="text-muted-foreground order-4 col-span-2 flex min-w-0 flex-wrap items-center gap-x-2 text-xs @xl/agenda:order-3 @xl/agenda:col-span-1">
          {showColumn ? <span className="[overflow-wrap:anywhere]">{column.name}</span> : null}
          {Modality ? (
            <span className="inline-flex items-center gap-1">
              <Modality aria-hidden="true" className="size-3" />
              {modalityWord}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  )

  const rowClass = cn(
    'flex w-full rounded-md border-l-2',
    dense ? 'px-2 py-1' : 'px-3 py-2',
    toneRow[tone],
    striped ? 'bg-muted/40' : 'bg-muted/0',
  )

  return (
    <li
      data-slot="schedule-agenda-row"
      data-status={status}
      data-tone={tone}
      className={onSelect ? 'flex' : rowClass}
    >
      {onSelect ? (
        <button
          type="button"
          aria-label={name}
          className={cn(
            rowClass,
            'hover:bg-muted focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px]',
          )}
          onClick={() => onSelect(appointment)}
        >
          {body}
        </button>
      ) : (
        body
      )}
    </li>
  )
}
