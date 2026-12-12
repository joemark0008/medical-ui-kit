import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Bed } from '@/lib/medkit'
import { BedBoard, BedTile, bedBoardVariants, summarizeBedsLine } from './bed-board'

const variants = ['default', 'plain', 'outline'] as const
const now = new Date('2026-12-12T12:00:00Z')

// Fictional ward.
const beds: Bed[] = [
  {
    id: 'a1',
    label: 'A1',
    bay: 'Bay A',
    patient: {
      name: 'Maria Clara Santos',
      mrn: 'MRN-00042',
      dateOfBirth: '1990-04-12',
      sex: 'female',
    },
    triageLevel: 2,
    admittedAt: '2026-12-09T08:00:00Z',
    flags: ['Isolation', 'Falls risk'],
  },
  { id: 'a2', label: 'A2', bay: 'Bay A' },
  { id: 'b1', label: 'B1', bay: 'Bay B', status: 'cleaning' },
  {
    id: 'b2',
    label: 'B2',
    bay: 'Bay B',
    status: 'blocked',
    note: 'Bed rail under repair',
  },
  { id: 'b3', label: 'B3', bay: 'Bay B', status: 'reserved', note: 'ED admission expected 14:00' },
  {
    id: 'x1',
    label: 'X1',
    patient: { name: 'Juan Dela Cruz', mrn: 'MRN-00077', dateOfBirth: '1958-01-30', sex: 'male' },
    admittedAt: '2026-12-12T09:30:00Z',
  },
]

describe('BedBoard', () => {
  it('is a region named by the title with one list per bay, in first-seen order', () => {
    render(<BedBoard beds={beds} now={now} />)
    const region = screen.getByRole('region', { name: 'Beds' })
    expect(region).toHaveAttribute('data-slot', 'bed-board')
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Bay A',
      'Bay B',
    ])
    expect(
      within(screen.getByRole('list', { name: 'Bay A' })).getAllByRole('listitem'),
    ).toHaveLength(2)
    expect(
      within(screen.getByRole('list', { name: 'Bay B' })).getAllByRole('listitem'),
    ).toHaveLength(3)
    // Beds without a bay are listed under the board title.
    expect(
      within(screen.getByRole('list', { name: 'Beds' })).getByRole('listitem'),
    ).toHaveTextContent('X1')
  })

  it('shows every status as a word, defaulting from the patient', () => {
    render(<BedBoard beds={beds} now={now} />)
    const tile = (label: string) => screen.getByText(label).closest('li')!
    expect(tile('A1')).toHaveAttribute('data-status', 'occupied')
    expect(within(tile('A1')).getByText('Occupied')).toBeInTheDocument()
    expect(tile('A2')).toHaveAttribute('data-status', 'empty')
    expect(within(tile('A2')).getByText('Empty')).toHaveClass('text-medkit-normal')
    expect(within(tile('B1')).getByText('Cleaning')).toBeInTheDocument()
    expect(within(tile('B2')).getByText('Blocked')).toBeInTheDocument()
    expect(tile('B2')).toHaveTextContent('Bed rail under repair')
    expect(within(tile('B3')).getByText('Reserved')).toBeInTheDocument()
  })

  it('shows the patient, demographics, MRN, triage badge, length of stay and flags', () => {
    render(<BedBoard beds={beds} now={now} />)
    const a1 = screen.getByText('A1').closest('li')!
    expect(a1).toHaveTextContent('Maria Clara Santos')
    expect(a1).toHaveTextContent('F 36 y')
    expect(a1).toHaveTextContent('MRN-00042')
    expect(within(a1).getByTitle('ESI level 2, Emergent')).toHaveTextContent(
      'Triage level 2, Emergent',
    )
    expect(within(a1).getByText('Length of stay')).toHaveClass('sr-only')
    expect(a1).toHaveTextContent('LOS 3 d')
    expect(within(a1).getByText('Isolation')).toBeInTheDocument()
    expect(within(a1).getByText('Falls risk')).toBeInTheDocument()
    const x1 = screen.getByText('X1').closest('li')!
    expect(x1).toHaveTextContent('M 68 y')
    expect(x1).toHaveTextContent('2 h')
  })

  it('summarises the counts in the header', () => {
    render(<BedBoard beds={beds} now={now} />)
    expect(
      screen.getByText('2 occupied · 1 empty · 1 cleaning · 1 blocked · 1 reserved'),
    ).toBeInTheDocument()
    expect(summarizeBedsLine([])).toBe('')
  })

  it('orders bays as given, the rest after', () => {
    render(<BedBoard beds={beds} bays={['Bay B']} now={now} />)
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Bay B',
      'Bay A',
    ])
  })

  it('keeps the words and the patient in dense mode, dropping MRN, flags and notes', () => {
    render(<BedBoard beds={beds} now={now} dense />)
    expect(screen.getByRole('region', { name: 'Beds' })).toHaveAttribute('data-dense', 'true')
    const a1 = screen.getByText('A1').closest('li')!
    expect(a1).toHaveTextContent('Maria Clara Santos')
    expect(a1).toHaveTextContent('Occupied')
    expect(a1).toHaveTextContent('3 d')
    expect(a1).not.toHaveTextContent('MRN-00042')
    expect(a1).not.toHaveTextContent('Isolation')
    expect(screen.getByText('B2').closest('li')).not.toHaveTextContent('Bed rail')
  })

  it('renders the same tiles in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(<BedBoard beds={beds} now={now} variant={variant} />)
      const region = screen.getByRole('region', { name: 'Beds' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(within(region).getAllByRole('listitem')).toHaveLength(6)
      expect(within(region).getAllByText('Occupied')).toHaveLength(2)
      unmount()
    }
  })

  it('makes tiles buttons that report the bed by click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<BedBoard beds={beds} now={now} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /^A2/ }))
    expect(onSelect).toHaveBeenLastCalledWith(beds[1])
    screen.getByRole('button', { name: /Maria Clara Santos/ }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(beds[0])
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('shows placeholder tiles while loading and says so when there are no beds', () => {
    const { rerender } = render(<BedBoard beds={beds} loading loadingTiles={4} />)
    const region = screen.getByRole('region', { name: 'Beds' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="bed-skeleton"]')).toHaveLength(4)
    expect(screen.queryByText('A1')).not.toBeInTheDocument()
    rerender(<BedBoard beds={[]} />)
    expect(screen.getByText('No beds')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <BedBoard
        beds={beds}
        now={now}
        title="Ward 3 West"
        actions={<button type="button">Print</button>}
        className="mt-4"
        id="board"
      />,
    )
    const region = screen.getByRole('region', { name: 'Ward 3 West' })
    expect(region).toHaveClass('mt-4')
    expect(region).toHaveAttribute('id', 'board')
    expect(screen.getByRole('button', { name: 'Print' })).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(bedBoardVariants({ variant: 'plain' })).toContain('ring-0')
    expect(bedBoardVariants({ dense: true })).toContain('--bed-min:8.5rem')
  })
})

describe('BedTile', () => {
  it('renders a bed with only a label as empty', () => {
    render(
      <ul>
        <BedTile bed={{ label: 'C4' }} />
      </ul>,
    )
    const tile = screen.getByRole('listitem')
    expect(tile).toHaveAttribute('data-status', 'empty')
    expect(tile).toHaveTextContent('C4')
    expect(tile).toHaveTextContent('Empty')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
