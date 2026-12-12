import { useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CircleAlert,
  PauseCircle,
  TriangleAlert,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
  formatDate,
  groupMedications,
  medicationStatusLabel,
  medicationStatusOrder,
  toDate,
  type Medication,
  type MedicationStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Medication List, table design: the same `Medication[]` as `medication-list`, laid out as a
 * table for MAR-style screens, reconciliation and pharmacy review. One row group per status
 * with a heading row that names and counts it; sortable; rows selectable; an actions column.
 * Same record as the card list, so you can swap one for the other without changing your data.
 */

/** The columns, in display order. `columns` picks from these; Medication and Status always show. */
export type MedicationTableColumn =
  | 'medication'
  | 'dose'
  | 'route'
  | 'frequency'
  | 'indication'
  | 'prescriber'
  | 'startDate'
  | 'stopDate'
  | 'status'

export const medicationTableColumns: readonly MedicationTableColumn[] = [
  'medication',
  'dose',
  'route',
  'frequency',
  'indication',
  'prescriber',
  'startDate',
  'stopDate',
  'status',
]

/** Column header words. Edit after install. */
export const medicationTableColumnLabel: Record<MedicationTableColumn, string> = {
  medication: 'Medication',
  dose: 'Dose',
  route: 'Route',
  frequency: 'Frequency',
  indication: 'Indication',
  prescriber: 'Prescriber',
  startDate: 'Started',
  stopDate: 'Stopped',
  status: 'Status',
}

/** Columns that `columns` cannot hide: a MAR row without its name or status means nothing. */
const fixedColumns: readonly MedicationTableColumn[] = ['medication', 'status']

/** Accessible label of the dash shown for a missing value, per column. */
const missingLabel: Record<Exclude<MedicationTableColumn, 'medication' | 'status'>, string> = {
  dose: 'No dose',
  route: 'No route',
  frequency: 'No frequency',
  indication: 'No indication',
  prescriber: 'No prescriber',
  startDate: 'No start date',
  stopDate: 'No stop date',
}

export type MedicationListTableSortKey = 'name' | 'startDate' | 'stopDate' | 'status'

export interface MedicationListTableSort {
  key: MedicationListTableSortKey
  direction: 'asc' | 'desc'
}

/** Which sort key each sortable column uses. Dose, route, frequency and the like are free text. */
const sortKeyOf: Partial<Record<MedicationTableColumn, MedicationListTableSortKey>> = {
  medication: 'name',
  startDate: 'startDate',
  stopDate: 'stopDate',
  status: 'status',
}

/**
 * `known`: the rows are the list (an empty list shows `emptyMessage`). `none`: reviewed, no
 * current medications. `unknown`: not reconciled. The last two only describe an empty list.
 */
export type MedicationListTableStatus = 'known' | 'none' | 'unknown'

/** Words for the `none` and `unknown` states. Edit after install. */
export const medicationListTableStatusMessage: Record<'none' | 'unknown', string> = {
  none: 'No current medications',
  unknown: 'Medications not reconciled',
}

/**
 * Looks of the table, the same four as `patient-table` and `lab-result-table`. A variant
 * changes surfaces, rules and spacing only; columns, words and behaviour are the same in every
 * one. To add a look, add a key here and in `rowVariant`.
 */
export const medicationListTableVariants = cva('relative w-full', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default: 'bg-card overflow-hidden rounded-xl border',
      /** No frame or background: for embedding in a card, sheet or page section. */
      plain: '',
      /** Framed, with alternate rows tinted for long reviews. */
      striped: 'bg-card overflow-hidden rounded-xl border',
      /** Framed, with a shaded header and column rules: the classic MAR grid. */
      grid: 'bg-card overflow-hidden rounded-xl border [&_thead_tr]:bg-muted/40 [&_td:not(:last-child)]:border-r [&_th:not(:last-child)]:border-r',
    },
    /** One line per row: smaller type, tighter cells, no note; Indication off by default. */
    dense: {
      true: 'text-xs [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type MedicationListTableVariant = NonNullable<
  VariantProps<typeof medicationListTableVariants>['variant']
>

/** Per-row classes of each variant; kept on the row so hover, tint and selection still win. */
const rowVariant: Record<MedicationListTableVariant, string> = {
  default: '',
  plain: '',
  striped: 'even:bg-muted/40',
  grid: '',
}

export interface MedicationListTableProps
  extends
    Omit<ComponentProps<'div'>, 'onSelect'>,
    VariantProps<typeof medicationListTableVariants> {
  medications: Medication[]
  /** Describes an empty list; `known` (default) shows `emptyMessage`. Rows always win. */
  status?: MedicationListTableStatus
  /** `status` (default): a heading row per status in `medicationStatusOrder`. `none`: one list. */
  groupBy?: 'status' | 'none'
  /** Columns to show, in the fixed order; Medication and Status always show. Default: all (no Indication when dense). */
  columns?: MedicationTableColumn[]
  /** Show placeholder rows instead of data. */
  loading?: boolean
  /** Number of placeholder rows while loading. */
  loadingRows?: number
  /** Shown when there are no medications, not loading and `status` is `known`. */
  emptyMessage?: ReactNode
  caption?: ReactNode
  /** Row marked as selected. */
  selectedId?: string
  /** Makes medication rows interactive (click, Enter, Space). */
  onSelect?: (medication: Medication) => void
  /** Adds an Actions column; clicks inside it do not select the row. */
  renderActions?: (medication: Medication) => ReactNode
  /** Client-side sorting on the Medication, Started, Stopped and Status headers, inside each group. */
  sortable?: boolean
  defaultSort?: MedicationListTableSort
  onSortChange?: (sort: MedicationListTableSort) => void
  /** Accepted for parity with the other items; the table computes nothing from today. */
  now?: Date
}

/** Column headers read as eyebrow labels. */
const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

function compare(a: Medication, b: Medication, sort: MedicationListTableSort): number {
  const dir = sort.direction === 'asc' ? 1 : -1
  switch (sort.key) {
    case 'name':
      return a.name.localeCompare(b.name, undefined, { numeric: true }) * dir
    case 'status':
      return (
        (medicationStatusOrder.indexOf(a.status ?? 'active') -
          medicationStatusOrder.indexOf(b.status ?? 'active')) *
        dir
      )
    case 'startDate':
    case 'stopDate': {
      // Rows without the date go last in both directions.
      const av = a[sort.key]
      const bv = b[sort.key]
      if (!av && !bv) return 0
      if (!av) return 1
      if (!bv) return -1
      return (toDate(av).getTime() - toDate(bv).getTime()) * dir
    }
  }
}

/** A new array in `sort` order; the input order (and array) without a sort. Stable. */
export function sortMedications(
  medications: Medication[],
  sort?: MedicationListTableSort,
): Medication[] {
  if (!sort) return medications
  return [...medications].sort((a, b) => compare(a, b, sort))
}

/** `columns` in display order with the fixed ones added; by default all, minus Indication when dense. */
function visibleColumns(
  columns: MedicationTableColumn[] | undefined,
  dense: boolean,
): MedicationTableColumn[] {
  if (columns) {
    return medicationTableColumns.filter(
      (column) => fixedColumns.includes(column) || columns.includes(column),
    )
  }
  return medicationTableColumns.filter((column) => !(dense && column === 'indication'))
}

function Dash({ label }: { label: string }) {
  return (
    <span className="text-muted-foreground" aria-label={label}>
      —
    </span>
  )
}

interface MedicationRowProps {
  medication: Medication
  columns: MedicationTableColumn[]
  look: MedicationListTableVariant
  dense: boolean
  selected: boolean
  onSelect?: (medication: Medication) => void
  renderActions?: (medication: Medication) => ReactNode
}

function MedicationRow({
  medication,
  columns,
  look,
  dense,
  selected,
  onSelect,
  renderActions,
}: MedicationRowProps) {
  const status: MedicationStatus = medication.status ?? 'active'
  const stopped = status === 'discontinued'

  function keyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(medication)
    }
  }

  function cell(column: MedicationTableColumn): ReactNode {
    switch (column) {
      case 'medication':
        return (
          <>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="font-medium">{medication.name}</span>
              {medication.highAlert ? (
                <Badge
                  variant="outline"
                  data-slot="medication-high-alert"
                  className="border-medkit-critical/40 bg-medkit-critical-soft text-medkit-critical h-5 gap-1 px-1.5 text-[11px] font-semibold"
                >
                  <TriangleAlert aria-hidden="true" />
                  High alert
                </Badge>
              ) : null}
            </div>
            {!dense && medication.note ? (
              <div data-slot="medication-note" className="text-muted-foreground text-xs">
                {medication.note}
              </div>
            ) : null}
          </>
        )
      case 'status':
        return (
          <span
            data-slot="medication-status"
            className={cn(
              'inline-flex items-center gap-1',
              status === 'held' && 'text-medkit-abnormal font-semibold',
              stopped && 'text-muted-foreground',
            )}
          >
            {status === 'held' ? (
              <PauseCircle aria-hidden="true" className="size-3.5 shrink-0" />
            ) : null}
            {medicationStatusLabel[status]}
          </span>
        )
      case 'startDate':
      case 'stopDate': {
        const value = medication[column]
        return value ? formatDate(value) : <Dash label={missingLabel[column]} />
      }
      default: {
        const value = medication[column]
        return value ? value : <Dash label={missingLabel[column]} />
      }
    }
  }

  return (
    <TableRow
      data-slot="medication-row"
      data-status={status}
      data-high-alert={medication.highAlert || undefined}
      data-state={selected ? 'selected' : undefined}
      aria-selected={onSelect ? selected : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect ? () => onSelect(medication) : undefined}
      onKeyDown={onSelect ? keyDown : undefined}
      className={cn(
        rowVariant[look],
        stopped && 'text-muted-foreground',
        onSelect &&
          'focus-visible:bg-muted/50 focus-visible:outline-ring/50 cursor-pointer outline-none focus-visible:-outline-offset-2 focus-visible:outline-2',
      )}
    >
      {columns.map((column) => (
        <TableCell
          key={column}
          className={cn(
            column === 'medication' && 'whitespace-normal',
            (column === 'startDate' || column === 'stopDate') && 'tabular-nums',
          )}
        >
          {cell(column)}
        </TableCell>
      ))}
      {renderActions ? (
        <TableCell
          className="text-right"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          {renderActions(medication)}
        </TableCell>
      ) : null}
    </TableRow>
  )
}

