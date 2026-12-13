import { useState } from 'react'
import type { VitalReading } from '@registry/medkit/vitals-card/vitals-card'
import type { VitalsEntryMeta } from '@registry/medkit/vitals-entry/vitals-entry'
import {
  VitalsEntryCompact,
  type VitalsEntryCompactVariant,
} from '@registry/medkit/vitals-entry-compact/vitals-entry-compact'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: VitalsEntryCompactVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'muted', label: 'Muted' },
]

const now = new Date('2026-12-14T08:00:00')

export function VitalsEntryCompactDemo() {
  const [variant, setVariant] = useState<VitalsEntryCompactVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<{ readings: VitalReading[]; meta: VitalsEntryMeta }>()

  async function submit(readings: VitalReading[], meta: VitalsEntryMeta) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (fail) throw new Error('Pretend the network failed')
    setLast({ readings, meta })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Row look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as VitalsEntryCompactVariant)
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
          <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
            Fail saving
          </Toggle>
        </div>
        <VitalsEntryCompact
          variant={variant}
          dense={dense}
          now={now}
          title="Bed 4 · 08:00 round"
          initial={{ bloodPressure: { systolic: 146, diastolic: 88 }, heartRate: 104, spo2: 96 }}
          onSubmit={submit}
        />
        {last ? (
          <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
            {JSON.stringify(last, null, 2)}
          </pre>
        ) : null}
      </div>
      <div className="flex max-w-sm flex-col gap-2">
        <p className="text-muted-foreground text-xs">Narrow container: the row wraps</p>
        <VitalsEntryCompact
          dense
          now={now}
          kinds={['heartRate', 'temperature', 'spo2']}
          withNote={false}
          title="Quick check"
          initial={{ temperature: 38.2 }}
          onSubmit={() => {}}
        />
      </div>
    </div>
  )
}
