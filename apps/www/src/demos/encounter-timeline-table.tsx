import { useState } from 'react'
import { EncounterTimelineTable } from '@registry/medkit/encounter-timeline-table/encounter-timeline-table'
import type { Encounter } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'

// Fictional history in Manila time. The flag and the statuses are the record's own.
const timeZone = 'Asia/Manila'

const history: Encounter[] = [
  {
    id: 'e1',
    kind: 'visit',
    at: '2026-12-08T01:30:00Z',
    title: 'Outpatient visit · Cardiology',
    summary: 'Chest pain on exertion for two weeks; echo and troponin ordered.',
    location: 'Cardiology clinic, room 3',
    clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    status: 'completed',
  },
  {
    id: 'e2',
    kind: 'result',
    at: '2026-12-08T06:15:00Z',
    title: 'Troponin I',
    clinician: { name: 'Central laboratory' },
    flagged: true,
    tags: ['Reviewed'],
  },
  {
    id: 'e3',
    kind: 'admission',
    at: '2026-12-09T00:05:00Z',
    title: 'Admitted · Cardiac ward',
    location: 'Ward 4B, bed 12',
    clinician: { name: 'Dr. J. Santos', role: 'Internal medicine' },
    status: 'completed',
  },
  {
    id: 'e4',
    kind: 'imaging',
    at: '2026-12-09T03:20:00Z',
    title: 'Echocardiogram',
    location: 'Imaging, room 2',
    status: 'completed',
  },
  {
    id: 'e5',
    kind: 'procedure',
    at: '2026-12-10T02:00:00Z',
    title: 'Coronary angiography',
    summary: 'Cancelled: patient declined; to be rebooked.',
    location: 'Cath lab',
    status: 'cancelled',
  },
  {
    id: 'e6',
    kind: 'medication',
    at: '2026-12-10T04:00:00Z',
    title: 'Aspirin 80 mg daily started',
    clinician: { name: 'Dr. J. Santos' },
    status: 'in-progress',
  },
  {
    id: 'e7',
    kind: 'discharge',
    at: '2026-12-11T08:30:00Z',
    title: 'Discharge planned',
    location: 'Ward 4B',
    status: 'planned',
  },
]

export function EncounterTimelineTableDemo() {
  const [selected, setSelected] = useState<Encounter | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <EncounterTimelineTable
        encounters={history}
        timeZone={timeZone}
        onSelect={setSelected}
        title="Audit trail"
        actions={
          <Button variant="outline" size="sm">
            Export
          </Button>
        }
      />
      <p className="text-muted-foreground text-sm" aria-live="polite">
        {selected ? `Selected: ${selected.title}` : 'Select an event'}
      </p>

      <EncounterTimelineTable
        encounters={history}
        timeZone={timeZone}
        variant="striped"
        dense
        order="asc"
        max={5}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="max-w-sm">
          <EncounterTimelineTable
            encounters={history.slice(0, 3)}
            timeZone={timeZone}
            variant="plain"
            dense
          />
        </div>
        <div className="flex flex-col gap-4">
          <EncounterTimelineTable encounters={[]} loading />
          <EncounterTimelineTable encounters={[]} />
        </div>
      </div>
    </div>
  )
}
