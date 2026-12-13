import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { AppShell } from '@/components/app-shell'
import { TaskList } from '@/components/task-list'
import { listTasks, setTaskDone } from '@/api'
import { timeZone } from '@/data/clinic'
import { demoNow } from '@/data/schedule'
import { useAsync } from '@/lib/use-async'

export const Route = createFileRoute('/_app/tasks')({ component: TasksPage })

function TasksPage() {
  const navigate = useNavigate()
  const tasks = useAsync(() => listTasks(), 'tasks')
  return (
    <AppShell title="Tasks" crumbs={[{ label: 'Tasks' }]}>
      <TaskList
        tasks={tasks.data ?? []}
        loading={tasks.loading && !tasks.data}
        now={demoNow}
        timeZone={timeZone}
        title="Clinic tasks"
        onToggle={(task, done) => {
          if (task.id) void setTaskDone(task.id, done).then(tasks.reload)
        }}
        onSelect={(task) =>
          task.patient?.id && navigate({ to: '/patients/$id', params: { id: task.patient.id } })
        }
      />
    </AppShell>
  )
}
