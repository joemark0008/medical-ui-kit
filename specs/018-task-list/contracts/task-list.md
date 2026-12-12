# Contract: `@medkit/task-list`

```ts
export function TaskList(props: TaskListProps): JSX.Element
export function TaskItem(props: TaskItemProps): JSX.Element
export const taskListVariants // variant: default | plain | outline; dense
export type TaskListVariant
export const taskPriorityTone
export function formatDue(due, now, timeZone?): string
export function summarizeTasksLine(tasks, now, dueWindowMinutes?): string
export type TaskListProps = Omit<ComponentProps<'div'>, 'title' | 'onSelect' | 'onToggle'> & {
  tasks: Task[]; now?: Date; timeZone?: string; dueWindowMinutes?: number
  groupBy?: 'bucket' | 'none'; max?: number
  onToggle?: (task: Task, done: boolean) => void; onSelect?: (task: Task) => void
  title?: ReactNode; actions?: ReactNode; loading?: boolean; loadingRows?: number
  variant?: TaskListVariant; dense?: boolean
}
```

Root `div[role=region][aria-labelledby][data-slot=task-list][data-variant][data-dense]`;
groups `section[data-slot=task-group] > h4 + ul[aria-labelledby]`; rows
`li[data-slot=task-item][data-bucket][data-priority]` with `input[role=checkbox]` named "Mark
<title> done" when `onToggle`, and the title as a `button` when `onSelect`. Registry:
`registryDependencies: ["badge", "button", "card", "checkbox", "skeleton",
"@medkit/medkit-utils", "@medkit/medkit-theme"]`, `categories: ["workflow"]`.
