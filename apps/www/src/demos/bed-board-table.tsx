import { useState } from 'react'
import {
  BedBoardTable,
  type BedBoardTableVariant,
} from '@registry/medkit/bed-board-table/bed-board-table'
import type { Bed } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: BedBoardTableVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
]

// Fixed clock so the lengths of stay in the demo are stable.
const now = new Date('2026-12-12T14:00:00Z')

// Fictional ward.
const beds: Bed[] = [
  {
    id: 'a1',
    label: 'A1',
    bay: 'Bay A',
    patient: {
      name: 'Maria Clara Santos',
      mrn: 'MRN-00042',
      dateOfBirth: '1990-04-12',
      sex: 'female',
    },
    triageLevel: 2,
    admittedAt: '2026-12-09T08:10:00Z',
    flags: ['Isolation'],
  },
  {
    id: 'a2',
    label: 'A2',
    bay: 'Bay A',
    patient: { name: 'Juan Dela Cruz', mrn: 'MRN-00077', dateOfBirth: '1958-01-30', sex: 'male' },
    triageLevel: 3,
    admittedAt: '2026-12-11T22:40:00Z',
    flags: ['Falls risk'],
  },
  { id: 'a3', label: 'A3', bay: 'Bay A' },
  {
    id: 'a4',
    label: 'A4',
    bay: 'Bay A',
    status: 'reserved',
    note: 'ED admission expected 15:00',
  },
  {
    id: 'b1',
    label: 'B1',
    bay: 'Bay B',
    patient: {
      name: 'Gabriela Silang',
      mrn: 'MRN-00105',
      dateOfBirth: '1979-08-05',
      sex: 'female',
    },
    triageLevel: 4,
    admittedAt: '2026-12-12T11:05:00Z',
  },
  { id: 'b2', label: 'B2', bay: 'Bay B', status: 'cleaning' },
  {
    id: 'b3',
    label: 'B3',
    bay: 'Bay B',
    status: 'blocked',
    note: 'Bed rail under repair; estates ticket 4471',
  },
  {
    id: 'b4',
    label: 'B4',
    bay: 'Bay B',
    patient: { name: 'Andres Bonifacio', mrn: 'MRN-00210', dateOfBirth: '1965-11-30', sex: 'male' },
    triageLevel: 1,
    admittedAt: '2026-12-12T13:20:00Z',
    flags: ['Isolation', 'NBM'],
  },
  {
    id: 's1',
    label: 'S1',
    bay: 'Side rooms',
    patient: { name: 'Lapu Lapu', mrn: 'MRN-00333', dateOfBirth: '2001-03-14', sex: 'male' },
    admittedAt: '2026-12-05T16:00:00Z',
    note: 'Discharge planned tomorrow',
  },
  { id: 's2', label: 'S2', bay: 'Side rooms' },
]

export function BedBoardTableDemo() {
  const [variant, setVariant] = useState<BedBoardTableVariant>('default')
  const [dense, setDense] = useState(false)
  const [selected, setSelected] = useState<Bed | null>(null)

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
            if (value) setVariant(value as BedBoardTableVariant)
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
          {selected ? `Selected: bed ${selected.label}` : 'Select a bed'}
        </span>
      </div>

      <BedBoardTable
        beds={beds}
        now={now}
        title="Ward 3 West"
        variant={variant}
        dense={dense}
        onSelect={setSelected}
        actions={
          <Button variant="outline" size="sm">
            Print list
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <BedBoardTable beds={[]} variant={variant} dense={dense} title="Day unit" />
        <BedBoardTable beds={[]} variant={variant} dense={dense} loading loadingTiles={4} />
      </div>
    </div>
  )
}
