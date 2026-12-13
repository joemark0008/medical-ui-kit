import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { CareTeamMember } from '@/lib/medkit'
import { CareTeamCardList, careTeamCardListVariants } from './care-team-card-list'

// Fictional care team.
const team: CareTeamMember[] = [
  {
    id: 'm1',
    name: 'Jose Bautista, RN',
    role: 'Primary nurse',
    service: 'Ward 3 West',
    onCall: true,
    contact: { phone: '0917 555 0102', pager: '4471' },
  },
  {
    id: 'm2',
    name: 'Dr. Ana Reyes',
    role: 'Attending physician',
    specialty: 'Cardiology',
    primary: true,
    contact: { phone: '0917 555 0101' },
  },
  { id: 'm3', name: 'Carmen Lim', role: 'Social worker' },
]

const panel = () => screen.getByRole('region', { name: 'Care team' })
const rows = () => within(screen.getByRole('list')).getAllByRole('listitem')

describe('CareTeamCardList', () => {
  it('lists members with name and role, primary first, and a summary', () => {
    render(<CareTeamCardList members={team} />)
    expect(panel()).toHaveAttribute('data-slot', 'care-team-card-list')
    expect(within(panel()).getByText('3 members · 1 on call')).toBeInTheDocument()
    const [first, second] = rows()
    expect(first).toHaveTextContent('Dr. Ana Reyes')
    expect(within(first!).getByText('Attending physician · Cardiology')).toBeInTheDocument()
    expect(second).toHaveTextContent('Jose Bautista, RN')
    expect(within(second!).getByText('Primary nurse · Ward 3 West')).toBeInTheDocument()
  })

  it('says Primary and On call in words', () => {
    render(<CareTeamCardList members={team} />)
    const [first, second, third] = rows()
    expect(within(first!).getByText('Primary')).toBeInTheDocument()
    expect(within(second!).getByText('On call')).toBeInTheDocument()
    expect(within(third!).queryByText(/Primary|On call/)).not.toBeInTheDocument()
  })

  it('offers an inline call link per member with a phone', () => {
    render(<CareTeamCardList members={team} />)
    expect(screen.getByRole('link', { name: 'Call Dr. Ana Reyes, 0917 555 0101' })).toHaveAttribute(
      'href',
      'tel:09175550101',
    )
    expect(screen.getAllByRole('link')).toHaveLength(2)
  })

  it('shows the pager as text, or a Page button when onPage is given', async () => {
    const user = userEvent.setup()
    const onPage = vi.fn()
    const { rerender } = render(<CareTeamCardList members={team} />)
    expect(within(rows()[1]!).getByText('4471')).toBeInTheDocument()
    rerender(<CareTeamCardList members={team} onPage={onPage} />)
    await user.click(screen.getByRole('button', { name: 'Page Jose Bautista, RN, 4471' }))
    expect(onPage).toHaveBeenCalledWith(team[0])
  })

  it('reports a member when the name is chosen, by mouse and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<CareTeamCardList members={team} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Carmen Lim' }))
    screen.getByRole('button', { name: 'Dr. Ana Reyes' }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenNthCalledWith(1, team[2])
    expect(onSelect).toHaveBeenNthCalledWith(2, team[1])
  })

  it('caps the list behind Show N more', async () => {
    const user = userEvent.setup()
    render(<CareTeamCardList members={team} max={2} />)
    expect(rows()).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Show 1 more' }))
    expect(rows()).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('keeps the input order with sort none', () => {
    render(<CareTeamCardList members={team} sort="none" />)
    expect(rows()[0]).toHaveTextContent('Jose Bautista, RN')
  })

  it('says so when the team is empty', () => {
    render(<CareTeamCardList members={[]} title="Team" />)
    expect(
      within(screen.getByRole('region', { name: 'Team' })).getByText('No care team recorded'),
    ).toBeInTheDocument()
  })

  it('shows placeholder rows while loading', () => {
    const { container } = render(<CareTeamCardList members={team} loading loadingRows={2} />)
    expect(panel()).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelectorAll('[data-slot="care-team-card-list-skeleton"]')).toHaveLength(2)
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('renders actions and forwards props', () => {
    render(
      <CareTeamCardList
        members={team}
        id="team"
        className="w-72"
        actions={<button type="button">Edit</button>}
      />,
    )
    expect(panel()).toHaveAttribute('id', 'team')
    expect(panel()).toHaveClass('w-72')
    expect(within(panel()).getByRole('button', { name: 'Edit' })).toBeInTheDocument()
  })

  it.each(['default', 'plain', 'muted'] as const)(
    'the %s look keeps the same content',
    (variant) => {
      render(<CareTeamCardList members={team} variant={variant} dense />)
      expect(panel()).toHaveAttribute('data-variant', variant)
      expect(panel()).toHaveAttribute('data-dense', 'true')
      expect(rows()).toHaveLength(3)
      expect(within(rows()[0]!).getByText('Primary')).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /Call Dr. Ana Reyes/ })).toBeInTheDocument()
    },
  )

  it('exports its variants', () => {
    expect(careTeamCardListVariants({ variant: 'muted' })).toContain('bg-muted/50')
  })
})
