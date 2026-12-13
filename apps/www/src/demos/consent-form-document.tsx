import { useState } from 'react'
import {
  ConsentFormDocument,
  type ConsentFormDocumentVariant,
} from '@registry/medkit/consent-form-document/consent-form-document'
import type { ConsentFormValues, ConsentStatement } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ConsentFormDocumentVariant; label: string }[] = [
  { id: 'default', label: 'Paper' },
  { id: 'outline', label: 'Outline' },
  { id: 'plain', label: 'Plain' },
]

// Fictional procedure and statements, the same ones the base design shows; the wording of
// real consent forms comes from the clinic's own policy.
const statements: ConsentStatement[] = [
  { id: 'explained', text: 'The procedure, its benefits and its risks have been explained to me.' },
  {
    id: 'alternatives',
    text: 'I understand the alternatives, including not having the procedure.',
  },
  { id: 'questions', text: 'I have had the chance to ask questions and they were answered.' },
  { id: 'photos', text: 'Photographs of the procedure may be used for teaching.', required: false },
]

export function ConsentFormDocumentDemo() {
  const [variant, setVariant] = useState<ConsentFormDocumentVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<ConsentFormValues>()

  async function submit(values: ConsentFormValues) {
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
          aria-label="Document look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as ConsentFormDocumentVariant)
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
      <ConsentFormDocument
        variant={variant}
        dense={dense}
        printable
        className="mx-auto w-full max-w-2xl"
        title="Consent to procedure"
        procedure="Removal of a skin lesion under local anaesthetic"
        clinician="Dr. Ana Reyes"
        description="This consent covers the procedure named above, the local anaesthetic used for it and the care of the wound afterwards. You can withdraw your consent at any time before the procedure starts."
        statements={statements}
        showWitness
        showInterpreter
        now={new Date()}
        onSubmit={submit}
      />
      {last ? (
        <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
          {JSON.stringify(last, null, 2)}
        </pre>
      ) : null}
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">
          In a narrow container the signature lines stack.
        </p>
        <ConsentFormDocument
          variant="outline"
          dense
          className="w-full max-w-sm"
          title="Consent to vaccination"
          procedure="Influenza vaccine"
          statements={statements.slice(0, 2)}
          allowDecline={false}
          now={new Date()}
          onSubmit={() => {}}
        />
      </div>
    </div>
  )
}
