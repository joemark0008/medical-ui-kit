import { useState } from 'react'
import {
  ClinicalNote,
  type ClinicalNoteVariant,
} from '@registry/medkit/clinical-note/clinical-note'
import { soapSections, type ClinicalNoteRecord } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ClinicalNoteVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional notes.
const progress: ClinicalNoteRecord = {
  id: 'n1',
  kind: 'progress',
  author: 'Dr Rosa Reyes',
  authorRole: 'Attending physician',
  authoredAt: '2026-12-12T08:30:00Z',
  status: 'signed',
  signedAt: '2026-12-12T09:05:00Z',
  cosigner: 'Dr Pedro Santos',
  cosignedAt: '2026-12-12T10:00:00Z',
  tags: ['Cardiology', 'Day 3'],
  sections: soapSections({
    subjective:
      'Feels better than yesterday. Slept through the night.\nNo chest pain since the evening dose. Mild ankle swelling, less than on admission.',
    objective:
      'Afebrile. HR 72, BP 118/76, RR 16, SpO₂ 97% on room air.\nJVP not raised. Chest clear. Mild bilateral pitting oedema to the ankles.\n\nBloods this morning: potassium and creatinine within the reference range; BNP falling.',
    assessment:
      'Decompensated heart failure, improving on diuretics. Euvolaemic by tomorrow at this rate.',
    plan: '1. Continue furosemide 40 mg IV once daily; review dose tomorrow.\n2. Daily weight and fluid balance.\n3. Physiotherapy to mobilise on the ward.\n4. Discharge planning: aim for the day after tomorrow if weight and bloods stable.',
  }),
}

const nursing: ClinicalNoteRecord = {
  id: 'n2',
  title: 'Afternoon round',
  kind: 'nursing',
  author: 'RN Ana Bonifacio',
  authoredAt: '2026-12-12T14:10:00Z',
  status: 'draft',
  sections: [
    {
      heading: 'Note',
      body: 'Mobilised to the chair for lunch with one assist. Tolerated well.\nFluid balance positive 300 mL at 14:00. Daily weight 71.2 kg, down 0.6 kg.',
    },
    {
      heading: 'Plan',
      body: 'Repeat observations at 18:00. Encourage oral fluids within restriction.',
    },
  ],
}

const consult: ClinicalNoteRecord = {
  id: 'n3',
  kind: 'consult',
  author: 'Teresa Lim',
  authorRole: 'Clinical pharmacist',
  authoredAt: '2026-12-11T16:40:00Z',
  status: 'amended',
  amendedAt: '2026-12-12T07:55:00Z',
  sections: [
    {
      heading: 'Medication review',
      body: 'Reconciled home medications with the admission list. No omissions.\nWarfarin held pending procedure; INR monitoring plan documented on the chart.',
    },
    {
      heading: 'Recommendation',
      body: "Consider a potassium-sparing diuretic if potassium falls below the reference range on tomorrow's bloods.",
    },
  ],
}

export function ClinicalNoteDemo() {
  const [variant, setVariant] = useState<ClinicalNoteVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Note look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as ClinicalNoteVariant)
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

      <ClinicalNote
        note={progress}
        timeZone="UTC"
        variant={variant}
        dense={dense}
        actions={
          <Button variant="outline" size="sm">
            Print
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <ClinicalNote note={nursing} timeZone="UTC" variant={variant} dense={dense} collapsible />
        <ClinicalNote
          note={consult}
          timeZone="UTC"
          variant={variant}
          dense={dense}
          collapsible
          defaultCollapsed
        />
      </div>

      <ClinicalNote note={progress} variant={variant} dense={dense} loading />
    </div>
  )
}
