import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AppointmentCard } from '@/components/appointment-card'
import { AppShell } from '@/components/app-shell'
import { ScheduleGrid } from '@/components/schedule-grid'
import { Button } from '@/components/ui/button'
import { listAppointments } from '@/api'
import { resources, timeZone } from '@/data/clinic'
import { demoDay, demoNow } from '@/data/schedule'
import { formatDate, type Appointment } from '@/lib/medkit'
import { useAsync } from '@/lib/use-async'

export const Route = createFileRoute('/_app/schedule')({ component: SchedulePage })

function shiftDay(day: string, days: number): string {
  const d = new Date(`${day}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

function SchedulePage() {
  const navigate = useNavigate()
  const [day, setDay] = useState(demoDay)
  const [selected, setSelected] = useState<Appointment>()
  const appointments = useAsync(() => listAppointments({ date: day }), `appointments:${day}`)

  return (
    <AppShell
      title="Schedule"
      crumbs={[{ label: 'Schedule' }, { label: formatDate(day) }]}
      actions={
        <div className="flex items-center gap-1">
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="Previous day"
            onClick={() => setDay(shiftDay(day, -1))}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => setDay(demoDay)}>
            Today
          </Button>
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="Next day"
            onClick={() => setDay(shiftDay(day, 1))}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      }
    >
      <div className="grid gap-4 xl:grid-cols-[1fr_20rem]">
        <ScheduleGrid
          title="Clinic"
          date={day}
          timeZone={timeZone}
          dayStart="08:00"
          dayEnd="17:00"
          resources={resources}
          appointments={appointments.data ?? []}
          loading={appointments.loading && !appointments.data}
          now={demoNow}
          resourceOf={(a) => resources.find((r) => r.name === a.provider?.name)?.id}
          onSelect={setSelected}
          onSlotSelect={(resource, start) =>
            setSelected({
              start,
              provider: { name: resource.name, role: resource.kind },
              type: 'Free slot',
            })
          }
        />
        <aside aria-label="Selected appointment" className="flex flex-col gap-3">
          {selected ? (
            <AppointmentCard
              appointment={selected}
              now={demoNow}
              timeZone={timeZone}
              hidePatient={!selected.patient}
              actions={
                selected.patient?.id ? (
                  <Button
                    size="sm"
                    onClick={() =>
                      navigate({ to: '/patients/$id', params: { id: selected.patient!.id! } })
                    }
                  >
                    Open chart
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate({ to: '/forms/intake' })}
                  >
                    Book new patient
                  </Button>
                )
              }
            />
          ) : (
            <p className="text-muted-foreground text-sm">Select a block or a free slot.</p>
          )}
        </aside>
      </div>
    </AppShell>
  )
}
