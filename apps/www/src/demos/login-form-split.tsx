import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import {
  LoginFormSplit,
  type LoginFormSplitVariant,
} from '@registry/medkit/login-form-split/login-form-split'
import type { LoginValues } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: LoginFormSplitVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

const brand = {
  name: 'San Lorenzo Clinic',
  icon: Stethoscope,
  tagline: 'Your patients, your schedule and your team in one place.',
}

export function LoginFormSplitDemo() {
  const [variant, setVariant] = useState<LoginFormSplitVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)

  async function submit(_values: LoginValues) {
    await new Promise((resolve) => setTimeout(resolve, 700))
    if (fail) throw new Error('Pretend the details were wrong')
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
            if (value) setVariant(value as LoginFormSplitVariant)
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
          Fail sign-in
        </Toggle>
      </div>
      <LoginFormSplit
        variant={variant}
        dense={dense}
        brand={brand}
        className="min-h-0 flex-1"
        aside="Fictional clinic. For staff use only."
        form={{ remember: true, hrefs: { forgotPassword: '#' }, onSubmit: submit }}
      >
        Sign in with the account your administrator gave you.
      </LoginFormSplit>
    </div>
  )
}
