import { useState, type ComponentProps, type ReactNode } from 'react'
import { ChevronDown, ChevronUp, ShieldAlert, ShieldCheck } from 'lucide-react'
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
import { formatDate } from '@/lib/medkit'
import { cn } from '@/lib/utils'

export type AllergyCategory = 'drug' | 'food' | 'environmental' | 'other'
export type AllergyType = 'allergy' | 'intolerance'
export type AllergySeverity = 'mild' | 'moderate' | 'severe' | 'life-threatening'
export type AllergyVerification = 'confirmed' | 'unconfirmed' | 'refuted'
/** `known`: entries listed. `none`: asked, no known allergies. `unknown`: never assessed. */
export type AllergyStatus = 'known' | 'none' | 'unknown'

export interface AllergyEntry {
  id?: string
  allergen: string
  category?: AllergyCategory
  /** Defaults to `allergy`. */
  type?: AllergyType
  severity?: AllergySeverity
  reactions?: string[]
  onset?: string | Date
  note?: string
  verification?: AllergyVerification
  recordedAt?: string | Date
  recordedBy?: string
}

/*
 * Vocabulary. Edit the labels here to match your record system; the order of `severityRank`
 * drives the default sort (highest first).
 */
export const severityRank: Record<AllergySeverity, number> = {
  'life-threatening': 4,
  severe: 3,
  moderate: 2,
  mild: 1,
}

export const severityLabel: Record<AllergySeverity, string> = {
  'life-threatening': 'Life-threatening',
  severe: 'Severe',
  moderate: 'Moderate',
  mild: 'Mild',
}

export const categoryLabel: Record<AllergyCategory, string> = {
  drug: 'Drug',
  food: 'Food',
  environmental: 'Environmental',
  other: 'Other',
}

export const verificationLabel: Record<AllergyVerification, string> = {
  confirmed: 'Confirmed',
  unconfirmed: 'Unconfirmed',
  refuted: 'Refuted',
}

export type AllergyProminence = 'critical' | 'abnormal' | null

/** Life-threatening → critical, severe → abnormal, anything refuted → none. */
export function allergyProminence(entry: AllergyEntry): AllergyProminence {
  if (entry.verification === 'refuted') return null
  if (entry.severity === 'life-threatening') return 'critical'
  if (entry.severity === 'severe') return 'abnormal'
  return null
}

function sortKey(entry: AllergyEntry): number {
  if (entry.verification === 'refuted') return -1
  return entry.severity ? severityRank[entry.severity] : 0
}

/** Highest severity first, refuted last, stable within a group. `sort: 'none'` keeps the input. */
export function sortAllergies(
  entries: AllergyEntry[],
  sort: 'severity' | 'none' = 'severity',
): AllergyEntry[] {
  if (sort === 'none') return entries
  return entries
    .map((entry, index) => ({ entry, index }))
    .sort((a, b) => sortKey(b.entry) - sortKey(a.entry) || a.index - b.index)
    .map(({ entry }) => entry)
}

export interface AllergySummary {
  lifeThreatening: number
  severe: number
  total: number
}

/** Counts for the header line; refuted entries are not counted. */
export function summarizeAllergies(entries: AllergyEntry[]): AllergySummary {
  const active = entries.filter((e) => e.verification !== 'refuted')
  return {
    lifeThreatening: active.filter((e) => e.severity === 'life-threatening').length,
    severe: active.filter((e) => e.severity === 'severe').length,
    total: active.length,
  }
}

const prominenceClass: Record<NonNullable<AllergyProminence>, string> = {
  critical: 'bg-medkit-critical-soft shadow-[inset_3px_0_0_var(--color-medkit-critical)]',
  abnormal: 'shadow-[inset_3px_0_0_var(--color-medkit-abnormal)]',
}

const severityWordClass: Record<NonNullable<AllergyProminence>, string> = {
  critical: 'text-medkit-critical',
  abnormal: 'text-medkit-abnormal',
}

function metaLine(entry: AllergyEntry): string | null {
  const parts: string[] = []
  if (entry.onset) parts.push(`Onset ${formatDate(entry.onset)}`)
  if (entry.recordedAt || entry.recordedBy) {
    parts.push(
      [
        'Recorded',
        entry.recordedAt ? formatDate(entry.recordedAt) : null,
        entry.recordedBy ? `by ${entry.recordedBy}` : null,
      ]
        .filter(Boolean)
        .join(' '),
    )
  }
  return parts.length ? parts.join(' · ') : null
}

