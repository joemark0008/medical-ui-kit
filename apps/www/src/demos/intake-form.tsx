import { useState } from 'react'
import { IntakeForm, type IntakeFormVariant } from '@registry/medkit/intake-form/intake-form'
import type { IntakeFormValues } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: IntakeFormVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

export function IntakeFormDemo() {
  const [variant, setVariant] = useState<IntakeFormVariant>('default')
  const [dense, setDense] = useState(false)
  const [insurance, setInsurance] = useState(true)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<IntakeFormValues>()

  async function submit(values: IntakeFormValues) {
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
            if (value) setVariant(value as IntakeFormVariant)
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
        <Toggle size="sm" variant="outline" pressed={insurance} onPressedChange={setInsurance}>
          Insurance section
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
          Fail sending
        </Toggle>
      </div>
      <IntakeForm
        key={String(insurance)}
        variant={variant}
        dense={dense}
        sections={
          insurance
            ? ['about', 'contact', 'emergency', 'insurance', 'visit', 'agreements']
            : ['about', 'contact', 'emergency', 'visit', 'agreements']
        }
        privacyHref="#privacy"
        now={new Date()}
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
