import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import { LoginForm, type LoginFormVariant } from '@registry/medkit/login-form/login-form'
import type { LoginValues } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: LoginFormVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

const brand = { name: 'San Lorenzo Clinic', icon: Stethoscope }

export function LoginFormDemo() {
  const [variant, setVariant] = useState<LoginFormVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [signedIn, setSignedIn] = useState<string>()

  async function submit(values: LoginValues) {
    await new Promise((resolve) => setTimeout(resolve, 700))
    if (fail) throw new Error('Pretend the details were wrong')
    setSignedIn(values.identifier)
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
            if (value) setVariant(value as LoginFormVariant)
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
        {signedIn ? (
          <span className="text-muted-foreground text-sm">Signed in as {signedIn}.</span>
        ) : null}
      </div>
      <div className="max-w-sm">
        <LoginForm
          variant={variant}
          dense={dense}
          brand={brand}
          remember
          hrefs={{ forgotPassword: '#', register: '#' }}
          providers={
            <Button type="button" variant="outline" className="w-full">
              Single sign-on
            </Button>
          }
          onSubmit={submit}
        />
      </div>
    </div>
  )
}
