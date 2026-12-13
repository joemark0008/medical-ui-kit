import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  BedDouble,
  ChevronDown,
  ChevronUp,
  Circle,
  CircleAlert,
  FileText,
  FlaskConical,
  LogOut,
  MapPin,
  Pill,
  ScanLine,
  Send,
  Stethoscope,
  Syringe,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  encounterKindLabel,
  encounterStatusLabel,
  formatTime,
  groupEncountersByDay,
  toDate,
  type DateInput,
  type Encounter,
  type EncounterDayGroup,
  type EncounterKind,
  type EncounterStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Kind and status words live in `@/lib/medkit`; edit the icons, the tones and the
 * fixed phrases here to match your chart.
 */
type KindIcon = typeof Circle

/** Marker icon per kind; always shown next to the kind word (visible or screen-reader only). */
export const encounterKindIcon: Record<EncounterKind, KindIcon> = {
  visit: Stethoscope,
  admission: BedDouble,
  discharge: LogOut,
  procedure: Syringe,
  result: FlaskConical,
  note: FileText,
  medication: Pill,
  imaging: ScanLine,
  referral: Send,
  other: Circle,
}

export type EncounterStatusTone = 'neutral' | 'active' | 'muted'

/**
 * Tone per status, always shown next to the word. `active` = happening now (medkit normal
 * colour), `muted` = did not happen, `neutral` = planned or done. The timeline never derives a
 * status from the clock.
 */
export const encounterStatusTone: Record<EncounterStatus, EncounterStatusTone> = {
  planned: 'neutral',
  'in-progress': 'active',
  completed: 'neutral',
  cancelled: 'muted',
}

/** Words of the "Needs attention" badge shown for `flagged` events (set by the consumer). */
export const flaggedLabel = 'Needs attention'

/** Shown when `filter` leaves no event; `emptyMessage` covers an empty record. */
export const noMatchMessage = 'No encounters match the filter'

/** Status colours from medkit-theme; the badge always carries the status word. */
const toneClass: Record<EncounterStatusTone, string> = {
  neutral: '',
  active: 'border-medkit-normal/40 bg-medkit-normal-soft text-medkit-normal',
  muted: 'text-muted-foreground',
}

/**
 * Looks of the timeline. A variant changes the frame and the surfaces only: days, rows, words
 * and behaviour are the same in every one. Applied on the shadcn `Card`. `dense` tightens the
 * spacing (one line per event, smaller day headings). To add a look, add a key here.
 */
export const encounterTimelineVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet, a page section or a chart column. */
      plain:
        'overflow-visible bg-transparent shadow-none ring-0 [&_[data-slot=encounter-day-heading]]:bg-background [&_[data-slot=encounter-marker]]:bg-background',
    },
    /** One line per event and smaller day headings: for side panels and long histories. */
    dense: {
      true: 'gap-1 [--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type EncounterTimelineVariant = NonNullable<
  VariantProps<typeof encounterTimelineVariants>['variant']
>

export type EncounterOrder = 'desc' | 'asc'

/** The grid shared by rows and skeleton rows, so the rule and markers line up. */
const rowGrid = 'grid grid-cols-[3.25rem_1.5rem_minmax(0,1fr)] gap-x-2 px-(--card-spacing)'

/** The vertical rule sits under the centre of the marker column. */
const rule =
  "relative before:absolute before:top-0 before:bottom-0 before:left-[calc(var(--card-spacing)+4.5rem)] before:w-px before:bg-border before:content-['']"

export interface EncounterTimeText {
  /** "08:30", or the raw value when `at` is not a date. */
  text: string
  /** ISO instant for the `time` element; absent when `at` is malformed. */
  iso?: string
}

/**
 * Time of day ("08:30") with its ISO instant. Times come from records and may be malformed: the
 * raw value is shown rather than "Invalid Date".
 */
export function encounterTime(at: DateInput, timeZone?: string): EncounterTimeText {
  try {
    const date = toDate(at)
    return { text: formatTime(date, 'en-GB', timeZone), iso: date.toISOString() }
  } catch {
    return { text: String(at) }
  }
}

/** "Dr Reyes, Cardiologist" or the name alone; `null` without a clinician. */
export function encounterClinician(encounter: Pick<Encounter, 'clinician'>): string | null {
  if (!encounter.clinician) return null
  const { name, role } = encounter.clinician
  return role ? `${name}, ${role}` : name
}

export interface EncounterItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  encounter: Encounter
  /** One line: time, kind icon with its hidden word, title, flag badge and status word. */
  dense?: boolean
  /** IANA zone for the time of day. Defaults to the viewer's. */
  timeZone?: string
  /** When given, the row is a button that reports the encounter. */
  onSelect?: (encounter: Encounter) => void
}

