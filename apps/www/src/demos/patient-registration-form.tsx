import { useState } from 'react'
import {
  PatientRegistrationForm,
  type PatientRegistrationFormVariant,
} from '@registry/medkit/patient-registration-form/patient-registration-form'
import type { PatientRegistration } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: PatientRegistrationFormVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

export function PatientRegistrationFormDemo() {
  const [variant, setVariant] = useState<PatientRegistrationFormVariant>('default')
  const [dense, setDense] = useState(false)
  const [mrnField, setMrnField] = useState(false)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<PatientRegistration>()

  async function submit(values: PatientRegistration) {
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
            if (value) setVariant(value as PatientRegistrationFormVariant)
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
        <Toggle size="sm" variant="outline" pressed={mrnField} onPressedChange={setMrnField}>
          Record number field
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
          Fail saving
        </Toggle>
      </div>
      <PatientRegistrationForm
        variant={variant}
        dense={dense}
        mrnField={mrnField}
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
