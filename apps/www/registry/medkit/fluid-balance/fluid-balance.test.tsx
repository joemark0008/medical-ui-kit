import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FluidEntry } from '@/lib/medkit'
import {
  FluidBalance,
  balanceWord,
  entriesInPeriod,
  fluidBalanceVariants,
  groupByShift,
  validateFluidEntry,
} from './fluid-balance'

const variants = ['default', 'plain', 'striped'] as const

// Fictional entries over one day shift and the following night, in UTC.
const entries: FluidEntry[] = [
  { id: 'e1', at: '2026-12-12T08:00:00Z', kind: 'oral', volumeMl: 200, recordedBy: 'RN Cruz' },
  {
    id: 'e2',
    at: '2026-12-12T10:30:00Z',
    kind: 'iv',
    label: '0.9% NaCl',
    route: 'peripheral line',
    volumeMl: 500,
    note: 'Maintenance',
  },
  { id: 'e3', at: '2026-12-12T12:00:00Z', kind: 'urine', volumeMl: 350 },
  { id: 'e4', at: '2026-12-12T20:00:00Z', kind: 'oral', volumeMl: 150 },
  { id: 'e5', at: '2026-12-13T02:00:00Z', kind: 'urine', volumeMl: 400 },
  { id: 'e6', at: '2026-12-13T05:00:00Z', kind: 'drain', volumeMl: 60 },
]

