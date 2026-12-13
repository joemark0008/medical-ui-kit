import { useState } from 'react'
import {
  EmergencyContactCard,
  type EmergencyContactCardVariant,
} from '@registry/medkit/emergency-contact-card/emergency-contact-card'
import type { EmergencyContact } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: EmergencyContactCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional contacts; details are placeholders.
const contacts: EmergencyContact[] = [
  {
    id: 'e1',
    name: 'Jose Santos',
    relationship: 'Spouse',
    phone: '+63 900 111 1111',
    email: 'j.santos@example.test',
    address: { line1: '12 Rizal Ave', city: 'Quezon City', postalCode: '1100' },
    note: 'Works nights; try the alternate number after 8 pm.',
  },
  {
    id: 'e2',
    name: 'Ana Reyes',
    relationship: 'Sister',
    phone: '+63 900 222 2222',
    alternatePhone: '+63 2 8123 4567',
    primary: true,
    language: 'Tagalog',
  },
  {
    id: 'e3',
    name: 'Carlos Dizon',
    relationship: 'Neighbour',
    phone: '+63 917 555 0177',
  },
]

export function EmergencyContactCardDemo() {
  const [variant, setVariant] = useState<EmergencyContactCardVariant>('default')
  const [dense, setDense] = useState(false)
  const [empty, setEmpty] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<string>()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Card look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as EmergencyContactCardVariant)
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
        <Toggle size="sm" variant="outline" pressed={empty} onPressedChange={setEmpty}>
          Empty
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={loading} onPressedChange={setLoading}>
          Loading
        </Toggle>
      </div>
      <EmergencyContactCard
        className="max-w-lg"
        variant={variant}
        dense={dense}
        contacts={empty ? [] : contacts}
        loading={loading}
        onSelect={(contact) => setSelected(contact.name)}
        actions={
          <Button variant="outline" size="sm">
            Add contact
          </Button>
        }
      />
      {selected ? <p className="text-muted-foreground text-sm">Selected: {selected}</p> : null}
    </div>
  )
}
