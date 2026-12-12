import { useState } from 'react'
import { ProblemList, type ProblemListVariant } from '@registry/medkit/problem-list/problem-list'
import type { Problem } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ProblemListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
]

// Fictional chart; the dates are relative to `now` so the "ago" text stays stable.
const now = '2026-12-12'

const problems: Problem[] = [
  {
    id: 'p1',
    name: 'Community-acquired pneumonia',
    code: { system: 'ICD-10', value: 'J18.9' },
    onset: '2026-11-30',
    severity: 'severe',
    recordedBy: 'Dr Santos',
    note: 'Admitted for IV antibiotics; repeat chest film due',
  },
  {
    id: 'p2',
    name: 'Lower back pain',
    onset: '2026-09-14',
    severity: 'mild',
    recordedBy: 'Dr Reyes',
  },
  {
    id: 'p3',
    name: 'Seasonal allergic rhinitis',
    onset: 'childhood',
    severity: 'mild',
  },
  {
    id: 'p4',
    name: 'Type 2 diabetes',
    code: { system: 'ICD-10', value: 'E11.9' },
    onset: '2024-06-20',
    status: 'chronic',
    severity: 'moderate',
    recordedBy: 'Dr Reyes',
    note: 'Diet-controlled, metformin started Nov 2025',
  },
  {
    id: 'p5',
    name: 'Hypertension',
    code: { system: 'SNOMED CT', value: '38341003' },
    onset: '2019-03-05',
    status: 'chronic',
    recordedBy: 'Dr Reyes',
  },
  {
    id: 'p6',
    name: 'Iron-deficiency anaemia',
    onset: '2022-01-10',
    status: 'inactive',
    note: 'Haemoglobin normal since 2023; recheck yearly',
  },
  {
    id: 'p7',
    name: 'Fractured left radius',
    code: { system: 'ICD-10', value: 'S52.5' },
    onset: '2025-02-14',
    status: 'resolved',
    severity: 'moderate',
    note: 'Healed, cast removed',
  },
  {
    id: 'p8',
    name: 'Acute otitis media',
    onset: '2026-03-01',
    status: 'resolved',
  },
]

export function ProblemListDemo() {
  const [variant, setVariant] = useState<ProblemListVariant>('default')
  const [dense, setDense] = useState(false)
  const [groupBy, setGroupBy] = useState<'status' | 'none'>('status')
  const [selected, setSelected] = useState<Problem | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="List look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as ProblemListVariant)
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

      <ProblemList
        problems={problems}
        now={now}
        variant={variant}
        dense={dense}
        groupBy={groupBy}
        max={5}
        onSelect={setSelected}
        actions={
          <Button variant="outline" size="sm">
            Add problem
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <ProblemList
          problems={[]}
          status="none"
          recordedAt="2026-02-10"
          recordedBy="Dr Reyes"
          variant={variant}
          dense={dense}
        />
        <ProblemList problems={[]} variant={variant} dense={dense} />
        <ProblemList problems={[]} variant={variant} dense={dense} loading loadingRows={3} />
      </div>
    </div>
  )
}
