import { render, screen, within } from '@testing-library/react'
import { assessPoints, type VitalPoint } from '@/components/vitals-chart'
import { VitalsChartCompact, vitalChange, vitalsChartCompactVariants } from './vitals-chart-compact'

// Recharts measures its container and jsdom lays nothing out: give every box a real size.
beforeAll(() => {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
    width: 240,
    height: 48,
    top: 0,
    left: 0,
    right: 240,
    bottom: 48,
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
  { at: '2026-12-12T22:00:00Z', value: 120 },
]

const latestValue = '[data-slot="vitals-latest-value"]'
const tile = (name = 'Heart rate') => screen.getByRole('figure', { name })

describe('VitalsChartCompact', () => {
  it('shows the latest value large with its unit and status in words', () => {
    render(<VitalsChartCompact kind="heartRate" points={heartRate} timeZone="UTC" />)
    const figure = tile()
    expect(figure).toHaveAttribute('data-slot', 'vitals-chart-compact')
    expect(figure).toHaveAttribute('data-status', 'abnormal')
    expect(within(figure).getByText('120', { selector: latestValue })).toBeInTheDocument()
    expect(within(figure).getByText('bpm')).toBeInTheDocument()
    const status = figure.querySelector('[data-slot="vitals-latest-status"]')
    expect(status).toHaveTextContent('High')
    expect(status).toHaveClass('text-medkit-abnormal')
  })

  it('says the change since the reading before in words', () => {
    render(<VitalsChartCompact kind="heartRate" points={heartRate} timeZone="UTC" />)
    const change = tile().querySelector('[data-slot="vitals-change"]')
    expect(change).toHaveTextContent('Down 16 bpm since 20:00')
    expect(change).toHaveAttribute('data-direction', 'down')
  })

  it('gives the lowest and highest value and the reference range', () => {
    render(<VitalsChartCompact kind="heartRate" points={heartRate} timeZone="UTC" />)
    const min = screen.getByText('Min', { selector: 'dt' }).nextElementSibling
    const max = screen.getByText('Max', { selector: 'dt' }).nextElementSibling
    expect(min).toHaveTextContent('72 bpm')
    expect(max).toHaveTextContent('136 bpm')
    expect(screen.getByText('Ref', { selector: 'dt' }).nextElementSibling).toHaveTextContent(
      '60–100',
    )
  })

  it('describes the readings in a caption and hides the sparkline from screen readers', () => {
    const { container } = render(
      <VitalsChartCompact kind="heartRate" points={heartRate} timeZone="UTC" />,
    )
    expect(tile()).toHaveAccessibleDescription(
      'Heart rate, 5 readings from 12 Dec 2026, 08:00 to 12 Dec 2026, 22:00. Latest 120 bpm, High. Down 16 bpm since 20:00. Lowest 72 bpm, highest 136 bpm. Reference 60–100 bpm.',
    )
    const spark = container.querySelector('[data-slot="vitals-spark"]')
    expect(spark).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('.recharts-reference-area')).toBeInTheDocument()
    // Only flagged readings get a dot on the sparkline.
    const dots = container.querySelectorAll('circle[data-slot="vitals-point"]')
    expect([...dots].map((d) => d.getAttribute('data-status'))).toEqual([
      'abnormal',
      'critical',
      'abnormal',
    ])
  })

  it('lists every reading in an sr-only table, shown with showTable', () => {
    const { rerender } = render(
      <VitalsChartCompact kind="heartRate" points={heartRate} timeZone="UTC" />,
    )
    const table = screen.getByRole('table', { name: 'Heart rate readings' })
    expect(within(table).getAllByRole('row')).toHaveLength(6)
    expect(within(table).getByText('Critical high')).toHaveClass('text-medkit-critical')
    expect(table.closest('[data-slot="vitals-table-wrap"]')).toHaveClass('sr-only')
    rerender(<VitalsChartCompact kind="heartRate" points={heartRate} showTable />)
    expect(screen.getByRole('table').closest('[data-slot="vitals-table-wrap"]')).not.toHaveClass(
      'sr-only',
    )
  })

  it('takes a custom vital with its own label, unit, range and digits', () => {
    render(
      <VitalsChartCompact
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
    const figure = tile('Lactate')
    expect(figure).toHaveAttribute('data-status', 'critical')
    expect(within(figure).getByText('4.6', { selector: latestValue })).toBeInTheDocument()
    expect(figure.querySelector('[data-slot="vitals-change"]')).toHaveTextContent(
      'Up 3.4 mmol/L since 08:00',
    )
  })

  it('leaves out the change with a single reading and says so with none', () => {
    const { rerender } = render(
      <VitalsChartCompact kind="spo2" points={[{ at: '2026-12-12T08:00:00Z', value: 97 }]} />,
    )
    expect(tile('SpO₂').querySelector('[data-slot="vitals-change"]')).toBeNull()
    rerender(<VitalsChartCompact kind="spo2" points={[]} />)
    expect(tile('SpO₂')).toHaveTextContent('No readings')
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    rerender(<VitalsChartCompact kind="spo2" points={[]} loading />)
    expect(screen.getByRole('figure', { name: 'Loading SpO₂' })).toHaveAttribute(
      'aria-busy',
      'true',
    )
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <VitalsChartCompact
        kind="heartRate"
        points={heartRate}
        title="HR, 24 h"
        actions={<button type="button">Expand</button>}
        className="mt-4"
        id="hr"
      />,
    )
    const figure = tile('HR, 24 h')
    expect(figure).toHaveClass('mt-4')
    expect(figure).toHaveAttribute('id', 'hr')
    expect(screen.getByRole('button', { name: 'Expand' })).toBeInTheDocument()
  })

  it.each(variants)('renders the same tile in the %s look', (variant) => {
    render(
      <VitalsChartCompact
        kind="heartRate"
        points={heartRate}
        timeZone="UTC"
        variant={variant}
        dense
      />,
    )
    const figure = tile()
    expect(figure).toHaveAttribute('data-variant', variant)
    expect(figure).toHaveAttribute('data-dense', 'true')
    expect(within(figure).getByText('120', { selector: latestValue })).toBeInTheDocument()
    expect(figure.querySelector('[data-slot="vitals-change"]')).toHaveTextContent('Down 16 bpm')
    expect(screen.getByRole('table')).toBeInTheDocument()
  })

  it('exports the change helper and the variant classes', () => {
    const points = assessPoints(heartRate.slice(0, 2), { low: 60, high: 100 })
    expect(vitalChange(points)).toMatchObject({ direction: 'up', delta: 16 })
    expect(vitalChange(points.slice(0, 1))).toBeNull()
    expect(vitalsChartCompactVariants({ variant: 'plain' })).not.toContain('ring-1')
  })
})
