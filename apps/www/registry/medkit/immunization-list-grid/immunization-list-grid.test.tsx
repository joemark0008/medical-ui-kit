import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Immunization } from '@/lib/medkit'
import {
  ImmunizationListGrid,
  immunizationGrid,
  immunizationGridCellText,
  immunizationListGridVariants,
} from './immunization-list-grid'

const variants = ['default', 'plain', 'ledger'] as const

// Fictional record: a finished series, an overdue dose, seasons, a booster, a refusal.
const record: Immunization[] = [
  {
    id: 'i1',
    vaccine: 'Hepatitis B',
    date: '2023-12-01',
    series: { dose: 1, of: 3 },
    lot: 'HB-2311A',
    manufacturer: 'Fictional Biologics',
  },
  { id: 'i2', vaccine: 'Hepatitis B', date: '2024-01-05', series: { dose: 2, of: 3 } },
  { id: 'i3', vaccine: 'Hepatitis B', date: '2024-06-20', series: { dose: 3, of: 3 } },
  { id: 'i4', vaccine: 'MMR', date: '2023-05-10', series: { dose: 1, of: 2 } },
  {
    id: 'i5',
    vaccine: 'MMR',
    status: 'overdue',
    dueDate: '2024-05-10',
    series: { dose: 2, of: 2 },
  },
  { id: 'i6', vaccine: 'Influenza', date: '2025-10-01', doseLabel: '2025–26 season' },
  {
    id: 'i7',
    vaccine: 'Influenza',
    date: '2026-10-05',
    status: 'refused',
    doseLabel: '2026–27 season',
    note: 'Patient declined',
  },
  { id: 'i8', vaccine: 'Tdap', date: '2016-03-14' },
  { id: 'i9', vaccine: 'Tdap', status: 'due', dueDate: '2027-01-15', doseLabel: 'Booster' },
]

const cellsOf = (vaccine: string) => {
  const header = screen.getByRole('rowheader', { name: new RegExp(`^${vaccine}`) })
  return within(header.closest('tr')!).getAllByRole('cell')
}

describe('ImmunizationListGrid', () => {
  it('is a region with a table: one column per dose plus Booster, one row per vaccine', () => {
    render(<ImmunizationListGrid immunizations={record} />)
    const region = screen.getByRole('region', { name: 'Immunizations' })
    expect(region).toHaveAttribute('data-slot', 'immunization-list-grid')
    const table = within(region).getByRole('table', { name: 'Immunizations' })
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((h) => h.textContent),
    ).toEqual(['Vaccine', 'Dose 1', 'Dose 2', 'Dose 3', 'Booster'])
    expect(
      within(table)
        .getAllByRole('rowheader')
        .map((h) => h.textContent),
    ).toEqual(['Hepatitis B3 of 3', 'MMR1 of 2', 'Influenza1 dose', 'Tdap1 dose'])
  })

  it('puts the date given in each dose cell, with the lot, and the status word for screen readers', () => {
    render(<ImmunizationListGrid immunizations={record} />)
    const cells = cellsOf('Hepatitis B')
    expect(cells[0]).toHaveTextContent('Given 1 Dec 2023')
    expect(within(cells[0]!).getByText('Lot HB-2311A')).toBeInTheDocument()
    expect(cells[2]).toHaveTextContent('20 Jun 2024')
    expect(within(cells[3]!).getByText('No record')).toHaveClass('sr-only')
  })

  it('shows pending and declined doses in words, never colour alone', () => {
    render(<ImmunizationListGrid immunizations={record} />)
    const mmr = cellsOf('MMR')
    expect(within(mmr[1]!).getByText('Overdue')).toBeInTheDocument()
    expect(mmr[1]).toHaveTextContent('10 May 2024')
    expect(mmr[1]!.querySelector('[data-slot="immunization-grid-dose"]')).toHaveAttribute(
      'data-tone',
      'abnormal',
    )
    expect(within(mmr[2]!).getByText('Not part of the series')).toBeInTheDocument()
    const flu = cellsOf('Influenza')
    expect(within(flu[1]!).getByText('Refused')).toBeInTheDocument()
    expect(within(flu[1]!).getByText('2026–27 season')).toBeInTheDocument()
    expect(within(flu[1]!).getByText('Patient declined')).toBeInTheDocument()
  })

  it('places a dose labelled Booster in the booster column and other doses in free columns', () => {
    render(<ImmunizationListGrid immunizations={record} />)
    const tdap = cellsOf('Tdap')
    expect(tdap[0]).toHaveTextContent('14 Mar 2016')
    expect(within(tdap[3]!).getByText('Due')).toBeInTheDocument()
    expect(tdap[3]).toHaveTextContent('15 Jan 2027')
  })

  it('builds the grid from the shared record', () => {
    const grid = immunizationGrid(record, 4)
    expect(grid.doseColumns).toBe(4)
    expect(grid.hasBooster).toBe(true)
    expect(grid.rows[2]!.doses.map((d) => d.map((e) => e.id))).toEqual([['i6'], ['i7'], [], []])
    expect(immunizationGridCellText(record[4]!)).toBe('Overdue, due 10 May 2024')
    expect(immunizationGridCellText({ vaccine: 'X' })).toBe('Given')
  })

  it('reports a dose when a cell is picked, with a name that says vaccine, column and status', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<ImmunizationListGrid immunizations={record} onSelect={onSelect} />)
    const button = screen.getByRole('button', { name: 'MMR, Dose 2: Overdue, due 10 May 2024' })
    await user.click(button)
    expect(onSelect).toHaveBeenCalledWith(record[4])
    await user.tab()
    expect(screen.getByRole('button', { name: /^Influenza, Dose 1/ })).toHaveFocus()
  })

  it('says when nothing is recorded or the history is not available', () => {
    const { rerender } = render(
      <ImmunizationListGrid immunizations={[]} status="none" recordedBy="Dr Reyes" />,
    )
    expect(screen.getByText('No immunizations recorded')).toBeInTheDocument()
    expect(screen.getByText('Recorded by Dr Reyes')).toBeInTheDocument()
    rerender(<ImmunizationListGrid immunizations={[]} />)
    expect(screen.getByText('Immunization history not available')).toBeInTheDocument()
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('shows placeholders while loading', () => {
    render(<ImmunizationListGrid immunizations={record} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'Immunizations' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="immunization-skeleton"]')).toHaveLength(2)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('hides lot and note in dense cells and forwards props', () => {
    render(
      <ImmunizationListGrid immunizations={record} dense className="mt-2" data-testid="grid" />,
    )
    const root = screen.getByTestId('grid')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('mt-2')
    expect(screen.queryByText('Lot HB-2311A')).not.toBeInTheDocument()
    expect(screen.queryByText('Patient declined')).not.toBeInTheDocument()
  })

  it.each(variants)('the %s look shows the same grid', (variant) => {
    render(<ImmunizationListGrid immunizations={record} variant={variant} />)
    const region = screen.getByRole('region', { name: 'Immunizations' })
    expect(region).toHaveAttribute('data-variant', variant)
    expect(screen.getAllByRole('rowheader')).toHaveLength(4)
    expect(screen.getAllByRole('columnheader')).toHaveLength(5)
    expect(screen.getByText('Overdue')).toBeInTheDocument()
    expect(immunizationListGridVariants({ variant })).toContain('gap-3')
  })
})
