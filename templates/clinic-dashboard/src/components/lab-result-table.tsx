import { useId, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowDown, ArrowUp, ArrowUpDown, TriangleAlert } from 'lucide-react'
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
  formatDateTime,
  formatLabDelta,
  formatLabRange,
  formatLabValue,
  groupLabResults,
  labFlagLabel,
  labFlagStatus,
  labResultStatusLabel,
  toDate,
  type LabFlagStatus,
  type LabPanel,
  type LabResult,
  type LabResultStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

export type LabResultTableSortKey = 'test' | 'value' | 'collectedAt'

export interface LabResultTableSort {
  key: LabResultTableSortKey
  direction: 'asc' | 'desc'
}

/** Heading of the panel that holds results without a `panel`. Edit after install. */
export const ungroupedPanelLabel = 'Other results'

/**
 * Looks of the table, the same four as `patient-table` so the two sit together. A variant
 * changes surfaces, rules and spacing only; columns, words and behaviour are the same in every
 * one. To add a look, add a key here and in `rowVariant`.
 */
export const labResultTableVariants = cva('relative w-full', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default: 'bg-card overflow-hidden rounded-xl border',
      /** No frame or background: for embedding in a card, sheet or page section. */
      plain: '',
      /** Framed, with alternate rows tinted for long reports. */
      striped: 'bg-card overflow-hidden rounded-xl border',
      /** Framed, with a shaded header and column rules: the classic LIS grid. */
      grid: 'bg-card overflow-hidden rounded-xl border [&_thead_tr]:bg-muted/40 [&_td:not(:last-child)]:border-r [&_th:not(:last-child)]:border-r',
    },
    /** One line per row: smaller type, tighter cells, no note or resulted time. */
    dense: {
      true: 'text-xs [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type LabResultTableVariant = NonNullable<
  VariantProps<typeof labResultTableVariants>['variant']
>

/** Per-row classes of each variant; kept on the row so hover, tint and selection still win. */
const rowVariant: Record<LabResultTableVariant, string> = {
  default: '',
  plain: '',
  striped: 'even:bg-muted/40',
  grid: '',
}

export interface LabResultTableProps
  extends
    Omit<ComponentProps<'div'>, 'onSelect' | 'results'>,
    VariantProps<typeof labResultTableVariants> {
  results: LabResult[]
  /** `panel` (default): a heading row per panel. `none`: one list without headings. */
  groupBy?: 'panel' | 'none'
  /** Show placeholder rows instead of data. */
  loading?: boolean
  /** Number of placeholder rows while loading. */
  loadingRows?: number
  /** Shown when there are no results and not loading. */
  emptyMessage?: ReactNode
  caption?: ReactNode
  /** Row marked as selected. */
  selectedId?: string
  /** Makes result rows interactive (click, Enter, Space). */
  onSelect?: (result: LabResult) => void
  /** Client-side sorting on the Test, Value and Collected headers, inside each panel. */
  sortable?: boolean
  defaultSort?: LabResultTableSort
  onSortChange?: (sort: LabResultTableSort) => void
  /** IANA zone for the collected and resulted times; defaults to the viewer's. */
  timeZone?: string
}

const COLUMN_COUNT = 5

/** Column headers read as eyebrow labels. */
const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

const flagClass: Record<LabFlagStatus, string> = {
  normal: 'text-muted-foreground',
  abnormal: 'text-medkit-abnormal font-semibold',
  critical: 'text-medkit-critical font-semibold',
}

function compare(a: LabResult, b: LabResult, sort: LabResultTableSort): number {
  const dir = sort.direction === 'asc' ? 1 : -1
  switch (sort.key) {
    case 'test':
      return a.test.localeCompare(b.test, undefined, { numeric: true }) * dir
    case 'value': {
      // Numbers by size; strings after them in both directions, among themselves by text.
      const an = typeof a.value === 'number'
      const bn = typeof b.value === 'number'
      if (an && bn) return ((a.value as number) - (b.value as number)) * dir
      if (an) return -1
      if (bn) return 1
      return String(a.value).localeCompare(String(b.value), undefined, { numeric: true }) * dir
    }
    case 'collectedAt': {
      // Results without a collected time go last in both directions.
      if (!a.collectedAt && !b.collectedAt) return 0
      if (!a.collectedAt) return 1
      if (!b.collectedAt) return -1
      return (toDate(a.collectedAt).getTime() - toDate(b.collectedAt).getTime()) * dir
    }
  }
}

/** A new array in `sort` order; the input order (and array) without a sort. Stable. */
export function sortLabResults(results: LabResult[], sort?: LabResultTableSort): LabResult[] {
  if (!sort) return results
  return [...results].sort((a, b) => compare(a, b, sort))
}

function Dash({ label }: { label?: string }) {
  return (
    <span className="text-muted-foreground" aria-label={label}>
      —
    </span>
  )
}

interface LabResultRowProps {
  result: LabResult
  look: LabResultTableVariant
  dense: boolean
  selected: boolean
  onSelect?: (result: LabResult) => void
  timeZone?: string
}

function LabResultRow({ result, look, dense, selected, onSelect, timeZone }: LabResultRowProps) {
  const criticalId = useId()
  const status: LabResultStatus = result.status ?? 'final'
  const cancelled = status === 'cancelled'
  const flag = cancelled ? undefined : result.flag
  const tone = flag ? labFlagStatus[flag] : undefined
  const critical = tone === 'critical'
  const numeric = typeof result.value === 'number'
  const delta = formatLabDelta(result.value, result.previous)
  const range = formatLabRange(result.range)

  function keyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(result)
    }
  }

  return (
    <TableRow
      data-slot="lab-result-row"
      data-flag={flag ?? 'none'}
      data-status={status}
      data-state={selected ? 'selected' : undefined}
      aria-selected={onSelect ? selected : undefined}
      aria-describedby={critical ? criticalId : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect ? () => onSelect(result) : undefined}
      onKeyDown={onSelect ? keyDown : undefined}
      className={cn(
        rowVariant[look],
        critical && 'bg-medkit-critical-soft hover:bg-medkit-critical-soft',
        cancelled && 'text-muted-foreground',
        onSelect && 'focus-visible:bg-muted/50 cursor-pointer outline-none',
      )}
    >
      <TableCell>
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className={cn('font-medium', critical && 'font-semibold')}>{result.test}</span>
          {result.code ? (
            <span
              data-slot="lab-code"
              className="text-muted-foreground font-mono text-xs"
              title={result.code}
            >
              {result.code}
            </span>
          ) : null}
          {status !== 'final' ? (
            <Badge
              variant="outline"
              data-slot="lab-status"
              className="h-5 px-1.5 text-[11px] font-medium"
            >
              {labResultStatusLabel[status]}
            </Badge>
          ) : null}
        </div>
        {!dense && result.note ? (
          <div data-slot="lab-note" className="text-muted-foreground text-xs">
            {result.note}
          </div>
        ) : null}
      </TableCell>
      <TableCell className={cn(numeric ? 'text-right tabular-nums' : 'text-left')}>
        {result.value === '' ? (
          <Dash label="No value" />
        ) : (
          <span className="font-medium">{formatLabValue(result.value)}</span>
        )}
        {numeric && result.unit ? (
          <span className="text-muted-foreground ml-1 text-xs">{result.unit}</span>
        ) : null}
        {delta ? (
          <span
            data-slot="lab-delta"
            className="text-muted-foreground ml-2 text-xs tabular-nums"
            title="Change from the previous result"
          >
            <span className="sr-only">Change </span>
            {delta}
          </span>
        ) : null}
      </TableCell>
      <TableCell className="text-muted-foreground tabular-nums">
        {range ?? <Dash label="No reference range" />}
      </TableCell>
      <TableCell>
        {flag && tone ? (
          <span
            data-slot="lab-flag"
            className={cn('inline-flex items-center gap-1', flagClass[tone])}
          >
            {critical ? <TriangleAlert aria-hidden="true" className="size-3.5 shrink-0" /> : null}
            {labFlagLabel[flag]}
            {critical ? (
              <span id={criticalId} className="sr-only">
                Critical result
              </span>
            ) : null}
          </span>
        ) : (
          <Dash label="Not flagged" />
        )}
      </TableCell>
      <TableCell className="tabular-nums">
        {result.collectedAt ? (
          <div>{formatDateTime(result.collectedAt, 'en-GB', timeZone)}</div>
        ) : (
          <Dash label="Collected time unknown" />
        )}
        {!dense && result.resultedAt ? (
          <div data-slot="lab-resulted" className="text-muted-foreground text-xs">
            Resulted {formatDateTime(result.resultedAt, 'en-GB', timeZone)}
          </div>
        ) : null}
      </TableCell>
    </TableRow>
  )
}

