import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { AppointmentCard } from '@/components/appointment-card'
import { AppShell } from '@/components/app-shell'
import { PageState } from '@/components/page-state'
import { StatCard } from '@/components/stat-card'
import { TaskList } from '@/components/task-list'
import { Button } from '@/components/ui/button'
import { getOverview, setTaskDone } from '@/api'
import { timeZone } from '@/data/clinic'
import { demoDay, demoNow } from '@/data/schedule'
import { useAsync } from '@/lib/use-async'

export const Route = createFileRoute('/_app/')({ component: OverviewPage })

function OverviewPage() {
  const navigate = useNavigate()
  const overview = useAsync(() => getOverview(demoDay), 'overview')
  const upcoming = (overview.data?.appointments ?? []).filter(
    (a) => a.status !== 'completed' && a.status !== 'cancelled' && a.status !== 'no-show',
  )

  return (
    <AppShell
      title="Overview"
      crumbs={[{ label: 'Today' }]}
      actions={
        <Button size="sm" onClick={() => navigate({ to: '/forms/intake' })}>
          New patient
        </Button>
      }
    >
      {overview.loading && !overview.data ? <PageState>Loading today…</PageState> : null}
      {overview.data ? (
        <>
          <section
            aria-label="Today in numbers"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {overview.data.stats.map((stat) => (
              <StatCard key={stat.id} stat={stat} />
            ))}
          </section>
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
            <section aria-labelledby="upcoming" className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 id="upcoming" className="text-base font-semibold">
                  Coming up
                </h2>
                <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/schedule' })}>
                  Full schedule
                </Button>
              </div>
              {upcoming.length === 0 ? (
                <PageState>Nothing more booked today.</PageState>
              ) : (
                upcoming.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    now={demoNow}
                    timeZone={timeZone}
                    variant="outline"
                    dense
                    onSelect={(a) =>
                      a.patient?.id &&
                      navigate({ to: '/patients/$id', params: { id: a.patient.id } })
                    }
                  />
                ))
              )}
            </section>
            <TaskList
              tasks={overview.data.tasks}
              now={demoNow}
              timeZone={timeZone}
              max={6}
              onToggle={(task, done) => {
                if (task.id) void setTaskDone(task.id, done).then(overview.reload)
              }}
              onSelect={(task) =>
                task.patient?.id &&
                navigate({ to: '/patients/$id', params: { id: task.patient.id } })
              }
            />
          </div>
        </>
      ) : null}
    </AppShell>
  )
}
