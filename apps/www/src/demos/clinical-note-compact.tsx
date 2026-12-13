import {
  ClinicalNoteCompact,
  type ClinicalNoteCompactVariant,
} from '@registry/medkit/clinical-note-compact/clinical-note-compact'
import { soapSections, type ClinicalNoteRecord } from '@registry/medkit/lib/medkit'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ClinicalNoteCompactVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'muted', label: 'Muted' },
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
      'Feels better than yesterday. Slept through the night.\nNo chest pain since the evening dose.',
    objective: 'Afebrile. HR 72, BP 118/76, RR 16, SpO₂ 97% on room air.\nChest clear.',
    assessment: 'Decompensated heart failure, improving on diuretics.',
    plan: '1. Continue furosemide 40 mg IV once daily.\n2. Daily weight and fluid balance.\n3. Physiotherapy to mobilise on the ward.',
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
      body: 'Mobilised to the chair for lunch with one assist.\nFluid balance positive 300 mL at 14:00.',
    },
    { heading: 'Plan', body: 'Repeat observations at 18:00.' },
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
      body: 'Reconciled home medications with the admission list. No omissions.\nWarfarin held pending procedure.',
    },
  ],
}

export function ClinicalNoteCompactDemo() {
  const [variant, setVariant] = useState<ClinicalNoteCompactVariant>('default')
  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={variant}
        spacing={0}
        onValueChange={(v) => {
          if (v) setVariant(v as ClinicalNoteCompactVariant)
        }}
        aria-label="Look"
      >
        {variants.map((v) => (
          <ToggleGroupItem key={v.id} value={v.id}>
            {v.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="flex flex-col gap-3">
        <ClinicalNoteCompact
          note={progress}
          variant={variant}
          timeZone="Asia/Manila"
          actions={
            <Button variant="ghost" size="sm">
              Open
            </Button>
          }
        />
        <ClinicalNoteCompact note={nursing} variant={variant} timeZone="Asia/Manila" />
      </div>
      <div className="flex max-w-sm flex-col gap-2">
        <p className="text-muted-foreground text-xs">Side panel, dense</p>
        <ClinicalNoteCompact note={consult} variant="muted" dense timeZone="Asia/Manila" />
        <ClinicalNoteCompact note={progress} variant="muted" dense timeZone="Asia/Manila" />
        <ClinicalNoteCompact note={progress} variant="muted" dense loading />
      </div>
    </div>
  )
}
