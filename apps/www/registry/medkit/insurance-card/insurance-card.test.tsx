import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { InsuranceCoverage } from '@/lib/medkit'
import {
  InsuranceCard,
  InsuranceCoverageItem,
  coveragePeriodText,
  insuranceCardVariants,
  summarizeCoverage,
} from './insurance-card'

// Fictional plans.
const coverage: InsuranceCoverage[] = [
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
  { id: 'i3', payer: 'Old plan', memberId: 'X', status: 'expired', priority: 'tertiary' },
]

describe('InsuranceCard', () => {
  it('is a region named by the title, primary plan first, with a summary', () => {
    render(<InsuranceCard coverage={coverage} />)
    const region = screen.getByRole('region', { name: 'Insurance' })
    expect(region).toHaveAttribute('data-slot', 'insurance-card')
    expect(region).toHaveTextContent('3 plans · 1 pending verification · 1 expired')
    const rows = within(screen.getByRole('list', { name: 'Insurance' })).getAllByRole('listitem')
    expect(rows.map((row) => row.getAttribute('data-priority'))).toEqual([
      'primary',
      'secondary',
      'tertiary',
    ])
    expect(rows[0]).toHaveTextContent('PhilHealth')
    expect(rows[0]).toHaveAttribute('data-status', 'active')
  })

  it('keeps the input order when asked', () => {
    render(<InsuranceCard coverage={coverage} sort="none" />)
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Maxicare')
  })

  it('shows the status and priority in words, numbers, holder, copay, period, phone and note', () => {
    render(<InsuranceCard coverage={coverage} />)
    const phil = screen.getByText('PhilHealth').closest('li')!
    expect(within(phil).getByText('Primary')).toBeInTheDocument()
    expect(within(phil).getByText('Active')).toBeInTheDocument()
    expect(phil).toHaveTextContent('Member12-345678901-2')
    expect(phil).toHaveTextContent('GroupG-100')
    expect(phil).toHaveTextContent('Copay₱500 per visit')
    expect(phil).toHaveTextContent('Effective 1 Jun 2025 until 31 May 2026')
    expect(
      within(phil).getByRole('link', { name: /^Payer phone\s*\+63 2 8441 7442$/ }),
    ).toHaveAttribute('href', 'tel:+63284417442')
    expect(phil).toHaveTextContent('Card photocopied on file.')
    const maxi = screen.getByText('Maxicare').closest('li')!
    expect(within(maxi).getByText('Secondary')).toBeInTheDocument()
    expect(within(maxi).getByText('Pending verification')).toBeInTheDocument()
    expect(maxi).toHaveTextContent('Family Gold')
    expect(maxi).toHaveTextContent('Policy holderJose Santos · Spouse')
    expect(maxi).toHaveTextContent('Effective from 1 Jan 2026')
    const old = screen.getByText('Old plan').closest('li')!
    expect(within(old).getByText('Expired')).toBeInTheDocument()
  })

  it('says self-pay in words when there is no coverage', () => {
    render(<InsuranceCard coverage={[]} />)
    expect(screen.getByText('No coverage on file · Self-pay')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(summarizeCoverage([])).toBe('')
    expect(summarizeCoverage([coverage[1]])).toBe('1 plan')
  })

  it('reports the selected plan from the payer button', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<InsuranceCard coverage={coverage} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Maxicare' }))
    expect(onSelect).toHaveBeenCalledWith(coverage[0])
  })

  it('shows skeleton rows while loading', () => {
    render(<InsuranceCard coverage={coverage} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'Insurance' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(region.querySelectorAll('[data-slot="insurance-skeleton"]')).toHaveLength(2)
  })

  it('renders a title, actions, variants and density', () => {
    render(
      <InsuranceCard
        coverage={coverage}
        title="Coverage"
        actions={<button type="button">Verify</button>}
        variant="plain"
        dense
      />,
    )
    const region = screen.getByRole('region', { name: 'Coverage' })
    expect(region).toHaveAttribute('data-variant', 'plain')
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(within(region).getByRole('button', { name: 'Verify' })).toBeInTheDocument()
    const phil = screen.getByText('PhilHealth').closest('li')!
    expect(phil).toHaveTextContent('Member 12-345678901-2')
    expect(within(phil).queryByText(/Copay/)).not.toBeInTheDocument()
    expect(within(phil).getByText('Active')).toBeInTheDocument()
    expect(insuranceCardVariants({ variant: 'outline' })).toContain('bg-transparent')
    expect(insuranceCardVariants({ variant: 'default' })).not.toContain('bg-transparent')
  })

  it('formats the coverage period and renders one item standalone', () => {
    expect(coveragePeriodText({})).toBe('')
    expect(coveragePeriodText({ effectiveTo: '2026-05-31' })).toBe('Effective until 31 May 2026')
    render(
      <ul>
        <InsuranceCoverageItem coverage={coverage[2]} />
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item).toHaveAttribute('data-slot', 'insurance-coverage')
    expect(item).toHaveAttribute('data-status', 'expired')
    expect(within(item).getByText('Tertiary')).toBeInTheDocument()
  })
})
