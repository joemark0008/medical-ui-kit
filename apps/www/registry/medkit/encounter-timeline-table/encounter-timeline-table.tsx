import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, ChevronUp, CircleAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  encounterClinician,
  encounterKindIcon,
  encounterStatusTone,
  encounterTime,
  flaggedLabel,
  noMatchMessage,
  type EncounterOrder,
} from '@/components/encounter-timeline'
import {
  encounterKindLabel,
  encounterStatusLabel,
  groupEncountersByDay,
  type Encounter,
  type EncounterDayGroup,
  type EncounterKind,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Encounter Timeline, table design: the same `Encounter[]` as `encounter-timeline`, as a compact
 * ruled table for audit-heavy review. One row per event (time, kind with icon and word, title,
 * clinician and location, status in words), grouped under a row header per day, newest or
 * oldest first like the timeline. Statuses and the "Needs attention" flag are the record's own.
 */

/**
 * Looks of the table. A variant changes the frame and the row surfaces only: days, columns,
 * words and behaviour are the same in every one. The root carries `data-variant` and
 * `data-dense`. To add a look, add a key here.
 */
export const encounterTimelineTableVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card with ruled rows, the house default. */
      default: '',
      /** No frame, no surface: for a sheet, a page section or a print view. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Framed, with zebra event rows for long audits. */
      striped: '[&_[data-slot=encounter-row]:nth-child(even)]:bg-muted/40',
    },
    /** Tighter rows; the summary and tags drop out (the title keeps the summary as tooltip). */
    dense: {
      true: 'gap-1 [--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type EncounterTimelineTableVariant = NonNullable<
  VariantProps<typeof encounterTimelineTableVariants>['variant']
>

/** Column headings, in order. Edit to match your chart. */
export const encounterTableColumns = ['Time', 'Kind', 'Event', 'Clinician / location', 'Status']

export interface EncounterTimelineTableProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof encounterTimelineTableVariants> {
  encounters: Encounter[]
  /** `desc` (default): newest day and newest event first. `asc`: oldest first. */
  order?: EncounterOrder
  /** IANA zone for the day grouping and the times. Defaults to the viewer's. */
  timeZone?: string
  /** Show only these kinds; omit for all. An empty list shows nothing. */
  filter?: EncounterKind[]
  /** Show at most this many events (across days, in display order) behind a "Show N more" control. */
  max?: number
  /** When given, each event title is a button that reports the encounter. */
  onSelect?: (encounter: Encounter) => void
  /** Card title. Defaults to "History". */
  title?: ReactNode
  /** Rendered at the end of the header. */
  actions?: ReactNode
  /** Shown when there are no encounters at all. Defaults to "No encounters recorded". */
  emptyMessage?: ReactNode
  loading?: boolean
  loadingRows?: number
}

export function EncounterTimelineTable({
  encounters,
  order = 'desc',
  timeZone,
  filter,
  max,
  onSelect,
  title,
  actions,
  emptyMessage,
  loading = false,
  loadingRows = 3,
  variant,
  dense,
  className,
  ...props
}: EncounterTimelineTableProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: EncounterTimelineTableVariant = variant ?? 'default'
  const isDense = dense ?? false

  const kept = filter ? encounters.filter((e) => filter.includes(e.kind)) : encounters
  const groups = groupEncountersByDay(kept, order, timeZone)
  const total = kept.length
  const limit = max !== undefined && !expanded ? max : total
  const hidden = Math.max(0, total - limit)

  // Cap the events across days in display order: the first days fill first.
  const visibleGroups: EncounterDayGroup[] = []
  for (let remaining = limit, i = 0; remaining > 0 && i < groups.length; i++) {
    const group = groups[i]!
    const slice = group.encounters.slice(0, remaining)
    remaining -= slice.length
    if (slice.length) visibleGroups.push({ ...group, encounters: slice })
  }

  const showTable = !loading && total > 0
  const message = loading
    ? null
    : encounters.length === 0
      ? (emptyMessage ?? 'No encounters recorded')
      : total === 0
        ? noMatchMessage
        : null

  const cell = isDense ? 'px-2 py-1' : 'px-2 py-2'
  const edge = 'first:pl-(--card-spacing) last:pr-(--card-spacing)'
  const headCell = cn(
    'text-muted-foreground h-auto text-[11px] font-semibold tracking-[0.08em] uppercase',
    cell,
    edge,
  )

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="encounter-timeline-table"
      data-variant={look}
      data-dense={isDense || undefined}
      data-order={order}
      aria-busy={loading || undefined}
      className={cn(
        encounterTimelineTableVariants({ variant: look, dense: isDense }),
        (showTable || message) && 'pb-0',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardTitle
          id={titleId}
          className={cn(
            isDense &&
              'text-muted-foreground text-[11px] font-semibold tracking-[0.08em] uppercase',
          )}
        >
          {title ?? 'History'}
        </CardTitle>
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {loading ? (
          <div className="flex flex-col gap-2 px-(--card-spacing) py-2">
            {Array.from({ length: loadingRows }, (_, i) => (
              <div
                key={i}
                data-slot="encounter-skeleton"
                className="grid grid-cols-[3rem_5rem_minmax(0,1fr)_8rem] items-center gap-3"
              >
                <Skeleton className="h-3" />
                <Skeleton className="h-3" />
                <Skeleton className="h-4" />
                <Skeleton className="h-3" />
              </div>
            ))}
          </div>
        ) : null}
        {message ? (
          <p
            data-slot="encounter-empty"
            className="text-muted-foreground border-t px-(--card-spacing) py-2.5 pb-(--card-spacing) text-sm"
          >
            {message}
          </p>
        ) : null}
        {showTable ? (
          <Table aria-labelledby={titleId} className="border-t">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                {encounterTableColumns.map((label) => (
                  <TableHead key={label} scope="col" className={headCell}>
                    {label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            {visibleGroups.map((group) => (
              <TableBody
                key={group.day}
                data-slot="encounter-day"
                data-day={group.day}
                className="border-t [&_tr:last-child]:border-b-0"
              >
                <TableRow className="bg-muted/50 hover:bg-muted/50 border-b">
                  <TableHead
                    scope="rowgroup"
                    colSpan={encounterTableColumns.length}
                    data-slot="encounter-day-heading"
                    className={cn(
                      'h-auto px-(--card-spacing)',
                      isDense
                        ? 'text-muted-foreground py-1 text-[11px] font-semibold tracking-[0.08em] uppercase'
                        : 'py-1.5 text-xs font-semibold',
                    )}
                  >
                    {group.label}
                  </TableHead>
                </TableRow>
                {group.encounters.map((encounter, index) => (
                  <EncounterRow
                    key={encounter.id ?? `${encounter.title}-${index}`}
                    encounter={encounter}
                    dense={isDense}
                    timeZone={timeZone}
                    onSelect={onSelect}
                    cell={cn(cell, edge)}
                  />
                ))}
              </TableBody>
            ))}
          </Table>
        ) : null}
        {showTable && max !== undefined && total > max ? (
          <div className="border-t px-(--card-spacing) py-1.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Show less' : `Show ${hidden} more`}
              {expanded ? (
                <ChevronUp aria-hidden="true" data-icon="inline-end" />
              ) : (
                <ChevronDown aria-hidden="true" data-icon="inline-end" />
              )}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}

function EncounterRow({
  encounter,
  dense,
  timeZone,
  onSelect,
  cell,
}: {
  encounter: Encounter
  dense: boolean
  timeZone?: string
  onSelect?: (encounter: Encounter) => void
  cell: string
}) {
  const Icon = encounterKindIcon[encounter.kind]
  const time = encounterTime(encounter.at, timeZone)
  const status = encounter.status
  const tone = status ? encounterStatusTone[status] : null
  const muted = tone === 'muted'
  const clinician = encounterClinician(encounter)
  const tags = encounter.tags ?? []

  return (
    <TableRow
      data-slot="encounter-row"
      data-kind={encounter.kind}
      data-status={status ?? 'none'}
      data-flagged={encounter.flagged || undefined}
      className={cn('align-top', muted && 'text-muted-foreground')}
    >
      <TableCell className={cn('text-muted-foreground w-0 text-xs tabular-nums', cell)}>
        {time.iso ? <time dateTime={time.iso}>{time.text}</time> : <span>{time.text}</span>}
      </TableCell>
      <TableCell className={cn('w-0 text-xs', cell)}>
        <span className="inline-flex items-center gap-1.5">
          <Icon
            aria-hidden="true"
            className={cn(
              'text-muted-foreground size-3.5 shrink-0',
              encounter.flagged && 'text-medkit-abnormal',
            )}
          />
          {encounterKindLabel[encounter.kind]}
        </span>
      </TableCell>
      <TableCell className={cn('min-w-48 whitespace-normal', cell)}>
        <span className="flex flex-col gap-0.5">
          {onSelect ? (
            <Button
              type="button"
              variant="link"
              onClick={() => onSelect(encounter)}
              title={encounter.summary}
              className="text-foreground h-auto justify-start p-0 text-left font-medium whitespace-normal"
            >
              {encounter.title}
            </Button>
          ) : (
            <span className="font-medium" title={encounter.summary}>
              {encounter.title}
            </span>
          )}
          {!dense && encounter.summary ? (
            <span className="text-muted-foreground line-clamp-1 text-xs">{encounter.summary}</span>
          ) : null}
          {!dense && tags.length ? (
            <span className="flex flex-wrap gap-1 pt-0.5">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline" data-slot="encounter-tag">
                  {tag}
                </Badge>
              ))}
            </span>
          ) : null}
        </span>
      </TableCell>
      <TableCell className={cn('text-muted-foreground text-xs whitespace-normal', cell)}>
        <span className="flex flex-col gap-0.5">
          {clinician ? <span className="text-foreground">{clinician}</span> : null}
          {encounter.location ? <span>{encounter.location}</span> : null}
          {!clinician && !encounter.location ? (
            <span>
              <span aria-hidden="true">—</span>
              <span className="sr-only">Not recorded</span>
            </span>
          ) : null}
        </span>
      </TableCell>
      <TableCell className={cn('text-xs', cell)}>
        <span className="flex flex-col items-start gap-1">
          {status ? (
            <span
              data-slot="encounter-status"
              data-tone={tone}
              className={cn('font-medium', tone === 'active' && 'text-medkit-normal')}
            >
              {encounterStatusLabel[status]}
            </span>
          ) : null}
          {!status && !encounter.flagged ? (
            <span className="text-muted-foreground">
              <span aria-hidden="true">—</span>
              <span className="sr-only">No status</span>
            </span>
          ) : null}
          {encounter.flagged ? (
            <Badge
              variant="outline"
              data-slot="encounter-flag"
              className="border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal font-semibold"
            >
              <CircleAlert aria-hidden="true" />
              {flaggedLabel}
            </Badge>
          ) : null}
        </span>
      </TableCell>
    </TableRow>
  )
}
