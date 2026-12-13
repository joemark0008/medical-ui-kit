import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Insurer } from '@/lib/medkit'
import { InsuranceListGrid, insuranceListGridVariants } from './insurance-list-grid'

// Fictional insurers.
const insurers: Insurer[] = [
  { id: 'i1', name: 'Lakambini HealthPlan', group: 'HMO', plans: ['Gold', 'Silver'] },
  { id: 'i2', name: 'Bayanihan Care', group: 'HMO', href: 'https://example.org/bayanihan' },
  { id: 'i3', name: 'National health scheme', group: 'Government', note: 'Bring your member ID.' },
  { id: 'i4', name: 'Sampaguita Mutual' },
]

function block() {
  return screen.getByRole('region', { name: 'Insurance and payment' })
}

function tile(name: string) {
  return screen.getByText(name).closest('li') as HTMLElement
}

describe('InsuranceListGrid', () => {
  it('groups the tiles by scheme under headings', () => {
    render(<InsuranceListGrid insurers={insurers} />)
    const section = block()
    expect(section).toHaveAttribute('data-slot', 'insurance-list-grid')
    for (const name of ['HMO', 'Government', 'Other']) {
      expect(within(section).getByRole('heading', { level: 3, name })).toBeInTheDocument()
    }
    const hmo = within(section).getByRole('list', { name: 'HMO' })
    expect(
      within(hmo)
        .getAllByRole('listitem')
        .map((li) => li.textContent?.includes('Bayanihan')),
    ).toEqual([true, false])
    expect(within(section).getByRole('status')).toHaveTextContent('4 insurers')
  })

  it('shows initials, name, scheme and a plans summary on each tile', () => {
    render(<InsuranceListGrid insurers={insurers} />)
    const lakambini = tile('Lakambini HealthPlan')
    expect(within(lakambini).getByText('LH')).toBeInTheDocument()
    expect(within(lakambini).getByText('Scheme:')).toHaveClass('sr-only')
    expect(within(lakambini).getByText('HMO')).toBeInTheDocument()
    expect(within(lakambini).getByText('2 plans: Gold, Silver')).toBeInTheDocument()
    expect(within(tile('Sampaguita Mutual')).getByText('All plans')).toBeInTheDocument()
    expect(within(tile('National health scheme')).getByText('Bring your member ID.')).toBeVisible()
  })

  it('links the insurer when it has a page', () => {
    render(<InsuranceListGrid insurers={insurers} />)
    expect(screen.getByRole('link', { name: 'Bayanihan Care' })).toHaveAttribute(
      'href',
      'https://example.org/bayanihan',
    )
  })

  it('uses a logo when one is given for the insurer', () => {
    render(<InsuranceListGrid insurers={insurers} logos={{ i1: '/logos/lakambini.svg' }} />)
    const avatar = tile('Lakambini HealthPlan').querySelector('[data-slot="avatar"]')
    expect(avatar).toBeInTheDocument()
    // jsdom never loads images, so the initials stay as the fallback.
    expect(within(tile('Lakambini HealthPlan')).getByText('LH')).toBeInTheDocument()
  })

  it('lists payment options and the note', () => {
    render(
      <InsuranceListGrid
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
    render(<InsuranceListGrid insurers={insurers} searchable />)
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

  it('renders one grid without headings when grouping is off', () => {
    render(<InsuranceListGrid insurers={insurers} grouped={false} />)
    expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
  })

  it('says when there are no insurers', () => {
    render(<InsuranceListGrid insurers={[]} />)
    expect(screen.getByRole('status')).toHaveTextContent('No insurers listed')
  })

  it('takes a title, a heading level and forwards props', () => {
    render(
      <InsuranceListGrid
        insurers={insurers}
        title="Accredited HMOs"
        headingLevel={3}
        id="insurers"
        className="max-w-3xl"
      />,
    )
    const section = screen.getByRole('region', { name: 'Accredited HMOs' })
    expect(
      within(section).getByRole('heading', { level: 3, name: 'Accredited HMOs' }),
    ).toBeInTheDocument()
    expect(within(section).getByRole('heading', { level: 4, name: 'HMO' })).toBeInTheDocument()
    expect(section).toHaveAttribute('id', 'insurers')
    expect(section).toHaveClass('max-w-3xl')
  })

  it.each(['default', 'muted', 'plain'] as const)(
    'the %s look keeps the same content',
    (variant) => {
      render(<InsuranceListGrid insurers={insurers} variant={variant} dense />)
      const section = block()
      expect(section).toHaveAttribute('data-variant', variant)
      expect(section).toHaveAttribute('data-dense', 'true')
      expect(within(section).getByText('2 plans: Gold, Silver')).toBeInTheDocument()
      expect(within(section).queryByText('Bring your member ID.')).not.toBeInTheDocument()
    },
  )

  it('exports its variants', () => {
    expect(insuranceListGridVariants({ variant: 'muted' })).toContain('bg-muted/40')
  })
})
