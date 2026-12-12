import { PatientBanner } from '@registry/medkit/patient-banner/patient-banner'
import {
  PatientTable,
  type PatientTablePatient,
} from '@registry/medkit/patient-table/patient-table'
import { VitalsCard } from '@registry/medkit/vitals-card/vitals-card'
import { Button } from '@/components/ui/button'

// Fictional data. A ward screen composed from the three shipped items.
const takenAt = '2026-12-12T08:30:00Z'

const ward: PatientTablePatient[] = [
  {
    id: 'p2',
    name: 'Andres Bonifacio',
    mrn: 'MRN-00007',
    dateOfBirth: '1975-11-30',
    sex: 'male',
    allergies: [],
    lastVisit: '2026-12-10',
    status: 'admitted',
  },
  {
    id: 'p4',
    name: 'Gabriela Silang',
    mrn: 'MRN-00088',
    dateOfBirth: '1963-03-19',
    sex: 'female',
    allergies: ['Sulfonamides'],
    lastVisit: '2026-12-11',
    status: 'admitted',
  },
  {
    id: 'p5',
    name: 'Emilio Aguinaldo',
    mrn: 'MRN-00101',
    dateOfBirth: '2008-07-22',
    sex: 'male',
    lastVisit: '2026-12-12',
    status: 'admitted',
  },
]

export function PatientSummaryDemo() {
  return (
    <div className="flex flex-col gap-4">
      <PatientBanner
        patient={{
          name: 'Maria Clara Santos',
          mrn: 'MRN-00042',
          dateOfBirth: '1990-04-12',
          sex: 'female',
          allergies: ['Penicillin', 'Latex'],
        }}
        actions={
          <Button size="sm" variant="outline">
            Open chart
          </Button>
        }
      />
      <VitalsCard
        size="sm"
        takenAt={takenAt}
        vitals={[
          {
            kind: 'bloodPressure',
            value: { systolic: 148, diastolic: 92 },
            previous: { systolic: 140, diastolic: 94 },
          },
          { kind: 'heartRate', value: 104, previous: 92, history: [78, 82, 88, 92, 104] },
          { kind: 'spo2', value: 89, previous: 93, history: [97, 96, 95, 93, 89] },
          { kind: 'temperature', value: 38.4, previous: 37.9 },
          { kind: 'respiratoryRate', value: 18 },
          { kind: 'painScore', value: 2 },
        ]}
      />
      <PatientTable
        patients={ward}
        sortable={false}
        selectedId="p4"
        onSelect={() => {}}
        caption="Ward 3, admitted today (fictional)"
      />
    </div>
  )
}
