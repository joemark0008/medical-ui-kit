import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import {
  ResetPasswordFormSplit,
  type ResetPasswordFormSplitVariant,
} from '@registry/medkit/reset-password-form-split/reset-password-form-split'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ResetPasswordFormSplitVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional clinic.
const brand = {
  name: 'San Lorenzo Clinic',
  icon: Stethoscope,
  tagline: 'A strong password keeps patient records safe.',
}

export function ResetPasswordFormSplitDemo() {
  const [variant, setVariant] = useState<ResetPasswordFormSplitVariant>('default')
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
            if (value) setVariant(value as ResetPasswordFormSplitVariant)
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
      <ResetPasswordFormSplit
        variant={variant}
        dense={dense}
        brand={brand}
        className="min-h-0 flex-1"
        aside="Fictional clinic. For staff use only."
        form={{ hrefs: { signIn: '#' }, onSubmit: submit }}
      >
        Use a password you do not use for any other service.
      </ResetPasswordFormSplit>
    </div>
  )
}
