import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, ChevronUp, CircleAlert, CircleCheck } from 'lucide-react'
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
 * Looks of the list. A variant changes the frame and the row surfaces only: groups, rows, words
 * and behaviour are the same in every one. Applied on the shadcn `Card`; `dense` strips the
 * frame and tightens the spacing so the list reads as one line per problem. To add a look, add
 * a key here.
 */
export const problemListVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet, a popover or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Framed, with zebra rows for long histories. */
      striped: '',
    },
    /** One line per row, no frame: for long lists and side panels. */
    dense: {
      true: 'gap-1 rounded-none bg-transparent py-0 shadow-none ring-0 [--card-spacing:--spacing(2)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ProblemListVariant = NonNullable<VariantProps<typeof problemListVariants>['variant']>

/** `known`: problems listed. `none`: assessed, no active problems. `unknown`: never assessed. */
export type ProblemListStatus = 'known' | 'none' | 'unknown'

/** "ICD-10 E11.9": the code with its system, verbatim; `null` without a code. */
export function problemCode(problem: Problem): string | null {
  if (!problem.code) return null
  return [problem.code.system, problem.code.value].filter(Boolean).join(' ')
}

/** "12 Apr 2026" for a dated onset, the text itself for a free-text onset, `null` without one. */
export function formatProblemOnset(problem: Problem): string | null {
  const date = problemOnsetDate(problem)
  if (date) return formatDate(date)
  if (typeof problem.onset === 'string' && problem.onset.trim()) return problem.onset
  return null
}

const rowPad = (dense: boolean) =>
  dense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'

export interface ProblemItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  problem: Problem
  /** One line: name, code, onset and severity word; no recorded-by line or note. */
  dense?: boolean
  /** Zebra surface on even rows (the `striped` look). */
  striped?: boolean
  /** When given, the row is a button that reports the problem. */
  onSelect?: (problem: Problem) => void
  /** Reference date for "N ago" after a dated onset. Defaults to today. */
  now?: DateInput
}

