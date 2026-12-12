import { render, screen, within } from '@testing-library/react'
import {
  VitalSign,
  VitalsCard,
  assessVital,
  formatVitalValue,
  type VitalReading,
} from './vitals-card'

const vitals: VitalReading[] = [
  {
    kind: 'bloodPressure',
    value: { systolic: 120, diastolic: 80 },
    takenAt: '2026-12-12T08:30:00Z',
  },
  { kind: 'heartRate', value: 72 },
  { kind: 'respiratoryRate', value: 16 },
  { kind: 'temperature', value: 37 },
  { kind: 'spo2', value: 98 },
  { kind: 'weight', value: 64.5 },
]

function tile(label: string) {
  return screen.getByText(label).closest('[data-slot="vital-sign"]') as HTMLElement
}

describe('assessVital', () => {
  const range = { low: 60, high: 100, criticalLow: 40, criticalHigh: 130 }
  it('classifies values against the range', () => {
    expect(assessVital(72, range)).toEqual({ status: 'normal', flag: 'none' })
    expect(assessVital(60, range).status).toBe('normal')
    expect(assessVital(100, range).status).toBe('normal')
    expect(assessVital(59, range)).toEqual({ status: 'abnormal', flag: 'low' })
    expect(assessVital(101, range)).toEqual({ status: 'abnormal', flag: 'high' })
    expect(assessVital(39, range)).toEqual({ status: 'critical', flag: 'low' })
    expect(assessVital(131, range)).toEqual({ status: 'critical', flag: 'high' })
  })
  it('is unknown without a range and ignores missing bounds', () => {
    expect(assessVital(500)).toEqual({ status: 'unknown', flag: 'none' })
    expect(assessVital(10, { high: 20 }).status).toBe('normal')
    expect(assessVital(85, { criticalLow: 90 }).status).toBe('critical')
  })
})

describe('formatVitalValue', () => {
  it('formats numbers and blood pressure', () => {
    expect(formatVitalValue(36.95, 1)).toBe('37.0')
    expect(formatVitalValue(72)).toBe('72')
    expect(formatVitalValue({ systolic: 120, diastolic: 80 })).toBe('120/80')
  })
})

describe('VitalsCard', () => {
  it('renders each reading with label, value, unit, status and time', () => {
    render(<VitalsCard vitals={vitals} takenAt="2026-12-12T08:30:00Z" timeZone="UTC" />)
    expect(screen.getByText('Vital signs')).toBeInTheDocument()
    expect(screen.getByText('Taken 12 Dec 2026, 08:30')).toBeInTheDocument()
    expect(screen.getAllByRole('term')).toHaveLength(6)

    const bp = tile('Blood pressure')
    expect(within(bp).getByText('120/80')).toBeInTheDocument()
    expect(within(bp).getByText('mmHg')).toBeInTheDocument()
    expect(within(bp).getByText('Normal')).toBeInTheDocument()
    expect(within(bp).getByText('12 Dec 2026, 08:30')).toBeInTheDocument()

    expect(within(tile('Temperature')).getByText('37.0')).toBeInTheDocument()
    expect(within(tile('Heart rate')).getByText('bpm')).toBeInTheDocument()

    const weight = tile('Weight')
    expect(within(weight).getByText('64.5')).toBeInTheDocument()
    expect(weight).toHaveAttribute('data-status', 'unknown')
    expect(within(weight).queryByText('Normal')).not.toBeInTheDocument()
  })

  it('flags abnormal and critical values in words and tokens', () => {
    render(
      <VitalsCard
        vitals={[
          { kind: 'heartRate', value: 110 },
          { kind: 'spo2', value: 88 },
          { kind: 'temperature', value: 35.5 },
          { kind: 'bloodPressure', value: { systolic: 185, diastolic: 95 } },
        ]}
      />,
    )
    const hr = tile('Heart rate')
    expect(within(hr).getByText('High')).toHaveClass('text-medkit-abnormal')
    expect(hr).toHaveClass('border-l-medkit-abnormal')

    const spo2 = tile('SpO₂')
    expect(within(spo2).getByText('Critical low')).toHaveClass('text-medkit-critical')
    expect(spo2).toHaveAttribute('data-status', 'critical')

    expect(within(tile('Temperature')).getByText('Low')).toBeInTheDocument()
    expect(within(tile('Blood pressure')).getByText('Critical high')).toBeInTheDocument()
  })

  it('honours range, definitions and status overrides', () => {
    render(
      <VitalsCard
        definitions={{ respiratoryRate: { range: { high: 28 } } }}
        vitals={[
          { kind: 'heartRate', value: 110, range: { high: 120 } },
          { kind: 'respiratoryRate', value: 24 },
          { kind: 'spo2', value: 99, status: 'critical' },
          { kind: 'etco2', value: 38, label: 'EtCO₂', unit: 'mmHg' },
        ]}
      />,
    )
    expect(within(tile('Heart rate')).getByText('Normal')).toBeInTheDocument()
    expect(within(tile('Respiratory rate')).getByText('Normal')).toBeInTheDocument()
    expect(within(tile('SpO₂')).getByText('Critical')).toBeInTheDocument()
    const custom = tile('EtCO₂')
    expect(within(custom).getByText('38')).toBeInTheDocument()
    expect(within(custom).getByText('mmHg')).toBeInTheDocument()
    expect(custom).toHaveAttribute('data-status', 'unknown')
  })

  it('shows the empty message and loading placeholders', () => {
    const { rerender } = render(<VitalsCard vitals={[]} />)
    expect(screen.getByText('No vitals recorded')).toBeInTheDocument()
    rerender(<VitalsCard vitals={[]} loading loadingTiles={4} />)
    const card = screen.getByText('Vital signs').closest('[data-slot="vitals-card"]')
    expect(card).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByText('No vitals recorded')).not.toBeInTheDocument()
    expect(card!.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(4)
  })

  it('renders a standalone tile', () => {
    render(
      <dl>
        <VitalSign reading={{ kind: 'painScore', value: 8 }} />
      </dl>,
    )
    expect(screen.getByText('Pain score')).toBeInTheDocument()
    expect(screen.getByText('Critical high')).toBeInTheDocument()
  })
})
