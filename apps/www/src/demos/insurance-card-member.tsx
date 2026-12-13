import {
  InsuranceCardMember,
  type InsuranceCardMemberVariant,
} from '@registry/medkit/insurance-card-member/insurance-card-member'
import type { InsuranceCoverage } from '@registry/medkit/lib/medkit'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: InsuranceCardMemberVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'outline', label: 'Outline' },
]

// Fictional payers, plans and numbers.
const coverage: InsuranceCoverage[] = [
  {
    id: 'c1',
    payer: 'Bayanihan Health',
    planName: 'Silver Plus',
    memberId: 'BH-0042-7781',
    groupNumber: 'GRP-2210',
    policyHolderName: 'Maria Clara Santos',
    policyHolderRelationship: 'Self',
    effectiveFrom: '2026-01-01',
    effectiveTo: '2026-12-31',
    copay: '₱300 consultation',
    payerPhone: '+63 2 8000 1234',
  },
  {
    id: 'c2',
    payer: 'Kalinga Care',
    planName: 'Family Gold',
    memberId: 'KC-77A-019',
    policyHolderName: 'Jose Santos',
    policyHolderRelationship: 'Spouse',
    priority: 'secondary',
    status: 'pending',
    effectiveFrom: '2026-11-01',
    payerPhone: '+63 2 8000 5678',
    note: 'Awaiting eligibility check.',
  },
]

export function InsuranceCardMemberDemo() {
  const [variant, setVariant] = useState<InsuranceCardMemberVariant>('default')
  return (
    <div className="flex flex-col gap-6">
      <ToggleGroup
        type="single"
        size="sm"
        variant="outline"
        spacing={0}
        aria-label="Card look"
        value={variant}
        onValueChange={(value) => {
          if (value) setVariant(value as InsuranceCardMemberVariant)
        }}
      >
        {variants.map((v) => (
          <ToggleGroupItem key={v.id} value={v.id}>
            {v.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <InsuranceCardMember
        coverage={coverage}
        memberName="Maria Clara Santos"
        variant={variant}
        actions={
          <Button variant="outline" size="sm">
            Add plan
          </Button>
        }
      />
      <div className="max-w-sm">
        <InsuranceCardMember
          title="Coverage"
          coverage={[{ ...coverage[0], status: 'expired', effectiveTo: '2025-12-31' }]}
          variant={variant}
          dense
        />
      </div>
      <InsuranceCardMember coverage={[]} variant={variant} />
      <InsuranceCardMember coverage={coverage} loading />
    </div>
  )
}
