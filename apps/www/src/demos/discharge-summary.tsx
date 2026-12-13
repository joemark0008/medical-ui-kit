import { useState } from 'react'
import {
  DischargeSummary,
  type DischargeSummaryVariant,
} from '@registry/medkit/discharge-summary/discharge-summary'
import type { DischargeSummaryRecord } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: DischargeSummaryVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional admission; the age is counted to a fixed date so the demo never changes.
const now = new Date('2026-12-15T00:00:00Z')

const signed: DischargeSummaryRecord = {
  id: 'd1',
  patient: {
    id: 'p1',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
  },
  admittedAt: '2026-12-09T14:20:00Z',
  dischargedAt: '2026-12-12T10:00:00Z',
  attending: 'Dr Rosa Reyes',
  service: 'Cardiology',
  disposition: 'home-with-services',
  primaryDiagnosis: 'Decompensated heart failure',
  secondaryDiagnoses: ['Type 2 diabetes', 'Hypertension'],
  procedures: ['Transthoracic echocardiogram (10 Dec 2026)'],
  hospitalCourse:
    'Admitted from the emergency department with three days of worsening breathlessness and ankle swelling. Treated with intravenous diuretics and daily weights; weight fell 2.4 kg over three days and breathlessness settled.\n\nThe echocardiogram was reviewed by the cardiology team and the home medication list was reconciled by the clinical pharmacist. Mobilised independently on the ward from day two.',
  conditionAtDischarge: 'Stable. Walking the corridor without breathlessness. Oedema resolved.',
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
    {
      with: 'Family doctor',
      when: 'In 1 week',
      note: 'Blood test for kidney function and potassium',
    },
  ],
  instructions: [
    'Weigh yourself every morning after using the toilet and write it down.',
    'Keep to 1.5 litres of fluid a day.',
    'Take furosemide in the morning so it does not disturb sleep.',
  ],
  pendingResults: ['Thyroid function tests sent on 11 Dec 2026'],
  returnPrecautions: [
    'you are breathless at rest or wake up breathless',
    'your weight goes up by more than 2 kg in two days',
    'you have chest pain or faint',
  ],
  status: 'signed',
  signedAt: '2026-12-12T11:30:00Z',
  cosigner: 'Dr Pedro Santos',
}

const draft: DischargeSummaryRecord = {
  id: 'd2',
  patient: { id: 'p2', name: 'Andres Bonifacio', mrn: 'MRN-00007', dateOfBirth: '1975-11-30' },
  admittedAt: '2026-12-11T22:05:00Z',
  dischargedAt: '2026-12-13T09:00:00Z',
  attending: 'Dr Ben Lim',
  service: 'General medicine',
  disposition: 'home',
  primaryDiagnosis: 'Community-acquired pneumonia',
  hospitalCourse:
    'Admitted overnight with fever and cough. Started on oral antibiotics; fever settled within 24 hours.',
  medications: [
    { name: 'Amoxicillin', instructions: '500 mg three times daily for 5 days', change: 'new' },
  ],
  followUp: [
    { with: 'Family doctor', when: 'In 2 weeks', note: 'Repeat chest X-ray if cough persists' },
  ],
  returnPrecautions: ['fever returns', 'breathing becomes difficult'],
  status: 'draft',
}

export function DischargeSummaryDemo() {
  const [variant, setVariant] = useState<DischargeSummaryVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Summary look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as DischargeSummaryVariant)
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

      <DischargeSummary
        summary={signed}
        now={now}
        timeZone="UTC"
        showPatient
        printable
        variant={variant}
        dense={dense}
        actions={
          <Button variant="outline" size="sm">
            Send to GP
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <DischargeSummary
          summary={draft}
          now={now}
          timeZone="UTC"
          collapsible
          variant={variant}
          dense={dense}
        />
        <DischargeSummary summary={draft} variant={variant} dense={dense} loading />
      </div>
    </div>
  )
}
