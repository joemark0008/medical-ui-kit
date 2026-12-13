import { useNavigate } from '@tanstack/react-router'
import { AppLayout } from '@/layout/AppLayout'
import { TaskList } from '@/components/task-list'
import { demoNow, timeZone } from '@/constants/demo'
import { useAsync } from '@/hooks/useAsync'
import { listTasks, setTaskDone } from '@/feature/tasks/operations'

export function TasksPage() {
  const navigate = useNavigate()
  const tasks = useAsync(() => listTasks(), 'tasks')
  return (
    <AppLayout title="Tasks" crumbs={[{ label: 'Tasks' }]}>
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
    </AppLayout>
  )
}
