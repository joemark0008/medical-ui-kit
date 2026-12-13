import { useEffect, useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { getWardOverview, listWards, demoNow, setTaskDone, type WardOverview } from '@/api'
import { AppFrame } from '@/components/app-frame'
import { BedBoard } from '@/components/bed-board'
import { PageLoading } from '@/components/page-state'
import { StatCard } from '@/components/stat-card'
import { TaskList } from '@/components/task-list'
import { Button } from '@/components/ui/button'
import type { Ward } from '@/data/patients'

export const Route = createFileRoute('/_app/')({ component: OverviewPage })

function OverviewPage() {
  const navigate = useNavigate()
  const [wards, setWards] = useState<Ward[]>([])
  const [wardId, setWardId] = useState('medical')
  const [loaded, setLoaded] = useState<{ wardId: string; data: WardOverview } | null>(null)
  const data = loaded?.wardId === wardId ? loaded.data : null
  const setData = (d: WardOverview) => setLoaded({ wardId: d.ward.id, data: d })

  useEffect(() => {
    void listWards().then(setWards)
  }, [])
  useEffect(() => {
    let live = true
    void getWardOverview(wardId).then((d) => live && setData(d))
    return () => {
      live = false
    }
  }, [wardId])

  return (
    <AppFrame
      title="Ward overview"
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
      {data ? (
        <div className="grid gap-6">
          <section aria-label="Key figures" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {data.stats.map((stat) => (
              <StatCard key={stat.id} stat={stat} />
            ))}
          </section>
          <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
            <BedBoard
              beds={data.beds}
              bays={data.ward.bays}
              now={demoNow}
              title={data.ward.name}
              onSelect={(bed) => {
                const id = (bed.patient as { id?: string } | undefined)?.id
                if (id) void navigate({ to: '/patients/$id', params: { id } })
              }}
            />
            <TaskList
              tasks={data.tasks}
              now={demoNow}
              max={6}
              title="Ward tasks"
              onToggle={(task, done) => {
                void setTaskDone(wardId, task.id!, done).then(() =>
                  getWardOverview(wardId).then(setData),
                )
              }}
              actions={
                <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/tasks' })}>
                  All tasks
                </Button>
              }
            />
          </div>
        </div>
      ) : (
        <PageLoading />
      )}
    </AppFrame>
  )
}
