import { useId, useMemo, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  auditActionIcon,
  auditActionLabel,
  auditActions,
  auditLogTableLabel,
  filterAuditEvents,
  sortAuditEvents,
  type AuditLogSort,
} from '@/components/audit-log-table'
import { dayKey, formatTime, toDate, type AuditAction, type AuditEvent } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Audit Log, timeline design: the same `AuditEvent` records as `audit-log-table`, grouped by
 * day as a vertical timeline. Each entry reads time, the action in words with its icon, the
 * subject, then who (with role), the detail and the source; denied access is spelled out and
 * marked. The toolbar is the base's: an action filter listing only the actions present, a text
 * search over subject and person with a live count, plus newest/oldest first.
 */

/** Timeline words on top of the base's vocabulary (`auditLogTableLabel`). */
export const auditLogTimelineLabel = {
  ...auditLogTableLabel,
  by: 'by',
  newestFirst: 'Newest first',
  oldestFirst: 'Oldest first',
} as const

/** "Monday, 14 Dec 2026" for a `YYYY-MM-DD` day key. */
export function formatAuditDay(day: string, locale = 'en-GB'): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${day}T00:00:00Z`))
}

/** Events in the given time order, grouped by local day in `timeZone`. */
export function groupAuditEventsByDay(
  events: AuditEvent[],
  direction: 'asc' | 'desc' = 'desc',
  timeZone?: string,
): { day: string; events: AuditEvent[] }[] {
  const groups: { day: string; events: AuditEvent[] }[] = []
  for (const event of sortAuditEvents(events, { key: 'at', direction })) {
    const day = dayKey(event.at, timeZone)
    const last = groups[groups.length - 1]
    if (last && last.day === day) last.events.push(event)
    else groups.push({ day, events: [event] })
  }
  return groups
}

/**
 * Looks of the timeline. A variant changes surfaces and rules only; entries, words and
 * behaviour are the same in every one. To add a look, add a key here.
 */
export const auditLogTableTimelineVariants = cva('flex min-w-0 flex-col gap-3', {
  variants: {
    variant: {
      /** Framed card around the timeline, the house default. */
      default:
        '[&_[data-slot=audit-timeline-frame]]:bg-card [&_[data-slot=audit-timeline-frame]]:rounded-xl [&_[data-slot=audit-timeline-frame]]:border [&_[data-slot=audit-timeline-frame]]:p-4',
      /** Each day as its own muted panel. */
      muted:
        '[&_[data-slot=audit-timeline-day]]:bg-muted/50 [&_[data-slot=audit-timeline-day]]:rounded-xl [&_[data-slot=audit-timeline-day]]:p-4',
      /** No frame or background: for embedding in a card or a page section. */
      plain: '',
    },
    /** Smaller type and tighter entries. */
    dense: {
      true: 'text-xs',
      false: 'text-sm',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type AuditLogTableTimelineVariant = NonNullable<
  VariantProps<typeof auditLogTableTimelineVariants>['variant']
>

export interface AuditLogTableTimelineProps
  extends
    Omit<ComponentProps<'section'>, 'onSelect' | 'title'>,
    VariantProps<typeof auditLogTableTimelineVariants> {
  events: AuditEvent[]
  /** Zone the days and times are shown in; defaults to the viewer's. */
  timeZone?: string
  locale?: string
  /** Names the log; shown above the timeline. */
  caption?: ReactNode
  /** Makes entries buttons (click, Enter, Space). */
  onSelect?: (event: AuditEvent) => void
  /** Entry marked as selected. */
  selectedId?: string
  /** Initial order; only the time direction applies, entries are always grouped by day. */
  defaultSort?: AuditLogSort
  /** Initial action filter. */
  defaultAction?: AuditAction
  /** Hide the filter toolbar. */
  hideToolbar?: boolean
}

/** The value the Select carries for "All"; Radix selects cannot carry an empty string. */
const ALL = '__all__'

export function AuditLogTableTimeline({
  events,
  timeZone,
  locale,
  caption,
  onSelect,
  selectedId,
  defaultSort,
  defaultAction,
  hideToolbar = false,
  variant,
  dense,
  className,
  ...props
}: AuditLogTableTimelineProps) {
  const look: AuditLogTableTimelineVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [direction, setDirection] = useState<'asc' | 'desc'>(
    defaultSort?.key === 'at' ? defaultSort.direction : 'desc',
  )
  const [action, setAction] = useState<AuditAction | undefined>(defaultAction)
  const [query, setQuery] = useState('')
  const L = auditLogTimelineLabel

  const present = useMemo(
    () => auditActions.filter((a) => events.some((e) => e.action === a)),
    [events],
  )
  const shown = filterAuditEvents(events, { action, query })
  const days = groupAuditEventsByDay(shown, direction, timeZone)

  return (
    <section
      data-slot="audit-log-table-timeline"
      data-variant={look}
      data-dense={isDense ? 'true' : undefined}
      aria-label={typeof caption === 'string' ? caption : 'Audit log'}
      className={cn(auditLogTableTimelineVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      {caption ? <div className="font-medium">{caption}</div> : null}

      {hideToolbar ? null : (
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor={`${id}-action`}>{L.filterAction}</Label>
            <Select
              value={action ?? ALL}
              onValueChange={(value) =>
                setAction(value === ALL ? undefined : (value as AuditAction))
              }
            >
              <SelectTrigger id={`${id}-action`} className="w-44" size={isDense ? 'sm' : 'default'}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{L.allActions}</SelectItem>
                {present.map((a) => (
                  <SelectItem key={a} value={a}>
                    {auditActionLabel[a]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor={`${id}-query`}>{L.search}</Label>
            <Input
              id={`${id}-query`}
              type="search"
              placeholder={L.searchHint}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={cn('w-56', isDense && 'h-8')}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size={isDense ? 'sm' : 'default'}
            onClick={() => setDirection((d) => (d === 'desc' ? 'asc' : 'desc'))}
          >
            {direction === 'desc' ? (
              <ArrowDown aria-hidden="true" data-icon="inline-start" />
            ) : (
              <ArrowUp aria-hidden="true" data-icon="inline-start" />
            )}
            {direction === 'desc' ? L.newestFirst : L.oldestFirst}
          </Button>
          <p className="text-muted-foreground ml-auto text-sm" aria-live="polite">
            {L.count(shown.length, events.length)}
          </p>
        </div>
      )}

      <div data-slot="audit-timeline-frame" className="flex min-w-0 flex-col gap-4">
        {days.length === 0 ? (
          <p className="text-muted-foreground py-8 text-center">{L.empty}</p>
        ) : (
          days.map((group) => (
            <DaySection
              key={group.day}
              day={group.day}
              events={group.events}
              locale={locale}
              timeZone={timeZone}
              dense={isDense}
              onSelect={onSelect}
              selectedId={selectedId}
            />
          ))
        )}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------------------------

interface DaySectionProps {
  day: string
  events: AuditEvent[]
  locale?: string
  timeZone?: string
  dense: boolean
  onSelect?: (event: AuditEvent) => void
  selectedId?: string
}

function DaySection({
  day,
  events,
  locale,
  timeZone,
  dense,
  onSelect,
  selectedId,
}: DaySectionProps) {
  const headingId = useId()
  return (
    <section
      aria-labelledby={headingId}
      data-slot="audit-timeline-day"
      data-day={day}
      className="flex min-w-0 flex-col gap-2"
    >
      <h3
        id={headingId}
        className="text-muted-foreground text-xs font-semibold tracking-wider uppercase"
      >
        {formatAuditDay(day, locale)}
      </h3>
      <ol className="flex min-w-0 flex-col">
        {events.map((event, index) => (
          <TimelineEntry
            key={event.id}
            event={event}
            last={index === events.length - 1}
            locale={locale}
            timeZone={timeZone}
            dense={dense}
            onSelect={onSelect}
            selected={selectedId !== undefined && event.id === selectedId}
          />
        ))}
      </ol>
    </section>
  )
}

interface TimelineEntryProps {
  event: AuditEvent
  last: boolean
  locale?: string
  timeZone?: string
  dense: boolean
  onSelect?: (event: AuditEvent) => void
  selected: boolean
}

function TimelineEntry({
  event,
  last,
  locale,
  timeZone,
  dense,
  onSelect,
  selected,
}: TimelineEntryProps) {
  const Icon = auditActionIcon[event.action]
  const denied = event.action === 'denied'

  const body = (
    <span className="flex min-w-0 flex-col gap-0.5 text-left">
      <span className="flex min-w-0 flex-wrap items-baseline gap-x-2">
        <span
          data-slot="audit-timeline-action"
          className={cn('font-semibold', denied && 'text-medkit-critical')}
        >
          {auditActionLabel[event.action]}
        </span>
        <span className="min-w-0 [overflow-wrap:anywhere]">{event.subject}</span>
      </span>
      <span className="text-muted-foreground block">
        {auditLogTimelineLabel.by} <span className="text-foreground">{event.actor.name}</span>
        {event.actor.role ? <span> · {event.actor.role}</span> : null}
      </span>
      {event.detail ? <span className="text-muted-foreground block">{event.detail}</span> : null}
      {event.source ? (
        <span className="text-muted-foreground block font-mono text-[0.9em]">{event.source}</span>
      ) : null}
    </span>
  )

  return (
    <li
      data-slot="audit-timeline-entry"
      data-action={event.action}
      data-state={selected ? 'selected' : undefined}
      className="grid grid-cols-[3.25rem_1.75rem_minmax(0,1fr)] gap-x-2"
    >
      <time
        dateTime={toDate(event.at).toISOString()}
        className={cn('text-muted-foreground pt-1 text-right tabular-nums', dense && 'pt-0.5')}
      >
        {formatTime(event.at, locale, timeZone)}
      </time>
      <div className="flex flex-col items-center" aria-hidden="true">
        <span
          className={cn(
            'bg-background flex shrink-0 items-center justify-center rounded-full border',
            dense ? 'size-5' : 'size-6',
            denied && 'border-medkit-critical bg-medkit-critical-soft text-medkit-critical',
          )}
        >
          <Icon className={dense ? 'size-3' : 'size-3.5'} />
        </span>
        {last ? null : <span className="bg-border w-px flex-1" />}
      </div>
      <div className={cn('min-w-0', last ? 'pb-0' : dense ? 'pb-2' : 'pb-4')}>
        {onSelect ? (
          <Button
            type="button"
            variant="ghost"
            aria-pressed={selected}
            onClick={() => onSelect(event)}
            className={cn(
              'h-auto w-full justify-start px-2 py-1 font-normal whitespace-normal',
              'aria-pressed:bg-muted',
              dense ? '-mx-2 text-xs' : '-mx-2 text-sm',
            )}
          >
            {body}
          </Button>
        ) : (
          <div className="py-1">{body}</div>
        )}
      </div>
    </li>
  )
}
