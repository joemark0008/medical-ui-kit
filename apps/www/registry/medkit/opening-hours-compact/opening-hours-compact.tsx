import { cva, type VariantProps } from 'class-variance-authority'
import { CalendarClock, Clock, Siren } from 'lucide-react'
import {
  OpeningHoursStatus,
  formatExceptionDate,
  openingHoursLabel,
  type OpeningHoursProps,
} from '@/components/opening-hours'
import {
  allDayLabel,
  formatClock,
  formatHoursRanges,
  hoursOn,
  isAllDay,
  localClock,
  weekdayLabel,
  weekdays,
  type HoursRange,
  type Weekday,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Opening Hours, compact design: the same `OpeningHours` record and props as `opening-hours`,
 * for a sidebar, a footer or the top of a location page. Today's hours read large with the
 * open-now line under them; the week is a small seven-day strip (day initial, then the hours
 * or "Closed" in words); day notes, holiday and special hours, the emergency line and the note
 * sit below. The time-zone logic and vocabulary come from `opening-hours`, so both designs
 * always say the same thing. From a medium container up, today and the strip sit side by side.
 */

/**
 * Looks of the block. A variant changes the surface only; content, semantics and behaviour are
 * the same in every one. The root carries `data-variant` and `data-dense`. To add a look, add
 * a key here.
 */
export const openingHoursCompactVariants = cva('@container/hours flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
      /** A quiet muted band, for a footer column or inside another card. */
      muted: 'bg-muted/60 text-foreground rounded-xl',
    },
    /** Tighter spacing and smaller type. Content is identical. */
    dense: {
      true: 'gap-3 p-3 text-sm',
      false: 'gap-4 p-4',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type OpeningHoursCompactVariant = NonNullable<
  VariantProps<typeof openingHoursCompactVariants>['variant']
>

export interface OpeningHoursCompactProps
  extends
    Omit<OpeningHoursProps, 'variant' | 'dense'>,
    VariantProps<typeof openingHoursCompactVariants> {}

/** The strip's day letter ("M", "T"); the full name stays with screen readers. */
function dayInitial(day: Weekday): string {
  return weekdayLabel[day].charAt(0)
}

function StripHours({
  ranges,
  locale,
  closedLabel,
}: {
  ranges: HoursRange[]
  locale?: string
  closedLabel: string
}) {
  if (ranges.length === 0) return <span className="text-muted-foreground">{closedLabel}</span>
  return (
    <>
      {ranges.map((range, index) =>
        isAllDay(range) ? (
          <span key={index} className="block">
            {allDayLabel}
          </span>
        ) : (
          <span key={index} className="block tabular-nums">
            <span className="block">{formatClock(range.open, locale)}</span>
            <span className="block">{formatClock(range.close, locale)}</span>
          </span>
        ),
      )}
    </>
  )
}

export function OpeningHoursCompact({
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
}: OpeningHoursCompactProps) {
  const look: OpeningHoursCompactVariant = variant ?? 'default'
  const isDense = dense ?? false
  const reference = now ?? new Date()
  const clock = localClock(reference, hours.timeZone)
  const order: readonly Weekday[] = weekStart === 'sunday' ? [0, 1, 2, 3, 4, 5, 6] : weekdays
  const today = hoursOn(hours, clock.date, clock.day)
  const upcoming = showExceptions
    ? (hours.exceptions ?? [])
        .filter((entry) => entry.date >= clock.date)
        .sort((a, b) => a.date.localeCompare(b.date))
    : []
  const dayNotes = order
    .map((day) => hours.regular.find((entry) => entry.day === day))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry?.note))
  const small = isDense ? 'text-xs' : 'text-sm'

  return (
    <section
      data-slot="opening-hours-compact"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-label={typeof title === 'string' ? title : undefined}
      className={cn(openingHoursCompactVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <h3 className={cn('leading-tight font-semibold', isDense ? 'text-sm' : 'text-base')}>
        {title}
      </h3>

      <div
        className={cn(
          'flex flex-col @lg/hours:flex-row @lg/hours:items-start',
          isDense ? 'gap-3' : 'gap-4',
        )}
      >
        <div
          data-slot="opening-hours-compact-today"
          className="flex min-w-0 flex-col gap-1 @lg/hours:w-56 @lg/hours:shrink-0"
        >
          <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {openingHoursLabel.todayMark} · {weekdayLabel[clock.day]}
          </p>
          <p
            className={cn(
              'leading-tight font-semibold tabular-nums',
              isDense ? 'text-xl' : 'text-2xl',
              today.ranges.length === 0 && 'text-muted-foreground',
            )}
          >
            {formatHoursRanges(today.ranges, locale, closedLabel)}
          </p>
          {today.exception ? (
            <p className="text-muted-foreground text-xs">{today.exception.label}</p>
          ) : today.note ? (
            <p className="text-muted-foreground text-xs">{today.note}</p>
          ) : null}
          {showStatus ? (
            <OpeningHoursStatus hours={hours} now={reference} dense locale={locale} />
          ) : null}
        </div>

        <ul
          aria-label="Hours by weekday"
          className="grid min-w-0 flex-1 grid-cols-7 gap-1 text-center"
        >
          {order.map((day) => {
            const isToday = day === clock.day
            const ranges = isToday
              ? today.ranges
              : (hours.regular.find((entry) => entry.day === day)?.ranges ?? [])
            return (
              <li
                key={day}
                aria-current={isToday ? 'date' : undefined}
                className={cn(
                  'flex min-w-0 flex-col items-center gap-1 rounded-md px-0.5',
                  isDense ? 'py-1' : 'py-1.5',
                  isToday && 'bg-muted font-medium',
                )}
              >
                <span className="sr-only">
                  {weekdayLabel[day]}
                  {isToday ? ` (${openingHoursLabel.today})` : ''}:{' '}
                  {formatHoursRanges(ranges, locale, closedLabel)}
                </span>
                <abbr
                  aria-hidden="true"
                  title={weekdayLabel[day]}
                  className={cn(
                    'text-xs font-semibold no-underline',
                    isToday ? 'border-primary border-b-2' : 'text-muted-foreground',
                  )}
                >
                  {dayInitial(day)}
                </abbr>
                <span
                  aria-hidden="true"
                  className="flex flex-col gap-1 text-[0.6875rem] leading-tight [overflow-wrap:anywhere]"
                >
                  <StripHours ranges={ranges} locale={locale} closedLabel={closedLabel} />
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {dayNotes.length > 0 || upcoming.length > 0 ? (
        <div className={cn('flex flex-col gap-1', small)}>
          {upcoming.length > 0 ? (
            <h4 className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              {openingHoursLabel.exceptions}
            </h4>
          ) : null}
          <ul className="flex flex-col gap-0.5">
            {upcoming.map((entry) => (
              <li key={entry.date} className="flex items-start gap-2">
                <CalendarClock
                  aria-hidden="true"
                  className="text-muted-foreground mt-0.5 size-3.5 shrink-0"
                />
                <span>
                  {entry.label}, {formatExceptionDate(entry.date, locale)}:{' '}
                  <span className={cn(entry.ranges.length === 0 && 'text-muted-foreground')}>
                    {formatHoursRanges(entry.ranges, locale, closedLabel)}
                  </span>
                </span>
              </li>
            ))}
            {dayNotes.map((entry) => (
              <li key={entry.day} className="text-muted-foreground flex items-start gap-2">
                <Clock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                <span>
                  {weekdayLabel[entry.day]}: {entry.note}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {hours.emergency ? (
        <p className={cn('flex items-start gap-2', small)}>
          <Siren aria-hidden="true" className="text-medkit-critical mt-0.5 size-4 shrink-0" />
          <span>
            <span className="sr-only">{openingHoursLabel.emergency}: </span>
            {hours.emergency}
          </span>
        </p>
      ) : null}

      {hours.note ? <p className={cn('text-muted-foreground', small)}>{hours.note}</p> : null}
    </section>
  )
}
