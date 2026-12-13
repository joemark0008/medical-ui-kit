import { render, screen, within } from '@testing-library/react'
import type { InvoiceRecord } from '@/lib/medkit'
import { InvoiceSummary, invoiceSummaryVariants } from './invoice-summary'

// Fictional bill.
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
    { id: 'l2', description: 'Complete blood count', code: '85025', quantity: 2, unitAmount: 15.5 },
    { id: 'l3', description: 'Dressing kit', quantity: 1, unitAmount: 9 },
  ],
  payerShare: 100,
  paid: 20,
  note: 'Pay at the front desk or online.',
}

describe('InvoiceSummary', () => {
  it('is an article with the number, status in words, dates, payer, lines and totals', () => {
    render(<InvoiceSummary invoice={invoice} />)
    const article = screen.getByRole('article', { name: 'Invoice INV-2026-0142' })
    expect(article).toHaveAttribute('data-slot', 'invoice-summary')
    expect(article).toHaveAttribute('data-status', 'partially-paid')
    expect(within(article).getByText('Partially paid')).toBeInTheDocument()
    expect(within(article).getByText('10 Dec 2026')).toBeInTheDocument()
    expect(within(article).getByText('24 Dec 2026')).toBeInTheDocument()
    expect(within(article).getByText('Sampaguita Health Plan')).toBeInTheDocument()
    const rows = within(within(article).getByRole('table')).getAllByRole('row')
    expect(rows).toHaveLength(4)
    expect(
      within(rows[2])
        .getAllByRole('cell')
        .map((c) => c.textContent),
    ).toEqual(['Complete blood count', '85025', '2', '$15.50', '$31.00'])
    expect(within(rows[3]).getAllByRole('cell')[1]).toHaveTextContent('—')
    const totals = within(article)
      .getAllByRole('definition')
      .map((d) => d.textContent)
    expect(totals).toEqual(
      expect.arrayContaining(['$160.00', '− $100.00', '$60.00', '− $20.00', '$40.00']),
    )
    expect(within(article).getByText('Balance due').nextSibling).toHaveTextContent('$40.00')
    expect(within(article).getByText(/Pay at the front desk/)).toBeInTheDocument()
  })

  it('says nothing is owed when the balance is zero and marks overdue and void', () => {
    const { rerender } = render(
      <InvoiceSummary invoice={{ ...invoice, status: 'paid', paid: 60 }} />,
    )
    expect(screen.getByText('Nothing owed')).toBeInTheDocument()
    expect(screen.getByText('Paid', { selector: '[data-slot=badge]' })).toBeInTheDocument()
    rerender(
      <InvoiceSummary
        invoice={{ ...invoice, status: 'overdue', paid: undefined, payerShare: undefined }}
      />,
    )
    expect(screen.getByText('Overdue')).toBeInTheDocument()
    expect(screen.queryByText('Covered by payer')).not.toBeInTheDocument()
    expect(screen.queryByText('Paid')).not.toBeInTheDocument()
    expect(screen.getByText('Balance due').nextSibling).toHaveTextContent('$160.00')
    rerender(<InvoiceSummary invoice={{ ...invoice, status: 'void', lines: [] }} />)
    expect(screen.getByText('Void')).toBeInTheDocument()
    expect(screen.getByText('No charges')).toBeInTheDocument()
  })

  it('formats in the given locale and renders actions, variants and density', () => {
    render(
      <InvoiceSummary
        invoice={{ ...invoice, currency: 'EUR' }}
        locale="de-DE"
        actions={<button type="button">Download</button>}
        variant="outline"
        dense
      />,
    )
    const article = screen.getByRole('article', { name: /INV-2026-0142/ })
    expect(article).toHaveAttribute('data-variant', 'outline')
    expect(article).toHaveAttribute('data-dense', 'true')
    expect(within(article).getByRole('button', { name: 'Download' })).toBeInTheDocument()
    expect(within(article).getByText('160,00 €')).toBeInTheDocument()
    expect(invoiceSummaryVariants({ variant: 'default' })).toContain('bg-card')
    expect(invoiceSummaryVariants({ variant: 'plain' })).not.toContain('border')
  })
})
