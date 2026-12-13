import { useState } from 'react'
import {
  CareTeamCardList,
  type CareTeamCardListVariant,
} from '@registry/medkit/care-team-card-list/care-team-card-list'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { CareTeamMember } from '@/lib/medkit'

const variants: { id: CareTeamCardListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'muted', label: 'Muted' },
]

// Fictional care team.
const team: CareTeamMember[] = [
  {
    id: 'm1',
    name: 'Dr. Ana Reyes',
    role: 'Attending physician',
    specialty: 'Cardiology',
    primary: true,
    contact: { phone: '0917 555 0101', pager: '4402' },
  },
  {
    id: 'm2',
    name: 'Jose Bautista, RN',
    role: 'Primary nurse',
    service: 'Ward 3 West',
    onCall: true,
    contact: { phone: '0917 555 0102', pager: '4471' },
  },
  {
    id: 'm3',
    name: 'Dr. Miguel Ramos',
    role: 'Resident',
    service: 'Internal medicine',
    onCall: true,
    contact: { pager: '4518' },
  },
  { id: 'm4', name: 'Carmen Lim', role: 'Social worker', contact: { phone: '0917 555 0110' } },
  { id: 'm5', name: 'Paolo Garcia', role: 'Clinical pharmacist', contact: { pager: '4630' } },
]

export function CareTeamCardListDemo() {
  const [variant, setVariant] = useState<CareTeamCardListVariant>('default')
  const [paged, setPaged] = useState<string>()

  return (
    <div className="flex w-full flex-col gap-4">
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={variant}
        onValueChange={(value) => value && setVariant(value as CareTeamCardListVariant)}
        aria-label="Look"
      >
        {variants.map((v) => (
          <ToggleGroupItem key={v.id} value={v.id}>
            {v.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="flex flex-wrap items-start gap-4">
        <div className="flex w-full max-w-sm flex-col gap-2">
          <CareTeamCardList
            variant={variant}
            members={team}
            max={4}
            onPage={(member) => setPaged(member.name)}
            actions={
              <Button variant="ghost" size="icon-sm" aria-label="Add member">
                <Plus data-icon="inline-start" />
              </Button>
            }
          />
          <p className="text-muted-foreground text-xs" aria-live="polite">
            {paged ? `Paged ${paged}.` : 'Use the pager button to page a member.'}
          </p>
        </div>
        <CareTeamCardList
          className="w-full max-w-xs"
          variant={variant}
          dense
          members={team.slice(0, 3)}
        />
        <CareTeamCardList className="w-full max-w-xs" variant={variant} members={[]} loading />
      </div>
    </div>
  )
}
