import {
  DischargeSummaryPatient,
  type DischargeSummaryPatientVariant,
} from '@registry/medkit/discharge-summary-patient/discharge-summary-patient'
import type { DischargeSummaryRecord } from '@registry/medkit/lib/medkit'
import { useState } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Toggle } from '@/components/ui/toggle'

const variants: { id: DischargeSummaryPatientVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'soft', label: 'Soft' },
  { id: 'plain', label: 'Plain' },
]

// Fictional admission, the same record the clinical design shows.
const signed: DischargeSummaryRecord = {
  id: 'd1',
  patient: { id: 'p1', name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' },
  admittedAt: '2026-12-09T14:20:00Z',
  dischargedAt: '2026-12-12T10:00:00Z',
  attending: 'Dr Rosa Reyes',
  service: 'Cardiology',
  disposition: 'home-with-services',
  primaryDiagnosis: 'Decompensated heart failure',
  secondaryDiagnoses: ['Type 2 diabetes', 'Hypertension'],
  procedures: ['Transthoracic echocardiogram (10 Dec 2026)'],
  hospitalCourse:
    'Admitted from the emergency department with three days of worsening breathlessness and ankle swelling. Treated with intravenous diuretics and daily weights; weight fell 2.4 kg over three days and breathlessness settled.',
  conditionAtDischarge: 'Stable. Walking the corridor without breathlessness.',
  medications: [
    { name: 'Furosemide', instructions: '40 mg by mouth once every morning', change: 'new' },
    {
      name: 'Amlodipine',
      instructions: '5 mg once daily',
      change: 'changed',
      reason: 'dose halved',
    },
    { name: 'Metformin', instructions: '500 mg twice daily with meals', change: 'continued' },
    { name: 'Ibuprofen', change: 'stopped', reason: 'avoid while on diuretics' },
  ],
  followUp: [
    {
      with: 'Dr Rosa Reyes, Cardiology clinic',
      when: '2026-12-26',
      note: 'Bring the weight diary',
    },
    { with: 'Family doctor', when: 'In 1 week', note: 'Blood test for kidney function' },
  ],
  instructions: [
    'Weigh yourself every morning after using the toilet and write it down.',
    'Keep to 1.5 litres of fluid a day.',
  ],
  pendingResults: ['Thyroid function tests sent on 11 Dec 2026'],
  returnPrecautions: [
    'you are breathless at rest or wake up breathless',
    'your weight goes up by more than 2 kg in two days',
    'you have chest pain or faint',
  ],
  status: 'signed',
}

const draft: DischargeSummaryRecord = {
  id: 'd2',
  admittedAt: '2026-12-11T22:05:00Z',
  dischargedAt: '2026-12-13T09:00:00Z',
  attending: 'Dr Ben Lim',
  service: 'General medicine',
  disposition: 'home',
  primaryDiagnosis: 'Community-acquired pneumonia',
  hospitalCourse: 'Started on oral antibiotics; fever settled within 24 hours.',
  medications: [
    { name: 'Amoxicillin', instructions: '500 mg three times daily for 5 days', change: 'new' },
  ],
  followUp: [{ with: 'Family doctor', when: 'In 2 weeks' }],
  returnPrecautions: ['fever returns', 'breathing becomes difficult'],
  status: 'draft',
}

export function DischargeSummaryPatientDemo() {
  const [variant, setVariant] = useState<DischargeSummaryPatientVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Page look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as DischargeSummaryPatientVariant)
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

      <DischargeSummaryPatient
        summary={signed}
        printable
        variant={variant}
        dense={dense}
        contact={<p>Ward 4B nurses&apos; station: (02) 8123 4567, any time of day</p>}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="max-w-sm">
          <DischargeSummaryPatient summary={draft} variant={variant} dense={dense} />
        </div>
        <DischargeSummaryPatient summary={draft} variant={variant} dense={dense} loading />
      </div>
    </div>
  )
}
