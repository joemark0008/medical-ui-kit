import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { GrowthMeasurement, GrowthReference } from '@/lib/medkit'
import {
  GrowthChart,
  ageDomain,
  describePercentile,
  formatGrowthValue,
  growthChartVariants,
  ordinal,
  percentilePosition,
  shortPercentile,
} from './growth-chart'

// Recharts measures its container, and jsdom lays nothing out: give every box a real size.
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

// Illustrative straight-line curves, never a clinical reference.
function straight(percentile: number, start: number, slope: number) {
  return {
    percentile,
    points: [0, 6, 12, 24].map((ageMonths) => ({ ageMonths, value: start + slope * ageMonths })),
  }
}

const weight: GrowthReference = {
  measure: 'weight',
  sex: 'female',
  source: 'Illustrative demo curves (not a clinical reference)',
  curves: [straight(3, 2.5, 0.4), straight(50, 3.5, 0.5), straight(97, 4.5, 0.6)],
  ageRange: [0, 24],
}

const length: GrowthReference = {
  measure: 'length',
  sex: 'female',
  source: 'Illustrative demo curves (not a clinical reference)',
  curves: [straight(3, 46, 1.6), straight(50, 50, 1.8), straight(97, 54, 2)],
}

// at 9 months P50 = 8.0, P97 = 9.9: 8.2 is about the 55th percentile
const readings: GrowthMeasurement[] = [
  { ageMonths: 0, value: 3.4, takenAt: '2026-03-01' },
  { ageMonths: 3, value: 5.1, takenAt: '2026-06-01' },
  { ageMonths: 6, value: 6.9, takenAt: '2026-09-01', note: 'Well visit' },
  { ageMonths: 9, value: 8.2, takenAt: '2026-12-01' },
]

