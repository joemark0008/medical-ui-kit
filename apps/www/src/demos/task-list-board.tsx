import { useState } from 'react'
import {
  TaskListBoard,
  type TaskListBoardVariant,
} from '@registry/medkit/task-list-board/task-list-board'
import type { Task } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: TaskListBoardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fixed clock so "Overdue" and "Due now" in the demo are stable.
const now = new Date('2026-12-12T12:00:00Z')

// Fictional worklist.
const santos = { name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' }
const delaCruz = { name: 'Juan Dela Cruz', mrn: 'MRN-00077', dateOfBirth: '1958-01-30' }
const silang = { name: 'Gabriela Silang', mrn: 'MRN-00105', dateOfBirth: '1979-08-05' }

const initialTasks: Task[] = [
  {
    id: 't1',
    title: 'Blood cultures ×2',
    kind: 'lab',
    patient: santos,
    bed: 'A1',
    due: '2026-12-12T11:15:00Z',
    priority: 'urgent',
    note: 'Before the first antibiotic dose',
    assignee: 'RN Reyes',
  },
  {
    id: 't2',
    title: 'Insulin glargine 12 units',
    kind: 'medication',
    patient: delaCruz,
    bed: 'A2',
    due: '2026-12-12T12:15:00Z',
    priority: 'stat',
    assignee: 'RN Reyes',
  },
  {
    id: 't3',
    title: 'Observations',
    kind: 'vitals',
    patient: santos,
    bed: 'A1',
    due: '2026-12-12T12:45:00Z',
    assignee: 'RN Reyes',
  },
  {
    id: 't4',
    title: 'Falls risk assessment',
    kind: 'assessment',
    patient: delaCruz,
    bed: 'A2',
    due: '2026-12-12T14:00:00Z',
    assignee: 'RN Bonifacio',
  },
  {
    id: 't5',
    title: 'Wound dressing change',
    kind: 'procedure',
    patient: silang,
    bed: 'B1',
    due: '2026-12-12T16:00:00Z',
    note: 'Silver dressing, photo for the record',
  },
  {
    id: 't6',
    title: 'Call family about discharge plan',
    kind: 'communication',
    patient: silang,
    bed: 'B1',
  },
  {
    id: 't7',
    title: 'Morning medications',
    kind: 'medication',
    patient: santos,
    bed: 'A1',
    due: '2026-12-12T08:00:00Z',
    status: 'done',
    completedAt: '2026-12-12T08:10:00Z',
    completedBy: 'RN Reyes',
  },
  {
    id: 't8',
    title: 'ECG',
    kind: 'procedure',
    patient: delaCruz,
    bed: 'A2',
    due: '2026-12-12T10:00:00Z',
    status: 'cancelled',
    note: 'Order cancelled by Dr Santos',
  },
]

export function TaskListBoardDemo() {
  const [variant, setVariant] = useState<TaskListBoardVariant>('default')
  const [dense, setDense] = useState(false)
  const [tasks, setTasks] = useState(initialTasks)
  const [selected, setSelected] = useState<Task | null>(null)

  function toggle(task: Task, done: boolean) {
    setTasks((list) =>
      list.map((t) =>
        t.id === task.id
          ? {
              ...t,
              status: done ? 'done' : 'pending',
              completedAt: done ? now : undefined,
              completedBy: done ? 'You' : undefined,
            }
          : t,
      ),
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Board look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as TaskListBoardVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected ? `Opened: ${selected.title}` : 'Tick a task or open one'}
        </span>
      </div>

      <TaskListBoard
        tasks={tasks}
        now={now}
        timeZone="UTC"
        title="Ward 3 West · day shift"
        variant={variant}
        dense={dense}
        onToggle={toggle}
        onSelect={setSelected}
        actions={
          <Button variant="outline" size="sm">
            Add task
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="max-w-sm">
          <TaskListBoard
            tasks={tasks}
            now={now}
            timeZone="UTC"
            title="Narrow: columns stack"
            variant={variant}
            dense
            max={1}
          />
        </div>
        <TaskListBoard tasks={[]} variant={variant} dense={dense} loading loadingRows={2} />
      </div>
    </div>
  )
}