/** One problem row. Renders an `li`, so place it in a `ul`. */
export function ProblemItem({
  problem,
  dense = false,
  striped = false,
  onSelect,
  now,
  className,
  ...props
}: ProblemItemProps) {
  const status: ProblemStatus = problem.status ?? 'active'
  const past = status === 'resolved' || status === 'inactive'
  const code = problemCode(problem)
  const onset = formatProblemOnset(problem)
  const onsetDate = problemOnsetDate(problem)
  const ago = onsetDate ? `${formatAge(onsetDate, now)} ago` : null

  const severity = problem.severity ? (
    problem.severity === 'severe' ? (
      <Badge
        variant="outline"
        data-slot="problem-severity"
        className="border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal h-5 px-1.5 text-[11px] font-semibold"
      >
        {problemSeverityLabel.severe}
      </Badge>
    ) : (
      <span data-slot="problem-severity" className="text-muted-foreground text-xs font-medium">
        {problemSeverityLabel[problem.severity]}
      </span>
    )
  ) : null

  const codeText = code ? (
    <span
      data-slot="problem-code"
      className="text-muted-foreground shrink-0 font-mono text-xs"
      title={code}
    >
      {code}
    </span>
  ) : null

  const body = dense ? (
    <span className="flex min-w-0 items-baseline gap-2">
      <span className={cn('min-w-0 truncate font-medium', past && 'text-muted-foreground')}>
        {problem.name}
      </span>
      {codeText}
      {onset ? (
        <span className="text-muted-foreground min-w-0 truncate text-xs">Onset {onset}</span>
      ) : null}
      <span className="ml-auto flex shrink-0 items-center gap-2">{severity}</span>
    </span>
  ) : (
    <span className="flex items-start justify-between gap-3">
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className={cn('font-semibold', past && 'text-muted-foreground')}>
            {problem.name}
          </span>
          {codeText}
        </span>
        {onset ? (
          <span className={cn('text-sm', past && 'text-muted-foreground')}>
            Onset {onset}
            {ago ? <span className="text-muted-foreground"> · {ago}</span> : null}
          </span>
        ) : null}
        {problem.recordedBy ? (
          <span className="text-muted-foreground text-xs">Recorded by {problem.recordedBy}</span>
        ) : null}
        {problem.note ? (
          <span className="text-muted-foreground text-xs">{problem.note}</span>
        ) : null}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">{severity}</span>
    </span>
  )

  return (
    <li
      data-slot="problem-item"
      data-status={status}
      data-severity={problem.severity ?? 'none'}
      className={cn(striped && 'even:bg-muted/40', className)}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(problem)}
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

export interface ProblemListProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof problemListVariants> {
  problems: Problem[]
  /** Defaults to `known` when there are problems, otherwise `unknown` (never `none`). */
  status?: ProblemListStatus
  /** `status` (default): one group per status in `problemStatusOrder`. `none`: one sorted list. */
  groupBy?: 'status' | 'none'
  /** Show at most this many rows (across groups, in display order) behind a "Show N more" control. */
  max?: number
  onSelect?: (problem: Problem) => void
  /** Card title. Defaults to "Problems". */
  title?: ReactNode
  /** Rendered at the end of the header. */
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
  /** When the "no active problems" statement was recorded, and by whom. */
  recordedAt?: DateInput
  recordedBy?: string
  /** Reference date for "N ago" after dated onsets. Defaults to today. */
  now?: DateInput
}

function summarize(problems: Problem[]): string {
  const count = (status: ProblemStatus) =>
    problems.filter((p) => (p.status ?? 'active') === status).length
  const active = count('active')
  const chronic = count('chronic')
  const parts: string[] = []
  if (active) parts.push(`${active} active`)
  if (chronic) parts.push(`${chronic} chronic`)
  if (!parts.length) {
    parts.push('None active')
    const inactive = count('inactive')
    const resolved = count('resolved')
    if (inactive) parts.push(`${inactive} inactive`)
    if (resolved) parts.push(`${resolved} resolved`)
  }
  return parts.join(' · ')
}

export function ProblemList({
  problems,
  status,
  groupBy = 'status',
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
}: ProblemListProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: ProblemListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const striped = look === 'striped'
  const resolved: ProblemListStatus = status ?? (problems.length > 0 ? 'known' : 'unknown')

  const sorted = sortProblems(problems)
  const groups =
    groupBy === 'status'
      ? problemStatusOrder
          .map((s) => ({ status: s, problems: sorted.filter((p) => (p.status ?? 'active') === s) }))
          .filter((group) => group.problems.length > 0)
      : sorted.length
        ? [{ status: null, problems: sorted }]
        : []
  const total = sorted.length
  const limit = max !== undefined && !expanded ? max : total
  const hidden = Math.max(0, total - limit)

  // Cap the rows across groups in display order: the first groups fill first.
  let remaining = limit
  const visibleGroups = groups
    .map((group) => {
      const slice = group.problems.slice(0, Math.max(0, remaining))
      remaining -= slice.length
      return { ...group, problems: slice }
    })
    .filter((group) => group.problems.length > 0)

  const showList = !loading && resolved === 'known' && total > 0
  const summary = loading || resolved !== 'known' ? '' : summarize(problems)

  const skeleton = loading ? (
    <div className={cn('flex flex-col gap-2', rowPad(isDense))}>
      {Array.from({ length: loadingRows }, (_, i) => (
        <div key={i} data-slot="problem-skeleton" className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-40" />
          {isDense ? null : <Skeleton className="h-3 w-24" />}
        </div>
      ))}
    </div>
  ) : null

  const statement = loading ? null : resolved === 'none' ? (
    <p
      data-slot="problem-status"
      data-status="none"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm', rowPad(isDense))}
    >
      <CircleCheck aria-hidden="true" className="text-medkit-normal size-4 shrink-0" />
      <span className="font-medium">No active problems</span>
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
      data-slot="problem-status"
      data-status="unknown"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm', rowPad(isDense))}
    >
      <CircleAlert aria-hidden="true" className="text-medkit-abnormal size-4 shrink-0" />
      <span className="text-medkit-abnormal font-semibold">Problems not assessed</span>
      <span className="text-muted-foreground text-xs">No record of review.</span>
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
      data-slot="problem-list"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={resolved}
      aria-busy={loading || undefined}
      className={cn(
        problemListVariants({ variant: look, dense: isDense }),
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
          {title ?? 'Problems'}
        </CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {skeleton}
        {statement ? <div className="border-t pb-(--card-spacing)">{statement}</div> : null}
        {showList
          ? visibleGroups.map((group) => (
              <ProblemGroupSection
                key={group.status ?? 'all'}
                status={group.status}
                count={groups.find((g) => g.status === group.status)?.problems.length ?? 0}
                problems={group.problems}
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

function ProblemGroupSection({
  status,
  count,
  problems,
  dense,
  striped,
  onSelect,
  now,
  labelledBy,
}: {
  status: ProblemStatus | null
  count: number
  problems: Problem[]
  dense: boolean
  striped: boolean
  onSelect?: (problem: Problem) => void
  now?: DateInput
  labelledBy: string
}) {
  const wordId = useId()
  return (
    <section data-slot="problem-group" data-status={status ?? 'all'} className="border-t">
      {status ? (
        <h4 className="text-muted-foreground flex items-baseline gap-1.5 px-(--card-spacing) pt-2 pb-1 text-[11px] font-semibold tracking-[0.08em] uppercase">
          <span id={wordId}>{problemStatusLabel[status]}</span>
          <span data-slot="problem-group-count" className="font-normal tracking-normal">
            {count}
          </span>
        </h4>
      ) : null}
      <ul aria-labelledby={status ? wordId : labelledBy} className="divide-y">
        {problems.map((problem, index) => (
          <ProblemItem
            key={problem.id ?? `${problem.name}-${index}`}
            problem={problem}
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
