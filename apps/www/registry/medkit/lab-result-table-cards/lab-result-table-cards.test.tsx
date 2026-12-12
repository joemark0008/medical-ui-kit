import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { LabResult } from '@/lib/medkit'
import {
  LabResultTableCards,
  labResultTableCardsVariants,
  rangeBarGeometry,
  ungroupedPanelCardsLabel,
} from './lab-result-table-cards'

const collected = '2026-12-12T08:30:00Z'

// Fictional results: the same records the table design's tests use.
const results: LabResult[] = [
  {
    id: 'r1',
    test: 'Haemoglobin',
    code: 'HGB',
    value: 13.2,
    unit: 'g/dL',
    range: { low: 12, high: 16 },
    flag: 'normal',
    previous: 12.4,
    collectedAt: collected,
    resultedAt: '2026-12-12T10:15:00Z',
    panel: 'Complete blood count',
    specimen: 'Whole blood',
    lab: 'Central lab',
  },
  {
    id: 'r2',
    test: 'White cell count',
    code: 'WBC',
    value: 14.8,
    unit: '10⁹/L',
    range: { low: 4, high: 10 },
    flag: 'high',
    collectedAt: collected,
    panel: 'Complete blood count',
  },
  {
    id: 'r3',
    test: 'Platelets',
    value: 95,
    unit: '10⁹/L',
    range: { low: 150, high: 400 },
    flag: 'low',
    status: 'preliminary',
    note: 'Clumping noted; repeat requested',
    collectedAt: collected,
    panel: 'Complete blood count',
  },
  {
    id: 'r4',
    test: 'Blood film',
    value: 'See note',
    flag: 'abnormal',
    note: 'Occasional atypical lymphocytes',
    collectedAt: collected,
    panel: 'Complete blood count',
  },
  {
    id: 'r5',
    test: 'Potassium',
    code: 'K',
    value: 6.4,
    unit: 'mmol/L',
    range: { low: 3.5, high: 5.1 },
    flag: 'critical-high',
    previous: 4.9,
    collectedAt: '2026-12-12T08:35:00Z',
    panel: 'Basic metabolic panel',
    specimen: 'Serum',
  },
  {
    id: 'r6',
    test: 'Glucose',
    value: 48,
    unit: 'mg/dL',
    range: { text: '70–99 fasting' },
    flag: 'critical-low',
    collectedAt: '2026-12-12T08:35:00Z',
    panel: 'Basic metabolic panel',
  },
  {
    id: 'r7',
    test: 'Creatinine',
    value: 1.3,
    unit: 'mg/dL',
    range: { high: 1.2 },
    flag: 'high',
    status: 'corrected',
    collectedAt: '2026-12-12T08:35:00Z',
    panel: 'Basic metabolic panel',
  },
  {
    id: 'r8',
    test: 'Magnesium',
    value: 'Not resulted',
    flag: 'high',
    status: 'cancelled',
    note: 'Specimen haemolysed',
    panel: 'Basic metabolic panel',
  },
  {
    id: 'r9',
    test: 'Lipase',
    value: 40,
    unit: 'U/L',
    range: { low: 10 },
    collectedAt: collected,
  },
]

function root() {
  return document.querySelector('[data-slot="lab-result-table-cards"]') as HTMLElement
}

function panels() {
  return screen.getAllByRole('region')
}

function headings() {
  return screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
}

/** Direct cards of every grid, in document order. */
function cards() {
  return screen.getAllByRole('list').flatMap((ul) =>
    within(ul)
      .getAllByRole('listitem')
      .filter((li) => li.parentElement === ul),
  )
}

function card(test: string) {
  return screen.getByText(test).closest('li') as HTMLLIElement
}

function bar(test: string) {
  return card(test).querySelector('[data-slot="lab-range-bar"]')
}