/** One event row. Renders an `li`, so place it in an `ol`. */
export function EncounterItem({
  encounter,
  dense = false,
  timeZone,
  onSelect,
  className,
  ...props
}: EncounterItemProps) {
  const Icon = encounterKindIcon[encounter.kind]
  const kindWord = encounterKindLabel[encounter.kind]
  const time = encounterTime(encounter.at, timeZone)
  const status = encounter.status
  const tone = status ? encounterStatusTone[status] : null
  const muted = tone === 'muted'
  const clinician = encounterClinician(encounter)
  const tags = encounter.tags ?? []

  const timeCell = time.iso ? (
    <time
      dateTime={time.iso}
      className={cn('text-muted-foreground text-xs tabular-nums', !dense && 'pt-1')}
    >
      {time.text}
    </time>
  ) : (
    <span
      className={cn('text-muted-foreground truncate text-xs', !dense && 'pt-1')}
      title={time.text}
    >
      {time.text}
    </span>
  )

  const marker = (
    <span
      aria-hidden="true"
      data-slot="encounter-marker"
      className={cn(
        'bg-card text-muted-foreground ring-border flex size-6 items-center justify-center rounded-full ring-1',
        encounter.flagged && 'text-medkit-abnormal ring-medkit-abnormal/40',
      )}
    >
      <Icon className="size-3.5" />
    </span>
  )

  const statusBadge = status ? (
    <Badge
      variant="outline"
      data-slot="encounter-status"
      data-tone={tone}
      className={cn('shrink-0', tone ? toneClass[tone] : '')}
    >
      {encounterStatusLabel[status]}
    </Badge>
  ) : null

  const flagBadge = encounter.flagged ? (
    <Badge
      variant="outline"
      data-slot="encounter-flag"
      className="border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal shrink-0 font-semibold"
    >
      <CircleAlert aria-hidden="true" />
      {flaggedLabel}
    </Badge>
  ) : null

  const body = dense ? (
    <span className="flex min-w-0 items-center gap-2">
      <span className="sr-only">{kindWord}</span>
      <span className="min-w-0 truncate font-medium" title={encounter.title}>
        {encounter.title}
      </span>
      <span className="ml-auto flex shrink-0 items-center gap-1">
        {flagBadge}
        {status ? (
          <span
            data-slot="encounter-status"
            data-tone={tone}
            className={cn('text-xs font-medium', tone === 'active' && 'text-medkit-normal')}
          >
            {encounterStatusLabel[status]}
          </span>
        ) : null}
      </span>
    </span>
  ) : (
    <span className="flex min-w-0 flex-col gap-1">
      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-semibold">{encounter.title}</span>
        <span className="text-muted-foreground text-xs">{kindWord}</span>
      </span>
      {encounter.summary ? (
        <span className="text-muted-foreground line-clamp-2 text-sm" title={encounter.summary}>
          {encounter.summary}
        </span>
      ) : null}
      {encounter.location || clinician ? (
        <span className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
          {encounter.location ? (
            <span className="inline-flex items-center gap-1">
              <MapPin aria-hidden="true" className="size-3 shrink-0" />
              {encounter.location}
            </span>
          ) : null}
          {clinician ? <span>{clinician}</span> : null}
        </span>
      ) : null}
      {statusBadge || flagBadge || tags.length ? (
        <span className="flex flex-wrap items-center gap-1 pt-0.5">
          {statusBadge}
          {flagBadge}
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" data-slot="encounter-tag">
              {tag}
            </Badge>
          ))}
        </span>
      ) : null}
    </span>
  )

  const rowClass = cn(
    rowGrid,
    dense ? 'items-center py-1.5' : 'items-start py-2.5',
    muted && 'text-muted-foreground',
  )

  return (
    <li
      data-slot="encounter-item"
      data-kind={encounter.kind}
      data-status={status ?? 'none'}
      data-flagged={encounter.flagged || undefined}
      className={className}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(encounter)}
          className={cn(
            'hover:bg-accent focus-visible:ring-ring/50 w-full text-left outline-none focus-visible:ring-[3px]',
            rowClass,
          )}
        >
          {timeCell}
          {marker}
          {body}
        </button>
      ) : (
        <div className={rowClass}>
          {timeCell}
          {marker}
          {body}
        </div>
      )}
    </li>
  )
}

