import { useId, useState } from 'react'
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
  formatDue,
  summarizeTasksLine,
  taskPriorityClass,
  taskPriorityTone,
  type TaskListProps,
} from '@/components/task-list'
import {
  groupTasks,
  taskBucketLabel,
  taskBucketOf,
  taskKindLabel,
  taskPriorityLabel,
  type Task,
  type TaskBucket,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Task List, board design: the same `Task` records, clock and actions as `task-list`, with the
 * groups (overdue, due now, later, done, cancelled) as columns side by side and each task as a
 * small card. The columns scroll sideways on a wide container and stack on a narrow one. Words,
 * tones and grouping come from `task-list`, so both designs always say the same thing.
 */

/**
 * Looks of the board. A variant changes the frame only: columns, cards, words and behaviour
 * are the same in every one. Applied on the shadcn `Card`. To add a look, add a key here.
 */
export const taskListBoardVariants = cva('@container/board gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a full page or a sheet. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** Smaller cards (title, patient and the due words only) and tighter spacing. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type TaskListBoardVariant = NonNullable<
  VariantProps<typeof taskListBoardVariants>['variant']
>

/** Same props as `TaskList`; `max` caps the cards per column. */
export type TaskListBoardProps = Omit<TaskListProps, 'variant' | 'dense'> &
  VariantProps<typeof taskListBoardVariants>

/** The pending columns are always on the board; done and cancelled only when they hold tasks. */
const alwaysShown: readonly TaskBucket[] = ['overdue', 'due', 'later']

export function TaskListBoard({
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
}: TaskListBoardProps) {
  const titleId = useId()
  const look: TaskListBoardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const total = tasks.length

  const columns: { bucket: TaskBucket | null; tasks: Task[] }[] =
    groupBy === 'bucket'
      ? (() => {
          const groups = groupTasks(tasks, now, dueWindowMinutes)
          return (['overdue', 'due', 'later', 'done', 'cancelled'] as const)
            .map((bucket) => ({
              bucket,
              tasks: groups.find((g) => g.bucket === bucket)?.tasks ?? [],
            }))
            .filter((column) => alwaysShown.includes(column.bucket) || column.tasks.length > 0)
        })()
      : [{ bucket: null, tasks }]

  const summary = loading ? '' : summarizeTasksLine(tasks, now, dueWindowMinutes)
  const columnsClass =
    'flex flex-col gap-3 @2xl/board:grid @2xl/board:auto-cols-[minmax(12rem,1fr)] @2xl/board:grid-flow-col @2xl/board:overflow-x-auto'

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="task-list-board"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(taskListBoardVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? 'Tasks'}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className={columnsClass}>
            {alwaysShown.map((bucket) => (
              <div
                key={bucket}
                data-slot="task-board-skeleton"
                className="bg-muted/50 flex flex-col gap-2 rounded-lg p-2"
              >
                <Skeleton className="h-3 w-20" />
                {Array.from({ length: loadingRows }, (_, i) => (
                  <Skeleton key={i} className={isDense ? 'h-10' : 'h-16'} />
                ))}
              </div>
            ))}
          </div>
        ) : total === 0 ? (
          <p data-slot="task-empty" className="text-muted-foreground text-sm">
            No tasks
          </p>
        ) : (
          <div
            data-slot="task-board-columns"
            role="group"
            aria-label="Task columns"
            // Focusable so the sideways scroll works from the keyboard.
            tabIndex={0}
            className={cn(
              columnsClass,
              'focus-visible:ring-ring/50 rounded-lg pb-1 outline-none focus-visible:ring-[3px]',
            )}
          >
            {columns.map((column) => (
              <TaskBoardColumn
                key={column.bucket ?? 'all'}
                bucket={column.bucket}
                tasks={column.tasks}
                max={max}
                now={now}
                timeZone={timeZone}
                dueWindowMinutes={dueWindowMinutes}
                dense={isDense}
                onToggle={onToggle}
                onSelect={onSelect}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function TaskBoardColumn({
  bucket,
  tasks,
  max,
  now,
  timeZone,
  dueWindowMinutes,
  dense,
  onToggle,
  onSelect,
}: {
  bucket: TaskBucket | null
  tasks: Task[]
  max?: number
  now: Date
  timeZone?: string
  dueWindowMinutes: number
  dense: boolean
  onToggle?: (task: Task, done: boolean) => void
  onSelect?: (task: Task) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const headingId = useId()
  const label = bucket ? taskBucketLabel[bucket] : 'All tasks'
  const limit = max !== undefined && !expanded ? max : tasks.length
  const hidden = Math.max(0, tasks.length - limit)

  return (
    <section
      data-slot="task-board-column"
      data-bucket={bucket ?? 'all'}
      aria-labelledby={headingId}
      className="bg-muted/50 flex min-w-0 flex-col gap-2 rounded-lg p-2"
    >
      <div className="flex items-center justify-between gap-2 px-1">
        <h3
          id={headingId}
          className={cn(
            'text-[11px] font-semibold tracking-[0.08em] uppercase',
            bucket === 'overdue' ? 'text-medkit-abnormal' : 'text-muted-foreground',
          )}
        >
          {label}
        </h3>
        <span data-slot="task-board-count" className="text-muted-foreground text-xs tabular-nums">
          {tasks.length}
          <span className="sr-only">{tasks.length === 1 ? ' task' : ' tasks'}</span>
        </span>
      </div>
      {tasks.length === 0 ? (
        <p className="text-muted-foreground px-1 py-2 text-xs">Nothing {label.toLowerCase()}</p>
      ) : (
        <ul aria-labelledby={headingId} className="flex flex-col gap-2">
          {tasks.slice(0, limit).map((task, index) => (
            <TaskBoardCard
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
      )}
      {max !== undefined && tasks.length > max ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="self-start"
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
      ) : null}
    </section>
  )
}

function TaskBoardCard({
  task,
  now,
  timeZone,
  dueWindowMinutes,
  dense,
  onToggle,
  onSelect,
}: {
  task: Task
  now: Date
  timeZone?: string
  dueWindowMinutes: number
  dense: boolean
  onToggle?: (task: Task, done: boolean) => void
  onSelect?: (task: Task) => void
}) {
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
  ) : null

  const titleText = (
    <span
      className={cn(
        'font-medium [overflow-wrap:anywhere]',
        (done || cancelled) && 'text-muted-foreground',
        cancelled && 'line-through',
      )}
    >
      {task.title}
    </span>
  )

  return (
    <li
      data-slot="task-board-card"
      data-bucket={bucket}
      data-priority={priority}
      className={cn(
        'bg-card text-card-foreground flex items-start gap-2.5 rounded-md border shadow-xs',
        dense ? 'px-2 py-1.5' : 'p-2.5',
        tone === 'critical' && 'border-l-medkit-critical border-l-4',
        tone === 'abnormal' && 'border-l-medkit-abnormal border-l-4',
      )}
    >
      {control}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {onSelect ? (
          <Button
            type="button"
            variant="link"
            onClick={() => onSelect(task)}
            className="text-foreground h-auto justify-start p-0 text-left whitespace-normal"
          >
            {titleText}
          </Button>
        ) : (
          titleText
        )}
        {(task.kind && !dense) || patientLine ? (
          <span className="text-muted-foreground text-xs">
            {[!dense && task.kind ? taskKindLabel[task.kind] : null, patientLine || null]
              .filter(Boolean)
              .join(' · ')}
          </span>
        ) : null}
        {tone || due || cancelled ? (
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {tone ? (
              <Badge
                variant="outline"
                data-slot="task-priority"
                className={cn(
                  'h-5 gap-1 px-1.5 text-[11px] font-semibold',
                  taskPriorityClass[tone],
                )}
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
          </span>
        ) : null}
        {!dense && task.assignee ? (
          <span className="text-muted-foreground text-xs">{task.assignee}</span>
        ) : null}
        {!dense && task.note ? (
          <span className="text-muted-foreground text-xs">{task.note}</span>
        ) : null}
        {!dense && done && (task.completedAt || task.completedBy) ? (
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
      </div>
    </li>
  )
}
