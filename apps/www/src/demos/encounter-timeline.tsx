import { useState } from 'react'
import {
  EncounterTimeline,
  encounterKindIcon,
  type EncounterOrder,
  type EncounterTimelineVariant,
} from '@registry/medkit/encounter-timeline/encounter-timeline'
import {
  encounterKindLabel,
  encounterKinds,
  type Encounter,
  type EncounterKind,
} from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: EncounterTimelineVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
]

// Fictional history: one patient, five days in Manila time, every kind once or twice. The flag
// and the statuses are the record's own; the timeline never infers them.
const timeZone = 'Asia/Manila'

const history: Encounter[] = [
  {
    id: 'e1',
    kind: 'visit',
    at: '2026-12-08T01:30:00Z',
    title: 'Outpatient visit · Cardiology',
    summary:
      'Chest pain on exertion for two weeks, worse on stairs. ECG unremarkable in clinic; echo and troponin ordered, aspirin discussed.',
    location: 'Cardiology clinic, room 3',
    clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    status: 'completed',
  },
  {
    id: 'e2',
    kind: 'result',
    at: '2026-12-08T06:15:00Z',
    title: 'Troponin I',
    summary: 'Resulted; reviewed by cardiology the same afternoon.',
    clinician: { name: 'Central laboratory' },
    flagged: true,
    tags: ['Reviewed'],
  },
  {
    id: 'e3',
    kind: 'admission',
    at: '2026-12-09T00:05:00Z',
    title: 'Admitted · Cardiac ward',
    summary: 'Admitted from the emergency department for observation and work-up.',
    location: 'Ward 4B, bed 12',
    clinician: { name: 'Dr. J. Santos', role: 'Internal medicine' },
    status: 'completed',
  },
  {
    id: 'e4',
    kind: 'medication',
    at: '2026-12-09T02:00:00Z',
    title: 'Aspirin 80 mg daily started',
    clinician: { name: 'Dr. J. Santos', role: 'Internal medicine' },
  },
  {
    id: 'e5',
    kind: 'imaging',
    at: '2026-12-09T05:45:00Z',
    title: 'Chest X-ray, PA and lateral',
    summary: 'No acute cardiopulmonary findings reported.',
    location: 'Radiology, main building',
    status: 'completed',
  },
  {
    id: 'e6',
    kind: 'procedure',
    at: '2026-12-10T01:00:00Z',
    title: 'Coronary angiography',
    summary: 'Cancelled on the day: patient asked for time to decide; to be rebooked.',
    location: 'Cath lab 2',
    clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    status: 'cancelled',
  },
  {
    id: 'e7',
    kind: 'note',
    at: '2026-12-10T03:20:00Z',
    title: 'Ward round note',
    summary: 'Pain-free overnight. Discussed options with patient and daughter; leaflet given.',
    clinician: { name: 'Dr. J. Santos', role: 'Internal medicine' },
    tags: ['Consent', 'Family present'],
  },
  {
    id: 'e8',
    kind: 'referral',
    at: '2026-12-10T08:00:00Z',
    title: 'Referred · Cardiac rehabilitation',
    summary: 'Outpatient programme, first session after discharge.',
    clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    status: 'planned',
  },
  {
    id: 'e9',
    kind: 'discharge',
    at: '2026-12-11T03:30:00Z',
    title: 'Discharged home',
    summary: 'Discharge summary sent to the family physician; follow-up in two weeks.',
    location: 'Ward 4B',
    clinician: { name: 'L. Villanueva', role: 'Ward nurse' },
    status: 'completed',
  },
  {
    id: 'e10',
    kind: 'other',
    at: '2026-12-11T04:00:00Z',
    title: 'Transport home arranged',
    location: 'Patient transport desk',
  },
  {
    id: 'e11',
    kind: 'visit',
    at: '2026-12-12T01:00:00Z',
    title: 'Phone visit · Nurse follow-up',
    summary: 'Taking aspirin daily; no chest pain since discharge.',
    clinician: { name: 'L. Villanueva', role: 'Ward nurse' },
    status: 'in-progress',
  },
  {
    id: 'e12',
    kind: 'procedure',
    at: '2026-12-12T06:00:00Z',
    title: 'Coronary angiography (rebooked)',
    location: 'Cath lab 2',
    clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    status: 'planned',
    tags: ['Day case'],
  },
]

export function EncounterTimelineDemo() {
  const [variant, setVariant] = useState<EncounterTimelineVariant>('default')
  const [dense, setDense] = useState(false)
  const [order, setOrder] = useState<EncounterOrder>('desc')
  const [kinds, setKinds] = useState<EncounterKind[]>([...encounterKinds])
  const [selected, setSelected] = useState<Encounter | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Timeline look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as EncounterTimelineVariant)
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
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Order"
            value={order}
            onValueChange={(value) => {
              if (value) setOrder(value as EncounterOrder)
            }}
          >
            <ToggleGroupItem value="desc">Newest first</ToggleGroupItem>
            <ToggleGroupItem value="asc">Oldest first</ToggleGroupItem>
          </ToggleGroup>
          <span className="text-muted-foreground text-sm" aria-live="polite">
            {selected ? `Selected: ${selected.title}` : 'Select an event'}
          </span>
        </div>
        {/* The consumer owns the filter: the item exports the kind words and icons for it. */}
        <ToggleGroup
          type="multiple"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Kinds shown"
          className="flex-wrap"
          value={kinds}
          onValueChange={(value) => setKinds(value as EncounterKind[])}
        >
          {encounterKinds.map((kind) => {
            const Icon = encounterKindIcon[kind]
            return (
              <ToggleGroupItem key={kind} value={kind}>
                <Icon aria-hidden="true" />
                {encounterKindLabel[kind]}
              </ToggleGroupItem>
            )
          })}
        </ToggleGroup>
      </div>

      <EncounterTimeline
        encounters={history}
        timeZone={timeZone}
        variant={variant}
        dense={dense}
        order={order}
        filter={kinds}
        onSelect={setSelected}
        actions={
          <Button variant="outline" size="sm">
            Add note
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <EncounterTimeline
          encounters={history}
          timeZone={timeZone}
          variant={variant}
          dense={dense}
          title="Recent history"
          max={4}
        />
        <EncounterTimeline encounters={[]} variant={variant} dense={dense} />
        <EncounterTimeline
          encounters={[]}
          variant={variant}
          dense={dense}
          loading
          loadingRows={3}
        />
      </div>
    </div>
  )
}
