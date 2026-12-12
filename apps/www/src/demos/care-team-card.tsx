import { useState } from 'react'
import {
  CareTeamCard,
  type CareTeamCardVariant,
} from '@registry/medkit/care-team-card/care-team-card'
import type { CareTeamMember } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: CareTeamCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional team; contact details are placeholders.
const team: CareTeamMember[] = [
  {
    id: 'c1',
    name: 'Dr Rosa Reyes',
    role: 'Attending physician',
    specialty: 'Cardiology',
    service: 'Cardiology',
    contact: { phone: '+63 2 8123 4567', pager: '4471', email: 'r.reyes@example.test' },
    since: '2026-12-09',
  },
  {
    id: 'c2',
    name: 'Nurse Ana Bonifacio',
    role: 'Primary nurse',
    service: 'Ward 3 West',
    primary: true,
    onCall: true,
    contact: { phone: '+63 917 555 0100' },
    since: '2026-12-09',
  },
  {
    id: 'c3',
    name: 'Dr Pedro Santos',
    role: 'Resident',
    specialty: 'Internal medicine',
    service: 'Medical team B',
    contact: { pager: '2210' },
  },
  {
    id: 'c4',
    name: 'Liza Aquino',
    role: 'Social worker',
    service: 'Discharge planning',
    onCall: true,
    contact: { email: 'l.aquino@example.test' },
  },
  {
    id: 'c5',
    name: 'Carlos Dizon',
    role: 'Physiotherapist',
    service: 'Allied health',
    contact: { phone: '+63 917 555 0177' },
    since: '2026-12-11',
  },
  {
    id: 'c6',
    name: 'Teresa Lim',
    role: 'Pharmacist',
    service: 'Clinical pharmacy',
    contact: { pager: '3302' },
  },
]

export function CareTeamCardDemo() {
  const [variant, setVariant] = useState<CareTeamCardVariant>('default')
  const [dense, setDense] = useState(false)
  const [selected, setSelected] = useState<CareTeamMember | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Card look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as CareTeamCardVariant)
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
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected ? `Opened: ${selected.name}` : 'Select a member'}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <CareTeamCard
          members={team}
          variant={variant}
          dense={dense}
          max={4}
          onSelect={setSelected}
          actions={
            <Button variant="outline" size="sm">
              Message team
            </Button>
          }
        />
        <div className="flex flex-col gap-4">
          <CareTeamCard members={[]} variant={variant} dense={dense} title="Community team" />
          <CareTeamCard members={[]} variant={variant} dense={dense} loading loadingRows={2} />
        </div>
      </div>
    </div>
  )
}
