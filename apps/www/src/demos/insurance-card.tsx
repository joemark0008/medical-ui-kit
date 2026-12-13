import { useState } from 'react'
import {
  InsuranceCard,
  type InsuranceCardVariant,
} from '@registry/medkit/insurance-card/insurance-card'
import type { InsuranceCoverage } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: InsuranceCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional plans; numbers are placeholders.
const coverage: InsuranceCoverage[] = [
  {
    id: 'i1',
    payer: 'PhilHealth',
    memberId: '12-345678901-2',
    groupNumber: 'G-100',
    copay: '₱500 per visit',
    effectiveFrom: '2025-06-01',
    effectiveTo: '2026-05-31',
    payerPhone: '+63 2 8441 7442',
    note: 'Card photocopied on file.',
  },
  {
    id: 'i2',
    payer: 'Maxicare',
    planName: 'Family Gold',
    memberId: 'MX-77A',
    priority: 'secondary',
    status: 'pending',
    policyHolderName: 'Jose Santos',
    policyHolderRelationship: 'Spouse',
    effectiveFrom: '2026-01-01',
  },
  {
    id: 'i3',
    payer: 'Intellicare',
    planName: 'Basic',
    memberId: 'IC-2201',
    priority: 'tertiary',
    status: 'expired',
    effectiveTo: '2025-12-31',
  },
]

export function InsuranceCardDemo() {
  const [variant, setVariant] = useState<InsuranceCardVariant>('default')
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
            if (value) setVariant(value as InsuranceCardVariant)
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
          Self-pay
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={loading} onPressedChange={setLoading}>
          Loading
        </Toggle>
      </div>
      <InsuranceCard
        className="max-w-lg"
        variant={variant}
        dense={dense}
        coverage={empty ? [] : coverage}
        loading={loading}
        onSelect={(plan) => setSelected(plan.payer)}
        actions={
          <Button variant="outline" size="sm">
            Verify
          </Button>
        }
      />
      {selected ? <p className="text-muted-foreground text-sm">Selected: {selected}</p> : null}
    </div>
  )
}
