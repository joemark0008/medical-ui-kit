import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import {
  ForgotPasswordFormSplit,
  type ForgotPasswordFormSplitVariant,
} from '@registry/medkit/forgot-password-form-split/forgot-password-form-split'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ForgotPasswordFormSplitVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional clinic.
const brand = {
  name: 'San Lorenzo Clinic',
  icon: Stethoscope,
  tagline: 'Back to your patients in a minute.',
}

export function ForgotPasswordFormSplitDemo() {
  const [variant, setVariant] = useState<ForgotPasswordFormSplitVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)

  async function submit() {
    await new Promise((resolve) => setTimeout(resolve, 700))
    if (fail) throw new Error('Pretend it failed')
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b p-3">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Page look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as ForgotPasswordFormSplitVariant)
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
          Fail
        </Toggle>
      </div>
      <ForgotPasswordFormSplit
        variant={variant}
        dense={dense}
        brand={brand}
        className="min-h-0 flex-1"
        aside="Fictional clinic. For staff use only."
        form={{ hrefs: { signIn: '#' }, onSubmit: submit }}
      >
        We send the link to the address your administrator registered.
      </ForgotPasswordFormSplit>
    </div>
  )
}
