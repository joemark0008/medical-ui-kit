import type { CSSProperties } from 'react'
import { PatientBanner } from '@registry/medkit/patient-banner/patient-banner'
import {
  PatientTable,
  type PatientTablePatient,
} from '@registry/medkit/patient-table/patient-table'
import { TriageBadge } from '@registry/medkit/triage-badge/triage-badge'
import { VitalsCard, type VitalReading } from '@registry/medkit/vitals-card/vitals-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { previewStyle, type Design } from '@/lib/customizer'
import { cn } from '@/lib/utils'

// Fictional patients and readings.
const takenAt = '2026-12-12T08:30:00Z'
const now = new Date('2026-12-12T09:00:00Z')

const vitals: VitalReading[] = [
  {
    kind: 'bloodPressure',
    value: { systolic: 128, diastolic: 82 },
    previous: { systolic: 134, diastolic: 86 },
    takenAt,
  },
  { kind: 'heartRate', value: 76, previous: 82, history: [88, 84, 82, 80, 78, 76], takenAt },
  { kind: 'spo2', value: 97, previous: 96, history: [95, 96, 96, 97, 97], takenAt },
  { kind: 'temperature', value: 38.1, previous: 37.6, history: [36.9, 37.2, 37.6, 38.1], takenAt },
]

const patients: PatientTablePatient[] = [
  {
    id: 'p1',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin'],
    lastVisit: '2026-11-30',
    status: 'active',
  },
  {
    id: 'p2',
    name: 'Andres Bonifacio',
    mrn: 'MRN-00088',
    dateOfBirth: '1963-11-30',
    sex: 'male',
    allergies: [],
    lastVisit: '2026-12-01',
    status: 'inactive',
  },
  {
    id: 'p3',
    name: 'Gabriela Silang',
    mrn: 'MRN-00131',
    dateOfBirth: '2018-03-19',
    sex: 'female',
    allergies: ['Latex', 'Peanuts'],
    lastVisit: '2026-12-10',
    status: 'active',
  },
]

export interface CustomizerPreviewProps {
  design: Design
  mode: 'light' | 'dark'
  className?: string
}

/**
 * Real components under the design's tokens. The tokens go on as inline custom properties, so
 * everything inside re-themes without touching the page; a local `dark` class gives dark mode.
 */
export function CustomizerPreview({ design, mode, className }: CustomizerPreviewProps) {
  const style = previewStyle(design, mode) as CSSProperties
  return (
    <div
      role="region"
      aria-label="Component preview"
      data-mode={mode}
      style={style}
      className={cn(
        mode === 'dark' && 'dark',
        'bg-background text-foreground flex flex-col gap-4 rounded-xl border p-4 font-sans',
        className,
      )}
    >
      <PatientBanner
        patient={{
          name: 'Maria Clara Santos',
          mrn: 'MRN-00042',
          dateOfBirth: '1990-04-12',
          sex: 'female',
          allergies: ['Penicillin'],
        }}
        now={now}
        actions={
          <Button variant="outline" size="sm">
            Edit
          </Button>
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button>Save note</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Badge>Primary</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <TriageBadge level={2} />
        <TriageBadge level={4} />
      </div>
      <VitalsCard
        vitals={vitals}
        takenAt={takenAt}
        actions={
          <Button variant="outline" size="sm">
            Record
          </Button>
        }
      />
      <PatientTable patients={patients} selectedId="p1" caption="Ward 3 (fictional)" />
    </div>
  )
}