function GroupHeadingRow({
  status,
  count,
  columnCount,
}: {
  status: MedicationStatus
  count: number
  columnCount: number
}) {
  return (
    <TableRow data-slot="medication-group-row" className="bg-muted/30 hover:bg-muted/30">
      <TableHead
        scope="colgroup"
        colSpan={columnCount}
        className="text-foreground h-9 text-sm font-semibold whitespace-normal"
      >
        {medicationStatusLabel[status]}
        <span className="text-muted-foreground font-normal"> ({count})</span>
      </TableHead>
    </TableRow>
  )
}

export function MedicationListTable({
  medications,
  status = 'known',
  groupBy = 'status',
  columns: columnsProp,
  loading = false,
  loadingRows = 5,
  emptyMessage = 'No medications',
  caption,
  selectedId,
  onSelect,
  renderActions,
  sortable = true,
  defaultSort,
  onSortChange,
  now: _now,
  variant,
  dense,
  className,
  ...props
}: MedicationListTableProps) {
  const look: MedicationListTableVariant = variant ?? 'default'
  const isDense = dense ?? false
  const [sort, setSort] = useState<MedicationListTableSort | undefined>(defaultSort)
  const order = sortable ? sort : undefined
  const columns = visibleColumns(columnsProp, isDense)
  const columnCount = columns.length + (renderActions ? 1 : 0)

  const groups: { status: MedicationStatus | null; medications: Medication[] }[] =
    groupBy === 'status'
      ? groupMedications(medications).map((group) => ({
          ...group,
          medications: sortMedications(group.medications, order),
        }))
      : [{ status: null, medications: sortMedications(medications, order) }]

  function toggleSort(key: MedicationListTableSortKey) {
    const next: MedicationListTableSort =
      sort?.key === key
        ? { key, direction: sort.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    setSort(next)
    onSortChange?.(next)
  }

  function header(column: MedicationTableColumn) {
    const label = medicationTableColumnLabel[column]
    const key = sortKeyOf[column]
    if (!key || !sortable)
      return (
        <TableHead key={column} className={headClass}>
          {label}
        </TableHead>
      )
    const active = sort?.key === key
    const ariaSort = active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'
    const Icon = active ? (sort.direction === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown
    return (
      <TableHead key={column} aria-sort={ariaSort} className={headClass}>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="-ml-2.5 h-8 text-xs font-semibold tracking-wider uppercase"
          onClick={() => toggleSort(key)}
        >
          {label}
          <Icon aria-hidden="true" data-icon="inline-end" className="text-muted-foreground" />
        </Button>
      </TableHead>
    )
  }

  const emptyRow =
    status === 'unknown' ? (
      <span className="text-medkit-abnormal inline-flex items-center gap-2 font-semibold">
        <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
        {medicationListTableStatusMessage.unknown}
      </span>
    ) : status === 'none' ? (
      medicationListTableStatusMessage.none
    ) : (
      emptyMessage
    )

  return (
    <div
      data-slot="medication-list-table"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(medicationListTableVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {columns.map(header)}
            {renderActions ? (
              <TableHead className={cn(headClass, 'text-right')}>
                <span className="sr-only">Actions</span>
              </TableHead>
            ) : null}
          </TableRow>
        </TableHeader>
        {loading ? (
          <TableBody>
            {Array.from({ length: loadingRows }, (_, i) => (
              <TableRow key={i} className={rowVariant[look]}>
                {Array.from({ length: columnCount }, (_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-4 w-full max-w-32" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        ) : medications.length === 0 ? (
          <TableBody>
            <TableRow>
              <TableCell
                colSpan={columnCount}
                data-slot="medication-empty"
                data-status={status}
                className={cn('h-24 text-center', status !== 'unknown' && 'text-muted-foreground')}
              >
                {emptyRow}
              </TableCell>
            </TableRow>
          </TableBody>
        ) : (
          groups.map((group) => (
            <TableBody
              key={group.status ?? 'all'}
              data-slot="medication-group"
              data-status={group.status ?? 'all'}
            >
              {group.status ? (
                <GroupHeadingRow
                  status={group.status}
                  count={group.medications.length}
                  columnCount={columnCount}
                />
              ) : null}
              {group.medications.map((medication, index) => (
                <MedicationRow
                  key={medication.id ?? `${medication.name}-${index}`}
                  medication={medication}
                  columns={columns}
                  look={look}
                  dense={isDense}
                  selected={selectedId !== undefined && medication.id === selectedId}
                  onSelect={onSelect}
                  renderActions={renderActions}
                />
              ))}
            </TableBody>
          ))
        )}
      </Table>
    </div>
  )
}
