import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, ChevronUp, CircleCheck, CircleX, Siren } from 'lucide-react'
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
import { Checkbox } from '@/components/ui/checkbox'
import { Skeleton } from '@/components/ui/skeleton'
import {
  formatDate,
  formatTime,
  groupTasks,
  taskBucketLabel,
  taskBucketOf,
  taskKindLabel,
  taskPriorityLabel,
  toDate,
  type Task,
  type TaskBucket,
  type TaskPriority,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Words live in `@/lib/medkit`; the tones are here. STAT uses the critical tone,
 * urgent the abnormal tone, and each is always shown as its word.
 */
export const taskPriorityTone: Record<TaskPriority, 'critical' | 'abnormal' | null> = {
  stat: 'critical',
  urgent: 'abnormal',
  routine: null,
}

/** Badge classes for the toned priorities (shared with the board design). */
export const taskPriorityClass: Record<'critical' | 'abnormal', string> = {
  critical: 'border-medkit-critical/40 bg-medkit-critical-soft text-medkit-critical',
  abnormal: 'border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal',
}

/**
 * Looks of the list. A variant changes the frame only: groups, rows, words and behaviour are
 * the same in every one. Applied on the shadcn `Card`. To add a look, add a key here.
 */
export const taskListVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** One line per task, tighter spacing: for worklists. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type TaskListVariant = NonNullable<VariantProps<typeof taskListVariants>['variant']>

const rowPad = (dense: boolean) =>
  dense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'

/** "14:00", or "13 Dec, 09:00" when the due day is not today (in `timeZone`). */
export function formatDue(due: Task['due'], now: Date, timeZone?: string): string {
  if (!due) return ''
  const time = formatTime(due, 'en-GB', timeZone)
  const day = (value: Date) =>
    new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(value)
  const dueDate = toDate(due)
  if (day(dueDate) === day(now)) return time
  return `${formatDate(dueDate)}, ${time}`
}

export interface TaskItemProps extends Omit<ComponentProps<'li'>, 'onSelect' | 'onToggle'> {
  task: Task
  /** Reference time for the overdue/due words; defaults to now. Fix it in tests. */
  now?: Date
  timeZone?: string
  dueWindowMinutes?: number
  /** One line: checkbox, title, patient and due; no note or assignee. */
  dense?: boolean
  /** When given, the row has a checkbox that reports the new done state. */
  onToggle?: (task: Task, done: boolean) => void
  /** When given, the title is a button that reports the task. */
  onSelect?: (task: Task) => void
}

/** One task row. Renders an `li`, so place it in a `ul`. */
export function TaskItem({
  task,
  now = new Date(),
  timeZone,
  dueWindowMinutes = 60,
  dense = false,
  onToggle,
  onSelect,
  className,
  ...props
}: TaskItemProps) {
  const bucket = taskBucketOf(task, now, dueWindowMinutes)
  const priority = task.priority ?? 'routine'
  const tone = taskPriorityTone[priority]
  const done = bucket === 'done'
  const cancelled = bucket === 'cancelled'
  const due = formatDue(task.due, now, timeZone)
  const patientLine = [task.patient?.name, task.bed].filter(Boolean).join(' · ')

  const control = onToggle ? (
    <Checkbox
      checked={done}
      disabled={cancelled}
      aria-label={done ? `Mark ${task.title} not done` : `Mark ${task.title} done`}
      onCheckedChange={(checked) => onToggle(task, checked === true)}
      className="mt-0.5"
    />
  ) : done ? (
    <CircleCheck aria-hidden="true" className="text-medkit-normal mt-0.5 size-4 shrink-0" />
  ) : cancelled ? (
    <CircleX aria-hidden="true" className="text-muted-foreground mt-0.5 size-4 shrink-0" />
  ) : (
    <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full border" />
  )

  const title = (
    <span
      className={cn(
        'font-medium',
        (done || cancelled) && 'text-muted-foreground',
        cancelled && 'line-through',
      )}
    >
      {task.title}
    </span>
  )

  const words = (
    <>
      {tone ? (
        <Badge
          variant="outline"
          data-slot="task-priority"
          className={cn('h-5 gap-1 px-1.5 text-[11px] font-semibold', taskPriorityClass[tone])}
        >
          {priority === 'stat' ? <Siren aria-hidden="true" /> : null}
          {taskPriorityLabel[priority]}
        </Badge>
      ) : null}
      {bucket === 'overdue' ? (
        <span data-slot="task-due" className="text-medkit-abnormal text-xs font-semibold">
          Overdue · due {due}
        </span>
      ) : due && !done && !cancelled ? (
        <span data-slot="task-due" className="text-muted-foreground text-xs">
          Due {due}
        </span>
      ) : null}
      {cancelled ? <span className="text-muted-foreground text-xs">Cancelled</span> : null}
    </>
  )

  const body = dense ? (
    <span className="flex min-w-0 flex-1 items-baseline gap-2">
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(task)}
          className="hover:bg-accent focus-visible:ring-ring/50 min-w-0 shrink-0 truncate rounded text-left outline-none focus-visible:ring-[3px]"
        >
          {title}
        </button>
      ) : (
        title
      )}
      {patientLine ? (
        <span className="text-muted-foreground min-w-0 truncate text-xs">{patientLine}</span>
      ) : null}
      <span className="ml-auto flex shrink-0 items-center gap-2">{words}</span>
    </span>
  ) : (
    <span className="flex min-w-0 flex-1 items-start justify-between gap-3">
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(task)}
              className="hover:bg-accent focus-visible:ring-ring/50 rounded text-left outline-none focus-visible:ring-[3px]"
            >
              {title}
            </button>
          ) : (
            title
          )}
          {task.kind ? (
            <span className="text-muted-foreground text-xs">{taskKindLabel[task.kind]}</span>
          ) : null}
        </span>
        {patientLine ? <span className="text-sm">{patientLine}</span> : null}
        {task.assignee ? (
          <span className="text-muted-foreground text-xs">{task.assignee}</span>
        ) : null}
        {task.note ? <span className="text-muted-foreground text-xs">{task.note}</span> : null}
        {done && (task.completedAt || task.completedBy) ? (
          <span className="text-muted-foreground text-xs">
            {[
              'Done',
              task.completedAt ? formatDue(task.completedAt, now, timeZone) : null,
              task.completedBy ? `by ${task.completedBy}` : null,
            ]
              .filter(Boolean)
              .join(' ')}
          </span>
        ) : null}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">{words}</span>
    </span>
  )

  return (
    <li
      data-slot="task-item"
      data-bucket={bucket}
      data-priority={priority}
      className={cn('flex items-start gap-3', rowPad(dense), className)}
      {...props}
    >
      {control}
      {body}
    </li>
  )
}

