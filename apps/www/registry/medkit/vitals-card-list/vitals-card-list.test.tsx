import { render, screen, within } from '@testing-library/react'
import { VitalsCard, type VitalReading } from '@/components/vitals-card'
import { VitalsCardList, vitalsCardListVariants } from './vitals-card-list'

// Fictional readings.
const takenAt = '2026-12-12T08:30:00Z'
const vitals: VitalReading[] = [
  {
    kind: 'bloodPressure',
    value: { systolic: 128, diastolic: 82 },
    previous: { systolic: 122, diastolic: 84 },
    takenAt,
  },
  { kind: 'heartRate', value: 112, previous: 96, history: [80, 88, 96, 112], takenAt },
  { kind: 'respiratoryRate', value: 16 },
  { kind: 'temperature', value: 37.24, previous: 37.5 },
  { kind: 'spo2', value: 87, previous: 92 },
  { kind: 'weight', value: 64.5 },
]

function row(label: string) {
  return screen
    .getByText(label, { selector: 'dt' })
    .closest('[data-slot="vital-row"]') as HTMLElement
}

describe('VitalsCardList', () => {
  it('renders one row per reading in input order with label, value and unit', () => {
    render(<VitalsCardList vitals={vitals} />)
    const terms = screen.getAllByRole('term').map((t) => t.textContent)
    expect(terms).toEqual([
      'Blood pressure',
      'Heart rate',
      'Respiratory rate',
      'Temperature',
      'SpO₂',
      'Weight',
    ])
    expect(within(row('Blood pressure')).getByText('128/82')).toBeInTheDocument()
    expect(within(row('Blood pressure')).getByText('mmHg')).toBeInTheDocument()
    expect(within(row('Temperature')).getByText('37.2')).toBeInTheDocument()
    expect(within(row('Weight')).getByText('64.5')).toBeInTheDocument()
  })

  it('shows the status as a word, not colour alone, and summarises the set', () => {
    render(<VitalsCardList vitals={vitals} title="Latest vitals" takenAt={takenAt} />)
    expect(within(row('Heart rate')).getByText('High')).toBeInTheDocument()
    expect(row('Heart rate')).toHaveAttribute('data-status', 'abnormal')
    expect(within(row('SpO₂')).getByText('Critical low')).toBeInTheDocument()
    expect(row('SpO₂')).toHaveAttribute('data-status', 'critical')
    expect(within(row('Respiratory rate')).getByText('Normal')).toBeInTheDocument()
    expect(row('Weight')).toHaveAttribute('data-status', 'unknown')
    expect(screen.getByText('1 critical')).toBeInTheDocument()
    expect(screen.getByText('1 out of range')).toBeInTheDocument()
    expect(screen.getByText('Latest vitals')).toBeInTheDocument()
    expect(screen.getByText(/^Taken 12 Dec 2026/)).toBeInTheDocument()
  })

  it('shows signed changes, range bars and sparklines', () => {
    render(<VitalsCardList vitals={vitals} />)
    expect(within(row('Heart rate')).getByText('+16')).toBeInTheDocument()
    expect(within(row('Temperature')).getByText('−0.3')).toBeInTheDocument()
    expect(within(row('Blood pressure')).getByText('+6/−2')).toBeInTheDocument()
    expect(screen.getAllByText('Change').length).toBe(4)
    expect(screen.getByRole('img', { name: 'Heart rate 112, normal range 60–100' })).toBeVisible()
    expect(screen.getByRole('img', { name: /Blood pressure systolic 128/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Blood pressure diastolic 82/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'SpO₂ 87, normal range ≥ 95' })).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: /^Weight/ })).not.toBeInTheDocument()
    expect(row('Heart rate').querySelector('[data-slot="sparkline"]')).not.toBeNull()
    expect(row('Blood pressure').querySelector('[data-slot="sparkline"]')).toBeNull()
  })

  it('shows the time a reading was taken', () => {
    render(<VitalsCardList vitals={vitals} timeZone="Asia/Manila" />)
    expect(within(row('Heart rate')).getByText('12 Dec 2026, 16:30')).toBeInTheDocument()
  })

  it('agrees with the tile design on every status word', () => {
    const definitions = { heartRate: { range: { low: 70, high: 120 } } }
    const { unmount } = render(<VitalsCard vitals={vitals} definitions={definitions} />)
    const tileWords = Array.from(document.querySelectorAll('[data-slot="vital-status"]')).map(
      (e) => e.textContent,
    )
    unmount()
    render(<VitalsCardList vitals={vitals} definitions={definitions} />)
    const rowWords = Array.from(document.querySelectorAll('[data-slot="vital-status"]'))
      .map((e) => e.textContent)
      .filter(Boolean)
    expect(rowWords).toEqual(tileWords)
    expect(within(row('Heart rate')).getByText('Normal')).toBeInTheDocument()
  })

  it('handles custom kinds and explicit status', () => {
    render(
      <VitalsCardList
        vitals={[
          {
            kind: 'capRefill',
            label: 'Capillary refill',
            unit: 's',
            value: 4,
            range: { high: 2 },
          },
          { kind: 'heartRate', value: 72, status: 'critical' },
        ]}
      />,
    )
    expect(within(row('Capillary refill')).getByText('High')).toBeInTheDocument()
    expect(within(row('Capillary refill')).getByText('s')).toBeInTheDocument()
    expect(within(row('Heart rate')).getByText('Critical')).toBeInTheDocument()
  })

  it('shows loading rows and an empty message', () => {
    const { rerender, container } = render(<VitalsCardList vitals={[]} loading loadingTiles={3} />)
    expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelectorAll('[data-slot="vital-row-skeleton"]')).toHaveLength(3)
    rerender(<VitalsCardList vitals={[]} emptyMessage="Nothing yet" />)
    expect(screen.getByText('Nothing yet')).toBeInTheDocument()
  })

  it('renders actions in the header and forwards props', () => {
    render(
      <VitalsCardList
        vitals={vitals}
        actions={<button type="button">Record</button>}
        aria-label="Vitals list"
        className="extra"
      />,
    )
    expect(screen.getByRole('button', { name: 'Record' })).toBeInTheDocument()
    expect(screen.getByLabelText('Vitals list')).toHaveClass('extra')
  })

  it.each([
    ['default', false],
    ['flush', false],
    ['default', true],
    ['flush', true],
  ] as const)('variant %s dense %s keeps the same rows and words', (variant, dense) => {
    render(<VitalsCardList vitals={vitals} variant={variant} dense={dense} aria-label="v" />)
    const root = screen.getByLabelText('v')
    expect(root).toHaveAttribute('data-variant', variant)
    if (dense) expect(root).toHaveAttribute('data-dense', 'true')
    else expect(root).not.toHaveAttribute('data-dense')
    expect(screen.getAllByRole('term')).toHaveLength(6)
    expect(screen.getByText('Critical low')).toBeInTheDocument()
    expect(screen.getByText('+16')).toBeInTheDocument()
    expect(row('Heart rate').querySelector('[data-slot="sparkline"]') === null).toBe(dense)
  })

  it('exports the variant classes', () => {
    expect(vitalsCardListVariants({ variant: 'flush' })).toContain('ring-0')
  })
})