export interface AllergyItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  entry: AllergyEntry
  /** One line: allergen, severity word, truncated reactions. */
  dense?: boolean
  /** When given, the row is a button that reports the entry. */
  onSelect?: (entry: AllergyEntry) => void
}

/** One allergy row. Renders an `li`, so place it in a `ul`. */
export function AllergyItem({
  entry,
  dense = false,
  onSelect,
  className,
  ...props
}: AllergyItemProps) {
  const prominence = allergyProminence(entry)
  const refuted = entry.verification === 'refuted'
  const severity = entry.severity ? severityLabel[entry.severity] : 'Severity not recorded'
  const reactions = entry.reactions?.filter(Boolean) ?? []
  const reactionText = reactions.join(', ')
  const meta = metaLine(entry)

  const severityWord = (
    <span
      data-slot="allergy-severity"
      className={cn(
        'shrink-0 text-xs font-semibold',
        prominence ? severityWordClass[prominence] : 'text-muted-foreground',
        refuted && 'font-normal',
      )}
    >
      {severity}
    </span>
  )

  const body = dense ? (
    <span className="flex min-w-0 items-baseline gap-2">
      <span
        className={cn(
          'max-w-[60%] shrink-0 truncate font-medium',
          refuted && 'text-muted-foreground line-through',
        )}
      >
        {entry.allergen}
      </span>
      {severityWord}
      {entry.verification && entry.verification !== 'confirmed' ? (
        <span className="text-muted-foreground shrink-0 text-xs">
          {verificationLabel[entry.verification]}
        </span>
      ) : null}
      {reactionText ? (
        <span className="text-muted-foreground min-w-0 truncate text-xs" title={reactionText}>
          {reactionText}
        </span>
      ) : null}
    </span>
  ) : (
    <span className="flex items-start justify-between gap-3">
      <span className="flex min-w-0 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className={cn('font-semibold', refuted && 'text-muted-foreground line-through')}>
            {entry.allergen}
          </span>
          {entry.category ? (
            <span className="text-muted-foreground text-xs">{categoryLabel[entry.category]}</span>
          ) : null}
          {entry.type === 'intolerance' ? (
            <Badge variant="outline" className="h-5 px-1.5 text-[11px]">
              Intolerance
            </Badge>
          ) : null}
        </span>
        {reactions.length ? (
          <span className="text-sm">{reactionText}</span>
        ) : (
          <span className="text-muted-foreground text-sm">No reaction recorded</span>
        )}
        {meta ? <span className="text-muted-foreground text-xs">{meta}</span> : null}
        {entry.note ? <span className="text-muted-foreground text-xs">{entry.note}</span> : null}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-0.5">
        {severityWord}
        {entry.verification && entry.verification !== 'confirmed' ? (
          <span className="text-muted-foreground text-xs">
            {verificationLabel[entry.verification]}
          </span>
        ) : null}
      </span>
    </span>
  )

  return (
    <li
      data-slot="allergy-item"
      data-severity={entry.severity ?? 'none'}
      data-prominence={prominence ?? 'none'}
      className={cn(
        'bg-card',
        prominence && prominenceClass[prominence],
        refuted && 'bg-transparent',
        className,
      )}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(entry)}
          className={cn(
            'hover:bg-accent focus-visible:ring-ring/50 block w-full text-left outline-none focus-visible:ring-[3px]',
            dense ? 'px-2 py-1' : 'px-(--card-spacing,--spacing(4)) py-2.5',
          )}
        >
          {body}
        </button>
      ) : (
        <div
          className={cn('block', dense ? 'px-2 py-1' : 'px-(--card-spacing,--spacing(4)) py-2.5')}
        >
          {body}
        </div>
      )}
    </li>
  )
}

export interface AllergyListProps extends Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'> {
  allergies: AllergyEntry[]
  /** Defaults to `known` when there are entries, otherwise `unknown` (never `none`). */
  status?: AllergyStatus
  sort?: 'severity' | 'none'
  /** One line per entry, no card. Header shows only when `title` or `actions` is given. */
  dense?: boolean
  /** Show at most this many entries (after sorting) behind a "Show N more" control. */
  max?: number
  onSelect?: (entry: AllergyEntry) => void
  /** Card title. Defaults to "Allergies" (omitted in dense mode unless given). */
  title?: ReactNode
  /** Rendered at the end of the header. */
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
  /** When the "no known allergies" statement was recorded, and by whom. */
  recordedAt?: string | Date
  recordedBy?: string
}

