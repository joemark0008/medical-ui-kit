import { useState } from 'react'
import {
  PatientCard,
  type PatientCardPatient,
  type PatientCardVariant,
} from '@registry/medkit/patient-card/patient-card'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: PatientCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional patients.
const patients: PatientCardPatient[] = [
  {
    id: 'p1',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex', 'Peanuts', 'Shellfish'],
    codeStatus: 'dnr',
    precautions: ['airborne'],
    alerts: ['Falls risk'],
    primaryCareProvider: 'Dr. A. Reyes',
    payer: 'PhilHealth',
    contact: { phone: '+63 900 000 0000', email: 'maria.santos@example.org' },
  },
  {
    id: 'p2',
    name: 'Andres Bonifacio',
    mrn: 'MRN-00007',
    dateOfBirth: '1975-11-30',
    sex: 'male',
    allergies: [],
    codeStatus: 'full',
    alerts: ['Interpreter needed (Cebuano)'],
    primaryCareProvider: 'Dr. L. Villanueva',
    payer: 'Self-pay',
    contact: { phone: '+63 900 000 0001' },
  },
  {
    id: 'p3',
    name: 'Gabriela Silang',
    mrn: 'MRN-00088',
    dateOfBirth: '1963-03-19',
    sex: 'female',
    allergies: ['Sulfonamides'],
    precautions: ['contact', 'droplet'],
    primaryCareProvider: 'Dr. A. Reyes',
    contact: { email: 'g.silang@example.org' },
  },
]

export function PatientCardDemo() {
  const [selectedId, setSelectedId] = useState<string | undefined>()
  const [variant, setVariant] = useState<PatientCardVariant>('default')
  const [dense, setDense] = useState(false)
  const selected = patients.find((p) => p.id === selectedId)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Card look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as PatientCardVariant)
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
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {patients.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
            variant={variant}
            dense={dense}
            onSelect={(p) => setSelectedId(p.id)}
            actions={
              <Button variant="outline" size="sm" onClick={() => alert(`Open ${patient.name}`)}>
                Open
              </Button>
            }
          />
        ))}
        <PatientCard patient={patients[0]!} variant={variant} dense={dense} loading />
      </div>
      <p className="text-muted-foreground text-sm">
        Selected: {selected ? `${selected.name} (${selected.mrn})` : 'none'}
      </p>
    </div>
  )
}
