import { useState } from 'react'
import {
  PatientRegistrationFormSteps,
  type PatientRegistrationFormStepsVariant,
} from '@registry/medkit/patient-registration-form-steps/patient-registration-form-steps'
import type { PatientRegistration } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: PatientRegistrationFormStepsVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional patient; nothing is saved anywhere.
export function PatientRegistrationFormStepsDemo() {
  const [variant, setVariant] = useState<PatientRegistrationFormStepsVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<PatientRegistration>()

  async function submit(values: PatientRegistration) {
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
              if (value) setVariant(value as PatientRegistrationFormStepsVariant)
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
        <PatientRegistrationFormSteps
          variant={variant}
          dense={dense}
          privacyHref="#privacy"
          now={new Date()}
          mrnField
          initial={{
            familyName: 'Santos',
            givenName: 'Maria Clara',
            preferredLanguage: 'Filipino',
          }}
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
        <PatientRegistrationFormSteps
          className="max-w-sm"
          variant="outline"
          title="Quick registration"
          sections={['identity', 'contact', 'emergency', 'consents']}
          onSubmit={() => {}}
        />
      </div>
    </div>
  )
}
