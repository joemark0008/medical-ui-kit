import { useState } from 'react'
import {
  LabResultTableCards,
  type LabResultTableCardsVariant,
} from '@registry/medkit/lab-result-table-cards/lab-result-table-cards'
import type { LabResult } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: LabResultTableCardsVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
]

// Fictional results: the same records the table design shows. Flags are part of the record:
// the cards show them and never compute them.
const cbcAt = '2026-12-12T08:30:00Z'
const bmpAt = '2026-12-12T08:35:00Z'

const results: LabResult[] = [
  {
    id: 'hgb',
    test: 'Haemoglobin',
    code: 'HGB',
    value: 13.2,
    unit: 'g/dL',
    range: { low: 12, high: 16 },
    flag: 'normal',
    previous: 12.4,
    collectedAt: cbcAt,
    resultedAt: '2026-12-12T10:15:00Z',
    panel: 'Complete blood count',
    specimen: 'Whole blood',
    lab: 'Central laboratory',
  },
  {
    id: 'wbc',
    test: 'White cell count',
    code: 'WBC',
    value: 14.8,
    unit: '10⁹/L',
    range: { low: 4, high: 10 },
    flag: 'high',
    previous: 11.2,
    collectedAt: cbcAt,
    resultedAt: '2026-12-12T10:15:00Z',
    panel: 'Complete blood count',
  },
  {
    id: 'plt',
    test: 'Platelets',
    code: 'PLT',
    value: 95,
    unit: '10⁹/L',
    range: { low: 150, high: 400 },
    flag: 'low',
    status: 'preliminary',
    note: 'Clumping noted on film; repeat requested',
    collectedAt: cbcAt,
    panel: 'Complete blood count',
  },
  {
    id: 'hct',
    test: 'Haematocrit',
    code: 'HCT',
    value: 39.5,
    unit: '%',
    range: { low: 36, high: 46 },
    flag: 'normal',
    previous: 39.5,
    collectedAt: cbcAt,
    resultedAt: '2026-12-12T10:15:00Z',
    panel: 'Complete blood count',
  },
  {
    id: 'film',
    test: 'Blood film',
    value: 'See note',
    flag: 'abnormal',
    note: 'Occasional atypical lymphocytes',
    collectedAt: cbcAt,
    resultedAt: '2026-12-12T11:40:00Z',
    panel: 'Complete blood count',
  },
  {
    id: 'na',
    test: 'Sodium',
    code: 'Na',
    value: 138,
    unit: 'mmol/L',
    range: { low: 135, high: 145 },
    flag: 'normal',
    previous: 140,
    collectedAt: bmpAt,
    resultedAt: '2026-12-12T09:20:00Z',
    panel: 'Basic metabolic panel',
    specimen: 'Serum',
    lab: 'Central laboratory',
  },
  {
    id: 'k',
    test: 'Potassium',
    code: 'K',
    value: 6.4,
    unit: 'mmol/L',
    range: { low: 3.5, high: 5.1 },
    flag: 'critical-high',
    previous: 4.9,
    note: 'Phoned to ward at 09:25',
    collectedAt: bmpAt,
    resultedAt: '2026-12-12T09:20:00Z',
    panel: 'Basic metabolic panel',
  },
  {
    id: 'glu',
    test: 'Glucose',
    value: 48,
    unit: 'mg/dL',
    range: { text: '70–99 fasting' },
    flag: 'critical-low',
    previous: 92,
    collectedAt: bmpAt,
    resultedAt: '2026-12-12T09:20:00Z',
    panel: 'Basic metabolic panel',
  },
  {
    id: 'cr',
    test: 'Creatinine',
    value: 1.3,
    unit: 'mg/dL',
    range: { high: 1.2 },
    flag: 'high',
    status: 'corrected',
    note: 'Corrected from 1.8 after re-analysis',
    collectedAt: bmpAt,
    resultedAt: '2026-12-12T12:05:00Z',
    panel: 'Basic metabolic panel',
  },
  {
    id: 'ca',
    test: 'Calcium',
    value: 9.1,
    unit: 'mg/dL',
    range: { low: 8.5, high: 10.5 },
    flag: 'normal',
    collectedAt: bmpAt,
    resultedAt: '2026-12-12T09:20:00Z',
    panel: 'Basic metabolic panel',
  },
  {
    id: 'mg',
    test: 'Magnesium',
    value: 'Not resulted',
    status: 'cancelled',
    note: 'Specimen haemolysed',
    collectedAt: bmpAt,
    panel: 'Basic metabolic panel',
  },
]

export function LabResultTableCardsDemo() {
  const [variant, setVariant] = useState<LabResultTableCardsVariant>('default')
  const [dense, setDense] = useState(false)
  const [groupBy, setGroupBy] = useState<'panel' | 'none'>('panel')
  const [selectedId, setSelectedId] = useState<string | undefined>('k')
  const selected = results.find((r) => r.id === selectedId)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Card look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as LabResultTableCardsVariant)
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
            if (value) setGroupBy(value as 'panel' | 'none')
          }}
        >
          <ToggleGroupItem value="panel">By panel</ToggleGroupItem>
          <ToggleGroupItem value="none">One grid</ToggleGroupItem>
        </ToggleGroup>
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected ? `Selected: ${selected.test}` : 'Select a card'}
        </span>
      </div>

      <LabResultTableCards
        results={results}
        variant={variant}
        dense={dense}
        groupBy={groupBy}
        selectedId={selectedId}
        onSelect={(result) => setSelectedId(result.id)}
        renderActions={() => (
          <Button variant="outline" size="sm">
            Open
          </Button>
        )}
        timeZone="Asia/Manila"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <LabResultTableCards
          results={[]}
          variant={variant}
          dense={dense}
          loading
          loadingCards={2}
          label="Loading results"
        />
        <LabResultTableCards results={[]} variant={variant} dense={dense} label="Empty results" />
      </div>
    </div>
  )
}
