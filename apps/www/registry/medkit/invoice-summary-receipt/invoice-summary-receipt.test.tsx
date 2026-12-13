import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { InvoiceRecord } from '@/lib/medkit'
import { InvoiceSummaryReceipt, invoiceSummaryReceiptVariants } from './invoice-summary-receipt'

const variants = ['default', 'outline', 'plain'] as const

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

const receiptTotals = () => {
  const dl = screen.getByText('Subtotal').closest('dl')!
  return Object.fromEntries(
    within(dl)
      .getAllByRole('term')
      .map((dt) => [dt.textContent, dt.nextElementSibling?.textContent]),
  )
}

describe('InvoiceSummaryReceipt', () => {
  it('is an article named Receipt with the number, dates and payer', () => {
    render(<InvoiceSummaryReceipt invoice={invoice} />)
    const article = screen.getByRole('article', { name: 'Receipt' })
    expect(article).toHaveAttribute('data-slot', 'invoice-summary-receipt')
    expect(article).toHaveAttribute('data-status', 'partially-paid')
    expect(article).toHaveTextContent('Invoice INV-2026-0142')
    expect(within(article).getByText('10 Dec 2026')).toBeInTheDocument()
    expect(within(article).getByText('24 Dec 2026')).toBeInTheDocument()
    expect(within(article).getByText('Sampaguita Health Plan')).toBeInTheDocument()
  })

  it('lists each charge as a two-column row with quantity, unit price and code', () => {
    render(<InvoiceSummaryReceipt invoice={invoice} />)
    const items = within(screen.getByRole('list', { name: 'Charges' })).getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(items[1]).toHaveTextContent('Complete blood count$31.002 × $15.50 · 85025')
    expect(items[2]).toHaveTextContent('Dressing kit$9.001 × $9.00')
    expect(items[2]).not.toHaveTextContent('·')
  })

  it('totals subtotal, payer cover, patient share, payments and the balance due', () => {
    render(<InvoiceSummaryReceipt invoice={invoice} />)
    expect(receiptTotals()).toEqual({
      Subtotal: '$160.00',
      'Covered by payer': '−$100.00',
      'Patient share': '$60.00',
      Paid: '−$20.00',
      'Balance due': '$40.00',
    })
  })

  it('leaves out payer and payment rows the record does not have', () => {
    render(
      <InvoiceSummaryReceipt
        invoice={{ ...invoice, payerShare: undefined, paid: undefined, status: 'issued' }}
      />,
    )
    expect(Object.keys(receiptTotals())).toEqual(['Subtotal', 'Balance due'])
    expect(screen.getByText('Balance due').nextSibling).toHaveTextContent('$160.00')
  })

  it('spells the status out and says nothing is owed when paid', () => {
    render(<InvoiceSummaryReceipt invoice={{ ...invoice, status: 'paid', paid: 60 }} />)
    const status = screen.getByText(/^Status:/).parentElement
    expect(status).toHaveTextContent('Status: Paid')
    expect(status).toHaveClass('text-medkit-normal')
    expect(screen.getByText('Balance due').nextSibling).toHaveTextContent('Nothing owed')
  })

  it('marks overdue and void in words', () => {
    const { rerender } = render(
      <InvoiceSummaryReceipt invoice={{ ...invoice, status: 'overdue' }} />,
    )
    const status = () => screen.getByText(/^Status:/).parentElement!
    expect(status()).toHaveTextContent('Status: Overdue')
    expect(status()).toHaveClass('text-medkit-critical')
    rerender(<InvoiceSummaryReceipt invoice={{ ...invoice, status: 'void' }} />)
    expect(status()).toHaveTextContent('Status: Void')
  })

  it('says "No charges" for an empty bill', () => {
    render(<InvoiceSummaryReceipt invoice={{ ...invoice, lines: [] }} />)
    expect(screen.getByText('No charges')).toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'Charges' })).not.toBeInTheDocument()
  })

  it('prints from the Print button and shows the header and note', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    render(<InvoiceSummaryReceipt invoice={invoice} printable header={<p>Bayanihan Clinic</p>} />)
    expect(screen.getByText('Bayanihan Clinic')).toBeInTheDocument()
    expect(screen.getByText('Pay at the front desk or online.')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Print' }))
    expect(print).toHaveBeenCalledOnce()
    print.mockRestore()
  })

  it('forwards props and merges the class name', () => {
    render(<InvoiceSummaryReceipt invoice={invoice} id="r1" className="mx-auto" dense />)
    const article = screen.getByRole('article')
    expect(article).toHaveAttribute('id', 'r1')
    expect(article).toHaveClass('mx-auto', 'print:w-[80mm]')
    expect(article).toHaveAttribute('data-dense', 'true')
  })

  it.each(variants)('the %s look keeps every row and figure', (variant) => {
    render(<InvoiceSummaryReceipt invoice={invoice} variant={variant} />)
    const article = screen.getByRole('article', { name: 'Receipt' })
    expect(article).toHaveAttribute('data-variant', variant)
    expect(
      within(screen.getByRole('list', { name: 'Charges' })).getAllByRole('listitem'),
    ).toHaveLength(3)
    expect(receiptTotals()['Balance due']).toBe('$40.00')
    expect(invoiceSummaryReceiptVariants({ variant })).toContain('print:w-[80mm]')
  })
})
