import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { InsuranceCoverage } from '@/lib/medkit'
import {
  InsuranceCardMember,
  insuranceCardMemberVariants,
  memberCardPeriod,
} from './insurance-card-member'

const variants = ['default', 'muted', 'outline'] as const

// Fictional plans and payers.
const coverage: InsuranceCoverage[] = [
  {
    id: 'i2',
    payer: 'Kalinga Care',
    planName: 'Family Gold',
    memberId: 'KC-77A',
    priority: 'secondary',
    status: 'pending',
    policyHolderName: 'Jose Santos',
    policyHolderRelationship: 'Spouse',
    effectiveFrom: '2026-01-01',
  },
  {
    id: 'i1',
    payer: 'Bayanihan Health',
    planName: 'Silver Plus',
    memberId: '12-345678901-2',
    groupNumber: 'G-100',
    policyHolderName: 'Maria Clara Santos',
    policyHolderRelationship: 'Self',
    copay: '₱500 per visit',
    effectiveFrom: '2025-06-01',
    effectiveTo: '2026-05-31',
    payerPhone: '+63 2 8000 1234',
    note: 'Card photocopied on file.',
  },
  { id: 'i3', payer: 'Old plan', memberId: 'X', status: 'expired', priority: 'tertiary' },
]

function cards() {
  return within(screen.getByRole('list', { name: 'Insurance' })).getAllByRole('listitem')
}

describe('InsuranceCardMember', () => {
  it('is a region with a summary and one member card per plan, primary first', () => {
    render(<InsuranceCardMember coverage={coverage} />)
    const region = screen.getByRole('region', { name: 'Insurance' })
    expect(region).toHaveAttribute('data-slot', 'insurance-card-member')
    expect(region).toHaveTextContent('3 plans · 1 pending verification · 1 expired')
    expect(cards().map((c) => c.getAttribute('data-priority'))).toEqual([
      'primary',
      'secondary',
      'tertiary',
    ])
    expect(cards()[0]).toHaveAccessibleName('Bayanihan Health')
  })

  it('draws the payer and plan on the band with the priority word', () => {
    render(<InsuranceCardMember coverage={coverage} />)
    const band = cards()[0].querySelector('[data-slot="member-card-band"]') as HTMLElement
    expect(within(band).getByRole('heading', { level: 3 })).toHaveTextContent('Bayanihan Health')
    expect(within(band).getByText('Silver Plus')).toBeInTheDocument()
    expect(within(band).getByText('Primary')).toBeInTheDocument()
  })

  it('prints member name, member and group numbers in mono, holder and period', () => {
    render(<InsuranceCardMember coverage={coverage} />)
    const card = cards()[0]
    expect(
      within(card).getByText('Maria Clara Santos', { selector: '[data-slot="member-card-name"]' }),
    ).toBeInTheDocument()
    expect(within(card).getByText('12-345678901-2')).toHaveClass('font-mono')
    expect(within(card).getByText('G-100')).toHaveClass('font-mono')
    expect(within(card).getByText('Maria Clara Santos · Self')).toBeInTheDocument()
    expect(within(card).getByText('1 Jun 2025 – 31 May 2026')).toBeInTheDocument()
    expect(within(card).getByText('Card photocopied on file.')).toBeInTheDocument()
  })

  it('ends with copay, the payer phone as a call link and the status in words', () => {
    render(<InsuranceCardMember coverage={coverage} />)
    const [primary, secondary, old] = cards()
    expect(within(primary).getByText('₱500 per visit')).toBeInTheDocument()
    expect(
      within(primary).getByRole('link', { name: /Payer phone\s*\+63 2 8000 1234/ }),
    ).toHaveAttribute('href', 'tel:+63280001234')
    expect(within(primary).getByText('Active')).toHaveClass('text-medkit-normal')
    expect(within(secondary).getByText('Pending verification')).toHaveClass('text-medkit-abnormal')
    expect(within(old).getByText('Expired')).toHaveClass('text-medkit-critical')
  })

  it('uses memberName on every card, else the holder only when the relationship is Self', () => {
    const { unmount } = render(<InsuranceCardMember coverage={coverage} />)
    expect(cards()[1].querySelector('[data-slot="member-card-name"]')).toBeNull()
    unmount()
    render(<InsuranceCardMember coverage={coverage} memberName="Maria C. Santos" />)
    for (const card of cards()) {
      expect(within(card).getByText('Maria C. Santos')).toBeInTheDocument()
    }
  })

  it('keeps the input order with sort="none"', () => {
    render(<InsuranceCardMember coverage={coverage} sort="none" />)
    expect(cards().map((c) => c.getAttribute('data-priority'))).toEqual([
      'secondary',
      'primary',
      'tertiary',
    ])
  })

  it('makes the payer a button with onSelect (keyboard)', async () => {
    const user = userEvent.setup({ delay: null })
    const onSelect = vi.fn()
    render(<InsuranceCardMember coverage={coverage} onSelect={onSelect} />)
    screen.getByRole('button', { name: 'Kalinga Care' }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledWith(coverage[0])
  })

  it('reads "No coverage on file · Self-pay" when empty, and shows loading cards', () => {
    const { rerender } = render(<InsuranceCardMember coverage={[]} />)
    expect(screen.getByText('No coverage on file · Self-pay')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    rerender(<InsuranceCardMember coverage={coverage} loading loadingRows={3} />)
    const region = screen.getByRole('region', { name: 'Insurance' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="insurance-skeleton"]')).toHaveLength(3)
    expect(screen.queryByText('Bayanihan Health')).not.toBeInTheDocument()
  })

  it('renders title and actions and forwards props', () => {
    render(
      <InsuranceCardMember
        coverage={coverage}
        title="Coverage"
        id="cov"
        className="my-cards"
        actions={<button type="button">Add plan</button>}
      />,
    )
    const region = screen.getByRole('region', { name: 'Coverage' })
    expect(region).toHaveAttribute('id', 'cov')
    expect(region).toHaveClass('my-cards')
    expect(within(region).getByRole('button', { name: 'Add plan' })).toBeInTheDocument()
  })

  it('formats the effective period', () => {
    expect(memberCardPeriod({ effectiveFrom: '2026-01-01' })).toBe('from 1 Jan 2026')
    expect(memberCardPeriod({ effectiveTo: '2026-12-31' })).toBe('until 31 Dec 2026')
    expect(memberCardPeriod({})).toBe('')
  })

  it.each(variants)('%s variant shows the same content', (variant) => {
    render(<InsuranceCardMember coverage={coverage} variant={variant} dense />)
    const region = screen.getByRole('region', { name: 'Insurance' })
    expect(region).toHaveAttribute('data-variant', variant)
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(cards()).toHaveLength(3)
    expect(within(cards()[0]).getByText('12-345678901-2')).toBeInTheDocument()
    expect(within(cards()[1]).getByText('Pending verification')).toBeInTheDocument()
    expect(insuranceCardMemberVariants({ variant })).toContain('flex')
  })
})
