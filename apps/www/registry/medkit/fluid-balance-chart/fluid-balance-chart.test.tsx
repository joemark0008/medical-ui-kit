import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FluidEntry } from '@/lib/medkit'
import { FluidBalanceChart, bucketFluids, fluidBalanceChartVariants } from './fluid-balance-chart'

// Recharts measures its container and its legend, and jsdom lays nothing out: give the plot a
// real size and the legend one line, so the bars have room.
beforeAll(() => {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    const height = this.classList.contains('recharts-legend-wrapper') ? 20 : 240
    return {
      width: 480,
      height,
      top: 0,
      left: 0,
      right: 480,
      bottom: height,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    }
  })
})

const variants = ['default', 'plain', 'striped'] as const

// Fictional chart, read in UTC.
const entries: FluidEntry[] = [
  { id: 'f1', at: '2026-12-12T07:30:00Z', kind: 'oral', volumeMl: 200 },
  { id: 'f2', at: '2026-12-12T07:45:00Z', kind: 'iv', label: '0.9% NaCl', volumeMl: 500 },
  { id: 'f3', at: '2026-12-12T09:10:00Z', kind: 'urine', volumeMl: 300 },
  { id: 'f4', at: '2026-12-12T20:00:00Z', kind: 'urine', volumeMl: 450 },
  { id: 'f5', at: '2026-12-13T09:00:00Z', kind: 'oral', volumeMl: 999 },
]

const period = { periodStart: '2026-12-12T07:00:00Z', periodEnd: '2026-12-13T07:00:00Z' }

function region() {
  return screen.getByRole('region', { name: 'Fluid balance' })
}

function fact(term: string) {
  return screen.getByText(term, { selector: 'dt' }).nextElementSibling as HTMLElement
}

describe('bucketFluids', () => {
  it('buckets by hour, empty hours included, with a running balance', () => {
    const buckets = bucketFluids(entries.slice(0, 3), { timeZone: 'UTC' })
    expect(buckets.map((b) => [b.tick, b.intakeMl, b.outputMl, b.runningMl])).toEqual([
      ['07:00', 700, 0, 700],
      ['08:00', 0, 0, 700],
      ['09:00', 0, 300, 400],
    ])
    expect(buckets[2]!.outputBar).toBe(-300)
    expect(buckets[0]!.label).toBe('12 Dec 2026, 07:00–08:00')
  })

  it('spans the whole period by hour and buckets by shift when asked', () => {
    expect(bucketFluids(entries, { ...period, timeZone: 'UTC' })).toHaveLength(24)
    const shifts = bucketFluids(entries, { ...period, groupBy: 'shift', timeZone: 'UTC' })
    expect(shifts.map((b) => [b.tick, b.netMl, b.runningMl])).toEqual([
      ['Day 07:00–19:00', 400, 400],
      ['Night 19:00–07:00', -450, -50],
    ])
  })
})

describe('FluidBalanceChart', () => {
  it('shows the totals and the balance in words above the plot', () => {
    render(<FluidBalanceChart entries={entries} {...period} timeZone="UTC" />)
    expect(region()).toHaveAttribute('data-balance', 'negative')
    expect(fact('Intake total')).toHaveTextContent('700 mL')
    expect(fact('Output total')).toHaveTextContent('750 mL')
    expect(fact('Balance')).toHaveTextContent('−50 mL')
    expect(fact('Balance')).toHaveTextContent('negative')
    expect(screen.getByText('12 Dec 2026, 07:00 – 13 Dec 2026, 07:00')).toBeInTheDocument()
  })

  it('describes the plot in words and draws intake and output bars', () => {
    const { container } = render(
      <FluidBalanceChart entries={entries} {...period} groupBy="shift" timeZone="UTC" />,
    )
    expect(screen.getByRole('img')).toHaveAccessibleName(
      'Fluid balance by shift, 12 Dec 2026, 07:00 – 13 Dec 2026, 07:00. Intake total 700 mL, output total 750 mL. Balance −50 mL, negative.',
    )
    // Day: intake and output bars; night: output only (no zero-height intake bar).
    expect(container.querySelectorAll('.recharts-bar-rectangle')).toHaveLength(3)
    expect(container.querySelectorAll('.recharts-bar-rectangle').length).toBeGreaterThan(0)
    expect(container.querySelector('.recharts-line')).not.toBeNull()
  })

  it('has a data table with one row per bucket for screen readers', () => {
    render(<FluidBalanceChart entries={entries} {...period} groupBy="shift" timeZone="UTC" />)
    const table = screen.getByRole('table', { name: /Fluid balance by shift/ })
    expect(table).toHaveClass('sr-only')
    const day = within(table).getByRole('row', { name: /Day 07:00–19:00/ })
    expect(day).toHaveTextContent('700 mL300 mL+400 mL+400 mL, positive')
    const night = within(table).getByRole('row', { name: /Night 19:00–07:00/ })
    expect(night).toHaveTextContent('−50 mL, negative')
  })

  it('lists totals by kind unless turned off', () => {
    const { rerender } = render(<FluidBalanceChart entries={entries} {...period} />)
    const byKind = screen.getByRole('table', { name: 'By kind' })
    expect(within(byKind).getByRole('row', { name: /Urine/ })).toHaveTextContent('Output2750 mL')
    rerender(<FluidBalanceChart entries={entries} {...period} showTotalsByKind={false} />)
    expect(screen.queryByRole('table', { name: 'By kind' })).not.toBeInTheDocument()
  })

  it('says when nothing is recorded and shows placeholders while loading', () => {
    const { rerender } = render(<FluidBalanceChart entries={[]} />)
    expect(screen.getByText('No intake or output recorded')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    rerender(<FluidBalanceChart entries={entries} loading />)
    expect(screen.getByRole('region', { name: 'Loading Fluid balance' })).toHaveAttribute(
      'aria-busy',
      'true',
    )
  })

  it('adds an entry through the shared form', async () => {
    const user = userEvent.setup({ delay: null })
    const onAdd = vi.fn()
    render(
      <FluidBalanceChart entries={entries} onAdd={onAdd} now={new Date('2026-12-12T10:00:00Z')} />,
    )
    const form = screen.getByRole('form', { name: 'Add entry' })
    await user.type(within(form).getByLabelText('Volume (mL)'), '150')
    await user.click(within(form).getByRole('button', { name: 'Add' }))
    expect(onAdd).toHaveBeenCalledWith(expect.objectContaining({ kind: 'oral', volumeMl: 150 }))
  }, 15000)

  it.each(variants)('renders the same content in the %s look', (variant) => {
    render(
      <FluidBalanceChart
        entries={entries}
        {...period}
        timeZone="UTC"
        variant={variant}
        dense
        className="extra"
      />,
    )
    const root = region()
    expect(root).toHaveAttribute('data-slot', 'fluid-balance-chart')
    expect(root).toHaveAttribute('data-variant', variant)
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('extra')
    expect(fact('Balance')).toHaveTextContent('−50 mLnegative')
    expect(screen.getByRole('img')).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(fluidBalanceChartVariants({ variant: 'plain' })).not.toContain('border')
    expect(fluidBalanceChartVariants()).toContain('bg-card')
  })
})