export interface EncounterTimelineProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof encounterTimelineVariants> {
  encounters: Encounter[]
  /** `desc` (default): newest day and newest event first. `asc`: oldest first. */
  order?: EncounterOrder
  /** IANA zone for the day grouping and the times. Defaults to the viewer's. */
  timeZone?: string
  /** Show only these kinds; omit for all. An empty list shows nothing. */
  filter?: EncounterKind[]
  /** Show at most this many events (across days, in display order) behind a "Show N more" control. */
  max?: number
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

export function EncounterTimeline({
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
}: EncounterTimelineProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: EncounterTimelineVariant = variant ?? 'default'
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

  const showList = !loading && total > 0
  const message = loading
    ? null
    : encounters.length === 0
      ? (emptyMessage ?? 'No encounters recorded')
      : total === 0
        ? noMatchMessage
        : null

  const skeleton = loading ? (
    <div className="flex flex-col gap-3 py-2">
      {Array.from({ length: loadingRows }, (_, i) => (
        <div key={i} data-slot="encounter-skeleton" className={cn(rowGrid, 'items-start')}>
          <Skeleton className="mt-1 h-3 w-10" />
          <Skeleton className="size-6 rounded-full" />
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-2/3" />
            {isDense ? null : <Skeleton className="h-3 w-1/2" />}
          </div>
        </div>
      ))}
    </div>
  ) : null

  const more =
    showList && max !== undefined && total > max ? (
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
    ) : null

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="encounter-timeline"
      data-variant={look}
      data-dense={isDense || undefined}
      data-order={order}
      aria-busy={loading || undefined}
      className={cn(
        encounterTimelineVariants({ variant: look, dense: isDense }),
        (showList || message) && 'pb-0',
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
        {skeleton}
        {message ? (
          <p
            data-slot="encounter-empty"
            className="text-muted-foreground border-t px-(--card-spacing) py-2.5 pb-(--card-spacing) text-sm"
          >
            {message}
          </p>
        ) : null}
        {showList ? (
          <ol data-slot="encounter-days" className="flex flex-col">
            {visibleGroups.map((group) => (
              <EncounterDay
                key={group.day}
                group={group}
                dense={isDense}
                timeZone={timeZone}
                onSelect={onSelect}
              />
            ))}
          </ol>
        ) : null}
        {more}
      </CardContent>
    </Card>
  )
}

function EncounterDay({
  group,
  dense,
  timeZone,
  onSelect,
}: {
  group: EncounterDayGroup
  dense: boolean
  timeZone?: string
  onSelect?: (encounter: Encounter) => void
}) {
  const headingId = useId()
  return (
    <li data-slot="encounter-day" data-day={group.day} className="border-t">
      <h4
        id={headingId}
        data-slot="encounter-day-heading"
        className={cn(
          'bg-card sticky top-0 z-10 px-(--card-spacing)',
          dense
            ? 'text-muted-foreground pt-1.5 pb-0.5 text-[11px] font-semibold tracking-[0.08em] uppercase'
            : 'pt-2.5 pb-1 text-sm font-semibold',
        )}
      >
        {group.label}
      </h4>
      <ol aria-labelledby={headingId} className={cn(rule, dense ? 'pb-1' : 'pb-2')}>
        {group.encounters.map((encounter, index) => (
          <EncounterItem
            key={encounter.id ?? `${encounter.title}-${index}`}
            encounter={encounter}
            dense={dense}
            timeZone={timeZone}
            onSelect={onSelect}
          />
        ))}
      </ol>
    </li>
  )
}
