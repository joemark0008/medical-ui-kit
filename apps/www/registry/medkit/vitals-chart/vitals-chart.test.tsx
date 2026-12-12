import { render, screen, within } from '@testing-library/react'
import {
  VitalsChart,
  assessPoints,
  describePoint,
  valueDomain,
  vitalsChartVariants,
  type VitalPoint,
} from './vitals-chart'

// Recharts measures its container, and jsdom lays nothing out: give every box a real size so
// the chart draws at it (the ResponsiveContainer falls back to its initial size otherwise).
beforeAll(() => {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
    width: 320,
    height: 200,
    top: 0,
    left: 0,
    right: 320,
    bottom: 200,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  })
})

const variants = ['default', 'plain', 'outline'] as const

// Fictional readings.
const heartRate: VitalPoint[] = [
  { at: '2026-12-12T08:00:00Z', value: 72 },
  { at: '2026-12-12T12:00:00Z', value: 88 },
  { at: '2026-12-12T16:00:00Z', value: 104 },
  { at: '2026-12-12T20:00:00Z', value: 136 },
  { at: '2026-12-13T00:00:00Z', value: 98 },
]

describe('VitalsChart', () => {
  it('is a figure named by the vital with a caption that describes the readings', () => {
    render(<VitalsChart kind="heartRate" points={heartRate} timeZone="UTC" />)
    const figure = screen.getByRole('figure', { name: 'Heart rate' })
    expect(figure).toHaveAttribute('data-slot', 'vitals-chart')
    expect(figure).toHaveAttribute('data-status', 'normal')
    expect(figure).toHaveAccessibleDescription(
      'Heart rate, 5 readings from 12 Dec 2026, 08:00 to 13 Dec 2026, 00:00. Latest 98 bpm, Normal. Reference 60–100 bpm.',
    )
    expect(screen.getByRole('img', { name: /Heart rate, 5 readings/ })).toBeInTheDocument()
  })

  it('shows the latest value with its status word and the reference in the header', () => {
    render(<VitalsChart kind="heartRate" points={heartRate} timeZone="UTC" />)
    const figure = screen.getByRole('figure', { name: 'Heart rate' })
    expect(figure).toHaveTextContent('98 bpm')
    expect(within(figure).getAllByText('Normal')[0]).toHaveClass('text-medkit-normal')
    expect(figure).toHaveTextContent('Reference 60–100')
  })

  it('draws a point per reading with its status, flagged ones larger', () => {
    const { container } = render(<VitalsChart kind="heartRate" points={heartRate} />)
    const dots = container.querySelectorAll('circle[data-slot="vitals-point"]')
    expect(dots).toHaveLength(5)
    expect([...dots].map((d) => d.getAttribute('data-status'))).toEqual([
      'normal',
      'normal',
      'abnormal',
      'critical',
      'normal',
    ])
    expect(dots[3]).toHaveAttribute('r', '5')
    expect(dots[0]).toHaveAttribute('r', '3.5')
    expect(container.querySelector('.recharts-reference-area')).toBeInTheDocument()
    expect(container.querySelectorAll('.recharts-reference-line')).toHaveLength(2)
  })

  it('lists every reading with time, value and status word in a table', () => {
    render(<VitalsChart kind="heartRate" points={heartRate} timeZone="UTC" />)
    const table = screen.getByRole('table', { name: 'Heart rate readings' })
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(5)
    expect(rows[3]).toHaveTextContent('12 Dec 2026, 20:00')
    expect(rows[3]).toHaveTextContent('136')
    expect(within(rows[3]!).getByText('Critical high')).toHaveClass('text-medkit-critical')
    expect(within(rows[2]!).getByText('High')).toHaveClass('text-medkit-abnormal')
    expect(table.closest('[data-slot="vitals-table-wrap"]')).toHaveClass('sr-only')
  })

  it('shows the table when asked', () => {
    render(<VitalsChart kind="heartRate" points={heartRate} showTable />)
    expect(screen.getByRole('table').closest('[data-slot="vitals-table-wrap"]')).not.toHaveClass(
      'sr-only',
    )
  })

  it('takes a custom vital with its own label, unit, range and digits', () => {
    render(
      <VitalsChart
        kind="lactate"
        label="Lactate"
        unit="mmol/L"
        range={{ high: 2, criticalHigh: 4 }}
        fractionDigits={1}
        points={[
          { at: '2026-12-12T08:00:00Z', value: 1.2 },
          { at: '2026-12-12T10:00:00Z', value: 4.6 },
        ]}
        timeZone="UTC"
      />,
    )
    const figure = screen.getByRole('figure', { name: 'Lactate' })
    expect(figure).toHaveAttribute('data-status', 'critical')
    expect(figure).toHaveTextContent('4.6 mmol/L')
    expect(figure).toHaveAccessibleDescription(
      /Latest 4.6 mmol\/L, Critical high\. Reference ≤ 2.0 mmol\/L\./,
    )
  })

  it('honours a status override on a point', () => {
    const { container } = render(
      <VitalsChart
        kind="heartRate"
        points={[{ at: '2026-12-12T08:00:00Z', value: 72, status: 'abnormal' }]}
      />,
    )
    expect(container.querySelector('circle[data-slot="vitals-point"]')).toHaveAttribute(
      'data-status',
      'abnormal',
    )
    expect(screen.getByRole('figure')).toHaveTextContent('Abnormal')
  })

  it('says so when there are no readings and shows placeholders while loading', () => {
    const { rerender } = render(<VitalsChart kind="spo2" points={[]} />)
    expect(screen.getByRole('figure', { name: 'SpO₂' })).toHaveTextContent('No readings')
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    rerender(<VitalsChart kind="spo2" points={[]} loading />)
    const figure = screen.getByRole('figure', { name: 'Loading SpO₂' })
    expect(figure).toHaveAttribute('aria-busy', 'true')
  })

  it('renders the same figure in every variant and reports the look, and is shorter when dense', () => {
    for (const variant of variants) {
      const { unmount, container } = render(
        <VitalsChart kind="heartRate" points={heartRate} variant={variant} timeZone="UTC" />,
      )
      const figure = screen.getByRole('figure', { name: 'Heart rate' })
      expect(figure).toHaveAttribute('data-variant', variant)
      expect(container.querySelectorAll('circle[data-slot="vitals-point"]')).toHaveLength(5)
      expect(screen.getByRole('table')).toBeInTheDocument()
      unmount()
    }
    render(<VitalsChart kind="heartRate" points={heartRate} dense timeZone="UTC" />)
    const figure = screen.getByRole('figure', { name: 'Heart rate' })
    expect(figure).toHaveAttribute('data-dense', 'true')
    expect(figure).toHaveClass('[--vitals-chart-height:9rem]')
    expect(figure).toHaveTextContent('98 bpm')
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <VitalsChart
        kind="heartRate"
        points={heartRate}
        title="HR, last 24 h"
        actions={<button type="button">Expand</button>}
        className="mt-4"
        id="hr"
      />,
    )
    const figure = screen.getByRole('figure', { name: 'HR, last 24 h' })
    expect(figure).toHaveClass('mt-4')
    expect(figure).toHaveAttribute('id', 'hr')
    expect(screen.getByRole('button', { name: 'Expand' })).toBeInTheDocument()
  })

  it('exports the helpers and the variant classes', () => {
    const assessed = assessPoints(
      [
        { at: '2026-12-12T12:00:00Z', value: 50 },
        { at: '2026-12-12T08:00:00Z', value: 80 },
      ],
      { low: 60, high: 100, criticalLow: 40 },
    )
    expect(assessed.map((p) => [p.value, p.status, p.word])).toEqual([
      [80, 'normal', 'Normal'],
      [50, 'abnormal', 'Low'],
    ])
    expect(valueDomain(assessed, { low: 60, high: 100, criticalLow: 40 })).toEqual([34, 106])
    expect(valueDomain([], undefined)).toEqual([0, 1])
    expect(describePoint(assessed[1]!, 'bpm')).toBe('50 bpm, Low')
    expect(vitalsChartVariants({ variant: 'plain' })).not.toContain('ring-1')
  })
})
