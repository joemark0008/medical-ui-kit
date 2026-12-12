import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { CareTeamMember } from '@/lib/medkit'
import {
  CareTeamCard,
  CareTeamMemberItem,
  careTeamCardVariants,
  summarizeCareTeamLine,
} from './care-team-card'

const variants = ['default', 'plain', 'outline'] as const

// Fictional team.
const team: CareTeamMember[] = [
  {
    id: 'c1',
    name: 'Dr Rosa Reyes',
    role: 'Attending physician',
    specialty: 'Cardiology',
    service: 'Cardiology',
    contact: { phone: '+63 2 8123 4567', pager: '4471', email: 'r.reyes@example.test' },
    since: '2026-12-09',
  },
  {
    id: 'c2',
    name: 'Nurse Ana Bonifacio',
    role: 'Primary nurse',
    service: 'Ward 3 West',
    primary: true,
    onCall: true,
    contact: { phone: '+63 917 555 0100' },
  },
  { id: 'c3', name: 'Dr Pedro Santos', role: 'Resident', specialty: 'Internal medicine' },
  { id: 'c4', name: 'Liza Aquino', role: 'Social worker', onCall: true },
]

describe('CareTeamCard', () => {
  it('is a region named by the title with primary members first', () => {
    render(<CareTeamCard members={team} />)
    const region = screen.getByRole('region', { name: 'Care team' })
    expect(region).toHaveAttribute('data-slot', 'care-team-card')
    const rows = within(screen.getByRole('list', { name: 'Care team' })).getAllByRole('listitem')
    expect(rows.map((row) => row.textContent)).toEqual([
      expect.stringContaining('Nurse Ana Bonifacio'),
      expect.stringContaining('Dr Rosa Reyes'),
      expect.stringContaining('Dr Pedro Santos'),
      expect.stringContaining('Liza Aquino'),
    ])
    expect(rows[0]).toHaveAttribute('data-primary', 'true')
  })

  it('shows role, specialty, service, contact lines, since, and Primary / On call as words', () => {
    render(<CareTeamCard members={team} />)
    const reyes = screen.getByText('Dr Rosa Reyes').closest('li')!
    expect(reyes).toHaveTextContent('Attending physician · Cardiology')
    expect(within(reyes).getByRole('link', { name: /^Phone\s*\+63 2 8123 4567$/ })).toHaveAttribute(
      'href',
      'tel:+63281234567',
    )
    expect(
      within(reyes).getByRole('link', { name: /^Email\s*r\.reyes@example\.test$/ }),
    ).toHaveAttribute('href', 'mailto:r.reyes@example.test')
    expect(reyes).toHaveTextContent('Pager 4471')
    expect(reyes).toHaveTextContent('Since 9 Dec 2026')
    const ana = screen.getByText('Nurse Ana Bonifacio').closest('li')!
    expect(within(ana).getByText('Primary')).toBeInTheDocument()
    expect(within(ana).getByText('On call')).toHaveClass('text-medkit-normal')
    expect(ana).toHaveTextContent('Ward 3 West')
    expect(within(reyes).queryByText('Primary')).not.toBeInTheDocument()
  })

  it('summarises the team in the header', () => {
    render(<CareTeamCard members={team} />)
    expect(screen.getByText('4 members · 2 on call')).toBeInTheDocument()
    expect(summarizeCareTeamLine([team[2]!])).toBe('1 member')
    expect(summarizeCareTeamLine([])).toBe('')
  })

  it('keeps the input order when sort is none', () => {
    render(<CareTeamCard members={team} sort="none" />)
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Dr Rosa Reyes')
  })

  it('keeps names, roles and words in dense mode and drops contact lines', () => {
    render(<CareTeamCard members={team} dense />)
    expect(screen.getByRole('region', { name: 'Care team' })).toHaveAttribute('data-dense', 'true')
    const reyes = screen.getByText('Dr Rosa Reyes').closest('li')!
    expect(reyes).toHaveTextContent('Attending physician · Cardiology')
    expect(reyes).not.toHaveTextContent('4471')
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(
      within(screen.getByText('Nurse Ana Bonifacio').closest('li')!).getByText('On call'),
    ).toBeVisible()
  })

  it('renders the same rows in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(<CareTeamCard members={team} variant={variant} />)
      const region = screen.getByRole('region', { name: 'Care team' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(within(region).getAllByRole('listitem')).toHaveLength(4)
      expect(within(region).getAllByText('On call')).toHaveLength(2)
      unmount()
    }
  })

  it('caps the members with a Show more control', async () => {
    const user = userEvent.setup()
    render(<CareTeamCard members={team} max={2} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Show 2 more' }))
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('makes names buttons that report the member by click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<CareTeamCard members={team} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Dr Pedro Santos' }))
    expect(onSelect).toHaveBeenLastCalledWith(team[2])
    screen.getByRole('button', { name: 'Liza Aquino' }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(team[3])
  })

  it('shows placeholder rows while loading and says so when there is no team', () => {
    const { rerender } = render(<CareTeamCard members={team} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'Care team' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="care-team-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Dr Rosa Reyes')).not.toBeInTheDocument()
    rerender(<CareTeamCard members={[]} />)
    expect(screen.getByText('No care team recorded')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <CareTeamCard
        members={team}
        title="Treating team"
        actions={<button type="button">Message team</button>}
        className="mt-4"
        id="team"
      />,
    )
    const region = screen.getByRole('region', { name: 'Treating team' })
    expect(region).toHaveClass('mt-4')
    expect(region).toHaveAttribute('id', 'team')
    expect(screen.getByRole('button', { name: 'Message team' })).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(careTeamCardVariants({ variant: 'plain' })).toContain('ring-0')
  })
})

describe('CareTeamMemberItem', () => {
  it('renders a member with only a name and role', () => {
    render(
      <ul>
        <CareTeamMemberItem member={{ name: 'Jose Rizal', role: 'Pharmacist' }} />
      </ul>,
    )
    const row = screen.getByRole('listitem')
    expect(row).toHaveTextContent('Jose Rizal')
    expect(row).toHaveTextContent('Pharmacist')
    expect(row).toHaveTextContent('JR')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
