import { useState } from 'react'
import {
  PrescriptionForm,
  type PrescriptionFormVariant,
} from '@registry/medkit/prescription-form/prescription-form'
import type { PrescriptionValues } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: PrescriptionFormVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional example values; not a dosing recommendation.
const example: Partial<PrescriptionValues> = {
  medication: 'Amoxicillin 500 mg capsule',
  dose: '1 capsule',
  route: 'Oral',
  frequency: 'three times daily',
  durationDays: 7,
  quantity: '21 capsules',
}

export function PrescriptionFormDemo() {
  const [variant, setVariant] = useState<PrescriptionFormVariant>('default')
  const [dense, setDense] = useState(false)
  const [prefill, setPrefill] = useState(true)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<PrescriptionValues>()

  async function submit(values: PrescriptionValues) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (fail) throw new Error('Pretend the network failed')
    setLast(values)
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
            if (value) setVariant(value as PrescriptionFormVariant)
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
        <Toggle size="sm" variant="outline" pressed={prefill} onPressedChange={setPrefill}>
          Pre-filled
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
          Fail sending
        </Toggle>
      </div>
      <PrescriptionForm
        key={String(prefill)}
        variant={variant}
        dense={dense}
        initial={prefill ? example : undefined}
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
