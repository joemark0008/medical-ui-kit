import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Stat } from '@/lib/medkit'
import { StatCardStrip, statCardStripVariants } from './stat-card-strip'

// Fictional ward figures.
const stats: Stat[] = [
  {
    id: 'census',
    label: 'Patients on the ward',
    value: 24,
    unit: 'beds',
    max: 28,
    delta: 2,
    deltaLabel: 'since 08:00',
  },
  { id: 'free', label: 'Beds free', value: 4, delta: -2, tone: 'abnormal', hint: 'Two due out' },
  {
    id: 'wait',
    label: 'Mean ED wait',
    value: 42,
    unit: 'min',
    target: 30,
    delta: 6,
    deltaLabel: 'vs last week',
    tone: 'critical',
  },
  { id: 'results', label: 'Results pending', value: 1280, delta: 0, tone: 'normal' },
]

function cell(label: string) {
  return screen.getByText(label).closest('li') as HTMLElement
}

describe('StatCardStrip', () => {
  it('renders one list item per stat in order with figure, tone word, change and meter', () => {
    render(<StatCardStrip stats={stats} title="Ward 4B" />)
    const list = screen.getByRole('list', { name: 'Key figures' })
    const items = within(list).getAllByRole('listitem')
    expect(items).toHaveLength(4)
    expect(items.map((li) => li.querySelector('p, button')?.textContent)).toEqual([
      'Patients on the ward',
      'Beds free',
      'Mean ED wait',
      'Results pending',
    ])
    expect(screen.getByText('Ward 4B')).toBeInTheDocument()
    expect(within(cell('Patients on the ward')).getByText('24')).toBeInTheDocument()
    expect(within(cell('Patients on the ward')).getByText('+2 beds')).toBeInTheDocument()
    expect(
      within(cell('Patients on the ward')).getByRole('meter', { name: 'Patients on the ward' }),
    ).toHaveAttribute('aria-valuetext', '24 of 28 beds')
    expect(within(cell('Beds free')).getByText('Attention')).toBeInTheDocument()
    expect(within(cell('Beds free')).getByText('Two due out')).toBeInTheDocument()
    expect(within(cell('Mean ED wait')).getByText('Critical')).toBeInTheDocument()
    expect(within(cell('Mean ED wait')).getByText('Target 30 min')).toBeInTheDocument()
    expect(cell('Mean ED wait')).toHaveAttribute('data-tone', 'critical')
    expect(within(cell('Results pending')).getByText('1,280')).toBeInTheDocument()
    expect(within(cell('Results pending')).getByText('no change,')).toBeInTheDocument()
  })

  it('selects a cell through its label button and marks the selected one', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<StatCardStrip stats={stats} onSelect={onSelect} selectedId="wait" />)
    await user.click(screen.getByRole('button', { name: 'Beds free' }))
    expect(onSelect).toHaveBeenCalledWith(stats[1])
    await user.tab()
    expect(screen.getByRole('button', { name: 'Mean ED wait' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(stats[2])
    expect(cell('Mean ED wait')).toHaveAttribute('aria-current', 'true')
    expect(cell('Beds free')).not.toHaveAttribute('aria-current')
  })

  it('has no buttons without onSelect', () => {
    render(<StatCardStrip stats={stats} label="Ward figures" />)
    expect(screen.getByRole('list', { name: 'Ward figures' })).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows placeholder cells while loading and an empty message', () => {
    const { rerender, container } = render(<StatCardStrip stats={[]} loading loadingStats={3} />)
    expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true')
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    rerender(<StatCardStrip stats={[]} emptyMessage="Nothing yet" />)
    expect(screen.getByText('Nothing yet')).toBeInTheDocument()
  })

  it.each([
    ['default', false],
    ['plain', false],
    ['default', true],
    ['plain', true],
  ] as const)('variant %s dense %s keeps the same cells and words', (variant, dense) => {
    render(<StatCardStrip stats={stats} variant={variant} dense={dense} aria-label="s" />)
    const root = screen.getByLabelText('s')
    expect(root).toHaveAttribute('data-variant', variant)
    if (dense) expect(root).toHaveAttribute('data-dense', 'true')
    else expect(root).not.toHaveAttribute('data-dense')
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    expect(screen.getByText('Critical')).toBeInTheDocument()
    expect(screen.getAllByRole('meter')).toHaveLength(2)
    expect(screen.getByText('Two due out')).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(statCardStripVariants({ variant: 'plain' })).toContain('ring-0')
  })
})