describe('LabResultTableCards', () => {
  it('groups results into a section per panel with a heading of name, collected time, specimen and lab', () => {
    render(<LabResultTableCards results={results} timeZone="UTC" />)
    expect(panels()).toHaveLength(3)
    expect(headings()).toEqual([
      'Complete blood count · Collected 12 Dec 2026, 08:30 · Whole blood · Central lab',
      'Basic metabolic panel · Collected 12 Dec 2026, 08:35 · Serum',
      `${ungroupedPanelCardsLabel} · Collected 12 Dec 2026, 08:30`,
    ])
    expect(panels()[0]).toHaveAccessibleName(/^Complete blood count/)
    const lists = screen.getAllByRole('list')
    expect(lists.map((ul) => ul.getAttribute('aria-label'))).toEqual([
      'Lab results: Complete blood count',
      'Lab results: Basic metabolic panel',
      `Lab results: ${ungroupedPanelCardsLabel}`,
    ])
    expect(within(lists[0]!).getAllByRole('listitem')).toHaveLength(4)
    expect(within(lists[2]!).getByText('Lipase')).toBeInTheDocument()
    expect(cards()).toHaveLength(9)
    expect(cards().map((li) => li.getAttribute('data-flag'))).toEqual([
      'normal',
      'high',
      'low',
      'abnormal',
      'critical-high',
      'critical-low',
      'high',
      'none',
      'none',
    ])
  })

  it('shows test, code, value with unit, change, flag word, reference text and a bar on each card', () => {
    render(<LabResultTableCards results={results} timeZone="UTC" />)
    const hgb = within(card('Haemoglobin'))
    expect(hgb.getByText('HGB')).toHaveClass('font-mono')
    expect(hgb.getByText('13.2')).toHaveClass('text-2xl', 'tabular-nums')
    expect(hgb.getByText('g/dL')).toBeInTheDocument()
    expect(hgb.getByText('+0.8')).toBeInTheDocument()
    expect(hgb.getByText('Change')).toHaveClass('sr-only')
    expect(hgb.getByText('Normal')).toBeInTheDocument()
    expect(hgb.getByText('Reference 12–16')).toBeInTheDocument()
    const hgbBar = bar('Haemoglobin')!
    expect(hgbBar).toHaveAttribute('aria-hidden', 'true')
    expect(hgbBar.querySelector('[data-slot="lab-range-marker"]')).toHaveClass('bg-medkit-normal')
    expect(hgbBar.querySelector('[data-slot="lab-range-marker"]')).toHaveStyle({ left: '40%' })
    expect(card('White cell count').querySelector('[data-slot="lab-range-marker"]')).toHaveClass(
      'bg-medkit-abnormal',
    )
    expect(card('Potassium').querySelector('[data-slot="lab-range-marker"]')).toHaveClass(
      'bg-medkit-critical',
    )
    expect(within(card('Haemoglobin')).queryByText('Resulted', { exact: false })).toBeNull()
  })

  it('shows a string value verbatim without unit, change or bar, and text ranges without a bar', () => {
    render(<LabResultTableCards results={results} timeZone="UTC" />)
    const film = card('Blood film')
    expect(within(film).getByText('See note')).not.toHaveClass('tabular-nums')
    expect(film.querySelector('[data-slot="lab-delta"]')).toBeNull()
    expect(bar('Blood film')).toBeNull()
    expect(within(film).queryByText(/^Reference/)).toBeNull()

    expect(within(card('Glucose')).getByText('Reference 70–99 fasting')).toBeInTheDocument()
    expect(bar('Glucose')).toBeNull()
    expect(within(card('Creatinine')).getByText('Reference ≤ 1.2')).toBeInTheDocument()
    expect(bar('Creatinine')).toBeNull()
    expect(within(card('Lipase')).getByText('Reference ≥ 10')).toBeInTheDocument()
    expect(bar('Lipase')).toBeNull()
    expect(bar('Platelets')).not.toBeNull()
  })

  it('shows every flag as a word in its tone and never computes one', () => {
    render(
      <LabResultTableCards
        results={[
          ...results,
          { id: 'na', test: 'Sodium', value: 150, range: { low: 135, high: 145 } },
        ]}
        timeZone="UTC"
      />,
    )
    expect(within(card('Haemoglobin')).getByText('Normal')).toHaveClass('text-muted-foreground')
    expect(within(card('White cell count')).getByText('High')).toHaveClass('text-medkit-abnormal')
    expect(within(card('Platelets')).getByText('Low')).toHaveClass('text-medkit-abnormal')
    expect(within(card('Blood film')).getByText('Abnormal')).toHaveClass('text-medkit-abnormal')
    expect(within(card('Potassium')).getByText('Critical high')).toHaveClass('text-medkit-critical')
    expect(within(card('Glucose')).getByText('Critical low')).toHaveClass('text-medkit-critical')
    // Lipase is below its range but carries no flag: the card shows none.
    const lipase = card('Lipase')
    expect(lipase.querySelector('[data-slot="lab-flag"]')).toBeNull()
    expect(lipase).toHaveAttribute('data-flag', 'none')
    expect(bar('Lipase')).toBeNull()
    // Sodium is above its range but carries no flag: no word, a neutral marker.
    const sodium = card('Sodium')
    expect(sodium.querySelector('[data-slot="lab-flag"]')).toBeNull()
    expect(sodium).toHaveAttribute('data-flag', 'none')
    expect(sodium.querySelector('[data-slot="lab-range-marker"]')).toHaveClass(
      'bg-muted-foreground',
    )
  })

  it('describes critical cards in words, adds the icon and tints the card', () => {
    render(<LabResultTableCards results={results} timeZone="UTC" />)
    const potassium = card('Potassium')
    expect(potassium).toHaveClass('bg-medkit-critical-soft', 'border-medkit-critical/40')
    expect(potassium).toHaveAccessibleDescription('Critical result')
    expect(within(potassium).getByText('Potassium')).toHaveClass('font-semibold')
    expect(potassium.querySelector('svg')).not.toBeNull()
    const haemoglobin = card('Haemoglobin')
    expect(haemoglobin).not.toHaveAttribute('aria-describedby')
    expect(haemoglobin).not.toHaveClass('bg-medkit-critical-soft')
    expect(haemoglobin.querySelector('svg')).toBeNull()
  })

  it('shows the status word when not final and mutes a cancelled card without a flag', () => {
    render(<LabResultTableCards results={results} timeZone="UTC" />)
    expect(within(card('Platelets')).getByText('Preliminary')).toBeInTheDocument()
    expect(within(card('Creatinine')).getByText('Corrected')).toBeInTheDocument()
    expect(within(card('Haemoglobin')).queryByText('Final')).not.toBeInTheDocument()
    const magnesium = card('Magnesium')
    expect(within(magnesium).getByText('Cancelled')).toBeInTheDocument()
    expect(magnesium).toHaveClass('text-muted-foreground')
    expect(magnesium).toHaveAttribute('data-status', 'cancelled')
    expect(magnesium).toHaveAttribute('data-flag', 'none')
    expect(within(magnesium).queryByText('High')).not.toBeInTheDocument()
    expect(within(magnesium).getByText('Not resulted')).toBeInTheDocument()
    expect(within(magnesium).getByText('Specimen haemolysed')).toBeInTheDocument()
  })

  it('shows the signed change from the previous value', () => {
    render(
      <LabResultTableCards
        results={[
          ...results,
          { id: 'eq', test: 'Sodium', value: 138, previous: 138, panel: 'Basic metabolic panel' },
          {
            id: 'down',
            test: 'Chloride',
            value: 98,
            previous: 101,
            panel: 'Basic metabolic panel',
          },
        ]}
        timeZone="UTC"
      />,
    )
    expect(within(card('Haemoglobin')).getByText('+0.8')).toBeInTheDocument()
    expect(within(card('Potassium')).getByText('+1.5')).toBeInTheDocument()
    expect(within(card('Sodium')).getByText('±0')).toBeInTheDocument()
    expect(within(card('Chloride')).getByText('−3')).toBeInTheDocument()
    expect(card('Glucose').querySelector('[data-slot="lab-delta"]')).toBeNull()
  })

  it('drops the bar and the note in dense mode but keeps the words', () => {
    render(<LabResultTableCards results={results} timeZone="UTC" dense />)
    expect(root()).toHaveAttribute('data-dense', 'true')
    expect(screen.queryByText('Clumping noted; repeat requested')).not.toBeInTheDocument()
    expect(bar('Haemoglobin')).toBeNull()
    expect(within(card('Platelets')).getByText('Preliminary')).toBeInTheDocument()
    expect(within(card('Platelets')).getByText('Low')).toBeInTheDocument()
    expect(within(card('Platelets')).getByText('Reference 150–400')).toBeInTheDocument()
    expect(within(card('Haemoglobin')).getByText('+0.8')).toBeInTheDocument()
    expect(within(card('Haemoglobin')).getByText('HGB')).toBeInTheDocument()
    expect(within(card('Haemoglobin')).getByText('13.2')).toHaveClass('text-lg')
    expect(card('Potassium')).toHaveAccessibleDescription('Critical result')
    expect(card('Haemoglobin')).toHaveClass('p-3')
  })

  it('lists every card in one grid without headings when not grouped', () => {
    render(<LabResultTableCards results={results} timeZone="UTC" groupBy="none" />)
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Lab results' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(9)
    expect(cards().map((li) => within(li).getAllByText(/./)[0]!.textContent)).toEqual([
      'Haemoglobin',
      'White cell count',
      'Platelets',
      'Blood film',
      'Potassium',
      'Glucose',
      'Creatinine',
      'Magnesium',
      'Lipase',
    ])
  })

  it('selects with the mouse and the keyboard and marks the selected card', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const { rerender } = render(<LabResultTableCards results={results} timeZone="UTC" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()

    rerender(
      <LabResultTableCards results={results} timeZone="UTC" onSelect={onSelect} selectedId="r2" />,
    )
    expect(card('White cell count')).toHaveAttribute('aria-current', 'true')
    expect(card('White cell count')).toHaveAttribute('data-state', 'selected')
    expect(card('Haemoglobin')).not.toHaveAttribute('aria-current')

    await user.click(screen.getByRole('button', { name: 'Haemoglobin' }))
    expect(onSelect).toHaveBeenLastCalledWith(results[0])

    // The clicked button holds focus; one tab reaches the next card's name.
    await user.tab()
    expect(screen.getByRole('button', { name: 'White cell count' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(results[1])
    await user.tab()
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenLastCalledWith(results[2])
    expect(onSelect).toHaveBeenCalledTimes(3)

    await user.click(screen.getByRole('heading', { name: /Complete blood count/ }))
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('keeps action clicks from selecting the card', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onOpen = vi.fn()
    render(
      <LabResultTableCards
        results={results}
        timeZone="UTC"
        onSelect={onSelect}
        renderActions={(r) => (
          <button type="button" onClick={() => onOpen(r.id)}>
            Open
          </button>
        )}
      />,
    )
    await user.click(screen.getAllByRole('button', { name: 'Open' })[4]!)
    expect(onOpen).toHaveBeenCalledWith('r5')
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('shows the empty message and the loading placeholders', () => {
    const { rerender } = render(<LabResultTableCards results={[]} timeZone="UTC" />)
    expect(
      within(screen.getByRole('list', { name: 'Lab results' })).getByText('No results'),
    ).toBeInTheDocument()
    rerender(
      <LabResultTableCards results={[]} timeZone="UTC" emptyMessage="Nothing resulted yet" />,
    )
    expect(screen.getByText('Nothing resulted yet')).toBeInTheDocument()
    rerender(
      <LabResultTableCards results={[]} timeZone="UTC" loading loadingCards={4} label="Labs" />,
    )
    expect(root()).toHaveAttribute('aria-busy', 'true')
    expect(
      within(screen.getByRole('list', { name: 'Labs' })).getAllByRole('listitem'),
    ).toHaveLength(4)
    expect(screen.queryByText('No results')).not.toBeInTheDocument()
  })

  it('keeps every card, heading and word in every variant', () => {
    for (const variant of ['default', 'plain'] as const) {
      const { unmount } = render(
        <LabResultTableCards results={results} timeZone="UTC" variant={variant} />,
      )
      expect(root()).toHaveAttribute('data-variant', variant)
      expect(panels()).toHaveLength(3)
      expect(headings()).toHaveLength(3)
      expect(cards()).toHaveLength(9)
      expect(within(card('Potassium')).getByText('Critical high')).toBeInTheDocument()
      expect(card('Potassium')).toHaveAccessibleDescription('Critical result')
      expect(card('Potassium')).toHaveClass('bg-medkit-critical-soft')
      expect(within(card('Haemoglobin')).getByText('Reference 12–16')).toBeInTheDocument()
      expect(bar('Haemoglobin')).not.toBeNull()
      if (variant === 'plain') {
        expect(card('Haemoglobin')).not.toHaveClass('bg-card')
        expect(card('Haemoglobin')).toHaveClass('border-border/60')
      } else {
        expect(card('Haemoglobin')).toHaveClass('bg-card', 'shadow-xs')
      }
      unmount()
    }
  })

  it('merges className and forwards props to the root', () => {
    render(<LabResultTableCards results={results} timeZone="UTC" className="mt-4" id="labs" />)
    expect(root()).toHaveClass('mt-4', 'flex')
    expect(root()).toHaveAttribute('id', 'labs')
  })

  it('places the band at 25–75 % and clamps the marker', () => {
    expect(rangeBarGeometry(14, { low: 12, high: 16 })).toEqual({
      bandStart: 25,
      bandEnd: 75,
      position: 50,
    })
    expect(rangeBarGeometry(100, { low: 12, high: 16 })!.position).toBe(100)
    expect(rangeBarGeometry(-5, { low: 12, high: 16 })!.position).toBe(0)
    expect(rangeBarGeometry('See note', { low: 12, high: 16 })).toBeNull()
    expect(rangeBarGeometry(5, { low: 10 })).toBeNull()
    expect(rangeBarGeometry(5, { high: 10 })).toBeNull()
    expect(rangeBarGeometry(5, { text: '< 10' })).toBeNull()
    expect(rangeBarGeometry(5, { low: 10, high: 10 })).toBeNull()
    expect(rangeBarGeometry(5)).toBeNull()
  })

  it('exports the variant classes for consumers composing their own cards', () => {
    expect(labResultTableCardsVariants({ variant: 'default' })).toContain('bg-card')
    expect(labResultTableCardsVariants({ variant: 'plain' })).not.toContain('bg-card')
    expect(labResultTableCardsVariants({ variant: 'plain', dense: true })).toContain('p-3')
  })
})
