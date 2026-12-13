import { useState } from 'react'
import {
  InvoiceSummaryReceipt,
  type InvoiceSummaryReceiptVariant,
} from '@registry/medkit/invoice-summary-receipt/invoice-summary-receipt'
import type { InvoiceRecord } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: InvoiceSummaryReceiptVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'outline', label: 'Outline' },
  { id: 'plain', label: 'Plain' },
]

// Fictional bills for fictional visits, the same records the document design shows.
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

const paidInPesos: InvoiceRecord = {
  number: 'OR-0098812',
  status: 'paid',
  currency: 'PHP',
  issuedAt: '2026-12-12',
  lines: [
    { id: 'p1', description: 'Consultation', quantity: 1, unitAmount: 800 },
    { id: 'p2', description: 'Urinalysis', code: 'LAB-UA', quantity: 1, unitAmount: 250 },
  ],
  paid: 1050,
}

export function InvoiceSummaryReceiptDemo() {
  const [variant, setVariant] = useState<InvoiceSummaryReceiptVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Receipt look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as InvoiceSummaryReceiptVariant)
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

      <div className="flex flex-wrap items-start justify-center gap-6">
        <InvoiceSummaryReceipt
          invoice={invoice}
          variant={variant}
          dense={dense}
          printable
          header={
            <div className="flex flex-col">
              <span className="font-semibold">Bayanihan Family Clinic</span>
              <span className="text-muted-foreground text-xs">12 Mabini St, Quezon City</span>
            </div>
          }
          actions={
            <Button size="sm" variant="secondary">
              Pay now
            </Button>
          }
        />
        <InvoiceSummaryReceipt
          invoice={paidInPesos}
          locale="en-PH"
          variant={variant}
          dense={dense}
        />
        <InvoiceSummaryReceipt
          invoice={{ ...invoice, number: 'INV-2026-0150', status: 'overdue', paid: 0 }}
          variant={variant}
          dense
        />
      </div>
    </div>
  )
}