describe('FluidBalance', () => {
  it('is a section named by its title with the period and the balance totals', () => {
    render(<FluidBalance entries={entries} timeZone="UTC" />)
    const section = screen.getByRole('region', { name: 'Fluid balance' })
    expect(section).toHaveAttribute('data-slot', 'fluid-balance')
    expect(section).toHaveAttribute('data-balance', 'positive')
    expect(section).toHaveTextContent('12 Dec 2026, 08:00 – 13 Dec 2026, 05:00')
    const totals = section.querySelector('[data-slot="fluid-balance-totals"]')!
    const rows = within(totals as HTMLElement).getAllByRole('row')
    expect(rows[0]).toHaveTextContent('Intake total850 mL')
    expect(rows[1]).toHaveTextContent('Output total810 mL')
    expect(rows[2]).toHaveTextContent('Balance+40 mLpositive')
  })

  it('lists every entry with time, direction word, kind, volume, recorder and note', () => {
    render(<FluidBalance entries={entries} timeZone="UTC" />)
    const table = screen.getByRole('table', { name: /Fluid balance, 12 Dec 2026/ })
    const rows = within(table).getAllByRole('row').slice(1, 7)
    expect(rows).toHaveLength(6)
    expect(rows[0]).toHaveTextContent('08:00IntakeOral200 mLRN Cruz')
    expect(rows[1]).toHaveTextContent('10:30Intake0.9% NaClperipheral line500 mL—Maintenance')
    expect(rows[2]).toHaveAttribute('data-direction', 'output')
    expect(rows[2]).toHaveTextContent('12:00OutputUrine350 mL')
  })

  it('says negative or even when output matches or exceeds intake', () => {
    const { rerender } = render(
      <FluidBalance entries={entries.filter((e) => e.kind === 'urine')} timeZone="UTC" />,
    )
    expect(screen.getByRole('region', { name: 'Fluid balance' })).toHaveAttribute(
      'data-balance',
      'negative',
    )
    expect(screen.getAllByText('−750 mL').length).toBeGreaterThan(0)
    rerender(<FluidBalance entries={[entries[0]!, { ...entries[2]!, volumeMl: 200 }]} />)
    expect(screen.getByRole('region', { name: 'Fluid balance' })).toHaveAttribute(
      'data-balance',
      'even',
    )
    expect(balanceWord(0)).toBe('even')
  })

  it('totals by kind under the table', () => {
    render(<FluidBalance entries={entries} timeZone="UTC" />)
    const table = screen.getByRole('table', { name: 'By kind' })
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows.map((row) => row.textContent)).toEqual([
      'OralIntake2350 mL',
      'IV fluidsIntake1500 mL',
      'UrineOutput2750 mL',
      'DrainOutput160 mL',
    ])
    render(<FluidBalance entries={entries} showTotalsByKind={false} />)
    expect(screen.getAllByRole('table', { name: 'By kind' })).toHaveLength(1)
  })

  it('keeps only the entries within the period', () => {
    render(
      <FluidBalance
        entries={entries}
        periodStart="2026-12-12T07:00:00Z"
        periodEnd="2026-12-12T19:00:00Z"
        timeZone="UTC"
      />,
    )
    const section = screen.getByRole('region', { name: 'Fluid balance' })
    expect(section).toHaveTextContent('12 Dec 2026, 07:00 – 12 Dec 2026, 19:00')
    expect(screen.queryByText('20:00')).not.toBeInTheDocument()
    expect(section.querySelector('[data-slot="fluid-balance-totals"]')).toHaveTextContent(
      'Balance+350 mLpositive',
    )
    expect(entriesInPeriod(entries, undefined, '2026-12-12T12:00:00Z')).toHaveLength(2)
  })

  it('groups by shift with a subtotal per group', () => {
    render(<FluidBalance entries={entries} timeZone="UTC" groupBy="shift" />)
    const groups = screen
      .getByRole('region', { name: 'Fluid balance' })
      .querySelectorAll('[data-slot="fluid-balance-group"]')
    expect(groups).toHaveLength(2)
    expect(groups[0]).toHaveTextContent('Day 07:00–19:00, 12 Dec 2026')
    expect(groups[0]).toHaveTextContent(
      'Day 07:00–19:00 subtotal: intake total 700 mL, output total 350 mL, balance +350 mL (positive)',
    )
    expect(groups[1]).toHaveTextContent('Night 19:00–07:00, 12 Dec 2026')
    expect(groups[1]).toHaveTextContent('balance −310 mL (negative)')
    const grouped = groupByShift(entries, ['07:00', '19:00'], 'UTC')
    expect(grouped.map((g) => g.entries.length)).toEqual([3, 3])
  })

  it('selects a row by click or keyboard when onSelect is given', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<FluidBalance entries={entries} timeZone="UTC" onSelect={onSelect} />)
    const row = screen.getByText('RN Cruz').closest('tr')!
    expect(row).toHaveAttribute('tabindex', '0')
    await user.click(row)
    expect(onSelect).toHaveBeenCalledWith(entries[0])
    row.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('shows the add form only with onAdd, refuses an empty volume and reports the entry', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    const { rerender } = render(<FluidBalance entries={entries} />)
    expect(screen.queryByRole('form', { name: 'Add entry' })).not.toBeInTheDocument()
    rerender(<FluidBalance entries={entries} onAdd={onAdd} now={new Date('2026-12-13T09:15:00')} />)
    const form = screen.getByRole('form', { name: 'Add entry' })
    expect(within(form).getByLabelText('Time')).toHaveValue('2026-12-13T09:15')
    expect(within(form).getByRole('radio', { name: 'Intake' })).toBeChecked()
    await user.click(within(form).getByRole('button', { name: 'Add' }))
    expect(onAdd).not.toHaveBeenCalled()
    const volume = within(form).getByLabelText('Volume (mL)')
    expect(volume).toHaveAttribute('aria-invalid', 'true')
    expect(within(form).getByText('Enter a volume above 0 mL.')).toBeInTheDocument()

    await user.click(within(form).getByRole('radio', { name: 'Output' }))
    expect(within(form).getByRole('combobox', { name: 'Kind' })).toHaveTextContent('Urine')
    await user.type(volume, '250')
    await user.type(within(form).getByLabelText('Note'), 'Voided')
    await user.click(within(form).getByRole('button', { name: 'Add' }))
    expect(onAdd).toHaveBeenCalledWith({
      at: new Date('2026-12-13T09:15:00').toISOString(),
      kind: 'urine',
      direction: 'output',
      label: undefined,
      volumeMl: 250,
      note: 'Voided',
    })
    expect(volume).toHaveValue(null)
    expect(within(form).getByLabelText('Note')).toHaveValue('')
    expect(within(form).getByRole('radio', { name: 'Output' })).toBeChecked()
  })

  it('validates the form values', () => {
    expect(
      validateFluidEntry({ at: '2026-12-13T09:15', kind: 'oral', label: '', volumeMl: '0' }),
    ).toEqual({ volumeMl: 'Enter a volume above 0 mL.' })
    expect(validateFluidEntry({ at: '', kind: 'other-intake', label: '', volumeMl: '10' })).toEqual(
      { at: 'Enter the time.', label: 'Say what the fluid was.' },
    )
    expect(
      validateFluidEntry({ at: '2026-12-13T09:15', kind: 'iv', label: '', volumeMl: '10' }),
    ).toEqual({})
  })

  it('shows the empty message and a busy skeleton', () => {
    const { rerender } = render(<FluidBalance entries={[]} />)
    expect(screen.getByText('No intake or output recorded')).toBeInTheDocument()
    expect(screen.queryByRole('table', { name: 'By kind' })).not.toBeInTheDocument()
    rerender(<FluidBalance entries={[]} emptyMessage="Nothing charted" />)
    expect(screen.getByText('Nothing charted')).toBeInTheDocument()
    rerender(<FluidBalance entries={entries} loading />)
    const busy = screen.getByLabelText('Loading Fluid balance')
    expect(busy).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it.each(variants)('renders the %s variant with the same rows and totals', (variant) => {
    render(<FluidBalance entries={entries} timeZone="UTC" variant={variant} />)
    const section = screen.getByRole('region', { name: 'Fluid balance' })
    expect(section).toHaveAttribute('data-variant', variant)
    expect(section).not.toHaveAttribute('data-dense')
    expect(within(section).getAllByRole('row')).toHaveLength(6 + 1 + 3 + 1 + 4)
    expect(fluidBalanceVariants({ variant })).toContain(variant === 'plain' ? 'flex' : 'rounded-xl')
  })

  it('drops the note column when dense and forwards props', () => {
    render(<FluidBalance entries={entries} dense id="io" data-testid="fb" className="mt-2" />)
    const section = screen.getByTestId('fb')
    expect(section).toHaveAttribute('data-dense', 'true')
    expect(section).toHaveAttribute('id', 'io')
    expect(section).toHaveClass('mt-2')
    expect(screen.queryByRole('columnheader', { name: 'Note' })).not.toBeInTheDocument()
    expect(screen.queryByText('Maintenance')).not.toBeInTheDocument()
  })
})
