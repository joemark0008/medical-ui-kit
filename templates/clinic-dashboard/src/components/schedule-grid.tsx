import { Fragment, useId, type ComponentProps, type CSSProperties } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Hospital, Phone, Video } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import {
  appointmentModalityLabel,
  appointmentStatusLabel,
  dayKey,
  formatTime,
  localClock,
  minutesSinceMidnight,
  toDate,
  type Appointment,
  type AppointmentModality,
  type AppointmentStatus,
  type DateInput,
  type ScheduleResource,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Status and modality words live in `@/lib/medkit`; the tones, the icons and the
 * fallback column names are here so a clinic can change them after `shadcn add`.
 */
export type ScheduleBlockTone = 'neutral' | 'active' | 'muted'

/**
 * Tone per status, always shown with the word. `active` = the visit is happening, `muted` = the
 * slot did not happen (cancelled, no-show). The grid never infers "late" from the clock.
 */
export const scheduleStatusTone: Record<AppointmentStatus, ScheduleBlockTone> = {
  scheduled: 'neutral',
  confirmed: 'neutral',
  'checked-in': 'active',
  'in-progress': 'active',
  completed: 'neutral',
  cancelled: 'muted',
  'no-show': 'muted',
}

/** Column names when `resources` is omitted and appointments carry no provider. */
export const scheduleFallbackColumn = { single: 'Schedule', unassigned: 'Unassigned' }

/** Accessible name fallback for a block with neither patient nor type. */
export const defaultScheduleBlockLabel = 'Appointment'

const modalityIcon: Record<AppointmentModality, typeof Video> = {
  'in-person': Hospital,
  video: Video,
  phone: Phone,
}

const toneClass: Record<ScheduleBlockTone, string> = {
  neutral: 'border-l-primary bg-primary/10 text-foreground',
  active: 'border-l-medkit-normal bg-medkit-normal-soft text-medkit-normal',
  muted: 'border-l-muted-foreground/40 bg-muted text-muted-foreground',
}

/**
 * Looks of the grid. A variant changes the frame and the hour bands only: columns, blocks,
 * words and behaviour are the same in every one. To add a look, add a key here.
 */
export const scheduleGridVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for a page that is the schedule. */
      plain: '',
      /** Framed, with alternate hours tinted so a long day stays readable. */
      striped: 'bg-card text-card-foreground rounded-xl border shadow-sm',
    },
    /** Shorter rows, 15-minute slots by default and one-line blocks: for many columns. */
    dense: {
      true: 'gap-2 p-3 text-xs',
      false: 'gap-3 p-4 text-sm',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ScheduleGridVariant = NonNullable<VariantProps<typeof scheduleGridVariants>['variant']>

// ---------------------------------------------------------------------------------------------
// Slot and lane maths. Pure and exported so a consumer can test their own layouts.

/** "08:30" → 510. Malformed clocks throw like the other medkit helpers. */
export function parseClock(clock: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(clock.trim())
  if (!match) throw new RangeError(`Invalid clock: ${clock}`)
  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (hours > 24 || minutes > 59) throw new RangeError(`Invalid clock: ${clock}`)
  return hours * 60 + minutes
}

/** 510 → "08:30". */
export function clockOf(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24
  const m = minutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

/**
 * ISO instant of a wall-clock time (`minutes` since midnight) on a `YYYY-MM-DD` day in a zone
 * (the viewer's when omitted). Resolved through `localClock`, so daylight-saving shifts land
 * on the right instant.
 */
export function slotInstant(day: string, minutes: number, timeZone?: string): string {
  const [y, m, d] = day.split('-').map(Number)
  const wanted = Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1) + minutes * 60000
  let guess = wanted
  for (let i = 0; i < 2; i += 1) {
    const local = localClock(new Date(guess), timeZone)
    const [ly, lm, ld] = local.date.split('-').map(Number)
    const got = Date.UTC(ly ?? 1970, (lm ?? 1) - 1, ld ?? 1) + local.minutes * 60000
    if (got === wanted) break
    guess += wanted - got
  }
  return new Date(guess).toISOString()
}

export interface ScheduleBlock {
  appointment: Appointment
  /** Minutes since midnight in the grid's zone, clamped to the day window. */
  startMinutes: number
  endMinutes: number
  /** 1-based grid rows (row 1 is the column header). */
  rowStart: number
  rowEnd: number
  /** Lane within its overlap cluster, and the cluster's lane count. */
  lane: number
  lanes: number
}

export interface LayoutOptions {
  /** Minutes since midnight. */
  dayStart: number
  dayEnd: number
  slotMinutes: number
  timeZone?: string
}

/**
 * Places the appointments of one column: grid rows from the slot size, lanes so that blocks
 * that overlap in time share the column width. An appointment without an end takes one slot.
 * Appointments outside the day window are dropped; partly outside ones are clamped.
 */
export function layoutBlocks(
  appointments: readonly Appointment[],
  { dayStart, dayEnd, slotMinutes, timeZone }: LayoutOptions,
): ScheduleBlock[] {
  const timed: { appointment: Appointment; start: number; end: number }[] = []
  for (const appointment of appointments) {
    let start: number
    try {
      start = minutesSinceMidnight(appointment.start, timeZone)
    } catch {
      continue
    }
    let end = start + slotMinutes
    if (appointment.end !== undefined) {
      try {
        const startDate = toDate(appointment.start)
        const span = Math.round((toDate(appointment.end).getTime() - startDate.getTime()) / 60000)
        if (span > 0) end = start + span
      } catch {
        // keep the one-slot default
      }
    }
    const s = Math.max(start, dayStart)
    const e = Math.min(end, dayEnd)
    if (e <= s) continue
    timed.push({ appointment, start: s, end: e })
  }
  timed.sort((a, b) => a.start - b.start || a.end - b.end)

  // Greedy lanes within clusters of overlapping blocks.
  const blocks: ScheduleBlock[] = []
  let cluster: ScheduleBlock[] = []
  let laneEnds: number[] = []
  let clusterEnd = -1
  const closeCluster = () => {
    for (const block of cluster) block.lanes = laneEnds.length
    cluster = []
    laneEnds = []
  }
  for (const item of timed) {
    if (item.start >= clusterEnd) closeCluster()
    let lane = laneEnds.findIndex((end) => end <= item.start)
    if (lane === -1) {
      lane = laneEnds.length
      laneEnds.push(item.end)
    } else {
      laneEnds[lane] = item.end
    }
    clusterEnd = Math.max(clusterEnd, item.end)
    const block: ScheduleBlock = {
      appointment: item.appointment,
      startMinutes: item.start,
      endMinutes: item.end,
      rowStart: Math.floor((item.start - dayStart) / slotMinutes) + 2,
      rowEnd: Math.max(
        Math.floor((item.start - dayStart) / slotMinutes) + 3,
        Math.ceil((item.end - dayStart) / slotMinutes) + 2,
      ),
      lane,
      lanes: 1,
    }
    cluster.push(block)
    blocks.push(block)
  }
  closeCluster()
  return blocks
}

// ---------------------------------------------------------------------------------------------

export interface ScheduleGridProps
  extends
    Omit<ComponentProps<'section'>, 'onSelect' | 'title'>,
    VariantProps<typeof scheduleGridVariants> {
  appointments: readonly Appointment[]
  /**
   * The columns. When omitted, one column per distinct provider name (plus "Unassigned" when
   * some appointments have none), or a single "Schedule" column when no appointment has one.
   */
  resources?: readonly ScheduleResource[]
  /** The day shown; appointments on other days are left out. */
  date: DateInput
  /** IANA zone the day and the times are read in. Defaults to the viewer's. */
  timeZone?: string
  /** Heading above the grid. */
  title?: string
  /** First and last hour shown, as "HH:MM". */
  dayStart?: string
  dayEnd?: string
  /** Minutes per grid row; 30, or 15 when dense. */
  slotMinutes?: number
  /** A "Now" line is drawn when `now` falls on the shown day within the hours. */
  now?: Date
  /** Makes every block a button (click, Enter, Space). */
  onSelect?: (appointment: Appointment) => void
  /** Makes every free slot a button named "Book <resource> at <time>"; `start` is an ISO instant. */
  onSlotSelect?: (resource: ScheduleResource, start: string) => void
  /**
   * Column id for an appointment. By default the provider's name is matched against a
   * resource's id or name; appointments that match no column are left out.
   */
  resourceOf?: (appointment: Appointment) => string | undefined
  /** Show placeholder shapes instead of the schedule. */
  loading?: boolean
  /** Replaces "No appointments on <date>". */
  emptyMessage?: string
}

/** Columns when `resources` is omitted: one per provider name, plus "Unassigned", or "Schedule". */
export function deriveResources(appointments: readonly Appointment[]): ScheduleResource[] {
  const byName = new Map<string, ScheduleResource>()
  let unassigned = false
  for (const appointment of appointments) {
    const name = appointment.provider?.name
    if (!name) {
      unassigned = true
      continue
    }
    if (!byName.has(name)) byName.set(name, { id: name, name, kind: appointment.provider?.role })
  }
  if (byName.size === 0)
    return [{ id: scheduleFallbackColumn.single, name: scheduleFallbackColumn.single }]
  const resources = [...byName.values()]
  if (unassigned)
    resources.push({
      id: scheduleFallbackColumn.unassigned,
      name: scheduleFallbackColumn.unassigned,
    })
  return resources
}

/** "Sat, 12 Dec 2026" for a `YYYY-MM-DD` day. */
export function dayLabel(day: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${day}T00:00:00Z`))
}

export function ScheduleGrid({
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
  variant,
  dense,
  className,
  ...props
}: ScheduleGridProps) {
  const titleId = useId()
  const dateId = useId()
  const look: ScheduleGridVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(scheduleGridVariants({ variant: look, dense: isDense }), className)

  if (loading) {
    return (
      <section
        data-slot="schedule-grid"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading schedule"
        className={rootClass}
        {...props}
      >
        <Skeleton className="h-5 w-40" />
        <div className="grid grid-cols-[3rem_repeat(3,minmax(0,1fr))] gap-2">
          {Array.from({ length: 16 }, (_, i) => (
            <Skeleton key={i} className={i % 4 === 0 ? 'h-10 w-8' : 'h-10'} />
          ))}
        </div>
      </section>
    )
  }

  const day = dayKey(date, timeZone)
  const slot = slotMinutes ?? (isDense ? 15 : 30)
  const startMin = parseClock(dayStart)
  const endMin = Math.max(parseClock(dayEnd), startMin + slot)
  const rowCount = Math.ceil((endMin - startMin) / slot)
  const rowsPerHour = Math.max(1, Math.round(60 / slot))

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
  const blocksByColumn = new Map(
    columns.map((column) => [column.id, layoutBlocks(perColumn.get(column.id) ?? [], layout)]),
  )

  const nowMin = now && dayKey(now, timeZone) === day ? minutesSinceMidnight(now, timeZone) : -1
  const showNow = now !== undefined && nowMin >= startMin && nowMin < endMin
  const nowText = showNow ? formatTime(now, 'en-GB', timeZone) : ''
  const nowIso = showNow ? now.toISOString() : undefined
  const nowRow = Math.floor((nowMin - startMin) / slot) + 2
  const nowOffset = (((nowMin - startMin) % slot) / slot) * 100

  const rowHeight = isDense ? '1.5rem' : '2.75rem'
  const gridStyle: CSSProperties = {
    gridTemplateColumns: `max-content repeat(${columns.length}, minmax(${isDense ? 8 : 11}rem, 1fr))`,
    gridTemplateRows: `auto repeat(${rowCount}, ${rowHeight})`,
  }
  const hours: number[] = []
  for (let m = startMin; m < endMin; m += 60) hours.push(m)

  const empty = today.length === 0
  const showGrid = !empty || Boolean(onSlotSelect)

  return (
    <section
      aria-labelledby={`${titleId} ${dateId}`}
      data-slot="schedule-grid"
      data-variant={look}
      data-dense={isDense || undefined}
      className={rootClass}
      {...props}
    >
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

      {showGrid ? (
        <div data-slot="schedule-scroll" className="min-w-0 overflow-x-auto">
          <div data-slot="schedule-table" className="grid min-w-max gap-x-px" style={gridStyle}>
            {/* Column headers */}
            <div
              aria-hidden="true"
              className="bg-card border-b"
              style={{ gridColumn: 1, gridRow: 1 }}
            />
            {columns.map((column, index) => (
              <div
                key={column.id}
                data-slot="schedule-column-header"
                className={cn(
                  'flex min-w-0 flex-col justify-end border-b px-2',
                  isDense ? 'pb-1' : 'pb-2',
                )}
                style={{ gridColumn: index + 2, gridRow: 1 }}
              >
                <span className="truncate font-medium" title={column.name}>
                  {column.name}
                </span>
                {column.kind ? (
                  <span className="text-muted-foreground truncate text-xs">{column.kind}</span>
                ) : null}
              </div>
            ))}

            {/* Hour labels down the time column */}
            {hours.map((minute, hourIndex) => {
              const rowStart = Math.floor((minute - startMin) / slot) + 2
              const span = Math.min(rowsPerHour, rowCount + 2 - rowStart)
              return (
                <div
                  key={minute}
                  data-slot="schedule-hour"
                  className={cn(
                    'text-muted-foreground border-t pr-2 text-right text-xs tabular-nums',
                    look === 'striped' && hourIndex % 2 === 1 && 'bg-muted/40',
                  )}
                  style={{ gridColumn: 1, gridRow: `${rowStart} / span ${span}` }}
                >
                  {clockOf(minute)}
                </div>
              )
            })}

            {/* Slot cells per column, free ones bookable */}
            {columns.map((column, columnIndex) => {
              const blocks = blocksByColumn.get(column.id) ?? []
              return (
                <Fragment key={column.id}>
                  {Array.from({ length: rowCount }, (_, rowIndex) => {
                    const minute = startMin + rowIndex * slot
                    const row = rowIndex + 2
                    const hourIndex = Math.floor((minute - startMin) / 60)
                    const onHour = (minute - startMin) % 60 === 0
                    const taken = blocks.some((b) => b.rowStart <= row && b.rowEnd > row)
                    const cellClass = cn(
                      onHour ? 'border-t' : 'border-t border-dashed border-border/50',
                      look === 'striped' && hourIndex % 2 === 1 && 'bg-muted/40',
                    )
                    const style = { gridColumn: columnIndex + 2, gridRow: row }
                    if (onSlotSelect && !taken) {
                      return (
                        <button
                          key={row}
                          type="button"
                          data-slot="schedule-slot"
                          aria-label={`Book ${column.name} at ${clockOf(minute)}`}
                          className={cn(
                            cellClass,
                            'hover:bg-muted focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-inset',
                          )}
                          style={style}
                          onClick={() => onSlotSelect(column, slotInstant(day, minute, timeZone))}
                        />
                      )
                    }
                    return (
                      <div
                        key={row}
                        aria-hidden="true"
                        data-slot="schedule-slot"
                        className={cellClass}
                        style={style}
                      />
                    )
                  })}
                  {blocks.map((block, blockIndex) => (
                    <ScheduleBlockView
                      key={block.appointment.id ?? `${column.id}-${blockIndex}`}
                      block={block}
                      column={columnIndex + 2}
                      timeZone={timeZone}
                      dense={isDense}
                      onSelect={onSelect}
                    />
                  ))}
                </Fragment>
              )
            })}

            {showNow ? (
              <div
                data-slot="schedule-now"
                className="pointer-events-none relative z-20"
                style={{ gridColumn: `2 / span ${columns.length}`, gridRow: nowRow }}
              >
                <div
                  className="bg-medkit-abnormal absolute right-0 left-0 h-0.5"
                  style={{ top: `${nowOffset}%` }}
                >
                  <span className="bg-medkit-abnormal text-background absolute bottom-0.5 left-0 rounded-sm px-1 text-[10px] leading-4 font-semibold tabular-nums">
                    Now <time dateTime={nowIso}>{nowText}</time>
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  )
}

interface ScheduleBlockViewProps {
  block: ScheduleBlock
  column: number
  timeZone?: string
  dense: boolean
  onSelect?: (appointment: Appointment) => void
}

function ScheduleBlockView({ block, column, timeZone, dense, onSelect }: ScheduleBlockViewProps) {
  const { appointment } = block
  const status = appointment.status ?? 'scheduled'
  const tone = scheduleStatusTone[status]
  const statusWord = appointmentStatusLabel[status]
  const range = `${timeOf(appointment.start, timeZone, block.startMinutes)}–${
    appointment.end !== undefined
      ? timeOf(appointment.end, timeZone, block.endMinutes)
      : clockOf(block.endMinutes)
  }`
  const who = appointment.patient?.name || appointment.type || defaultScheduleBlockLabel
  const name = [
    appointment.patient?.name || defaultScheduleBlockLabel,
    appointment.type,
    range,
    statusWord,
  ]
    .filter(Boolean)
    .join(', ')
  /** A block one row tall has room for two lines, so the status joins the time line. */
  const oneRow = block.rowEnd - block.rowStart <= 1
  const Modality = appointment.modality ? modalityIcon[appointment.modality] : null
  const modalityWord = appointment.modality ? appointmentModalityLabel[appointment.modality] : ''
  const width = 100 / block.lanes
  const style: CSSProperties = {
    gridColumn: column,
    gridRow: `${block.rowStart} / ${block.rowEnd}`,
    width: `calc(${width}% - 2px)`,
    marginLeft: `calc(${width * block.lane}% + 1px)`,
  }
  const className = cn(
    'z-10 flex min-w-0 flex-col overflow-hidden rounded-md border-l-2 px-1.5 text-left leading-tight',
    dense ? 'py-0.5 text-[11px]' : 'py-1 text-xs',
    toneClass[tone],
    onSelect &&
      'hover:brightness-95 focus-visible:ring-ring/50 cursor-pointer transition-[filter] outline-none focus-visible:ring-[3px]',
  )
  const content = (
    <>
      <span className="flex items-center gap-1">
        <span className="truncate font-medium" title={who}>
          {who}
        </span>
        {Modality ? (
          <span className="ml-auto shrink-0 opacity-70">
            <Modality aria-hidden="true" className="size-3" />
            <span className="sr-only">{modalityWord}</span>
          </span>
        ) : null}
      </span>
      <span className={cn('truncate tabular-nums', !dense && 'opacity-80')}>
        {range}
        {appointment.type && appointment.patient?.name ? ` · ${appointment.type}` : ''}
        {oneRow ? ` · ${statusWord}` : ''}
      </span>
      {oneRow ? null : (
        <span className={cn('truncate', dense ? 'sr-only' : 'opacity-80')}>{statusWord}</span>
      )}
    </>
  )
  const shared = {
    'data-slot': 'schedule-block',
    'data-status': status,
    'data-tone': tone,
    'aria-label': name,
    title: name,
    className,
    style,
  }
  return onSelect ? (
    <button type="button" {...shared} onClick={() => onSelect(appointment)}>
      {content}
    </button>
  ) : (
    <div role="group" tabIndex={0} {...shared}>
      {content}
    </div>
  )
}

/** Clock of a timestamp in the zone, or the clamped grid minute when the value is malformed. */
export function timeOf(value: DateInput, timeZone: string | undefined, fallback: number): string {
  try {
    return formatTime(value, 'en-GB', timeZone)
  } catch {
    return clockOf(fallback)
  }
}