function PanelHeadingRow({ panel, timeZone }: { panel: LabPanel; timeZone?: string }) {
  const facts = [
    panel.collectedAt ? `Collected ${formatDateTime(panel.collectedAt, 'en-GB', timeZone)}` : null,
    panel.specimen,
    panel.lab,
  ].filter(Boolean)
  return (
    <TableRow data-slot="lab-panel-row" className="bg-muted/30 hover:bg-muted/30">
      <TableHead
        scope="colgroup"
        colSpan={COLUMN_COUNT}
        className="text-foreground h-9 text-sm font-semibold whitespace-normal"
      >
        {panel.name ?? ungroupedPanelLabel}
        {facts.map((fact) => (
          <span key={fact} className="text-muted-foreground text-xs font-normal">
            <span aria-hidden="true"> · </span>
            {fact}
          </span>
        ))}
      </TableHead>
    </TableRow>
  )
}

export function LabResultTable({
  results,
  groupBy = 'panel',
  loading = false,
  loadingRows = 5,
  emptyMessage = 'No results',
  caption,
  selectedId,
  onSelect,
  sortable = true,
  defaultSort,
  onSortChange,
  timeZone,
  variant,
  dense,
  className,
  ...props
}: LabResultTableProps) {
  const look: LabResultTableVariant = variant ?? 'default'
  const isDense = dense ?? false
  const [sort, setSort] = useState<LabResultTableSort | undefined>(defaultSort)
  const order = sortable ? sort : undefined
  const panels: LabPanel[] =
    groupBy === 'panel'
      ? groupLabResults(results).map((panel) => ({
          ...panel,
          results: sortLabResults(panel.results, order),
        }))
      : [{ name: null, results: sortLabResults(results, order) }]

  function toggleSort(key: LabResultTableSortKey) {
    const next: LabResultTableSort =
      sort?.key === key
        ? { key, direction: sort.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    setSort(next)
    onSortChange?.(next)
  }

  function header(label: string, key?: LabResultTableSortKey, className?: string) {
    if (!key || !sortable)
      return <TableHead className={cn(headClass, className)}>{label}</TableHead>
    const active = sort?.key === key
    const ariaSort = active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'
    const Icon = active ? (sort.direction === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown
    return (
      <TableHead aria-sort={ariaSort} className={cn(headClass, className)}>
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

  return (
    <div
      data-slot="lab-result-table"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(labResultTableVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {header('Test', 'test')}
            {header('Value', 'value', 'text-right [&>button]:-mr-2.5 [&>button]:ml-0')}
            <TableHead className={headClass}>Reference</TableHead>
            <TableHead className={headClass}>Flag</TableHead>
            {header('Collected', 'collectedAt')}
          </TableRow>
        </TableHeader>
        {loading ? (
          <TableBody>
            {Array.from({ length: loadingRows }, (_, i) => (
              <TableRow key={i} className={rowVariant[look]}>
                {Array.from({ length: COLUMN_COUNT }, (_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-4 w-full max-w-32" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        ) : results.length === 0 ? (
          <TableBody>
            <TableRow>
              <TableCell colSpan={COLUMN_COUNT} className="text-muted-foreground h-24 text-center">
                {emptyMessage}
              </TableCell>
            </TableRow>
          </TableBody>
        ) : (
          panels.map((panel) => (
            <TableBody
              key={panel.name ?? '\u0000'}
              data-slot="lab-panel"
              data-panel={panel.name ?? undefined}
            >
              {groupBy === 'panel' ? <PanelHeadingRow panel={panel} timeZone={timeZone} /> : null}
              {panel.results.map((result, index) => (
                <LabResultRow
                  key={result.id ?? `${result.test}-${index}`}
                  result={result}
                  look={look}
                  dense={isDense}
                  selected={selectedId !== undefined && result.id === selectedId}
                  onSelect={onSelect}
                  timeZone={timeZone}
                />
              ))}
            </TableBody>
          ))
        )}
      </Table>
    </div>
  )
}
