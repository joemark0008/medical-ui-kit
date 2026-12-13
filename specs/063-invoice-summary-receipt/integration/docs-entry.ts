  {
    name: 'invoice-summary-receipt',
    exportName: 'InvoiceSummaryReceipt',
    title: 'Invoice Summary (receipt)',
    designOf: 'invoice-summary',
    design: 'Receipt',
    type: 'component',
    category: 'billing',
    description:
      'The bill as a narrow till receipt that prints at 80 mm: centred header, each charge as a two-column row with quantity × unit price under it, subtotal, covered by payer, patient share, payments and the balance due in monospaced figures, and the status spelled out at the foot.',
    dependsOn: ['button', 'invoice-summary', 'medkit-utils', 'medkit-theme'],
    demo: InvoiceSummaryReceiptDemo,
    demoSource: invoiceSummaryReceiptDemoSource,
    source: invoiceSummaryReceiptSource,
    usage: `import { InvoiceSummaryReceipt } from '@/components/invoice-summary-receipt'

<InvoiceSummaryReceipt
  printable
  header={<span className="font-semibold">Bayanihan Family Clinic</span>}
  invoice={{
    number: 'INV-2026-0142',
    status: 'partially-paid',
    currency: 'USD',
    issuedAt: '2026-12-10',
    dueAt: '2026-12-24',
    payerName: 'Sampaguita Health Plan',
    lines: [
      { description: 'Office visit', code: '99213', quantity: 1, unitAmount: 120 },
      { description: 'Complete blood count', code: '85025', quantity: 2, unitAmount: 15.5 },
    ],
    payerShare: 100,
    paid: 20,
  }}
/>`,
    props: [
      {
        name: 'invoice',
        type: 'InvoiceRecord',
        description:
          'number, status, currency, issuedAt, dueAt, lines (description, code, quantity, unitAmount), payerShare, paid, payerName, note.',
        required: true,
      },
      { name: 'locale', type: 'string', description: 'Locale for the amounts and dates.' },
      {
        name: 'header',
        type: 'ReactNode',
        description: 'Clinic name, address or logo above the receipt title.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered under the receipt; hidden when printing.',
      },
      {
        name: 'printable',
        type: 'boolean',
        description: 'Adds a Print button that calls window.print().',
      },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'plain'",
        description: 'Paper slip, dashed tear-off outline or no frame, from invoiceSummaryReceiptVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter rows.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
