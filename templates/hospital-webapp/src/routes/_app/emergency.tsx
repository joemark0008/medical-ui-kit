import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { demoNow, listEdArrivals, type EdArrival } from '@/api'
import { AppFrame } from '@/components/app-frame'
import { PageLoading } from '@/components/page-state'
import { StatCard } from '@/components/stat-card'
import { TriageBadge } from '@/components/triage-badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  formatAge,
  formatDuration,
  formatTime,
  triageLevels,
  type Stat,
  type TriageLevel,
} from '@/lib/medkit'

export const Route = createFileRoute('/_app/emergency')({ component: EmergencyPage })

const statusWord: Record<EdArrival['status'], string> = {
  waiting: 'Waiting',
  'in-progress': 'Being seen',
  'awaiting-bed': 'Awaiting bed',
}

function EmergencyPage() {
  const [arrivals, setArrivals] = useState<EdArrival[] | null>(null)
  useEffect(() => {
    void listEdArrivals().then(setArrivals)
  }, [])

  const counts = (list: EdArrival[]): Stat[] => [
    {
      id: 'waiting',
      label: 'In the department',
      value: list.length,
      hint: `${list.filter((a) => a.status === 'waiting').length} not yet seen`,
    },
    ...triageLevels.slice(0, 3).map((level): Stat => {
      const n = list.filter((a) => a.triageLevel === level).length
      return {
        id: `level-${level}`,
        label: `Level ${level}`,
        value: n,
        tone: level === 1 && n > 0 ? 'critical' : level === 2 && n > 0 ? 'abnormal' : 'neutral',
      }
    }),
    {
      id: 'beds',
      label: 'Awaiting a bed',
      value: list.filter((a) => a.status === 'awaiting-bed').length,
      tone: 'abnormal',
    },
  ]

  return (
    <AppFrame title="Emergency board">
      {arrivals ? (
        <div className="grid gap-6">
          <section
            aria-label="Department figures"
            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5"
          >
            {counts(arrivals).map((stat) => (
              <StatCard key={stat.id} stat={stat} dense />
            ))}
          </section>
          <section aria-labelledby="ed-table" className="bg-card rounded-xl border">
            <h2 id="ed-table" className="px-4 pt-4 text-base font-semibold">
              Arrivals by triage level
            </h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Triage</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Complaint</TableHead>
                  <TableHead>Area</TableHead>
                  <TableHead>Arrived</TableHead>
                  <TableHead>Waited</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Clinician</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {arrivals.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>
                      <TriageBadge level={a.triageLevel as TriageLevel} showLabel />
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{a.patient.name}</span>
                      <span className="text-muted-foreground block text-xs">
                        {a.patient.mrn} · {formatAge(a.patient.dateOfBirth, demoNow)}
                      </span>
                    </TableCell>
                    <TableCell>{a.complaint}</TableCell>
                    <TableCell>{a.area}</TableCell>
                    <TableCell className="tabular-nums">
                      {formatTime(a.arrivedAt, 'en-GB', 'Asia/Manila')}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {formatDuration(a.arrivedAt, demoNow)}
                    </TableCell>
                    <TableCell>{statusWord[a.status]}</TableCell>
                    <TableCell className="text-muted-foreground">{a.clinician ?? '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>
        </div>
      ) : (
        <PageLoading />
      )}
    </AppFrame>
  )
}
