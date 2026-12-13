import { useState } from 'react'
import type { VitalReading } from '@registry/medkit/vitals-card/vitals-card'
import {
  VitalsEntryForm,
  type VitalsEntryMeta,
  type VitalsEntryVariant,
} from '@registry/medkit/vitals-entry/vitals-entry'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: VitalsEntryVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

export function VitalsEntryDemo() {
  const [variant, setVariant] = useState<VitalsEntryVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<{ readings: VitalReading[]; meta: VitalsEntryMeta }>()

  async function submit(readings: VitalReading[], meta: VitalsEntryMeta) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (fail) throw new Error('Pretend the network failed')
    setLast({ readings, meta })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Form look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as VitalsEntryVariant)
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
      <VitalsEntryForm
        variant={variant}
        dense={dense}
        kinds={[
          'bloodPressure',
          'heartRate',
          'respiratoryRate',
          'temperature',
          'spo2',
          'painScore',
          'weight',
        ]}
        initial={{ weight: 68.5 }}
        onSubmit={submit}
      />
      {last ? (
        <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
          {JSON.stringify(last, null, 2)}
        </pre>
      ) : null}
    </div>
  )
}
