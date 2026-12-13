# invoice-summary

## registry.json entry

```json
{
  "name": "invoice-summary",
  "type": "registry:component",
  "title": "Invoice Summary",
  "description": "A bill as a document from an InvoiceRecord: number, status in words with an icon (draft, issued, partially paid, paid, overdue, void), issued and due dates, payer, a table of charge lines with codes, quantities, unit amounts and amounts in the invoice's currency and locale, and the totals from invoiceTotals (subtotal, covered by payer, patient share, paid) with the balance due emphasised or \"Nothing owed\" in words; note and an actions slot; default/plain/outline looks and a dense setting.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["badge", "table", "@medkit/medkit-utils", "@medkit/medkit-theme"],
  "files": [
    {
      "path": "registry/medkit/invoice-summary/invoice-summary.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["billing"]
}
```

## src/docs/registry.tsx

```tsx
import { InvoiceSummaryDemo } from '@/demos/invoice-summary'
import invoiceSummaryDemoSource from '@/demos/invoice-summary.tsx?raw'
import invoiceSummarySource from '@registry/medkit/invoice-summary/invoice-summary.tsx?raw'

  {
    name: 'invoice-summary',
    exportName: 'InvoiceSummary',
    title: 'Invoice Summary',
    type: 'component',
    category: 'billing',
    description:
      'A bill as a document: number, status in words, dates, payer, charge lines with codes and amounts, and the totals with the balance due emphasised or "Nothing owed". Takes an InvoiceRecord; totals come from invoiceTotals.',
    dependsOn: ['badge', 'table', 'medkit-utils', 'medkit-theme'],
    demo: InvoiceSummaryDemo,
    demoSource: invoiceSummaryDemoSource,
    source: invoiceSummarySource,
    usage: `import { InvoiceSummary } from '@/components/invoice-summary'

<InvoiceSummary
  invoice={{
    number: 'INV-2026-0142',
    status: 'issued',
    currency: 'USD',
    issuedAt: '2026-12-10',
    dueAt: '2026-12-24',
    lines: [{ description: 'Office visit', code: '99213', quantity: 1, unitAmount: 120 }],
    payerShare: 100,
  }}
  actions={<Button variant="outline">Download PDF</Button>}
/>`,
    props: [
      { name: 'invoice', type: 'InvoiceRecord', description: 'Number, status, currency, dates, payer, lines, payer share and amount paid.', required: true },
      { name: 'locale', type: 'string', description: 'Locale for amounts and dates; defaults to en-US for money, en-GB for dates.' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered in the header after the status.' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from invoiceSummaryVariants.' },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter rows.' },
      { name: '...props', type: "ComponentProps<'article'>", description: 'Forwarded to the root article.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/invoice-summary/invoice-summary'
```