export interface TaskListProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect' | 'onToggle'>,
    VariantProps<typeof taskListVariants> {
  tasks: Task[]
  /** Reference time for grouping and the due words; defaults to now. Fix it in tests. */
  now?: Date
  timeZone?: string
  /** Minutes ahead that count as "Due now". Default 60. */
  dueWindowMinutes?: number
  /** `bucket` (default): overdue, due now, later, done, cancelled. `none`: the input order. */
  groupBy?: 'bucket' | 'none'
  /** Show at most this many rows (across groups, in display order) behind a "Show N more" control. */
  max?: number
  onToggle?: (task: Task, done: boolean) => void
  onSelect?: (task: Task) => void
  /** Card title. Defaults to "Tasks". */
  title?: ReactNode
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

/** Header line: "2 overdue · 3 due now · 4 later" (pending buckets with a count). */
export function summarizeTasksLine(tasks: Task[], now: Date, dueWindowMinutes = 60): string {
  const counts: Record<TaskBucket, number> = { overdue: 0, due: 0, later: 0, done: 0, cancelled: 0 }
  for (const task of tasks) counts[taskBucketOf(task, now, dueWindowMinutes)] += 1
  const parts = (['overdue', 'due', 'later'] as const)
    .filter((bucket) => counts[bucket] > 0)
    .map((bucket) => `${counts[bucket]} ${taskBucketLabel[bucket].toLowerCase()}`)
  if (parts.length) return parts.join(' · ')
  if (counts.done) return `All ${counts.done} done`
  return ''
}

export function TaskList({
  tasks,
  now = new Date(),
  timeZone,
  dueWindowMinutes = 60,
  groupBy = 'bucket',
  max,
  onToggle,
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 3,
  variant,
  dense,
  className,
  ...props
}: TaskListProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: TaskListVariant = variant ?? 'default'
  const isDense = dense ?? false

  const groups =
    groupBy === 'bucket'
      ? groupTasks(tasks, now, dueWindowMinutes)
      : tasks.length
        ? [{ bucket: null, tasks }]
        : []
  const total = tasks.length
  const limit = max !== undefined && !expanded ? max : total
  const hidden = Math.max(0, total - limit)
  let remaining = limit
  const visibleGroups = groups
    .map((group) => {
      const slice = group.tasks.slice(0, Math.max(0, remaining))
      remaining -= slice.length
      return { ...group, tasks: slice }
    })
    .filter((group) => group.tasks.length > 0)

  const showList = !loading && total > 0
  const summary = loading ? '' : summarizeTasksLine(tasks, now, dueWindowMinutes)

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="task-list"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(
        taskListVariants({ variant: look, dense: isDense }),
        (showList || (!loading && total === 0)) && 'pb-0',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? 'Tasks'}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {loading ? (
          <div className={cn('flex flex-col gap-2', rowPad(isDense))}>
            {Array.from({ length: loadingRows }, (_, i) => (
              <div key={i} data-slot="task-skeleton" className="flex items-center gap-3">
                <Skeleton className="size-4 rounded-[4px]" />
                <Skeleton className="h-4 w-48" />
              </div>
            ))}
          </div>
        ) : null}
        {!loading && total === 0 ? (
          <div className="border-t pb-(--card-spacing)">
            <p
              data-slot="task-empty"
              className={cn('text-muted-foreground text-sm', rowPad(isDense))}
            >
              No tasks
            </p>
          </div>
        ) : null}
        {showList
          ? visibleGroups.map((group) => (
              <TaskGroupSection
                key={group.bucket ?? 'all'}
                bucket={group.bucket}
                tasks={group.tasks}
                now={now}
                timeZone={timeZone}
                dueWindowMinutes={dueWindowMinutes}
                dense={isDense}
                onToggle={onToggle}
                onSelect={onSelect}
                labelledBy={titleId}
              />
            ))
          : null}
        {showList && max !== undefined && total > max ? (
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

function TaskGroupSection({
  bucket,
  tasks,
  now,
  timeZone,
  dueWindowMinutes,
  dense,
  onToggle,
  onSelect,
  labelledBy,
}: {
  bucket: TaskBucket | null
  tasks: Task[]
  now: Date
  timeZone?: string
  dueWindowMinutes: number
  dense: boolean
  onToggle?: (task: Task, done: boolean) => void
  onSelect?: (task: Task) => void
  labelledBy: string
}) {
  const headingId = useId()
  return (
    <section data-slot="task-group" data-bucket={bucket ?? 'all'} className="border-t">
      {bucket ? (
        <h4
          id={headingId}
          className={cn(
            'px-(--card-spacing) pt-2 pb-1 text-[11px] font-semibold tracking-[0.08em] uppercase',
            bucket === 'overdue' ? 'text-medkit-abnormal' : 'text-muted-foreground',
          )}
        >
          {taskBucketLabel[bucket]}
        </h4>
      ) : null}
      <ul aria-labelledby={bucket ? headingId : labelledBy} className="divide-y">
        {tasks.map((task, index) => (
          <TaskItem
            key={task.id ?? `${task.title}-${index}`}
            task={task}
            now={now}
            timeZone={timeZone}
            dueWindowMinutes={dueWindowMinutes}
            dense={dense}
            onToggle={onToggle}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  )
}
