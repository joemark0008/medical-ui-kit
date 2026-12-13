import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  Calendar,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  CircleCheck,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  formatAge,
  formatDate,
  groupImmunizations,
  immunizationDate,
  immunizationStatusLabel,
  immunizationStatusOrder,
  sortImmunizations,
  summarizeImmunizations,
  type DateInput,
  type Immunization,
  type ImmunizationGroup,
  type ImmunizationStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. The status words live in `@/lib/medkit`; edit the icons, the tones and the fixed
 * phrases here to match your chart. The list never decides that a dose is overdue: the status
 * is the record's own word.
 */
type StatusIcon = typeof Check

/** Icon shown beside the status word; statuses without one show the word alone. */
export const immunizationStatusIcon: Partial<Record<ImmunizationStatus, StatusIcon>> = {
  given: Check,
  due: Calendar,
  overdue: CalendarClock,
}

export type ImmunizationStatusTone = 'neutral' | 'abnormal' | 'muted'

/**
 * Tone per status, always shown next to the word. `abnormal` = the medkit abnormal colour,
 * `muted` = a dose the patient did not have (row text muted too), `neutral` = given or due.
 */
export const immunizationStatusTone: Record<ImmunizationStatus, ImmunizationStatusTone> = {
  given: 'neutral',
  due: 'neutral',
  overdue: 'abnormal',
  refused: 'muted',
  contraindicated: 'muted',
  'not-given': 'muted',
}

/** Shown for `status="none"`: the record was reviewed and holds nothing. */
export const noneMessage = 'No immunizations recorded'

/** Shown for `status="unknown"` (and an empty list without a status): no history available. */
export const unknownMessage = 'Immunization history not available'

/**
 * Looks of the list. A variant changes the frame and the row surfaces only: groups, rows, words
 * and behaviour are the same in every one. Applied on the shadcn `Card`; `dense` strips the
 * frame and tightens the spacing so the list reads as one line per dose. To add a look, add a
 * key here.
 */
export const immunizationListVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet, a popover or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Framed, with zebra rows for long records. */
      striped: '',
    },
    /** One line per row, no frame: for long records and side panels. */
    dense: {
      true: 'gap-1 rounded-none bg-transparent py-0 shadow-none ring-0 [--card-spacing:--spacing(2)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ImmunizationListVariant = NonNullable<
  VariantProps<typeof immunizationListVariants>['variant']
>

/** `known`: doses listed. `none`: reviewed, nothing recorded. `unknown`: no history available. */
export type ImmunizationListStatus = 'known' | 'none' | 'unknown'

/** "Booster" (the free label), "Dose 2 of 3", "Dose 2", or `null` without either. */
export function immunizationDoseLabel(entry: Immunization): string | null {
  if (entry.doseLabel) return entry.doseLabel
  if (!entry.series) return null
  const { dose, of } = entry.series
  return of !== undefined ? `Dose ${dose} of ${of}` : `Dose ${dose}`
}

/**
 * "Due 15 Jan 2027" for a due or overdue dose with a due date, otherwise the record's date
 * ("12 Oct 2026"), or `null` without a usable date. Never "Invalid Date".
 */
export function immunizationDateText(entry: Immunization): string | null {
  const status = entry.status ?? 'given'
  if ((status === 'due' || status === 'overdue') && entry.dueDate !== undefined) {
    const due = immunizationDate({ date: entry.dueDate })
    if (due) return `Due ${formatDate(due)}`
  }
  const date = immunizationDate(entry)
  return date ? formatDate(date) : null
}

/** "2 of 3" with a series size; otherwise "1 dose", "2 doses" or "None given". */
export function immunizationDoseCount(group: Pick<ImmunizationGroup, 'given' | 'of'>): string {
  if (group.of !== undefined) return `${group.given} of ${group.of}`
  if (group.given === 0) return 'None given'
  return group.given === 1 ? '1 dose' : `${group.given} doses`
}

/** "Lot A1234B · Maker · by L. Villanueva": the parts that are present, in that order. */
export function immunizationDetails(entry: Immunization): string {
  return [
    entry.lot ? `Lot ${entry.lot}` : null,
    entry.manufacturer,
    entry.administeredBy ? `by ${entry.administeredBy}` : null,
  ]
    .filter(Boolean)
    .join(' · ')
}

const rowPad = (dense: boolean) =>
  dense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'

export interface ImmunizationItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  immunization: Immunization
  /** Lead with the vaccine name (a flat list); otherwise the dose label leads (grouped). */
  showVaccine?: boolean
  /** One line: label, date and status word; no site, route, lot, manufacturer or note. */
  dense?: boolean
  /** Zebra surface on even rows (the `striped` look). */
  striped?: boolean
  /** When given, the row is a button that reports the immunization. */
  onSelect?: (immunization: Immunization) => void
  /** Reference date for "N ago" after a given date. Defaults to today. */
  now?: DateInput
}

