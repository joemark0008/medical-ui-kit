import type { ComponentProps, KeyboardEvent, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ShieldAlert, ShieldCheck } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  allergyProminence,
  categoryLabel,
  severityLabel,
  sortAllergies,
  verificationLabel,
  type AllergyEntry,
  type AllergyStatus,
} from '@/components/allergy-list'
import { formatDate } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Allergy List, table design: the same `AllergyEntry[]` as `allergy-list`, laid out as a table
 * for reconciliation screens. One row per entry in the base's order (highest severity first,
 * refuted last), with the severity and the verification status always in words. On a narrow
 * container the Type and Recorded columns fold under the allergen. Same record as the list, so
 * you can swap one for the other without changing your data.
 */

/** The columns, in display order. */
export type AllergyTableColumn =
  'allergen' | 'type' | 'reaction' | 'severity' | 'recorded' | 'status'

export const allergyTableColumns: readonly AllergyTableColumn[] = [
  'allergen',
  'type',
  'reaction',
  'severity',
  'recorded',
  'status',
]

/** Column header words. Edit after install. */
export const allergyTableColumnLabel: Record<AllergyTableColumn, string> = {
  allergen: 'Allergen',
  type: 'Type',
  reaction: 'Reaction',
  severity: 'Severity',
  recorded: 'Recorded',
  status: 'Status',
}

/** Words for the `none` and `unknown` states. Edit after install. */
export const allergyListTableStatusMessage: Record<'none' | 'unknown', string> = {
  none: 'No known allergies',
  unknown: 'Allergy status not assessed',
}

/**
 * Looks of the table. A variant changes surfaces, rules and spacing only; columns, words and
 * behaviour are the same in every one. To add a look, add a key here and in `rowVariant`.
 */
export const allergyListTableVariants = cva('@container/allergy-table relative w-full', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default: 'bg-card overflow-hidden rounded-xl border',
      /** No frame or background: for embedding in a card, sheet or page section. */
      plain: '',
      /** Framed, with alternate rows tinted for long lists. */
      striped: 'bg-card overflow-hidden rounded-xl border',
    },
    /** One line per row: smaller type, tighter cells, no note. */
    dense: {
      true: 'text-xs [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type AllergyListTableVariant = NonNullable<
  VariantProps<typeof allergyListTableVariants>['variant']
>

const rowVariant: Record<AllergyListTableVariant, string> = {
  default: '',
  plain: '',
  striped: 'even:bg-muted/40',
}

/** "Drug allergy", "Food intolerance", "Allergy". */
export function allergyTypeLabel(entry: AllergyEntry): string {
  const kind = entry.type === 'intolerance' ? 'intolerance' : 'allergy'
  if (!entry.category) return kind === 'allergy' ? 'Allergy' : 'Intolerance'
  return `${categoryLabel[entry.category]} ${kind}`
}

/** "Onset 2 Mar 2019" and "Recorded 3 Jan 2026 by N. Panganiban, RN", the parts that exist. */
export function allergyRecordedParts(entry: AllergyEntry): string[] {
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
  return parts
}

const severityWordClass = {
  critical: 'text-medkit-critical font-semibold',
  abnormal: 'text-medkit-abnormal font-semibold',
} as const

const rowProminence = {
  critical:
    'bg-medkit-critical-soft hover:bg-medkit-critical-soft [&>td:first-child]:shadow-[inset_3px_0_0_var(--color-medkit-critical)]',
  abnormal: '[&>td:first-child]:shadow-[inset_3px_0_0_var(--color-medkit-abnormal)]',
} as const

/** Column header words read as eyebrow labels. */
const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

/** Type and Recorded only show from the `@xl` container width; below it they fold under the allergen. */
const wideOnly = 'hidden @xl/allergy-table:table-cell'

function Dash({ label }: { label: string }) {
  return (
    <span className="text-muted-foreground" aria-label={label}>
      —
    </span>
  )
}

export interface AllergyListTableProps
  extends Omit<ComponentProps<'div'>, 'onSelect'>, VariantProps<typeof allergyListTableVariants> {
  allergies: AllergyEntry[]
  /** Defaults to `known` when there are entries, otherwise `unknown` (never `none`). */
  status?: AllergyStatus
  /** `severity` (default): the base's order, highest first, refuted last. `none`: the input order. */
  sort?: 'severity' | 'none'
  loading?: boolean
  loadingRows?: number
  caption?: ReactNode
  /** When the "no known allergies" statement was recorded, and by whom. */
  recordedAt?: string | Date
  recordedBy?: string
  /** Row marked as selected. */
  selectedId?: string
  /** Makes rows interactive (click, Enter, Space). */
  onSelect?: (entry: AllergyEntry) => void
  /** Adds an Actions column (confirm, edit, remove); clicks inside it do not select the row. */
  renderActions?: (entry: AllergyEntry) => ReactNode
}

interface AllergyRowProps {
  entry: AllergyEntry
  look: AllergyListTableVariant
  dense: boolean
  selected: boolean
  onSelect?: (entry: AllergyEntry) => void
  renderActions?: (entry: AllergyEntry) => ReactNode
}

function AllergyRow({ entry, look, dense, selected, onSelect, renderActions }: AllergyRowProps) {
  const prominence = allergyProminence(entry)
  const refuted = entry.verification === 'refuted'
  const reactions = entry.reactions?.filter(Boolean) ?? []
  const recorded = allergyRecordedParts(entry)
  const type = allergyTypeLabel(entry)

  function keyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(entry)
    }
  }

  return (
    <TableRow
      data-slot="allergy-row"
      data-severity={entry.severity ?? 'none'}
      data-prominence={prominence ?? 'none'}
      data-verification={entry.verification ?? 'none'}
      data-state={selected ? 'selected' : undefined}
      aria-selected={onSelect ? selected : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect ? () => onSelect(entry) : undefined}
      onKeyDown={onSelect ? keyDown : undefined}
      className={cn(
        rowVariant[look],
        prominence && rowProminence[prominence],
        refuted && 'text-muted-foreground',
        onSelect &&
          'focus-visible:bg-muted/50 focus-visible:outline-ring/50 cursor-pointer outline-none focus-visible:-outline-offset-2 focus-visible:outline-2',
      )}
    >
      <TableCell className="whitespace-normal">
        <span
          data-slot="allergy-allergen"
          className={cn('font-medium [overflow-wrap:anywhere]', refuted && 'line-through')}
        >
          {entry.allergen}
        </span>
        <span
          data-slot="allergy-folded"
          className="text-muted-foreground block text-xs @xl/allergy-table:hidden"
        >
          {[type, ...recorded].join(' · ')}
        </span>
        {!dense && entry.note ? (
          <span data-slot="allergy-note" className="text-muted-foreground block text-xs">
            {entry.note}
          </span>
        ) : null}
      </TableCell>
      <TableCell className={wideOnly}>{type}</TableCell>
      <TableCell className="min-w-32 whitespace-normal">
        {reactions.length ? reactions.join(', ') : <Dash label="No reaction recorded" />}
      </TableCell>
      <TableCell>
        <span
          data-slot="allergy-severity"
          className={cn(
            prominence ? severityWordClass[prominence] : 'text-muted-foreground',
            !prominence && entry.severity && !refuted && 'text-foreground',
          )}
        >
          {entry.severity ? severityLabel[entry.severity] : 'Not recorded'}
        </span>
      </TableCell>
      <TableCell
        className={cn(
          wideOnly,
          'text-muted-foreground tabular-nums',
          !dense && 'whitespace-normal',
        )}
      >
        {recorded.length ? (
          dense ? (
            recorded.join(' · ')
          ) : (
            recorded.map((part) => (
              <span key={part} className="block">
                {part}
              </span>
            ))
          )
        ) : (
          <Dash label="Not recorded" />
        )}
      </TableCell>
      <TableCell>
        {entry.verification ? (
          <span
            data-slot="allergy-verification"
            className={cn(entry.verification === 'unconfirmed' && 'text-medkit-abnormal')}
          >
            {verificationLabel[entry.verification]}
          </span>
        ) : (
          <Dash label="Verification not recorded" />
        )}
      </TableCell>
      {renderActions ? (
        <TableCell
          className="text-right"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          {renderActions(entry)}
        </TableCell>
      ) : null}
    </TableRow>
  )
}

