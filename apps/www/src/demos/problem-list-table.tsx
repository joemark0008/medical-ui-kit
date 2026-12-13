import { useState } from 'react'
import type { Problem } from '@registry/medkit/lib/medkit'
import {
  ProblemListTable,
  type ProblemListTableVariant,
} from '@registry/medkit/problem-list-table/problem-list-table'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ProblemListTableVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'grid', label: 'Grid' },
]

// Fictional chart.
const problems: Problem[] = [
  {
    id: 'p1',
    name: 'Acute kidney injury',
    code: { system: 'SNOMED CT', value: '14669001' },
    onset: '2026-12-01',
    severity: 'severe',
    recordedBy: 'Dr Santos',
    note: 'Creatinine trending down after fluids.',
  },
  {
    id: 'p2',
    name: 'Cellulitis, left leg',
    code: { system: 'ICD-10', value: 'L03.116' },
    onset: '2026-11-28',
    severity: 'moderate',
  },
  {
    id: 'p3',
    name: 'Type 2 diabetes mellitus',
    code: { system: 'ICD-10', value: 'E11.9' },
    onset: '2018-05-10',
    status: 'chronic',
    recordedBy: 'Dr Reyes',
    note: 'On metformin; HbA1c reviewed quarterly.',
  },
  {
    id: 'p4',
    name: 'Essential hypertension',
    code: { system: 'ICD-10', value: 'I10' },
    onset: '2016-09-01',
    status: 'chronic',
  },
  { id: 'p5', name: 'Asthma', onset: 'childhood', status: 'chronic', severity: 'mild' },
  {
    id: 'p6',
    name: 'Lumbar strain',
    code: { system: 'Local', value: 'MSK-014' },
    onset: '2025-03-15',
    status: 'inactive',
  },
  {
    id: 'p7',
    name: 'Community-acquired pneumonia',
    code: { system: 'ICD-10', value: 'J18.9' },
    onset: '2024-02-01',
    status: 'resolved',
    recordedBy: 'Dr Santos',
  },
]

const now = new Date('2026-12-13T00:00:00Z')

export function ProblemListTableDemo() {
  const [variant, setVariant] = useState<ProblemListTableVariant>('default')
  const [dense, setDense] = useState(false)
  const [groupBy, setGroupBy] = useState<'status' | 'none'>('status')
  const [selectedId, setSelectedId] = useState<string | undefined>('p1')
  const selected = problems.find((p) => p.id === selectedId)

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
            if (value) setVariant(value as ProblemListTableVariant)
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

      <ProblemListTable
        problems={problems}
        variant={variant}
        dense={dense}
        groupBy={groupBy}
        now={now}
        selectedId={selectedId}
        onSelect={(problem) => setSelectedId(problem.id)}
        caption="Problem list (fictional data)"
      />

      <div className="grid gap-4 md:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        <ProblemListTable
          className="max-w-sm"
          problems={problems.slice(0, 3)}
          variant={variant}
          dense={dense}
          now={now}
        />
        <div className="flex flex-col gap-4">
          <ProblemListTable
            problems={[]}
            variant={variant}
            dense={dense}
            status="none"
            recordedAt="2026-11-02"
            recordedBy="Dr Reyes"
          />
          <ProblemListTable problems={[]} variant={variant} dense={dense} />
          <ProblemListTable problems={[]} variant={variant} dense={dense} loading loadingRows={2} />
        </div>
      </div>
    </div>
  )
}
