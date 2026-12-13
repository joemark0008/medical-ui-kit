import type { ComponentProps, KeyboardEvent, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CircleAlert, CircleCheck } from 'lucide-react'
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
import { formatProblemOnset, problemCode, type ProblemListStatus } from '@/components/problem-list'
import {
  formatAge,
  formatDate,
  problemOnsetDate,
  problemSeverityLabel,
  problemStatusLabel,
  problemStatusOrder,
  sortProblems,
  type DateInput,
  type Problem,
  type ProblemStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Problem List, table design: the same `Problem[]` as `problem-list`, laid out as a table for
 * reviewing a problem list at admission, handover or coding. One row group per status with a
 * heading row that names and counts it, in the base's order (active, chronic, inactive,
 * resolved; newest onset first). On a narrow container the Code and Recorded columns fold
 * under the problem. Same record as the list, so you can swap one for the other.
 */

/** The columns, in display order. */
export type ProblemTableColumn = 'problem' | 'code' | 'status' | 'onset' | 'recorded'

export const problemTableColumns: readonly ProblemTableColumn[] = [
  'problem',
  'code',
  'status',
  'onset',
  'recorded',
]

/** Column header words. Edit after install. */
export const problemTableColumnLabel: Record<ProblemTableColumn, string> = {
  problem: 'Problem',
  code: 'Code',
  status: 'Status',
  onset: 'Onset',
  recorded: 'Recorded / note',
}

/** Words for the `none` and `unknown` states. Edit after install. */
export const problemListTableStatusMessage: Record<'none' | 'unknown', string> = {
  none: 'No active problems',
  unknown: 'Problems not assessed',
}

/**
 * Looks of the table. A variant changes surfaces, rules and spacing only; columns, groups,
 * words and behaviour are the same in every one. To add a look, add a key here.
 */
export const problemListTableVariants = cva('@container/problem-table relative w-full', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default: 'bg-card overflow-hidden rounded-xl border',
      /** No frame or background: for embedding in a card, sheet or page section. */
      plain: '',
      /** Framed, with a shaded header and column rules: the coding-review grid. */
      grid: 'bg-card overflow-hidden rounded-xl border [&_thead_tr]:bg-muted/40 [&_td:not(:last-child)]:border-r [&_th:not(:last-child)]:border-r',
    },
    /** One line per row: smaller type, tighter cells, no note or "ago". */
    dense: {
      true: 'text-xs [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ProblemListTableVariant = NonNullable<
  VariantProps<typeof problemListTableVariants>['variant']
>

/** Column header words read as eyebrow labels. */
const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

/** Code and Recorded only show from the `@xl` container width; below it they fold under the problem. */
const wideOnly = 'hidden @xl/problem-table:table-cell'

function Dash({ label }: { label: string }) {
  return (
    <span className="text-muted-foreground" aria-label={label}>
      —
    </span>
  )
}

export interface ProblemListTableProps
  extends Omit<ComponentProps<'div'>, 'onSelect'>, VariantProps<typeof problemListTableVariants> {
  problems: Problem[]
  /** Defaults to `known` when there are problems, otherwise `unknown` (never `none`). */
  status?: ProblemListStatus
  /** `status` (default): a heading row per status in `problemStatusOrder`. `none`: one list. */
  groupBy?: 'status' | 'none'
  loading?: boolean
  loadingRows?: number
  caption?: ReactNode
  /** When the "no active problems" statement was recorded, and by whom. */
  recordedAt?: DateInput
  recordedBy?: string
  /** Row marked as selected. */
  selectedId?: string
  /** Makes problem rows interactive (click, Enter, Space). */
  onSelect?: (problem: Problem) => void
  /** Adds an Actions column; clicks inside it do not select the row. */
  renderActions?: (problem: Problem) => ReactNode
  /** Reference date for "N ago" after a dated onset. Defaults to today. */
  now?: DateInput
}

interface ProblemRowProps {
  problem: Problem
  dense: boolean
  selected: boolean
  onSelect?: (problem: Problem) => void
  renderActions?: (problem: Problem) => ReactNode
  now?: DateInput
}

function ProblemRow({ problem, dense, selected, onSelect, renderActions, now }: ProblemRowProps) {
  const status: ProblemStatus = problem.status ?? 'active'
  const past = status === 'resolved' || status === 'inactive'
  const code = problemCode(problem)
  const onset = formatProblemOnset(problem)
  const onsetDate = problemOnsetDate(problem)
  const recorded = problem.recordedBy ? `Recorded by ${problem.recordedBy}` : null
  const folded = [code, recorded].filter(Boolean).join(' · ')

  function keyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(problem)
    }
  }

  return (
    <TableRow
      data-slot="problem-row"
      data-status={status}
      data-severity={problem.severity ?? 'none'}
      data-state={selected ? 'selected' : undefined}
      aria-selected={onSelect ? selected : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect ? () => onSelect(problem) : undefined}
      onKeyDown={onSelect ? keyDown : undefined}
      className={cn(
        past && 'text-muted-foreground',
        onSelect &&
          'focus-visible:bg-muted/50 focus-visible:outline-ring/50 cursor-pointer outline-none focus-visible:-outline-offset-2 focus-visible:outline-2',
      )}
    >
      <TableCell className="min-w-40 whitespace-normal">
        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span data-slot="problem-name" className="font-medium">
            {problem.name}
          </span>
          {problem.severity ? (
            <span
              data-slot="problem-severity"
              className={cn(
                'text-xs',
                problem.severity === 'severe'
                  ? 'text-medkit-abnormal font-semibold'
                  : 'text-muted-foreground',
              )}
            >
              {problemSeverityLabel[problem.severity]}
            </span>
          ) : null}
        </span>
        {folded || (!dense && problem.note) ? (
          <span
            data-slot="problem-folded"
            className="text-muted-foreground block text-xs @xl/problem-table:hidden"
          >
            {folded ? <span className="block">{folded}</span> : null}
            {!dense && problem.note ? <span className="block">{problem.note}</span> : null}
          </span>
        ) : null}
      </TableCell>
      <TableCell className={cn(wideOnly, 'font-mono text-xs')}>
        {code ?? <Dash label="No code" />}
      </TableCell>
      <TableCell>
        <span data-slot="problem-status">{problemStatusLabel[status]}</span>
      </TableCell>
      <TableCell className="tabular-nums">
        {onset ? (
          <>
            <span data-slot="problem-onset">{onset}</span>
            {!dense && onsetDate ? (
              <span className="text-muted-foreground block text-xs">
                {formatAge(onsetDate, now)} ago
              </span>
            ) : null}
          </>
        ) : (
          <Dash label="No onset" />
        )}
      </TableCell>
      <TableCell className={cn(wideOnly, 'min-w-40 whitespace-normal')}>
        {recorded || (!dense && problem.note) ? (
          <>
            {recorded ? <span className="block">{recorded}</span> : null}
            {!dense && problem.note ? (
              <span data-slot="problem-note" className="text-muted-foreground block text-xs">
                {problem.note}
              </span>
            ) : null}
          </>
        ) : (
          <Dash label="Not recorded" />
        )}
      </TableCell>
      {renderActions ? (
        <TableCell
          className="text-right"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          {renderActions(problem)}
        </TableCell>
      ) : null}
    </TableRow>
  )
}