export function AllergyListTable({
  allergies,
  status,
  sort = 'severity',
  loading = false,
  loadingRows = 4,
  caption,
  recordedAt,
  recordedBy,
  selectedId,
  onSelect,
  renderActions,
  variant,
  dense,
  className,
  ...props
}: AllergyListTableProps) {
  const look: AllergyListTableVariant = variant ?? 'default'
  const isDense = dense ?? false
  const resolved: AllergyStatus = status ?? (allergies.length > 0 ? 'known' : 'unknown')
  const sorted = sortAllergies(allergies, sort)
  const columnCount = allergyTableColumns.length + (renderActions ? 1 : 0)
  const showRows = !loading && resolved === 'known' && sorted.length > 0

  const statement =
    resolved === 'none' ? (
      <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
        <ShieldCheck aria-hidden="true" className="text-medkit-normal size-4 shrink-0" />
        <span className="font-medium">{allergyListTableStatusMessage.none}</span>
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
      </span>
    ) : (
      <span className="text-medkit-abnormal inline-flex items-center gap-2 font-semibold">
        <ShieldAlert aria-hidden="true" className="size-4 shrink-0" />
        {allergyListTableStatusMessage.unknown}
      </span>
    )
  const statementStatus = resolved === 'none' ? 'none' : 'unknown'

  return (
    <div
      data-slot="allergy-list-table"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={resolved}
      aria-busy={loading || undefined}
      className={cn(allergyListTableVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {allergyTableColumns.map((column) => (
              <TableHead
                key={column}
                className={cn(headClass, (column === 'type' || column === 'recorded') && wideOnly)}
              >
                {allergyTableColumnLabel[column]}
              </TableHead>
            ))}
            {renderActions ? (
              <TableHead className={cn(headClass, 'text-right')}>
                <span className="sr-only">Actions</span>
              </TableHead>
            ) : null}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: loadingRows }, (_, i) => (
              <TableRow key={i} data-slot="allergy-skeleton" className={rowVariant[look]}>
                {Array.from({ length: columnCount }, (_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-4 w-full max-w-28" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : showRows ? (
            sorted.map((entry, index) => (
              <AllergyRow
                key={entry.id ?? `${entry.allergen}-${index}`}
                entry={entry}
                look={look}
                dense={isDense}
                selected={selectedId !== undefined && entry.id === selectedId}
                onSelect={onSelect}
                renderActions={renderActions}
              />
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columnCount}
                data-slot="allergy-empty"
                data-status={statementStatus}
                className={cn('text-center whitespace-normal', isDense ? 'h-14' : 'h-24')}
              >
                {statement}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