describe('GrowthChart', () => {
  it('is a section named "<measure> for age" with the latest reading in words', () => {
    render(<GrowthChart measurements={readings} reference={weight} />)
    const section = screen.getByRole('region', { name: 'Weight for age' })
    expect(section).toHaveAttribute('data-slot', 'growth-chart')
    expect(section).toHaveAttribute('data-measure', 'weight')
    expect(section).toHaveAccessibleDescription(
      'Weight, 4 measurements from 0 w to 9 m. Latest: 8.2 kg at 9 m, about the 55th percentile of Illustrative demo curves (not a clinical reference) (girls).',
    )
    expect(
      within(section).getByText(
        'Latest: 8.2 kg at 9 m, about the 55th percentile of Illustrative demo curves (not a clinical reference) (girls).',
      ),
    ).toBeInTheDocument()
    expect(within(section).getByText(/^Reference: Illustrative demo curves/)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Weight, 4 measurements/ })).toBeInTheDocument()
  })

  it('draws one line per curve, the readings with dots and the curve names at the end', () => {
    const { container } = render(<GrowthChart measurements={readings} reference={weight} />)
    expect(container.querySelectorAll('.recharts-line')).toHaveLength(4)
    expect(container.querySelectorAll('.recharts-line-dot')).toHaveLength(4)
    expect(container).toHaveTextContent('P3')
    expect(container).toHaveTextContent('P50')
    expect(container).toHaveTextContent('P97')
  })

  it('lists every reading with age, value, estimated percentile and date in a table', () => {
    render(<GrowthChart measurements={readings} reference={weight} />)
    const table = screen.getByRole('table', { name: 'Weight measurements' })
    expect(within(table).getByRole('columnheader', { name: 'Weight (kg)' })).toBeInTheDocument()
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(4)
    expect(rows[0]).toHaveTextContent('0 w3.4~45th')
    expect(rows[0]).toHaveTextContent('1 Mar 2026')
    expect(rows[2]).toHaveTextContent('Well visit')
    expect(rows[3]).toHaveTextContent('9 m8.2~55th')
    expect(rows[3]).toHaveTextContent('about the 55th percentile')
    expect(rows[3]).toHaveAttribute('data-position', 'about')
  })

  it('says below or above the outer curves and outside the reference ages', () => {
    render(
      <GrowthChart
        measurements={[
          { ageMonths: 6, value: 4 },
          { ageMonths: 12, value: 12.5 },
          { ageMonths: 30, value: 13 },
        ]}
        reference={weight}
      />,
    )
    const rows = within(screen.getByRole('table')).getAllByRole('row').slice(1)
    expect(rows[0]).toHaveTextContent('<3rd')
    expect(rows[0]).toHaveTextContent('below the 3rd percentile')
    expect(rows[1]).toHaveTextContent('>97th')
    expect(rows[2]).toHaveTextContent('—')
    expect(rows[2]).toHaveTextContent('outside the reference')
    expect(
      screen.getByText(/^Latest: 13 kg at 2 y 6 m, outside the reference of/),
    ).toBeInTheDocument()
  })

  it('switches the measure with the toggle when several references are given', async () => {
    const user = userEvent.setup()
    render(
      <GrowthChart
        measurements={{
          weight: readings,
          length: [
            { ageMonths: 6, value: 63 },
            { ageMonths: 9, value: 66 },
          ],
        }}
        references={[length, weight]}
        measure="weight"
      />,
    )
    expect(screen.getByRole('region', { name: 'Weight for age' })).toBeInTheDocument()
    const group = screen.getByRole('radiogroup', { name: 'Measure' })
    expect(within(group).getByRole('radio', { name: 'Weight' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    await user.click(within(group).getByRole('radio', { name: 'Length / height' }))
    const section = screen.getByRole('region', { name: 'Length / height for age' })
    expect(section).toHaveAttribute('data-measure', 'length')
    expect(
      within(section).getByText(/^Latest: 66 cm at 9 m, about the \d+th percentile/),
    ).toBeInTheDocument()
    expect(within(section).getAllByRole('row')).toHaveLength(3)
  })

  it('hides the toggle with one reference and takes a custom title and height', () => {
    render(
      <GrowthChart
        measurements={readings}
        reference={weight}
        title="Growth"
        height={240}
        data-testid="gc"
      />,
    )
    expect(screen.queryByRole('radiogroup', { name: 'Measure' })).not.toBeInTheDocument()
    const section = screen.getByRole('region', { name: 'Growth' })
    expect(section).toHaveAttribute('data-testid', 'gc')
    expect(section.style.getPropertyValue('--growth-chart-height')).toBe('240px')
  })

  it('selects a reading from the table by click or keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<GrowthChart measurements={readings} reference={weight} onSelect={onSelect} />)
    const rows = within(screen.getByRole('table')).getAllByRole('row').slice(1)
    await user.click(rows[1]!)
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ ageMonths: 3, value: 5.1 }))
    rows[3]!.focus()
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ ageMonths: 9 }))
  })

  it('shows the empty message and a busy skeleton', () => {
    const { rerender } = render(<GrowthChart measurements={[]} reference={weight} />)
    const section = screen.getByRole('region', { name: 'Weight for age' })
    expect(within(section).getByText('No measurements yet')).toBeInTheDocument()
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    expect(section).toHaveAccessibleDescription('Weight: no measurements yet.')
    rerender(<GrowthChart measurements={readings} reference={weight} loading />)
    expect(screen.getByLabelText('Loading Weight for age')).toHaveAttribute('aria-busy', 'true')
  })

  it.each(variants)('renders the %s variant with the same words and table', (variant) => {
    render(<GrowthChart measurements={readings} reference={weight} variant={variant} />)
    const section = screen.getByRole('region', { name: 'Weight for age' })
    expect(section).toHaveAttribute('data-variant', variant)
    expect(within(section).getAllByRole('row')).toHaveLength(5)
    expect(growthChartVariants({ variant })).toContain(variant === 'plain' ? 'flex' : 'ring-1')
  })

  it('keeps the table for screen readers only when dense, unless asked for', () => {
    const { rerender } = render(<GrowthChart measurements={readings} reference={weight} dense />)
    const section = screen.getByRole('region', { name: 'Weight for age' })
    expect(section).toHaveAttribute('data-dense', 'true')
    expect(section.querySelector('[data-slot="growth-table-wrap"]')).toHaveClass('sr-only')
    rerender(<GrowthChart measurements={readings} reference={weight} dense showPercentileTable />)
    expect(section.querySelector('[data-slot="growth-table-wrap"]')).not.toHaveClass('sr-only')
  })

  it('describes percentiles and ages in words', () => {
    expect(ordinal(1)).toBe('1st')
    expect(ordinal(2)).toBe('2nd')
    expect(ordinal(3)).toBe('3rd')
    expect(ordinal(11)).toBe('11th')
    expect(ordinal(13)).toBe('13th')
    expect(ordinal(50)).toBe('50th')
    expect(ordinal(97)).toBe('97th')
    expect(percentilePosition(weight, 9, 8.2)).toEqual({ kind: 'about', percentile: 55 })
    expect(describePercentile({ kind: 'above', percentile: 97 })).toBe('above the 97th percentile')
    expect(shortPercentile({ kind: 'outside' })).toBe('—')
    expect(formatGrowthValue(8, 'kg')).toBe('8 kg')
    expect(formatGrowthValue(8.25, 'kg')).toBe('8.3 kg')
    expect(ageDomain(weight, readings)).toEqual([0, 24])
    expect(ageDomain(length, readings)).toEqual([0, 24])
    expect(ageDomain(length, readings, [0, 12])).toEqual([0, 12])
    expect(ageDomain({ curves: [] }, [])).toEqual([0, 24])
  })
})
