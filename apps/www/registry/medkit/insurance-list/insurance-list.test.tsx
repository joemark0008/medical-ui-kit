import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Insurer } from '@/lib/medkit'
import { InsuranceList, insuranceListVariants } from './insurance-list'

// Fictional insurers.
const insurers: Insurer[] = [
  { id: 'i1', name: 'Lakambini HealthPlan', group: 'HMO', plans: ['Gold', 'Silver'] },
  { id: 'i2', name: 'Bayanihan Care', group: 'HMO', href: 'https://example.org/bayanihan' },
  { id: 'i3', name: 'National health scheme', group: 'Government', note: 'Bring your member ID.' },
  { id: 'i4', name: 'Sampaguita Mutual' },
]

describe('InsuranceList', () => {
  it('renders a labelled section with groups, plans and links', () => {
    render(<InsuranceList insurers={insurers} />)
    const section = screen.getByRole('region', { name: 'Insurance and payment' })
    expect(section).toHaveAttribute('data-slot', 'insurance-list')
    expect(within(section).getByRole('heading', { level: 3, name: 'HMO' })).toBeInTheDocument()
    expect(
      within(section).getByRole('heading', { level: 3, name: 'Government' }),
    ).toBeInTheDocument()
    expect(within(section).getByRole('heading', { level: 3, name: 'Other' })).toBeInTheDocument()
    expect(within(section).getByRole('link', { name: 'Bayanihan Care' })).toHaveAttribute(
      'href',
      'https://example.org/bayanihan',
    )
    const plans = within(section).getByRole('list', { name: 'Lakambini HealthPlan plans' })
    expect(
      within(plans)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(['Gold', 'Silver'])
    expect(within(section).getAllByText('All plans')).toHaveLength(3)
    expect(within(section).getByText('Bring your member ID.')).toBeInTheDocument()
    expect(within(section).getByRole('status')).toHaveTextContent('4 insurers')
  })

  it('lists payment options and the note', () => {
    render(
      <InsuranceList
        insurers={insurers}
        note="Coverage depends on your plan."
        paymentOptions={['Cash', 'Credit card', 'GCash']}
      />,
    )
    expect(screen.getByText('Coverage depends on your plan.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Payment options' })).toBeInTheDocument()
    expect(screen.getByText('GCash')).toBeInTheDocument()
  })

  it('filters live from the search box and says when nothing matches', async () => {
    const user = userEvent.setup()
    render(<InsuranceList insurers={insurers} searchable />)
    const search = screen.getByLabelText('Search insurers')
    await user.type(search, 'gold')
    expect(screen.getByRole('status')).toHaveTextContent('1 insurer')
    expect(screen.getByText('Lakambini HealthPlan')).toBeInTheDocument()
    expect(screen.queryByText('Bayanihan Care')).not.toBeInTheDocument()
    await user.clear(search)
    await user.type(search, 'zzz')
    expect(screen.getByRole('status')).toHaveTextContent('No insurers match')
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('renders a flat list when grouping is off', () => {
    render(<InsuranceList insurers={insurers} grouped={false} />)
    expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
    const rows = screen.getAllByRole('listitem').filter((li) => !li.parentElement?.closest('li'))
    expect(rows.map((li) => li.textContent?.includes('Lakambini'))).toContain(true)
    expect(rows).toHaveLength(4)
  })

  it('says when there are no insurers', () => {
    render(<InsuranceList insurers={[]} />)
    expect(screen.getByRole('status')).toHaveTextContent('No insurers listed')
  })

  it('exposes variants and density on the root and hides notes when dense', () => {
    const { rerender } = render(<InsuranceList insurers={insurers} variant="muted" dense />)
    const section = screen.getByRole('region', { name: 'Insurance and payment' })
    expect(section).toHaveAttribute('data-variant', 'muted')
    expect(section).toHaveAttribute('data-dense', 'true')
    expect(screen.queryByText('Bring your member ID.')).not.toBeInTheDocument()
    rerender(<InsuranceList insurers={insurers} variant="plain" className="extra" id="ins" />)
    expect(section).toHaveAttribute('data-variant', 'plain')
    expect(section).toHaveClass('extra')
    expect(section).toHaveAttribute('id', 'ins')
    expect(insuranceListVariants({ variant: 'plain', dense: true })).toContain('p-4')
  })

  it('uses the given heading level', () => {
    render(<InsuranceList insurers={insurers} headingLevel={3} title="Accepted plans" />)
    expect(screen.getByRole('heading', { level: 3, name: 'Accepted plans' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4, name: 'HMO' })).toBeInTheDocument()
  })
})
