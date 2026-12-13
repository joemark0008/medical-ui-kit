import { useState } from 'react'
import {
  IntakeFormSteps,
  type IntakeFormStepsVariant,
} from '@registry/medkit/intake-form-steps/intake-form-steps'
import type { IntakeFormValues } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: IntakeFormStepsVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional person; nothing is sent anywhere.
export function IntakeFormStepsDemo() {
  const [variant, setVariant] = useState<IntakeFormStepsVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<IntakeFormValues>()

  async function submit(values: IntakeFormValues) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (fail) throw new Error('Pretend the network failed')
    setLast(values)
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
            aria-label="Form look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as IntakeFormStepsVariant)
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
            Fail sending
          </Toggle>
        </div>
        <IntakeFormSteps
          variant={variant}
          dense={dense}
          privacyHref="#privacy"
          now={new Date()}
          initial={{ name: 'Maria Clara Santos', preferredLanguage: 'Filipino' }}
          onSubmit={submit}
        />
        {last ? (
          <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
            {JSON.stringify(last, null, 2)}
          </pre>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">
          Narrow container: only the current step is named in the indicator and the buttons stack.
        </p>
        <IntakeFormSteps
          className="max-w-sm"
          variant="outline"
          title="Quick intake"
          sections={['about', 'contact', 'visit', 'agreements']}
          onSubmit={() => {}}
        />
      </div>
    </div>
  )
}
