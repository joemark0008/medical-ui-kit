import { useState } from 'react'
import {
  InvoiceSummary,
  type InvoiceSummaryVariant,
} from '@registry/medkit/invoice-summary/invoice-summary'
import type { InvoiceRecord, InvoiceStatus } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: InvoiceSummaryVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

const statuses: InvoiceStatus[] = ['issued', 'partially-paid', 'paid', 'overdue', 'void']

// Fictional bill for a fictional patient visit.
const invoice: InvoiceRecord = {
  number: 'INV-2026-0142',
  status: 'partially-paid',
  currency: 'USD',
  issuedAt: '2026-12-10',
  dueAt: '2026-12-24',
  payerName: 'Sampaguita Health Plan',
  lines: [
    {
      id: 'l1',
      description: 'Office visit, established patient',
      code: '99213',
      quantity: 1,
      unitAmount: 120,
    },
    { id: 'l2', description: 'Complete blood count', code: '85025', quantity: 1, unitAmount: 31 },
    { id: 'l3', description: 'Influenza vaccine', code: '90686', quantity: 1, unitAmount: 42 },
    { id: 'l4', description: 'Dressing kit', quantity: 2, unitAmount: 9 },
  ],
  payerShare: 150,
  paid: 25,
  note: 'Pay at the front desk or through the patient portal.',
}

export function InvoiceSummaryDemo() {
  const [variant, setVariant] = useState<InvoiceSummaryVariant>('default')
  const [dense, setDense] = useState(false)
  const [status, setStatus] = useState<InvoiceStatus>('partially-paid')
  const paid = status === 'paid' ? 61 : status === 'issued' || status === 'overdue' ? 0 : 25

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Invoice look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as InvoiceSummaryVariant)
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
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Status"
          value={status}
          onValueChange={(value) => {
            if (value) setStatus(value as InvoiceStatus)
          }}
        >
          {statuses.map((s) => (
            <ToggleGroupItem key={s} value={s} className="capitalize">
              {s.replace('-', ' ')}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <InvoiceSummary
        variant={variant}
        dense={dense}
        invoice={{ ...invoice, status, paid }}
        actions={
          <Button size="sm" variant="outline">
            Download PDF
          </Button>
        }
        className="max-w-2xl"
      />
    </div>
  )
}
