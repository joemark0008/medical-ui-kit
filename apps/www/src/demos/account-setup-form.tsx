import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import {
  AccountSetupForm,
  type AccountSetupFormVariant,
} from '@registry/medkit/account-setup-form/account-setup-form'
import type { AccountSetupValues } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: AccountSetupFormVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

const roles = [
  { value: 'nurse', label: 'Nurse' },
  { value: 'physician', label: 'Physician' },
  { value: 'front-desk', label: 'Front desk' },
]

export function AccountSetupFormDemo() {
  const [variant, setVariant] = useState<AccountSetupFormVariant>('default')
  const [dense, setDense] = useState(false)
  const [withRoles, setWithRoles] = useState(true)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<Omit<AccountSetupValues, 'password'>>()

  async function submit({ password: _password, ...values }: AccountSetupValues) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (fail) throw new Error('Pretend the invitation expired')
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
            if (value) setVariant(value as AccountSetupFormVariant)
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
        <Toggle size="sm" variant="outline" pressed={withRoles} onPressedChange={setWithRoles}>
          Roles
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
          Fail setup
        </Toggle>
      </div>
      <div className="max-w-lg">
        <AccountSetupForm
          key={String(withRoles)}
          variant={variant}
          dense={dense}
          brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope }}
          initial={{ name: 'Liwayway Magsaysay', email: 'l.magsaysay@example.com' }}
          roles={withRoles ? roles : undefined}
          hrefs={{ terms: '#terms', signIn: '#sign-in' }}
          onSubmit={submit}
        />
      </div>
      {last ? (
        <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
          {JSON.stringify(last, null, 2)}
        </pre>
      ) : null}
    </div>
  )
}
