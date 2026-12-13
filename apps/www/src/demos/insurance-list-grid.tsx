import { useState } from 'react'
import {
  InsuranceListGrid,
  type InsuranceListGridVariant,
} from '@registry/medkit/insurance-list-grid/insurance-list-grid'
import type { Insurer } from '@/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: InsuranceListGridVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

// Fictional insurers.
const insurers: Insurer[] = [
  { id: 'i1', name: 'Lakambini HealthPlan', group: 'HMO', plans: ['Gold', 'Silver', 'Corporate'] },
  { id: 'i2', name: 'Bayanihan Care', group: 'HMO', href: 'https://example.org/bayanihan' },
  { id: 'i3', name: 'Maharlika Health', group: 'HMO', plans: ['Premier'] },
  { id: 'i8', name: 'Tala Wellness Partners', group: 'HMO' },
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

// A logo drawn inline so the demo needs no network; any image URL works.
const logo = (letter: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#0f766e"/><text x="20" y="26" font-family="sans-serif" font-size="18" font-weight="700" fill="#fff" text-anchor="middle">${letter}</text></svg>`,
  )}`

const logos = { i1: logo('L'), i3: logo('M') }

export function InsuranceListGridDemo() {
  const [variant, setVariant] = useState<InsuranceListGridVariant>('default')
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
            if (value) setVariant(value as InsuranceListGridVariant)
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
      <InsuranceListGrid
        insurers={insurers}
        logos={logos}
        note="Coverage depends on your plan. Please bring your card and a photo ID."
        paymentOptions={['Cash', 'Credit and debit cards', 'GCash', 'Bank transfer']}
        searchable
        variant={variant}
        dense={dense}
      />
      <div className="max-w-sm">
        <InsuranceListGrid
          insurers={insurers.slice(0, 5)}
          title="Accredited HMOs"
          headingLevel={3}
          variant={variant}
          dense={dense}
        />
      </div>
    </div>
  )
}
