import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { GrowthMeasurement, GrowthReference } from '@/lib/medkit'
import {
  GrowthChartCompact,
  describeChange,
  growthChartCompactVariants,
  percentileWords,
  type GrowthChartCompactVariant,
} from './growth-chart-compact'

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

// Illustrative straight-line curves, never a clinical reference.
function straight(percentile: number, start: number, slope: number) {
  return {
    percentile,
    points: [0, 6, 12, 24].map((ageMonths) => ({ ageMonths, value: start + slope * ageMonths })),
  }
}

const source = 'Illustrative demo curves (not a clinical reference)'
const weight: GrowthReference = {
  measure: 'weight',
  sex: 'female',
  source,
  curves: [straight(3, 2.5, 0.4), straight(50, 3.5, 0.5), straight(97, 4.5, 0.6)],
  ageRange: [0, 24],
}
const length: GrowthReference = {
  measure: 'length',
  sex: 'female',
  source,
  curves: [straight(3, 46, 1.6), straight(50, 50, 1.8), straight(97, 54, 2)],
}

// Fictional child. At 9 months P50 = 8.0, P97 = 9.9: 8.2 is about the 55th percentile.
const readings: GrowthMeasurement[] = [
  { ageMonths: 0, value: 3.4, takenAt: '2026-03-01' },
  { ageMonths: 3, value: 5.1, takenAt: '2026-06-01' },
  { ageMonths: 6, value: 6.9, takenAt: '2026-09-01', note: 'Well visit' },
  { ageMonths: 9, value: 8.2, takenAt: '2026-12-01' },
]
const both = {
  weight: readings,
  length: [
    { ageMonths: 6, value: 63 },
    { ageMonths: 9, value: 65 },
  ],
}

describe('GrowthChartCompact', () => {
  it('is a section with one tile per measure: latest value, percentile in words and change', () => {
    render(<GrowthChartCompact measurements={readings} reference={weight} />)
    const section = screen.getByRole('region', { name: 'Growth summary' })
    expect(section).toHaveAttribute('data-slot', 'growth-chart-compact')
    const tiles = within(section).getAllByRole('listitem')
    expect(tiles).toHaveLength(1)
    const tile = tiles[0]!
    expect(within(tile).getByRole('heading', { name: 'Weight' })).toBeInTheDocument()
    expect(within(tile).getByText('8.2 kg')).toBeInTheDocument()
    expect(within(tile).getByText('at 9 m')).toBeInTheDocument()
    expect(within(tile).getByText('55th percentile')).toBeInTheDocument()
    expect(
      within(tile).getByText(/^\+1\.3 kg since 6 m \(was \d+(st|nd|rd|th) percentile\)$/),
    ).toBeInTheDocument()
    expect(within(section).getByText(`Reference: ${source} (girls)`)).toBeInTheDocument()
  })

  it('draws a percentile sparkline named in words', () => {
    const { container } = render(<GrowthChartCompact measurements={readings} reference={weight} />)
    const spark = screen.getByRole('img', { name: /^Percentile over time: \d+th, .*, 55th$/ })
    expect(spark).toHaveAttribute('data-slot', 'growth-sparkline')
    expect(container.querySelectorAll('.recharts-line')).toHaveLength(1)
  })

  it('lists every reading of every measure in a screen-reader table', () => {
    render(<GrowthChartCompact measurements={both} references={[weight, length]} />)
    const table = screen.getByRole('table', { name: 'Growth summary: measurements' })
    expect(table.closest('[data-slot="growth-table-wrap"]')).toHaveClass('sr-only')
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(6)
    expect(rows[3]).toHaveTextContent('Weight9 m8.2 kgabout the 55th percentile1 Dec 2026')
    expect(rows[2]).toHaveTextContent('Well visit')
    expect(rows[4]).toHaveTextContent('Length / height6 m63 cm')
  })

  it('shows the table on request', () => {
    render(<GrowthChartCompact measurements={readings} reference={weight} showPercentileTable />)
    expect(screen.getByRole('table').closest('[data-slot="growth-table-wrap"]')).not.toHaveClass(
      'sr-only',
    )
  })

  it('puts the chosen measure first and keeps a tile for a measure without readings', () => {
    render(
      <GrowthChartCompact
        measurements={{ weight: readings }}
        references={[weight, length]}
        measure="length"
      />,
    )
    const tiles = screen.getAllByRole('listitem')
    expect(within(tiles[0]!).getByRole('heading')).toHaveTextContent('Length / height')
    expect(tiles[0]).toHaveTextContent('No measurements yet')
    expect(within(tiles[1]!).getByRole('heading')).toHaveTextContent('Weight')
  })

  it('says below, above and outside in words and first measurement without a previous one', () => {
    render(<GrowthChartCompact measurements={[{ ageMonths: 6, value: 4 }]} reference={weight} />)
    expect(screen.getByText('Below 3rd percentile')).toHaveClass('text-medkit-abnormal')
    expect(screen.getByText('First measurement')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(percentileWords({ kind: 'above', percentile: 97 })).toBe('Above 97th percentile')
    expect(percentileWords({ kind: 'outside' })).toBe('Outside the reference')
    expect(
      describeChange(
        { ageMonths: 12, value: 9, position: { kind: 'about', percentile: 40 } },
        { ageMonths: 9, value: 9.5, position: { kind: 'about', percentile: 60 } },
        'kg',
      ),
    ).toBe('−0.5 kg since 9 m (was 60th percentile)')
  })

  it('shows empty and loading states', () => {
    const { rerender } = render(<GrowthChartCompact measurements={[]} reference={weight} />)
    expect(screen.getByText('No measurements yet')).toBeInTheDocument()
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    rerender(<GrowthChartCompact measurements={[]} reference={weight} loading />)
    expect(screen.getByRole('region', { name: 'Loading Growth summary' })).toHaveAttribute(
      'aria-busy',
      'true',
    )
  })

  it('calls onSelect with the latest reading of a tile', async () => {
    const user = userEvent.setup({ delay: null })
    const onSelect = vi.fn()
    render(
      <GrowthChartCompact measurements={both} references={[weight, length]} onSelect={onSelect} />,
    )
    await user.click(screen.getByRole('button', { name: 'View weight' }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ ageMonths: 9, value: 8.2 }))
    screen.getByRole('button', { name: 'View length / height' }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ ageMonths: 9, value: 65 }))
  }, 15_000)

  it('forwards props, merges className and takes a title and actions', () => {
    render(
      <GrowthChartCompact
        measurements={readings}
        reference={weight}
        title="Ana's growth"
        actions={<button type="button">Plot</button>}
        id="growth"
        className="custom"
      />,
    )
    const section = screen.getByRole('region', { name: "Ana's growth" })
    expect(section).toHaveAttribute('id', 'growth')
    expect(section).toHaveClass('custom')
    expect(screen.getByRole('button', { name: 'Plot' })).toBeInTheDocument()
  })

  it.each<GrowthChartCompactVariant>(['default', 'plain', 'outline'])(
    'shows the same tiles in the %s look',
    (variant) => {
      render(
        <GrowthChartCompact measurements={readings} reference={weight} variant={variant} dense />,
      )
      const section = screen.getByRole('region', { name: 'Growth summary' })
      expect(section).toHaveAttribute('data-variant', variant)
      expect(section).toHaveAttribute('data-dense', 'true')
      const tile = screen.getByRole('listitem')
      expect(within(tile).getByText('8.2 kg')).toBeInTheDocument()
      expect(within(tile).getByText('55th percentile')).toBeInTheDocument()
      expect(growthChartCompactVariants({ variant })).toContain('@container/growth')
    },
  )
})
