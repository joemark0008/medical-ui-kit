import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Stat } from '@/lib/medkit'
import { StatCard, statCardVariants } from './stat-card'

// Fictional ward figures.
const beds: Stat = {
  id: 'beds',
  label: 'Beds free',
  value: 4,
  delta: -2,
  deltaLabel: 'since 08:00',
  tone: 'abnormal',
  hint: 'Of 28',
}
const wait: Stat = {
  label: 'Mean wait',
  value: '42 min',
  delta: 6,
  deltaLabel: 'vs last week',
  tone: 'critical',
  trend: 'up',
}
const results: Stat = { label: 'Results pending', value: 1280, unit: 'tests', delta: 0 }

describe('StatCard', () => {
  it('renders label, value, unit, delta, trend word and hint', () => {
    render(<StatCard stat={beds} />)
    const tile = screen.getByRole('region', { name: 'Beds free' })
    expect(within(tile).getByText('Beds free')).toBeInTheDocument()
    expect(within(tile).getByText('4')).toBeInTheDocument()
    expect(within(tile).getByText('−2')).toBeInTheDocument()
    expect(within(tile).getByText('down,')).toBeInTheDocument()
    expect(within(tile).getByText('since 08:00')).toBeInTheDocument()
    expect(within(tile).getByText('Of 28')).toBeInTheDocument()
    expect(tile).toHaveAttribute('data-tone', 'abnormal')
  })

  it('formats numbers with separators, shows the unit, and reads a zero delta as no change', () => {
    render(<StatCard stat={results} />)
    const tile = screen.getByRole('region', { name: 'Results pending' })
    expect(within(tile).getByText('1,280')).toBeInTheDocument()
    expect(within(tile).getByText('tests')).toBeInTheDocument()
    expect(within(tile).getByText('0 tests')).toBeInTheDocument()
    expect(within(tile).getByText('no change,')).toBeInTheDocument()
    expect(within(tile).queryByText(/Normal|Attention|Critical/)).not.toBeInTheDocument()
  })

  it('shows the tone in words and honours an explicit trend', () => {
    render(<StatCard stat={wait} />)
    const tile = screen.getByRole('region', { name: 'Mean wait' })
    expect(within(tile).getByText('Critical')).toBeInTheDocument()
    expect(within(tile).getByText('42 min')).toBeInTheDocument()
    expect(within(tile).getByText('+6')).toBeInTheDocument()
    expect(within(tile).getByText('up,')).toBeInTheDocument()
  })

  it('names every tone', () => {
    for (const [tone, word] of [
      ['normal', 'Normal'],
      ['abnormal', 'Attention'],
      ['critical', 'Critical'],
    ] as const) {
      const { unmount } = render(<StatCard stat={{ ...results, tone }} />)
      expect(screen.getByText(word)).toBeInTheDocument()
      unmount()
    }
  })

  it('draws a meter against capacity, with the capacity in words', () => {
    render(<StatCard stat={{ label: 'Patients on the ward', value: 24, unit: 'beds', max: 28 }} />)
    const meter = screen.getByRole('meter', { name: 'Patients on the ward' })
    expect(meter).toHaveAttribute('aria-valuenow', '24')
    expect(meter).toHaveAttribute('aria-valuemax', '28')
    expect(meter).toHaveAttribute('aria-valuetext', '24 of 28 beds')
    expect(screen.getByText('of 28 beds')).toBeInTheDocument()
  })

  it('marks the target on the meter in words and in the tone colour', () => {
    render(
      <StatCard
        stat={{ label: 'Mean ED wait', value: 42, unit: 'min', target: 30, tone: 'critical' }}
      />,
    )
    const meter = screen.getByRole('meter', { name: 'Mean ED wait' })
    expect(meter).toHaveAttribute('aria-valuetext', '42 min; target 30 min')
    expect(screen.getByText('Target 30 min')).toBeInTheDocument()
    expect(meter.firstElementChild).toHaveClass('bg-medkit-critical')
    expect(screen.getByRole('region', { name: 'Mean ED wait' }).className).toContain(
      'inset_0_2px_0_var(--color-medkit-critical)',
    )
  })

  it('draws no meter for a text value or without capacity and target', () => {
    render(
      <>
        <StatCard stat={wait} />
        <StatCard stat={{ ...results, target: 2000 }} />
        <StatCard stat={{ ...results, label: 'Other' }} />
      </>,
    )
    expect(screen.getAllByRole('meter')).toHaveLength(1)
  })

  it('is a button with onSelect, operable by keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<StatCard stat={beds} onSelect={onSelect} />)
    const tile = screen.getByRole('button', { name: 'Beds free' })
    await user.click(tile)
    tile.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    expect(onSelect).toHaveBeenLastCalledWith(beds)
  })

  it('shows placeholders while loading and is not interactive', () => {
    render(<StatCard stat={beds} loading onSelect={vi.fn()} />)
    const tile = screen.getByRole('region', { name: 'Beds free' })
    expect(tile).toHaveAttribute('aria-busy', 'true')
    expect(within(tile).queryByText('4')).not.toBeInTheDocument()
    expect(tile.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(0)
  })

  it('exposes the look and keeps the content in every variant', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = render(<StatCard stat={beds} variant={variant} dense />)
      const tile = screen.getByRole('region', { name: 'Beds free' })
      expect(tile).toHaveAttribute('data-variant', variant)
      expect(tile).toHaveAttribute('data-dense', 'true')
      expect(within(tile).getByText('4')).toBeInTheDocument()
      expect(within(tile).getByText('Attention')).toBeInTheDocument()
      unmount()
    }
    expect(statCardVariants({ variant: 'plain' })).toContain('ring-0')
  })
})