/** One dose row. Renders an `li`, so place it in a `ul`. */
export function ImmunizationItem({
  immunization,
  showVaccine = false,
  dense = false,
  striped = false,
  onSelect,
  now,
  className,
  ...props
}: ImmunizationItemProps) {
  const status: ImmunizationStatus = immunization.status ?? 'given'
  const tone = immunizationStatusTone[status]
  const muted = tone === 'muted'
  const Icon = immunizationStatusIcon[status]
  const word = immunizationStatusLabel[status]
  const doseLabel = immunizationDoseLabel(immunization)
  const dateText = immunizationDateText(immunization)
  const primary = showVaccine
    ? immunization.vaccine
    : (doseLabel ?? dateText ?? immunization.vaccine)
  const secondaryLabel = showVaccine ? doseLabel : null
  const secondaryDate = primary === dateText ? null : dateText
  const givenDate = status === 'given' ? immunizationDate(immunization) : null
  const ago = givenDate && !dense ? `${formatAge(givenDate, now)} ago` : null

  const statusNode =
    tone === 'abnormal' ? (
      <Badge
        variant="outline"
        data-slot="immunization-status"
        data-tone={tone}
        className="border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal h-5 gap-1 px-1.5 text-[11px] font-semibold"
      >
        {Icon ? <Icon aria-hidden="true" /> : null}
        {word}
      </Badge>
    ) : (
      <span
        data-slot="immunization-status"
        data-tone={tone}
        className={cn(
          'flex items-center gap-1 text-xs font-medium',
          muted && 'text-muted-foreground',
        )}
      >
        {Icon ? <Icon aria-hidden="true" className="size-3.5 shrink-0" /> : null}
        {word}
      </span>
    )

  const dateLine = [secondaryDate, ago, immunization.site, immunization.route]
    .filter(Boolean)
    .join(' · ')

  const detailParts: ReactNode[] = []
  if (immunization.lot)
    detailParts.push(
      <span key="lot" data-slot="immunization-lot" className="font-mono">
        Lot {immunization.lot}
      </span>,
    )
  if (immunization.manufacturer) detailParts.push(immunization.manufacturer)
  if (immunization.administeredBy) detailParts.push(`by ${immunization.administeredBy}`)

  const body = dense ? (
    <span className="flex min-w-0 items-baseline gap-2">
      <span className={cn('min-w-0 truncate font-medium', muted && 'text-muted-foreground')}>
        {primary}
      </span>
      {secondaryLabel ? (
        <span className="text-muted-foreground shrink-0 text-xs">{secondaryLabel}</span>
      ) : null}
      {secondaryDate ? (
        <span className="text-muted-foreground min-w-0 truncate text-xs">{secondaryDate}</span>
      ) : null}
      <span className="ml-auto flex shrink-0 items-center gap-2">{statusNode}</span>
    </span>
  ) : (
    <span className="flex items-start justify-between gap-3">
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className={cn('font-semibold', muted && 'text-muted-foreground')}>{primary}</span>
          {secondaryLabel ? (
            <span className="text-muted-foreground text-xs">{secondaryLabel}</span>
          ) : null}
        </span>
        {dateLine ? (
          <span className={cn('text-sm', muted && 'text-muted-foreground')}>{dateLine}</span>
        ) : null}
        {detailParts.length ? (
          <span data-slot="immunization-details" className="text-muted-foreground text-xs">
            {detailParts.map((part, index) => (
              <span key={index}>
                {index > 0 ? ' · ' : null}
                {part}
              </span>
            ))}
          </span>
        ) : null}
        {immunization.note ? (
          <span className="text-muted-foreground text-xs">{immunization.note}</span>
        ) : null}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">{statusNode}</span>
    </span>
  )

  return (
    <li
      data-slot="immunization-item"
      data-status={status}
      data-tone={tone}
      className={cn(striped && 'even:bg-muted/40', className)}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(immunization)}
          className={cn(
            'hover:bg-accent focus-visible:ring-ring/50 block w-full text-left outline-none focus-visible:ring-[3px]',
            rowPad(dense),
          )}
        >
          {body}
        </button>
      ) : (
        <div className={cn('block', rowPad(dense))}>{body}</div>
      )}
    </li>
  )
}

export interface ImmunizationListProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof immunizationListVariants> {
  immunizations: Immunization[]
  /** Defaults to `known` when there are entries, otherwise `unknown` (never `none`). */
  status?: ImmunizationListStatus
  /** `vaccine` (default): one group per vaccine, doses oldest first. `none`: one list, newest first. */
  groupBy?: 'vaccine' | 'none'
  /** Show at most this many rows (across groups, in display order) behind a "Show N more" control. */
  max?: number
  onSelect?: (immunization: Immunization) => void
  /** Card title. Defaults to "Immunizations". */
  title?: ReactNode
  /** Rendered at the end of the header. */
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
  /** When the "no immunizations recorded" statement was recorded, and by whom. */
  recordedAt?: DateInput
  recordedBy?: string
  /** Reference date for "N ago" after given dates. Defaults to today. */
  now?: DateInput
}

