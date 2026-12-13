import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CalendarX, Clock, DoorClosed, DoorOpen, Siren } from 'lucide-react'
import { Table, TableBody, TableCaption, TableCell, TableRow } from '@/components/ui/table'
import {
  formatClock,
  allDayLabel,
  formatHoursRanges,
  hoursOn,
  localClock,
  openState,
  weekdayLabel,
  weekdayShortLabel,
  weekdays,
  type OpeningHours as OpeningHoursRecord,
  type Weekday,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the site's voice or language.
 */
export const openingHoursLabel = {
  openNow: 'Open now',
  closed: 'Closed',
  closedToday: 'Closed today',
  closes: 'closes',
  opens: 'opens',
  today: 'today',
  todayMark: 'Today',
  emergency: 'Emergency',
  exceptions: 'Holiday and special hours',
} as const

/**
 * Looks of the block. A variant changes the frame only: the table, the words and the status
 * are the same in every one. To add a look, add a key here.
 */
export const openingHoursVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for a page section or a footer column. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
    },
    /** Short weekday names and tighter rows: for footers and side columns. */
    dense: {
      true: 'gap-2 p-3 text-sm',
      false: 'gap-4 p-4',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type OpeningHoursVariant = NonNullable<VariantProps<typeof openingHoursVariants>['variant']>

export interface OpeningHoursStatusProps extends ComponentProps<'p'> {
  hours: OpeningHoursRecord
  /** Reference time; defaults to now. Pass a fixed date in tests and snapshots. */
  now?: Date
  dense?: boolean
  locale?: string
}

/**
 * The status line alone: "Open now · closes 17:00", "Closed · opens Monday 08:00" or the
 * exception in force today. Open is in the normal tone and closed is muted; both carry words.
 */
export function OpeningHoursStatus({
  hours,
  now,
  dense = false,
  locale,
  className,
  ...props
}: OpeningHoursStatusProps) {
  const state = openState(hours, now ?? new Date())
  const Icon = state.open ? DoorOpen : state.exception ? CalendarX : DoorClosed
  let detail: string | undefined
  if (state.open && state.allDay) {
    detail = allDayLabel.toLowerCase()
  } else if (state.open && state.closes) {
    detail = `${openingHoursLabel.closes} ${formatClock(state.closes, locale)}`
  } else if (!state.open && state.opens) {
    const when = state.opensToday
      ? openingHoursLabel.today
      : state.opensDay !== undefined
        ? weekdayLabel[state.opensDay]
        : ''
    detail = `${openingHoursLabel.opens} ${when ? `${when} ` : ''}${formatClock(state.opens, locale)}`
  }
  const head = state.open
    ? openingHoursLabel.openNow
    : state.exception
      ? `${openingHoursLabel.closedToday}: ${state.exception.label}`
      : openingHoursLabel.closed
  return (
    <p
      data-slot="opening-hours-status"
      data-open={state.open || undefined}
      className={cn(
        'flex items-center gap-2 font-medium',
        state.open ? 'text-medkit-normal' : 'text-muted-foreground',
        dense ? 'text-sm' : 'text-base',
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" className={cn('shrink-0', dense ? 'size-4' : 'size-5')} />
      <span>
        {head}
        {detail ? <span className="font-normal"> · {detail}</span> : null}
      </span>
    </p>
  )
}

export interface OpeningHoursProps
  extends Omit<ComponentProps<'section'>, 'title'>, VariantProps<typeof openingHoursVariants> {
  hours: OpeningHoursRecord
  /** Reference time for "today" and the status; defaults to now. Fix it in tests. */
  now?: Date
  /** Heading of the block. */
  title?: ReactNode
  /** Show the open/closed line above the table. */
  showStatus?: boolean
  /** List the exceptions on or after today ("Christmas Day, 25 Dec: Closed"). */
  showExceptions?: boolean
  /** First row of the table. */
  weekStart?: 'monday' | 'sunday'
  locale?: string
  /** Word for a day with no hours. */
  closedLabel?: string
}

/** "25 Dec" from `YYYY-MM-DD`. */
export function formatExceptionDate(date: string, locale = 'en-GB'): string {
  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return date
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(parsed)
}

/**
 * Weekly opening hours as a table with today's row marked, an open-now line, upcoming special
 * hours and the emergency line. Times are shown as the record gives them, in the site's zone.
 */
export function OpeningHoursCard({
  hours,
  now,
  title = 'Opening hours',
  showStatus = true,
  showExceptions = true,
  weekStart = 'monday',
  locale,
  closedLabel = openingHoursLabel.closed,
  variant,
  dense,
  className,
  ...props
}: OpeningHoursProps) {
  const look: OpeningHoursVariant = variant ?? 'default'
  const isDense = dense ?? false
  const reference = now ?? new Date()
  const clock = localClock(reference, hours.timeZone)
  const order: readonly Weekday[] = weekStart === 'sunday' ? [0, 1, 2, 3, 4, 5, 6] : weekdays
  const upcoming = (hours.exceptions ?? [])
    .filter((entry) => entry.date >= clock.date)
    .sort((a, b) => a.date.localeCompare(b.date))

  return (
    <section
      data-slot="opening-hours"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-label={typeof title === 'string' ? title : undefined}
      className={cn(openingHoursVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h3 className={cn('leading-tight font-semibold', isDense ? 'text-base' : 'text-lg')}>
          {title}
        </h3>
        {showStatus ? (
          <OpeningHoursStatus hours={hours} now={reference} dense={isDense} locale={locale} />
        ) : null}
      </div>

      <Table className={cn(isDense && 'text-sm')}>
        <TableCaption className="sr-only">Hours by weekday</TableCaption>
        <TableBody>
          {order.map((day) => {
            const isToday = day === clock.day
            const regular = hours.regular.find((entry) => entry.day === day)
            const todayHours = isToday ? hoursOn(hours, clock.date, day) : undefined
            const ranges = todayHours?.exception ? todayHours.ranges : (regular?.ranges ?? [])
            return (
              <TableRow
                key={day}
                aria-current={isToday ? 'date' : undefined}
                className={cn(isToday && 'bg-muted/50 font-medium')}
              >
                <TableCell className={cn('whitespace-nowrap', isDense ? 'py-1' : 'py-2')}>
                  <span className="flex flex-wrap items-center gap-x-2">
                    {isDense ? (
                      <abbr title={weekdayLabel[day]} className="no-underline">
                        {weekdayShortLabel[day]}
                      </abbr>
                    ) : (
                      weekdayLabel[day]
                    )}
                    {isToday ? (
                      <span className="text-muted-foreground text-xs font-normal">
                        {openingHoursLabel.todayMark}
                      </span>
                    ) : null}
                  </span>
                </TableCell>
                <TableCell className={cn('text-right', isDense ? 'py-1' : 'py-2')}>
                  <span className={cn(ranges.length === 0 && 'text-muted-foreground')}>
                    {formatHoursRanges(ranges, locale, closedLabel)}
                  </span>
                  {todayHours?.exception ? (
                    <span className="text-muted-foreground block text-xs">
                      {todayHours.exception.label}
                    </span>
                  ) : regular?.note ? (
                    <span className="text-muted-foreground block text-xs">{regular.note}</span>
                  ) : null}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>

      {showExceptions && upcoming.length > 0 ? (
        <div className="flex flex-col gap-1">
          <h4 className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {openingHoursLabel.exceptions}
          </h4>
          <ul className={cn('flex flex-col gap-0.5', isDense ? 'text-xs' : 'text-sm')}>
            {upcoming.map((entry) => (
              <li key={entry.date} className="flex flex-wrap justify-between gap-x-3">
                <span>
                  {entry.label}, {formatExceptionDate(entry.date, locale)}
                </span>
                <span className={cn(entry.ranges.length === 0 && 'text-muted-foreground')}>
                  {formatHoursRanges(entry.ranges, locale, closedLabel)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {hours.emergency ? (
        <p className={cn('flex items-start gap-2', isDense ? 'text-xs' : 'text-sm')}>
          <Siren aria-hidden="true" className="text-medkit-critical mt-0.5 size-4 shrink-0" />
          <span>
            <span className="sr-only">{openingHoursLabel.emergency}: </span>
            {hours.emergency}
          </span>
        </p>
      ) : null}

      {hours.note ? (
        <p
          className={cn(
            'text-muted-foreground flex items-start gap-2',
            isDense ? 'text-xs' : 'text-sm',
          )}
        >
          <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{hours.note}</span>
        </p>
      ) : null}
    </section>
  )
}