export function AllergyList({
  allergies,
  status,
  sort = 'severity',
  dense = false,
  max,
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 3,
  recordedAt,
  recordedBy,
  className,
  ...props
}: AllergyListProps) {
  const [expanded, setExpanded] = useState(false)
  const resolved: AllergyStatus = status ?? (allergies.length > 0 ? 'known' : 'unknown')
  const sorted = sortAllergies(allergies, sort)
  const limit = max !== undefined && !expanded ? max : sorted.length
  const visible = sorted.slice(0, limit)
  const hidden = sorted.length - visible.length
  const summary = summarizeAllergies(allergies)
  const showList = !loading && resolved === 'known' && sorted.length > 0
  const rowPad = dense ? 'px-2 py-1' : 'px-(--card-spacing) py-2.5'

  const summaryLine = (() => {
    if (loading || resolved !== 'known') return null
    const parts: ReactNode[] = []
    if (summary.lifeThreatening)
      parts.push(
        <span key="lt" className="text-medkit-critical font-semibold">
          {summary.lifeThreatening} life-threatening
        </span>,
      )
    if (summary.severe)
      parts.push(
        <span key="s" className="text-medkit-abnormal font-semibold">
          {summary.severe} severe
        </span>,
      )
    if (!parts.length) parts.push(<span key="t">{summary.total} documented</span>)
    return (
      <span data-slot="allergy-summary" className="flex flex-wrap items-center gap-x-2">
        {parts.map((part, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">·</span> : null}
            {part}
          </span>
        ))}
      </span>
    )
  })()

  const statement = loading ? null : resolved === 'none' ? (
    <p
      data-slot="allergy-status"
      data-status="none"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm', rowPad)}
    >
      <ShieldCheck aria-hidden="true" className="text-medkit-normal size-4 shrink-0" />
      <span className="font-medium">No known allergies</span>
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
  ) : resolved === 'unknown' || sorted.length === 0 ? (
    <p
      data-slot="allergy-status"
      data-status="unknown"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm', rowPad)}
    >
      <ShieldAlert aria-hidden="true" className="text-medkit-abnormal size-4 shrink-0" />
      <span className="text-medkit-abnormal font-semibold">Allergy status not assessed</span>
      <span className="text-muted-foreground text-xs">No record of asking the patient.</span>
    </p>
  ) : null

  const list = showList ? (
    <ul data-slot="allergy-rows" className="divide-y">
      {visible.map((entry, index) => (
        <AllergyItem
          key={entry.id ?? `${entry.allergen}-${index}`}
          entry={entry}
          dense={dense}
          onSelect={onSelect}
        />
      ))}
    </ul>
  ) : null

  const more =
    showList && (hidden > 0 || (max !== undefined && expanded && sorted.length > max)) ? (
      <div className={cn('border-t', dense ? 'pt-1' : 'px-(--card-spacing) py-1.5')}>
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

  const skeleton = loading ? (
    <div className={cn('flex flex-col gap-2', rowPad)}>
      {Array.from({ length: loadingRows }, (_, i) => (
        <div
          key={i}
          data-slot="allergy-skeleton"
          className="flex items-center justify-between gap-3"
        >
          <Skeleton className={cn('h-4', dense ? 'w-40' : 'w-32')} />
          <Skeleton className="h-3 w-16" />
        </div>
      ))}
    </div>
  ) : null

  if (dense) {
    return (
      <div
        data-slot="allergy-list"
        data-status={resolved}
        aria-busy={loading || undefined}
        className={cn('flex flex-col gap-1', className)}
        {...(props as ComponentProps<'div'>)}
      >
        {title || actions ? (
          <div className="flex items-center justify-between gap-2 px-2">
            {title ? (
              <span className="text-muted-foreground text-[11px] font-semibold tracking-[0.08em] uppercase">
                {title}
              </span>
            ) : (
              <span />
            )}
            {actions ? <span className="flex items-center gap-2">{actions}</span> : null}
          </div>
        ) : null}
        {skeleton}
        {statement}
        {list}
        {more}
      </div>
    )
  }

  return (
    <Card
      data-slot="allergy-list"
      data-status={resolved}
      aria-busy={loading || undefined}
      className={cn('gap-3', (showList || statement) && 'pb-0', className)}
      {...props}
    >
      <CardHeader>
        <CardTitle>{title ?? 'Allergies'}</CardTitle>
        {summaryLine ? <CardDescription>{summaryLine}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {skeleton}
        {statement ? <div className="border-t pb-(--card-spacing)">{statement}</div> : null}
        {list ? <div className="border-t">{list}</div> : null}
        {more}
      </CardContent>
    </Card>
  )
}