/** "12 given · 1 due · 1 overdue": the non-zero counts in `immunizationStatusOrder`. */
export function immunizationSummaryText(immunizations: Immunization[]): string {
  const counts = summarizeImmunizations(immunizations)
  return immunizationStatusOrder
    .filter((status) => counts[status] > 0)
    .map((status) => `${counts[status]} ${immunizationStatusLabel[status].toLowerCase()}`)
    .join(' · ')
}

interface DisplayGroup {
  vaccine: string | null
  entries: Immunization[]
  given: number
  of?: number
}

export function ImmunizationList({
  immunizations,
  status,
  groupBy = 'vaccine',
  max,
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 3,
  recordedAt,
  recordedBy,
  now,
  variant,
  dense,
  className,
  ...props
}: ImmunizationListProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: ImmunizationListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const striped = look === 'striped'
  const resolved: ImmunizationListStatus =
    status ?? (immunizations.length > 0 ? 'known' : 'unknown')

  const groups: DisplayGroup[] =
    groupBy === 'vaccine'
      ? groupImmunizations(immunizations)
      : immunizations.length
        ? [{ vaccine: null, entries: sortImmunizations(immunizations, 'desc'), given: 0 }]
        : []
  const total = immunizations.length
  const limit = max !== undefined && !expanded ? max : total
  const hidden = Math.max(0, total - limit)

  // Cap the rows across groups in display order: the first groups fill first.
  const visibleGroups: DisplayGroup[] = []
  for (let remaining = limit, i = 0; remaining > 0 && i < groups.length; i++) {
    const group = groups[i]!
    const slice = group.entries.slice(0, remaining)
    remaining -= slice.length
    if (slice.length) visibleGroups.push({ ...group, entries: slice })
  }

  const showList = !loading && resolved === 'known' && total > 0
  const summary = loading || resolved !== 'known' ? '' : immunizationSummaryText(immunizations)

  const skeleton = loading ? (
    <div className={cn('flex flex-col gap-2', rowPad(isDense))}>
      {Array.from({ length: loadingRows }, (_, i) => (
        <div key={i} data-slot="immunization-skeleton" className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-40" />
          {isDense ? null : <Skeleton className="h-3 w-24" />}
        </div>
      ))}
    </div>
  ) : null

  const statement = loading ? null : resolved === 'none' ? (
    <p
      data-slot="immunization-status-statement"
      data-status="none"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm', rowPad(isDense))}
    >
      <CircleCheck aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
      <span className="font-medium">{noneMessage}</span>
      {recordedAt || recordedBy ? (
        <span className="text-muted-foreground text-xs">
          {[
            'Recorded',
            recordedAt ? formatDate(recordedAt) : null,
            recordedBy ? `by ${recordedBy}` : null,
          ]
            .filter(Boolean)
            .join(' ')}
        </span>
      ) : null}
    </p>
  ) : resolved === 'unknown' || total === 0 ? (
    <p
      data-slot="immunization-status-statement"
      data-status="unknown"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm', rowPad(isDense))}
    >
      <CircleAlert aria-hidden="true" className="text-medkit-abnormal size-4 shrink-0" />
      <span className="text-medkit-abnormal font-semibold">{unknownMessage}</span>
    </p>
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
      data-slot="immunization-list"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={resolved}
      aria-busy={loading || undefined}
      className={cn(
        immunizationListVariants({ variant: look, dense: isDense }),
        (showList || statement) && 'pb-0',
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
          {title ?? 'Immunizations'}
        </CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {skeleton}
        {statement ? <div className="border-t pb-(--card-spacing)">{statement}</div> : null}
        {showList
          ? visibleGroups.map((group) => (
              <ImmunizationGroupSection
                key={group.vaccine ?? 'all'}
                group={group}
                dense={isDense}
                striped={striped}
                onSelect={onSelect}
                now={now}
                labelledBy={titleId}
              />
            ))
          : null}
        {more}
      </CardContent>
    </Card>
  )
}

function ImmunizationGroupSection({
  group,
  dense,
  striped,
  onSelect,
  now,
  labelledBy,
}: {
  group: DisplayGroup
  dense: boolean
  striped: boolean
  onSelect?: (immunization: Immunization) => void
  now?: DateInput
  labelledBy: string
}) {
  const nameId = useId()
  const grouped = group.vaccine !== null
  return (
    <section
      data-slot="immunization-group"
      data-vaccine={group.vaccine ?? 'all'}
      className="border-t"
    >
      {grouped ? (
        <h4 className="text-muted-foreground flex items-baseline gap-1.5 px-(--card-spacing) pt-2 pb-1 text-[11px] font-semibold tracking-[0.08em] uppercase">
          <span id={nameId}>{group.vaccine}</span>
          <span data-slot="immunization-dose-count" className="font-normal tracking-normal">
            {immunizationDoseCount(group)}
          </span>
        </h4>
      ) : null}
      <ul aria-labelledby={grouped ? nameId : labelledBy} className="divide-y">
        {group.entries.map((entry, index) => (
          <ImmunizationItem
            key={entry.id ?? `${entry.vaccine}-${index}`}
            immunization={entry}
            showVaccine={!grouped}
            dense={dense}
            striped={striped}
            onSelect={onSelect}
            now={now}
          />
        ))}
      </ul>
    </section>
  )
}
