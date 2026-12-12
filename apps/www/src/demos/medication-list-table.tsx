import { useState } from 'react'
import {
  MedicationListTable,
  type MedicationListTableVariant,
} from '@registry/medkit/medication-list-table/medication-list-table'
import type { Medication } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: MedicationListTableVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
  { id: 'grid', label: 'Grid' },
]

// Fictional chart.
const medications: Medication[] = [
  {
    id: 'm1',
    name: 'Metformin',
    dose: '500 mg',
    route: 'PO',
    frequency: 'twice daily with meals',
    indication: 'Type 2 diabetes',
    prescriber: 'Dr Reyes',
    startDate: '2025-11-03',
  },
  {
    id: 'm2',
    name: 'Insulin glargine',
    dose: '12 units',
    route: 'Subcut',
    frequency: 'at bedtime',
    indication: 'Type 2 diabetes',
    prescriber: 'Dr Reyes',
    startDate: '2026-02-14',
    highAlert: true,
  },
  {
    id: 'm3',
    name: 'Lisinopril',
    dose: '10 mg',
    route: 'PO',
    frequency: 'daily',
    indication: 'Hypertension',
    prescriber: 'Dr Reyes',
    startDate: '2024-06-20',
  },
  {
    id: 'm4',
    name: 'Atorvastatin',
    dose: '20 mg',
    route: 'PO',
    frequency: 'at bedtime',
    indication: 'Hyperlipidaemia',
    prescriber: 'Dr Reyes',
    startDate: '2024-06-20',
  },
  {
    id: 'm5',
    name: 'Paracetamol',
    dose: '1 g',
    route: 'PO',
    frequency: 'every 6 hours',
    status: 'prn',
    note: 'For pain or fever, max 4 g a day',
    prescriber: 'Dr Santos',
  },
  {
    id: 'm6',
    name: 'Salbutamol inhaler',
    dose: '2 puffs',
    route: 'Inhaled',
    frequency: 'every 4 hours',
    status: 'prn',
    indication: 'Asthma',
    note: 'For wheeze or shortness of breath',
  },
  {
    id: 'm7',
    name: 'Warfarin',
    dose: '3 mg',
    route: 'PO',
    frequency: 'daily',
    status: 'held',
    highAlert: true,
    indication: 'Atrial fibrillation',
    prescriber: 'Dr Santos',
    note: 'Held 5 days before colonoscopy; restart per surgical team',
  },
  {
    id: 'm8',
    name: 'Amoxicillin',
    dose: '500 mg',
    route: 'PO',
    frequency: 'three times daily',
    status: 'discontinued',
    indication: 'Sinusitis',
    prescriber: 'Dr Santos',
    startDate: '2026-03-01',
    stopDate: '2026-03-08',
    note: 'Course completed',
  },
  {
    id: 'm9',
    name: 'Ibuprofen',
    dose: '400 mg',
    route: 'PO',
    frequency: 'three times daily',
    status: 'discontinued',
    startDate: '2026-01-10',
    stopDate: '2026-01-12',
    note: 'Stopped: gastric upset',
  },
]

export function MedicationListTableDemo() {
  const [variant, setVariant] = useState<MedicationListTableVariant>('default')
  const [dense, setDense] = useState(false)
  const [groupBy, setGroupBy] = useState<'status' | 'none'>('status')
  const [selectedId, setSelectedId] = useState<string | undefined>('m7')
  const selected = medications.find((m) => m.id === selectedId)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Table look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as MedicationListTableVariant)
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
          aria-label="Grouping"
          value={groupBy}
          onValueChange={(value) => {
            if (value) setGroupBy(value as 'status' | 'none')
          }}
        >
          <ToggleGroupItem value="status">By status</ToggleGroupItem>
          <ToggleGroupItem value="none">One list</ToggleGroupItem>
        </ToggleGroup>
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected ? `Selected: ${selected.name}` : 'Select a row'}
        </span>
      </div>

      <MedicationListTable
        medications={medications}
        variant={variant}
        dense={dense}
        groupBy={groupBy}
        selectedId={selectedId}
        onSelect={(medication) => setSelectedId(medication.id)}
        defaultSort={{ key: 'name', direction: 'asc' }}
        renderActions={() => (
          <Button variant="outline" size="sm">
            Open
          </Button>
        )}
        caption="Medication administration record (fictional data)"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <MedicationListTable
          medications={[]}
          variant={variant}
          dense={dense}
          columns={['dose', 'route', 'frequency']}
          status="none"
        />
        <MedicationListTable
          medications={[]}
          variant={variant}
          dense={dense}
          columns={['dose', 'route', 'frequency']}
          status="unknown"
        />
      </div>
      <MedicationListTable
        medications={[]}
        variant={variant}
        dense={dense}
        loading
        loadingRows={3}
      />
    </div>
  )
}
