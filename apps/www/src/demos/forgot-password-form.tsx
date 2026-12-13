import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import {
  ForgotPasswordForm,
  type ForgotPasswordFormVariant,
} from '@registry/medkit/forgot-password-form/forgot-password-form'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ForgotPasswordFormVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

const brand = { name: 'San Lorenzo Clinic', icon: Stethoscope }

export function ForgotPasswordFormDemo() {
  const [variant, setVariant] = useState<ForgotPasswordFormVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)

  async function submit() {
    await new Promise((resolve) => setTimeout(resolve, 700))
    if (fail) throw new Error('Pretend the network failed')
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
            if (value) setVariant(value as ForgotPasswordFormVariant)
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
      <div className="max-w-sm">
        <ForgotPasswordForm
          variant={variant}
          dense={dense}
          brand={brand}
          hrefs={{ signIn: '#' }}
          onSubmit={submit}
        />
      </div>
    </div>
  )
}
