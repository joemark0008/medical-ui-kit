import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import {
  AccountSetupFormSplit,
  type AccountSetupFormSplitVariant,
} from '@registry/medkit/account-setup-form-split/account-setup-form-split'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: AccountSetupFormSplitVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional clinic.
const brand = {
  name: 'San Lorenzo Clinic',
  icon: Stethoscope,
  tagline: 'Welcome to the team.',
}

// Fictional invitee and roles.
const invitee = { name: 'Liwayway Magsaysay', email: 'l.magsaysay@example.com' }
const roles = [
  { value: 'nurse', label: 'Nurse' },
  { value: 'physician', label: 'Physician' },
]

export function AccountSetupFormSplitDemo() {
  const [variant, setVariant] = useState<AccountSetupFormSplitVariant>('default')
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
            if (value) setVariant(value as AccountSetupFormSplitVariant)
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
      <AccountSetupFormSplit
        variant={variant}
        dense={dense}
        brand={brand}
        className="min-h-0 flex-1"
        aside="Fictional clinic. For staff use only."
        form={{ initial: invitee, roles, hrefs: { terms: '#', signIn: '#' }, onSubmit: submit }}
      >
        Your administrator invited you. It takes a minute.
      </AccountSetupFormSplit>
    </div>
  )
}
