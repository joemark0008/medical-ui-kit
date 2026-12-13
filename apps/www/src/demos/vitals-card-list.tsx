import { useState } from 'react'
import type { VitalReading } from '@registry/medkit/vitals-card/vitals-card'
import {
  VitalsCardList,
  type VitalsCardListVariant,
} from '@registry/medkit/vitals-card-list/vitals-card-list'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: VitalsCardListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'flush', label: 'Flush' },
]

// Fictional readings: the same records the tile design shows.
const takenAt = '2026-12-12T08:30:00Z'

const vitals: VitalReading[] = [
  {
    kind: 'bloodPressure',
    value: { systolic: 148, diastolic: 92 },
    previous: { systolic: 140, diastolic: 94 },
    takenAt,
  },
  { kind: 'heartRate', value: 104, previous: 92, history: [78, 82, 88, 90, 92, 104], takenAt },
  { kind: 'respiratoryRate', value: 18, previous: 18, history: [16, 16, 18, 17, 18, 18], takenAt },
  {
    kind: 'temperature',
    value: 38.4,
    previous: 37.9,
    history: [36.8, 37.1, 37.4, 37.9, 38.4],
    takenAt,
  },
  { kind: 'spo2', value: 89, previous: 93, history: [97, 96, 95, 93, 89], takenAt },
  { kind: 'glucose', value: 112, previous: 104, takenAt },
  { kind: 'painScore', value: 2, previous: 5, takenAt },
  { kind: 'weight', value: 64.5, previous: 65.2, takenAt: '2026-12-10T09:00:00Z' },
]

export function VitalsCardListDemo() {
  const [variant, setVariant] = useState<VitalsCardListVariant>('default')
  const [dense, setDense] = useState(false)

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
            if (value) setVariant(value as VitalsCardListVariant)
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

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <VitalsCardList
          vitals={vitals}
          takenAt={takenAt}
          variant={variant}
          dense={dense}
          timeZone="Asia/Manila"
          actions={
            <Button variant="outline" size="sm">
              Record
            </Button>
          }
        />
        {/* the same list in a narrow side panel: rows wrap into short lines */}
        <VitalsCardList
          vitals={vitals.slice(0, 5)}
          title="Side panel"
          variant={variant}
          dense={dense}
          timeZone="Asia/Manila"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <VitalsCardList vitals={[]} variant={variant} dense={dense} loading loadingTiles={3} />
        <VitalsCardList vitals={[]} variant={variant} dense={dense} />
      </div>
    </div>
  )
}