export function ProblemListTable({
  problems,
  status,
  groupBy = 'status',
  loading = false,
  loadingRows = 4,
  caption,
  recordedAt,
  recordedBy,
  selectedId,
  onSelect,
  renderActions,
  now,
  variant,
  dense,
  className,
  ...props
}: ProblemListTableProps) {
  const look: ProblemListTableVariant = variant ?? 'default'
  const isDense = dense ?? false
  const resolved: ProblemListStatus = status ?? (problems.length > 0 ? 'known' : 'unknown')
  const sorted = sortProblems(problems)
  const columnCount = problemTableColumns.length + (renderActions ? 1 : 0)
  const showRows = !loading && resolved === 'known' && sorted.length > 0

  const groups: { status: ProblemStatus | null; problems: Problem[] }[] =
    groupBy === 'status'
      ? problemStatusOrder
          .map((s) => ({ status: s, problems: sorted.filter((p) => (p.status ?? 'active') === s) }))
          .filter((group) => group.problems.length > 0)
      : [{ status: null, problems: sorted }]

  const statement =
    resolved === 'none' ? (
      <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
        <CircleCheck aria-hidden="true" className="text-medkit-normal size-4 shrink-0" />
        <span className="font-medium">{problemListTableStatusMessage.none}</span>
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
        <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
        {problemListTableStatusMessage.unknown}
      </span>
    )

  return (
    <div
      data-slot="problem-list-table"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={resolved}
      aria-busy={loading || undefined}
      className={cn(problemListTableVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {problemTableColumns.map((column) => (
              <TableHead
                key={column}
                className={cn(headClass, (column === 'code' || column === 'recorded') && wideOnly)}
              >
                {problemTableColumnLabel[column]}
              </TableHead>
            ))}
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
              <TableRow key={i} data-slot="problem-skeleton">
                {Array.from({ length: columnCount }, (_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-4 w-full max-w-28" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        ) : showRows ? (
          groups.map((group) => (
            <TableBody
              key={group.status ?? 'all'}
              data-slot="problem-group"
              data-status={group.status ?? 'all'}
            >
              {group.status ? (
                <TableRow data-slot="problem-group-row" className="bg-muted/30 hover:bg-muted/30">
                  <TableHead
                    scope="colgroup"
                    colSpan={columnCount}
                    className="text-foreground h-9 text-sm font-semibold whitespace-normal"
                  >
                    {problemStatusLabel[group.status]}
                    <span className="text-muted-foreground font-normal">
                      {' '}
                      ({group.problems.length})
                    </span>
                  </TableHead>
                </TableRow>
              ) : null}
              {group.problems.map((problem, index) => (
                <ProblemRow
                  key={problem.id ?? `${problem.name}-${index}`}
                  problem={problem}
                  dense={isDense}
                  selected={selectedId !== undefined && problem.id === selectedId}
                  onSelect={onSelect}
                  renderActions={renderActions}
                  now={now}
                />
              ))}
            </TableBody>
          ))
        ) : (
          <TableBody>
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columnCount}
                data-slot="problem-empty"
                data-status={resolved === 'none' ? 'none' : 'unknown'}
                className={cn('text-center whitespace-normal', isDense ? 'h-14' : 'h-24')}
              >
                {statement}
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>
    </div>
  )
}
