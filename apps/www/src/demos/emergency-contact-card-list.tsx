import { useState } from 'react'
import {
  EmergencyContactCardList,
  type EmergencyContactCardListVariant,
} from '@registry/medkit/emergency-contact-card-list/emergency-contact-card-list'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { EmergencyContact } from '@/lib/medkit'

const variants: { id: EmergencyContactCardListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'muted', label: 'Muted' },
]

// Fictional contacts.
const contacts: EmergencyContact[] = [
  {
    id: 'c1',
    name: 'Pedro Santos',
    relationship: 'Brother',
    phone: '0917 555 0144',
  },
  {
    id: 'c2',
    name: 'Rosa Santos',
    relationship: 'Mother',
    phone: '0917 555 0133',
    alternatePhone: '(02) 8555 0199',
    language: 'Tagalog',
    primary: true,
  },
  {
    id: 'c3',
    name: 'Atty. Lorna Villanueva-Mendoza',
    relationship: 'Legal guardian',
    phone: '0918 555 0177',
  },
]

export function EmergencyContactCardListDemo() {
  const [variant, setVariant] = useState<EmergencyContactCardListVariant>('default')

  return (
    <div className="flex w-full flex-col gap-4">
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={variant}
        onValueChange={(value) => value && setVariant(value as EmergencyContactCardListVariant)}
        aria-label="Look"
      >
        {variants.map((v) => (
          <ToggleGroupItem key={v.id} value={v.id}>
            {v.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <EmergencyContactCardList
        className="w-full max-w-lg"
        variant={variant}
        contacts={contacts}
        actions={
          <Button variant="ghost" size="icon-sm" aria-label="Add contact">
            <Plus data-icon="inline-start" />
          </Button>
        }
      />

      <div className="flex flex-wrap items-start gap-4">
        <EmergencyContactCardList
          className="w-full max-w-xs"
          variant={variant}
          dense
          contacts={contacts}
        />
        <EmergencyContactCardList className="w-full max-w-xs" variant={variant} contacts={[]} />
        <EmergencyContactCardList
          className="w-full max-w-xs"
          variant={variant}
          contacts={[]}
          loading
        />
      </div>
    </div>
  )
}
