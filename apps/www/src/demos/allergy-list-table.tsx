import { useState } from 'react'
import type { AllergyEntry } from '@registry/medkit/allergy-list/allergy-list'
import {
  AllergyListTable,
  type AllergyListTableVariant,
} from '@registry/medkit/allergy-list-table/allergy-list-table'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: AllergyListTableVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
]

// Fictional record.
const allergies: AllergyEntry[] = [
  {
    id: 'al-1',
    allergen: 'Penicillin',
    category: 'drug',
    severity: 'life-threatening',
    reactions: ['Anaphylaxis', 'Urticaria'],
    onset: '2019-03-02',
    verification: 'confirmed',
    recordedAt: '2026-01-03',
    recordedBy: 'N. Panganiban, RN',
  },
  {
    id: 'al-2',
    allergen: 'Peanut',
    category: 'food',
    severity: 'severe',
    reactions: ['Angioedema', 'Wheeze'],
    verification: 'confirmed',
    recordedAt: '2025-08-19',
  },
  {
    id: 'al-3',
    allergen: 'Latex',
    category: 'other',
    severity: 'moderate',
    reactions: ['Contact dermatitis'],
    note: 'Use nitrile gloves.',
  },
  {
    id: 'al-4',
    allergen: 'Lactose',
    category: 'food',
    type: 'intolerance',
    severity: 'mild',
    reactions: ['Bloating'],
    verification: 'unconfirmed',
  },
  {
    id: 'al-5',
    allergen: 'Codeine',
    category: 'drug',
    severity: 'severe',
    reactions: ['Nausea'],
    verification: 'refuted',
    note: 'Tolerated in 2024; reaction was dose-related nausea.',
  },
]

export function AllergyListTableDemo() {
  const [variant, setVariant] = useState<AllergyListTableVariant>('default')
  const [dense, setDense] = useState(false)
  const [selectedId, setSelectedId] = useState<string | undefined>('al-1')
  const selected = allergies.find((a) => a.id === selectedId)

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
            if (value) setVariant(value as AllergyListTableVariant)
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
          {selected ? `Selected: ${selected.allergen}` : 'Select a row'}
        </span>
      </div>

      <AllergyListTable
        allergies={allergies}
        variant={variant}
        dense={dense}
        selectedId={selectedId}
        onSelect={(entry) => setSelectedId(entry.id)}
        renderActions={() => (
          <Button variant="outline" size="sm">
            Review
          </Button>
        )}
        caption="Allergy reconciliation (fictional data)"
      />

      <div className="grid gap-4 md:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        <AllergyListTable
          className="max-w-sm"
          allergies={allergies.slice(0, 3)}
          variant={variant}
          dense={dense}
        />
        <div className="flex flex-col gap-4">
          <AllergyListTable
            allergies={[]}
            variant={variant}
            dense={dense}
            status="none"
            recordedAt="2026-11-02"
            recordedBy="Dr Reyes"
          />
          <AllergyListTable allergies={[]} variant={variant} dense={dense} />
          <AllergyListTable
            allergies={[]}
            variant={variant}
            dense={dense}
            loading
            loadingRows={2}
          />
        </div>
      </div>
    </div>
  )
}
