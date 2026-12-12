import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { LabResult } from '@/lib/medkit'
import {
  LabResultTable,
  labResultTableVariants,
  sortLabResults,
  ungroupedPanelLabel,
} from './lab-result-table'

const collected = '2026-12-12T08:30:00Z'

// Fictional results.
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

function table() {
  return screen.getByRole('table')
}

function bodies() {
  const [, ...rest] = screen.getAllByRole('rowgroup')
  return rest
}

function resultRows() {
  return bodies().flatMap((body) =>
    within(body)
      .getAllByRole('row')
      .filter((row) => row.getAttribute('data-slot') === 'lab-result-row'),
  )
}

function row(test: string) {
  return screen.getByText(test).closest('tr') as HTMLTableRowElement
}

function cells(test: string) {
  return within(row(test)).getAllByRole('cell')
}

describe('LabResultTable', () => {
  it('groups results by panel with a heading row of name, collected time, specimen and lab', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} />)
    const groups = bodies()
    expect(groups).toHaveLength(3)
    const headings = screen
      .getAllByRole('columnheader')
      .filter((th) => th.getAttribute('scope') === 'colgroup')
      .map((th) => th.textContent)
    expect(headings).toEqual([
      'Complete blood count · Collected 12 Dec 2026, 08:30 · Whole blood · Central lab',
      'Basic metabolic panel · Collected 12 Dec 2026, 08:35 · Serum',
      `${ungroupedPanelLabel} · Collected 12 Dec 2026, 08:30`,
    ])
    expect(within(groups[0]!).getAllByRole('row')).toHaveLength(5)
    expect(within(groups[2]!).getByText('Lipase')).toBeInTheDocument()
    expect(resultRows()).toHaveLength(9)
  })

  it('keeps the five columns and shows test, code, value, unit, reference, flag and time', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} />)
    expect(
      screen
        .getAllByRole('columnheader')
        .filter((th) => th.getAttribute('scope') !== 'colgroup')
        .map((th) => th.textContent),
    ).toEqual(['Test', 'Value', 'Reference', 'Flag', 'Collected'])

    const [test, value, reference, flag, collectedCell] = cells('Haemoglobin')
    expect(within(test!).getByText('HGB')).toHaveClass('font-mono')
    expect(value).toHaveClass('text-right', 'tabular-nums')
    expect(within(value!).getByText('13.2')).toBeInTheDocument()
    expect(within(value!).getByText('g/dL')).toBeInTheDocument()
    expect(reference).toHaveTextContent('12–16')
    expect(flag).toHaveTextContent('Normal')
    expect(collectedCell).toHaveTextContent('12 Dec 2026, 08:30')
    expect(within(collectedCell!).getByText('Resulted 12 Dec 2026, 10:15')).toBeInTheDocument()

    expect(cells('Creatinine')[2]).toHaveTextContent('≤ 1.2')
    expect(cells('Lipase')[2]).toHaveTextContent('≥ 10')
    expect(cells('Glucose')[2]).toHaveTextContent('70–99 fasting')
    expect(within(cells('Blood film')[2]!).getByLabelText('No reference range')).toBeInTheDocument()
    expect(
      within(cells('Magnesium')[4]!).getByLabelText('Collected time unknown'),
    ).toBeInTheDocument()
  })

  it('shows a string value verbatim, left aligned, without a unit', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} />)
    const value = cells('Blood film')[1]!
    expect(value).toHaveClass('text-left')
    expect(value).not.toHaveClass('text-right')
    expect(value).toHaveTextContent('See note')
  })

  it('lists results in one body without headings when not grouped', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} groupBy="none" />)
    expect(bodies()).toHaveLength(1)
    expect(
      screen.getAllByRole('columnheader').filter((th) => th.getAttribute('scope') === 'colgroup'),
    ).toHaveLength(0)
    expect(resultRows().map((r) => within(r).getAllByRole('cell')[0]!.textContent)).toEqual([
      'HaemoglobinHGB',
      'White cell countWBC',
      'PlateletsPreliminaryClumping noted; repeat requested',
      'Blood filmOccasional atypical lymphocytes',
      'PotassiumK',
      'Glucose',
      'CreatinineCorrected',
      'MagnesiumCancelledSpecimen haemolysed',
      'Lipase',
    ])
  })

  it('shows every flag as a word in its tone and never computes one', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} />)
    expect(within(cells('Haemoglobin')[3]!).getByText('Normal')).toHaveClass(
      'text-muted-foreground',
    )
    expect(within(cells('White cell count')[3]!).getByText('High')).toHaveClass(
      'text-medkit-abnormal',
    )
    expect(within(cells('Platelets')[3]!).getByText('Low')).toHaveClass('text-medkit-abnormal')
    expect(within(cells('Blood film')[3]!).getByText('Abnormal')).toHaveClass(
      'text-medkit-abnormal',
    )
    expect(within(cells('Potassium')[3]!).getByText('Critical high')).toHaveClass(
      'text-medkit-critical',
    )
    expect(within(cells('Glucose')[3]!).getByText('Critical low')).toHaveClass(
      'text-medkit-critical',
    )
    // Lipase is below its range but carries no flag: the table shows none.
    expect(within(cells('Lipase')[3]!).getByLabelText('Not flagged')).toBeInTheDocument()
    expect(row('Lipase')).toHaveAttribute('data-flag', 'none')
    expect(row('Potassium')).toHaveAttribute('data-flag', 'critical-high')
  })

  it('describes critical rows in words and tints them', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} />)
    const potassium = row('Potassium')
    expect(potassium).toHaveClass('bg-medkit-critical-soft')
    expect(potassium).toHaveAccessibleDescription('Critical result')
    expect(within(potassium).getByText('Potassium')).toHaveClass('font-semibold')
    expect(potassium.querySelector('svg')).not.toBeNull()
    const haemoglobin = row('Haemoglobin')
    expect(haemoglobin).not.toHaveAttribute('aria-describedby')
    expect(haemoglobin.querySelector('svg')).toBeNull()
  })

  it('shows the status word when not final and mutes a cancelled row without a flag', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} />)
    expect(within(row('Platelets')).getByText('Preliminary')).toBeInTheDocument()
    expect(within(row('Creatinine')).getByText('Corrected')).toBeInTheDocument()
    expect(within(row('Haemoglobin')).queryByText('Final')).not.toBeInTheDocument()
    const magnesium = row('Magnesium')
    expect(within(magnesium).getByText('Cancelled')).toBeInTheDocument()
    expect(magnesium).toHaveClass('text-muted-foreground')
    expect(magnesium).not.toHaveClass('line-through')
    expect(magnesium).toHaveAttribute('data-status', 'cancelled')
    expect(magnesium).toHaveAttribute('data-flag', 'none')
    expect(within(magnesium).queryByText('High')).not.toBeInTheDocument()
    expect(within(magnesium).getByText('Not resulted')).toBeInTheDocument()
  })

  it('shows the signed change from the previous value', () => {
    render(
      <LabResultTable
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
        sortable={false}
      />,
    )
    expect(within(row('Haemoglobin')).getByText('+0.8')).toBeInTheDocument()
    expect(within(row('Potassium')).getByText('+1.5')).toBeInTheDocument()
    expect(within(row('Sodium')).getByText('±0')).toBeInTheDocument()
    expect(within(row('Chloride')).getByText('−3')).toBeInTheDocument()
    expect(row('Glucose').querySelector('[data-slot="lab-delta"]')).toBeNull()
  })

  it('drops the note and resulted time in dense mode but keeps the words', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} dense />)
    expect(table().closest('[data-slot="lab-result-table"]')).toHaveAttribute('data-dense', 'true')
    expect(screen.queryByText('Clumping noted; repeat requested')).not.toBeInTheDocument()
    expect(screen.queryByText('Resulted 12 Dec 2026, 10:15')).not.toBeInTheDocument()
    expect(within(row('Platelets')).getByText('Preliminary')).toBeInTheDocument()
    expect(within(row('Platelets')).getByText('Low')).toBeInTheDocument()
    expect(within(row('Haemoglobin')).getByText('+0.8')).toBeInTheDocument()
    expect(within(row('Haemoglobin')).getByText('HGB')).toBeInTheDocument()
  })

  it('sorts inside each panel, toggles the direction and reports the sort', async () => {
    const user = userEvent.setup()
    const onSortChange = vi.fn()
    render(<LabResultTable results={results} timeZone="UTC" onSortChange={onSortChange} />)
    const header = screen.getByRole('button', { name: 'Test' })
    const th = header.closest('th')!
    expect(th).toHaveAttribute('aria-sort', 'none')
    expect(screen.queryByRole('button', { name: 'Reference' })).not.toBeInTheDocument()

    await user.click(header)
    expect(th).toHaveAttribute('aria-sort', 'ascending')
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'test', direction: 'asc' })
    const names = () =>
      bodies().map((body) =>
        within(body)
          .getAllByRole('row')
          .filter((r) => r.getAttribute('data-slot') === 'lab-result-row')
          .map((r) => within(r).getAllByRole('cell')[0]!.firstChild!.firstChild!.textContent),
      )
    expect(names()).toEqual([
      ['Blood film', 'Haemoglobin', 'Platelets', 'White cell count'],
      ['Creatinine', 'Glucose', 'Magnesium', 'Potassium'],
      ['Lipase'],
    ])

    await user.click(header)
    expect(th).toHaveAttribute('aria-sort', 'descending')
    expect(names()[0]).toEqual(['White cell count', 'Platelets', 'Haemoglobin', 'Blood film'])

    await user.click(screen.getByRole('button', { name: 'Value' }))
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'value', direction: 'asc' })
    expect(names()[1]).toEqual(['Creatinine', 'Potassium', 'Glucose', 'Magnesium'])
  })

  it('puts string values and missing times last in both directions', () => {
    const asc = sortLabResults(results, { key: 'value', direction: 'asc' }).map((r) => r.id)
    const desc = sortLabResults(results, { key: 'value', direction: 'desc' }).map((r) => r.id)
    expect(asc).toEqual(['r7', 'r5', 'r1', 'r2', 'r9', 'r6', 'r3', 'r8', 'r4'])
    expect(desc).toEqual(['r3', 'r6', 'r9', 'r2', 'r1', 'r5', 'r7', 'r4', 'r8'])
    const byTime = sortLabResults(results, { key: 'collectedAt', direction: 'desc' }).map(
      (r) => r.id,
    )
    expect(byTime.slice(0, 3)).toEqual(['r5', 'r6', 'r7'])
    expect(byTime.at(-1)).toBe('r8')
    expect(
      sortLabResults(results, { key: 'collectedAt', direction: 'asc' })
        .map((r) => r.id)
        .at(-1),
    ).toBe('r8')
    expect(sortLabResults(results)).toBe(results)
  })

  it('renders plain headers and the input order when not sortable', () => {
    render(<LabResultTable results={results} timeZone="UTC" sortable={false} />)
    expect(screen.queryByRole('button', { name: 'Test' })).not.toBeInTheDocument()
    expect(resultRows()[0]).toBe(row('Haemoglobin'))
  })

  it('selects rows with the mouse and the keyboard and marks the selected one', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <LabResultTable
        results={results}
        timeZone="UTC"
        sortable={false}
        onSelect={onSelect}
        selectedId="r2"
      />,
    )
    expect(row('White cell count')).toHaveAttribute('aria-selected', 'true')
    expect(row('Haemoglobin')).toHaveAttribute('aria-selected', 'false')
    const heading = screen.getByText(/Complete blood count/).closest('tr')!
    expect(heading).not.toHaveAttribute('tabindex')
    expect(heading).not.toHaveAttribute('aria-selected')

    await user.click(screen.getByText('Haemoglobin'))
    expect(onSelect).toHaveBeenLastCalledWith(results[0])

    row('Potassium').focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(results[4])
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)

    await user.click(heading)
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('shows the empty message and the loading placeholders', () => {
    const { rerender } = render(<LabResultTable results={[]} timeZone="UTC" />)
    expect(screen.getByText('No results')).toBeInTheDocument()
    rerender(<LabResultTable results={[]} timeZone="UTC" emptyMessage="Nothing resulted yet" />)
    expect(screen.getByText('Nothing resulted yet')).toBeInTheDocument()
    rerender(<LabResultTable results={[]} timeZone="UTC" loading loadingRows={3} />)
    expect(table().closest('[data-slot="lab-result-table"]')).toHaveAttribute('aria-busy', 'true')
    expect(within(bodies()[0]!).getAllByRole('row')).toHaveLength(3)
    expect(screen.queryByText('No results')).not.toBeInTheDocument()
  })

  it('keeps every column, heading and word in every variant', () => {
    for (const variant of ['default', 'plain', 'striped', 'grid'] as const) {
      const { unmount } = render(
        <LabResultTable results={results} timeZone="UTC" sortable={false} variant={variant} />,
      )
      const root = table().closest('[data-slot="lab-result-table"]')!
      expect(root).toHaveAttribute('data-variant', variant)
      expect(
        screen
          .getAllByRole('columnheader')
          .filter((th) => th.getAttribute('scope') !== 'colgroup')
          .map((th) => th.textContent),
      ).toEqual(['Test', 'Value', 'Reference', 'Flag', 'Collected'])
      expect(bodies()).toHaveLength(3)
      expect(resultRows()).toHaveLength(9)
      expect(within(row('Potassium')).getByText('Critical high')).toBeInTheDocument()
      expect(row('Potassium')).toHaveAccessibleDescription('Critical result')
      if (variant === 'plain') expect(root).not.toHaveClass('border')
      else expect(root).toHaveClass('border')
      if (variant === 'striped') expect(row('Haemoglobin')).toHaveClass('even:bg-muted/40')
      else expect(row('Haemoglobin')).not.toHaveClass('even:bg-muted/40')
      unmount()
    }
  })

  it('renders the caption, merges className and forwards props', () => {
    render(
      <LabResultTable
        results={results}
        timeZone="UTC"
        sortable={false}
        caption="Results for today (fictional)"
        className="mt-4"
        id="labs"
      />,
    )
    expect(screen.getByRole('table', { name: 'Results for today (fictional)' })).toBeInTheDocument()
    const root = table().closest('[data-slot="lab-result-table"]')!
    expect(root).toHaveClass('mt-4', 'border')
    expect(root).toHaveAttribute('id', 'labs')
  })

  it('exports the variant classes for consumers composing their own wrapper', () => {
    expect(labResultTableVariants({ variant: 'plain' })).not.toContain('border')
    expect(labResultTableVariants({ variant: 'grid', dense: true })).toContain('text-xs')
  })
})
