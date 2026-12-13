import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Bed } from '@/lib/medkit'
import { BedBoardTable, bedBoardTableVariants } from './bed-board-table'

const variants = ['default', 'plain', 'striped'] as const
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
  { id: 'b2', label: 'B2', bay: 'Bay B', status: 'blocked', note: 'Bed rail under repair' },
  { id: 'b3', label: 'B3', bay: 'Bay B', status: 'reserved', note: 'ED admission expected 14:00' },
  {
    id: 'x1',
    label: 'X1',
    patient: { name: 'Juan Dela Cruz', mrn: 'MRN-00077', dateOfBirth: '1958-01-30', sex: 'male' },
    admittedAt: '2026-12-12T09:30:00Z',
  },
]

const row = (label: string) => screen.getByRole('rowheader', { name: label }).closest('tr')!

describe('BedBoardTable', () => {
  it('is a region and a table named by the title, with the column headers in order', () => {
    render(<BedBoardTable beds={beds} now={now} title="Ward 3 West" />)
    expect(screen.getByRole('region', { name: 'Ward 3 West' })).toHaveAttribute(
      'data-slot',
      'bed-board-table',
    )
    const table = screen.getByRole('table', { name: 'Ward 3 West' })
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((th) => th.textContent),
    ).toEqual(['Bed', 'Status', 'Patient', 'Triage', 'Stay', 'Flags', 'Note'])
  })

  it('groups the beds under bay row headers with their counts, in first-seen order', () => {
    render(<BedBoardTable beds={beds} now={now} />)
    const groups = screen.getAllByRole('rowgroup').slice(1)
    expect(groups.map((g) => within(g).getAllByRole('row')[0].textContent)).toEqual([
      'Bay A1 occupied · 1 empty',
      'Bay B1 cleaning · 1 blocked · 1 reserved',
      'Other beds1 occupied',
    ])
    expect(
      within(groups[0])
        .getAllByRole('rowheader')
        .map((th) => th.textContent),
    ).toEqual(['Bay A1 occupied · 1 empty', 'A1', 'A2'])
  })

  it('shows one row per bed with status in words, patient, sex and age, triage, stay and flags', () => {
    render(<BedBoardTable beds={beds} now={now} />)
    const a1 = row('A1')
    expect(within(a1).getByText('Occupied')).toBeInTheDocument()
    expect(within(a1).getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(within(a1).getByText('F 36 y')).toBeInTheDocument()
    expect(within(a1).getByText('MRN-00042')).toBeInTheDocument()
    expect(within(a1).getByText('3 d')).toBeInTheDocument()
    expect(within(a1).getByText('Isolation')).toBeInTheDocument()
    expect(within(a1).getByText('Falls risk')).toBeInTheDocument()
    expect(within(a1).getByTitle('ESI level 2, Emergent')).toHaveTextContent(
      'Triage level 2, Emergent',
    )
    expect(within(row('A2')).getByText('Empty')).toHaveClass('text-medkit-normal')
    expect(within(row('A2')).getByText('No patient')).toBeInTheDocument()
    expect(within(row('B2')).getByText('Blocked')).toBeInTheDocument()
    expect(within(row('B2')).getByText('Bed rail under repair')).toBeInTheDocument()
  })

  it('summarises the statuses in the header', () => {
    render(<BedBoardTable beds={beds} now={now} />)
    expect(
      screen.getByText('2 occupied · 1 empty · 1 cleaning · 1 blocked · 1 reserved'),
    ).toBeInTheDocument()
  })

  it('follows the bays order when given', () => {
    render(<BedBoardTable beds={beds} now={now} bays={['Bay B', 'Bay A']} />)
    expect(
      screen
        .getAllByRole('rowheader')
        .filter((th) => th.getAttribute('scope') === 'rowgroup')
        .map((th) => th.textContent?.split(/\d/)[0]),
    ).toEqual(['Bay B', 'Bay A', 'Other beds'])
  })

  it('reports a bed from its label button, with the keyboard too', async () => {
    const onSelect = vi.fn()
    render(<BedBoardTable beds={beds} now={now} onSelect={onSelect} />)
    await userEvent.click(screen.getByRole('button', { name: 'Bed A2' }))
    expect(onSelect).toHaveBeenCalledWith(beds[1])
    screen.getByRole('button', { name: 'Bed B3' }).focus()
    await userEvent.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(beds[4])
  })

  it('says "No beds" when empty and shows placeholder rows while loading', () => {
    const { rerender, container } = render(<BedBoardTable beds={[]} />)
    expect(screen.getByText('No beds')).toBeInTheDocument()
    rerender(<BedBoardTable beds={beds} loading loadingTiles={4} />)
    expect(screen.getByRole('region', { name: 'Beds' })).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelectorAll('[data-slot="bed-skeleton"]')).toHaveLength(4)
    expect(screen.queryByText('Maria Clara Santos')).toBeNull()
  })

  it('dense keeps the patient on one line without the MRN; props are forwarded', () => {
    render(<BedBoardTable beds={beds} now={now} dense className="max-h-96" data-testid="table" />)
    const root = screen.getByTestId('table')
    expect(root).toHaveClass('max-h-96')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(screen.queryByText('MRN-00042')).toBeNull()
    expect(within(row('A1')).getByText('F 36 y')).toBeInTheDocument()
  })

  it.each(variants)('variant %s keeps the same rows and words', (variant) => {
    render(<BedBoardTable beds={beds} now={now} variant={variant} />)
    const root = screen.getByRole('region', { name: 'Beds' })
    expect(root).toHaveAttribute('data-variant', variant)
    for (const cls of bedBoardTableVariants({ variant }).split(' ').filter(Boolean))
      expect(root).toHaveClass(cls)
    expect(screen.getAllByRole('row')).toHaveLength(1 + 3 + beds.length)
    expect(within(row('B1')).getByText('Cleaning')).toBeInTheDocument()
    expect(within(row('X1')).getByText('Juan Dela Cruz')).toBeInTheDocument()
  })
})
