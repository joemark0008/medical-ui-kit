import { useState } from 'react'
import {
  PatientTable,
  type PatientTablePatient,
} from '@registry/medkit/patient-table/patient-table'
import { Button } from '@/components/ui/button'

// Fictional patients.
const patients: PatientTablePatient[] = [
  {
    id: 'p1',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex', 'Peanuts'],
    lastVisit: '2026-11-30',
    status: 'active',
  },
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
    id: 'p3',
    name: 'Juan Dela Cruz',
    mrn: 'MRN-00117',
    dateOfBirth: '2025-03-20',
    sex: 'male',
    allergies: [],
    lastVisit: '2026-12-01',
    status: 'active',
  },
  {
    id: 'p4',
    name: 'Gabriela Silang',
    mrn: 'MRN-00088',
    dateOfBirth: '1963-03-19',
    sex: 'female',
    allergies: ['Sulfonamides'],
    status: 'inactive',
  },
  {
    id: 'p5',
    name: 'Emilio Aguinaldo',
    mrn: 'MRN-00101',
    dateOfBirth: '2008-07-22',
    sex: 'male',
    lastVisit: '2026-09-14',
    status: 'active',
  },
]

export function PatientTableDemo() {
  const [selectedId, setSelectedId] = useState<string | undefined>('p2')
  const selected = patients.find((p) => p.id === selectedId)

  return (
    <div className="flex flex-col gap-3">
      <PatientTable
        patients={patients}
        selectedId={selectedId}
        onSelect={(patient) => setSelectedId(patient.id)}
        defaultSort={{ key: 'name', direction: 'asc' }}
        renderActions={() => (
          <Button variant="outline" size="sm">
            Open
          </Button>
        )}
        caption="Clinic list for today (fictional data)"
      />
      <p className="text-muted-foreground text-sm">
        Selected: {selected ? `${selected.name} (${selected.mrn})` : 'none'}
      </p>
    </div>
  )
}
