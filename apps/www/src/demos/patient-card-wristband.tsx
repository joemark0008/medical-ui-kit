import { useState } from 'react'
import { Printer } from 'lucide-react'
import type { PatientCardPatient } from '@registry/medkit/patient-card/patient-card'
import {
  PatientCardWristband,
  type PatientCardWristbandVariant,
} from '@registry/medkit/patient-card-wristband/patient-card-wristband'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: PatientCardWristbandVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
]

// Fictional patients: the same records the card design shows.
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
  },
  {
    id: 'p3',
    name: 'Gabriela Silang',
    mrn: 'MRN-00088',
    dateOfBirth: '1963-03-19',
    sex: 'female',
    allergies: ['Sulfonamides'],
    precautions: ['contact', 'droplet'],
  },
]

export function PatientCardWristbandDemo() {
  const [variant, setVariant] = useState<PatientCardWristbandVariant>('default')
  const [dense, setDense] = useState(false)
  const [selectedId, setSelectedId] = useState<string | undefined>()
  const selected = patients.find((p) => p.id === selectedId)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Band look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as PatientCardWristbandVariant)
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
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected ? `Selected: ${selected.name}` : 'Select a patient'}
        </span>
      </div>

      {patients.map((patient) => (
        <PatientCardWristband
          key={patient.id}
          patient={patient}
          variant={variant}
          dense={dense}
          onSelect={(p) => setSelectedId(p.id)}
          actions={
            <Button variant="ghost" size="icon-sm" aria-label={`Print label for ${patient.name}`}>
              <Printer />
            </Button>
          }
        />
      ))}

      {/* the same band in a narrow panel: the flags move under the identity */}
      <div className="max-w-sm">
        <PatientCardWristband patient={patients[0]!} variant={variant} dense={dense} />
      </div>

      <PatientCardWristband patient={patients[0]!} variant={variant} dense={dense} loading />
    </div>
  )
}
