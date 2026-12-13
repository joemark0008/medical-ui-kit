import { useEffect, useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { demoNow, listSchedule } from '@/api'
import { AppFrame } from '@/components/app-frame'
import { PageLoading } from '@/components/page-state'
import { ScheduleGrid } from '@/components/schedule-grid'
import { Button } from '@/components/ui/button'
import type { Appointment, ScheduleResource } from '@/lib/medkit'

export const Route = createFileRoute('/_app/schedule')({ component: SchedulePage })

function shiftDay(day: string, by: number): string {
  const d = new Date(`${day}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + by)
  return d.toISOString().slice(0, 10)
}

function SchedulePage() {
  const navigate = useNavigate()
  const [date, setDate] = useState('2026-12-12')
  const [loaded, setLoaded] = useState<{
    date: string
    resources: ScheduleResource[]
    appointments: Appointment[]
  } | null>(null)
  const data = loaded?.date === date ? loaded : null
  useEffect(() => {
    let live = true
    void listSchedule({ date }).then((d) => live && setLoaded({ date, ...d }))
    return () => {
      live = false
    }
  }, [date])
  return (
    <AppFrame
      title="Theatre and clinic schedule"
      actions={
        <div role="group" aria-label="Day" className="flex items-center gap-1">
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Previous day"
            onClick={() => setDate((d) => shiftDay(d, -1))}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <span className="text-sm tabular-nums">{date}</span>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Next day"
            onClick={() => setDate((d) => shiftDay(d, 1))}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      }
    >
      {data ? (
        <ScheduleGrid
          appointments={data.appointments}
          resources={data.resources}
          resourceOf={(a) => a.location}
          date={date}
          timeZone="Asia/Manila"
          dayStart="07:00"
          dayEnd="18:00"
          now={demoNow}
          title="Bookings"
          onSelect={(a) => {
            const id = a.patient?.id
            if (id) void navigate({ to: '/patients/$id', params: { id } })
          }}
        />
      ) : (
        <PageLoading />
      )}
    </AppFrame>
  )
}
