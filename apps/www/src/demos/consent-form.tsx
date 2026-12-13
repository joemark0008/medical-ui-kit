import { useState } from 'react'
import { ConsentForm, type ConsentFormVariant } from '@registry/medkit/consent-form/consent-form'
import type { ConsentFormValues, ConsentStatement } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ConsentFormVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional procedure and statements; the wording of real consent forms comes from the
// clinic's own policy.
const statements: ConsentStatement[] = [
  { id: 'explained', text: 'The procedure, its benefits and its risks have been explained to me.' },
  {
    id: 'alternatives',
    text: 'I understand the alternatives, including not having the procedure.',
  },
  { id: 'questions', text: 'I have had the chance to ask questions and they were answered.' },
  { id: 'photos', text: 'Photographs of the procedure may be used for teaching.', required: false },
]

export function ConsentFormDemo() {
  const [variant, setVariant] = useState<ConsentFormVariant>('default')
  const [dense, setDense] = useState(false)
  const [witness, setWitness] = useState(true)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<ConsentFormValues>()

  async function submit(values: ConsentFormValues) {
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
            if (value) setVariant(value as ConsentFormVariant)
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
        <Toggle size="sm" variant="outline" pressed={witness} onPressedChange={setWitness}>
          Witness
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
          Fail saving
        </Toggle>
      </div>
      <ConsentForm
        variant={variant}
        dense={dense}
        title="Consent to procedure"
        procedure="Removal of a skin lesion under local anaesthetic"
        clinician="Dr. Ana Reyes"
        description="This consent covers the procedure named above, the local anaesthetic used for it and the care of the wound afterwards. You can withdraw your consent at any time before the procedure starts."
        statements={statements}
        showWitness={witness}
        showInterpreter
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
