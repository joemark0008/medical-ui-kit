import { useState } from 'react'
import {
  ReferralFormCompact,
  type ReferralFormCompactVariant,
} from '@registry/medkit/referral-form-compact/referral-form-compact'
import type { ReferralValues } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ReferralFormCompactVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'card', label: 'Card' },
  { id: 'muted', label: 'Muted' },
]

const specialties = [
  'Cardiology',
  'Dermatology',
  'Endocrinology',
  'Gastroenterology',
  'Neurology',
  'Orthopaedics',
  'Physiotherapy',
]

export function ReferralFormCompactDemo() {
  const [variant, setVariant] = useState<ReferralFormCompactVariant>('card')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<ReferralValues>()

  async function submit(values: ReferralValues) {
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
            if (value) setVariant(value as ReferralFormCompactVariant)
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
        <Sheet>
          <SheetTrigger asChild>
            <Button size="sm" variant="outline">
              Open in a side sheet
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full overflow-y-auto sm:max-w-md">
            <SheetHeader className="sr-only">
              <SheetTitle>New referral</SheetTitle>
              <SheetDescription>Refer the patient to a specialty or service.</SheetDescription>
            </SheetHeader>
            <ReferralFormCompact
              className="p-4"
              specialties={specialties}
              now={new Date()}
              onSubmit={submit}
            />
          </SheetContent>
        </Sheet>
      </div>
      <ReferralFormCompact
        variant={variant}
        dense={dense}
        className="w-full max-w-xl"
        specialties={specialties}
        now={new Date()}
        initial={{
          clinicalSummary: 'Exertional chest tightness for three weeks; ECG at rest normal.',
        }}
        onSubmit={submit}
      />
      {last ? (
        <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
          {JSON.stringify(last, null, 2)}
        </pre>
      ) : null}
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">
          In a narrow container the labels move above their inputs.
        </p>
        <ReferralFormCompact
          variant="card"
          dense
          className="w-full max-w-sm"
          now={new Date()}
          onSubmit={() => {}}
        />
      </div>
    </div>
  )
}
