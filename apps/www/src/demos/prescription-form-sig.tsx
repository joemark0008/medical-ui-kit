import { useState } from 'react'
import {
  PrescriptionFormSig,
  type PrescriptionFormSigVariant,
} from '@registry/medkit/prescription-form-sig/prescription-form-sig'
import type { PrescriptionValues } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: PrescriptionFormSigVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'outline', label: 'Outline' },
  { id: 'plain', label: 'Plain' },
]

// Fictional prescription for a fictional patient; the form carries no drug data.
const started: Partial<PrescriptionValues> = {
  medication: 'Amoxicillin 500 mg capsule',
  dose: '1 capsule',
  route: 'Oral',
  frequency: 'three times daily',
  durationDays: 7,
  quantity: '21',
}

export function PrescriptionFormSigDemo() {
  const [variant, setVariant] = useState<PrescriptionFormSigVariant>('default')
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
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Form look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as PrescriptionFormSigVariant)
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
      <PrescriptionFormSig
        key={prefill ? 'prefilled' : 'empty'}
        variant={variant}
        dense={dense}
        className="w-full max-w-2xl"
        initial={prefill ? started : undefined}
        onSubmit={submit}
      />
      {last ? (
        <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
          {JSON.stringify(last, null, 2)}
        </pre>
      ) : null}
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">
          In a narrow container the sentence wraps line by line.
        </p>
        <PrescriptionFormSig
          variant="outline"
          dense
          className="w-full max-w-sm"
          initial={{
            medication: 'Salbutamol 100 mcg inhaler',
            dose: '2 puffs',
            route: 'Inhaled',
            asNeeded: true,
          }}
          onSubmit={() => {}}
        />
      </div>
    </div>
  )
}
