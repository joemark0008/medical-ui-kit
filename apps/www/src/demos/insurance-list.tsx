import { useState } from 'react'
import {
  InsuranceList,
  type InsuranceListVariant,
} from '@registry/medkit/insurance-list/insurance-list'
import type { Insurer } from '@/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: InsuranceListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

// Fictional insurers.
const insurers: Insurer[] = [
  { id: 'i1', name: 'Lakambini HealthPlan', group: 'HMO', plans: ['Gold', 'Silver', 'Corporate'] },
  { id: 'i2', name: 'Bayanihan Care', group: 'HMO', href: 'https://example.org/bayanihan' },
  { id: 'i3', name: 'Maharlika Health', group: 'HMO', plans: ['Premier'] },
  {
    id: 'i4',
    name: 'National health scheme',
    group: 'Government',
    note: 'Bring your member ID and a valid photo ID.',
  },
  { id: 'i5', name: 'Civil service medical benefit', group: 'Government' },
  {
    id: 'i6',
    name: 'Pacific Travellers Assurance',
    group: 'International',
    plans: ['Direct billing'],
  },
  { id: 'i7', name: 'Sampaguita Mutual' },
]

export function InsuranceListDemo() {
  const [variant, setVariant] = useState<InsuranceListVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Block look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as InsuranceListVariant)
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
      </div>
      <InsuranceList
        insurers={insurers}
        note="Coverage depends on your plan. Please bring your card and a photo ID."
        paymentOptions={['Cash', 'Credit and debit cards', 'GCash', 'Bank transfer']}
        searchable
        variant={variant}
        dense={dense}
      />
    </div>
  )
}
