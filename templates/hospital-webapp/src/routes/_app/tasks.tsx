import { useEffect, useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { demoNow, listTasks, listWards, setTaskDone } from '@/api'
import { AppFrame } from '@/components/app-frame'
import { PageLoading } from '@/components/page-state'
import { TaskList } from '@/components/task-list'
import { Button } from '@/components/ui/button'
import type { Task } from '@/lib/medkit'
import type { Ward } from '@/data/patients'

export const Route = createFileRoute('/_app/tasks')({ component: TasksPage })

function TasksPage() {
  const navigate = useNavigate()
  const [wards, setWards] = useState<Ward[]>([])
  const [wardId, setWardId] = useState('medical')
  const [loaded, setLoaded] = useState<{ wardId: string; tasks: Task[] } | null>(null)
  const tasks = loaded?.wardId === wardId ? loaded.tasks : null
  const setTasks = (list: Task[]) => setLoaded({ wardId, tasks: list })
  useEffect(() => {
    void listWards().then(setWards)
  }, [])
  useEffect(() => {
    let live = true
    void listTasks({ wardId }).then((t) => live && setLoaded({ wardId, tasks: [...t] }))
    return () => {
      live = false
    }
  }, [wardId])
  return (
    <AppFrame
      title="Tasks"
      actions={
        <div role="group" aria-label="Ward" className="flex gap-1">
          {wards.map((w) => (
            <Button
              key={w.id}
              size="sm"
              variant={w.id === wardId ? 'secondary' : 'ghost'}
              aria-pressed={w.id === wardId}
              onClick={() => setWardId(w.id)}
            >
              {w.name.split(' (')[0]}
            </Button>
          ))}
        </div>
      }
    >
      {tasks ? (
        <TaskList
          tasks={tasks}
          now={demoNow}
          title={wards.find((w) => w.id === wardId)?.name ?? 'Ward tasks'}
          onToggle={(task, done) => {
            void setTaskDone(wardId, task.id!, done).then(() =>
              listTasks({ wardId }).then((t) => setTasks([...t])),
            )
          }}
          onSelect={(task) => {
            const id = (task.patient as { id?: string } | undefined)?.id
            if (id) void navigate({ to: '/patients/$id', params: { id } })
          }}
        />
      ) : (
        <PageLoading />
      )}
    </AppFrame>
  )
}
