import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Medication } from '@/lib/medkit'
import {
  MedicationListTable,
  medicationListTableStatusMessage,
  medicationListTableVariants,
  medicationTableColumnLabel,
  medicationTableColumns,
  sortMedications,
} from './medication-list-table'

const variants = ['default', 'plain', 'striped', 'grid'] as const

const allHeaders = medicationTableColumns.map((column) => medicationTableColumnLabel[column])

// Fictional chart.
const meds: Medication[] = [
  {
    id: 'm1',
    name: 'Metformin',
    dose: '500 mg',
    route: 'PO',
    frequency: 'twice daily',
    indication: 'Type 2 diabetes',
    prescriber: 'Dr Reyes',
    startDate: '2026-04-12',
  },
  {
    id: 'm2',
    name: 'Insulin glargine',
    dose: '12 units',
    route: 'Subcut',
    frequency: 'at bedtime',
    highAlert: true,
  },
  {
    id: 'm3',
    name: 'Paracetamol',
    dose: '1 g',
    route: 'PO',
    frequency: 'every 6 hours',
    status: 'prn',
    note: 'For pain or fever',
  },
  {
    id: 'm4',
    name: 'Warfarin',
    dose: '3 mg',
    route: 'PO',
    frequency: 'daily',
    status: 'held',
    highAlert: true,
    note: 'Held before procedure',
  },
  {
    id: 'm5',
    name: 'Amoxicillin',
    dose: '500 mg',
    route: 'PO',
    frequency: 'three times daily',
    status: 'discontinued',
    startDate: '2026-03-01',
    stopDate: '2026-03-08',
  },
  {
    id: 'm6',
    name: 'Ibuprofen',
    dose: '400 mg',
    route: 'PO',
    frequency: 'three times daily',
    status: 'discontinued',
    startDate: '2026-01-10',
    stopDate: '2026-01-12',
  },
]

function root() {
  return screen.getByRole('table').closest('[data-slot="medication-list-table"]')!
}

function bodies() {
  const [, ...rest] = screen.getAllByRole('rowgroup')
  return rest
}

function columnHeaders() {
  return screen
    .getAllByRole('columnheader')
    .filter((th) => th.getAttribute('scope') !== 'colgroup')
    .map((th) => th.textContent)
}

function groupHeadings() {
  return screen
    .getAllByRole('columnheader')
    .filter((th) => th.getAttribute('scope') === 'colgroup')
    .map((th) => th.textContent)
}

function groupRow(word: string) {
  const th = screen
    .getAllByRole('columnheader')
    .find((el) => el.getAttribute('scope') === 'colgroup' && el.textContent!.startsWith(word))!
  return th.closest('tr') as HTMLTableRowElement
}

function medicationRows() {
  return bodies().flatMap((body) =>
    within(body)
      .getAllByRole('row')
      .filter((row) => row.getAttribute('data-slot') === 'medication-row'),
  )
}

function row(name: string) {
  return screen.getByText(name).closest('tr') as HTMLTableRowElement
}

function cells(name: string) {
  return within(row(name)).getAllByRole('cell')
}

function names() {
  return bodies().map((body) =>
    within(body)
      .getAllByRole('row')
      .filter((r) => r.getAttribute('data-slot') === 'medication-row')
      .map((r) => within(r).getAllByRole('cell')[0]!.querySelector('span')!.textContent),
  )
}

describe('MedicationListTable', () => {
  it('groups the orders by status with a heading row naming and counting each group', () => {
    render(<MedicationListTable medications={meds} sortable={false} />)
    expect(root()).toHaveAttribute('data-slot', 'medication-list-table')
    expect(columnHeaders()).toEqual(allHeaders)
    expect(groupHeadings()).toEqual(['Active (2)', 'As needed (1)', 'Held (1)', 'Discontinued (2)'])
    expect(bodies().map((body) => body.getAttribute('data-status'))).toEqual([
      'active',
      'prn',
      'held',
      'discontinued',
    ])
    expect(names()).toEqual([
      ['Metformin', 'Insulin glargine'],
      ['Paracetamol'],
      ['Warfarin'],
      ['Amoxicillin', 'Ibuprofen'],
    ])
    expect(medicationRows()).toHaveLength(6)
    expect(row('Metformin')).toHaveAttribute('data-status', 'active')
  })

  it('puts each fact in its column, formats the dates and labels missing values', () => {
    render(<MedicationListTable medications={meds} sortable={false} />)
    const metformin = cells('Metformin')
    expect(metformin.map((cell) => cell.textContent)).toEqual([
      'Metformin',
      '500 mg',
      'PO',
      'twice daily',
      'Type 2 diabetes',
      'Dr Reyes',
      '12 Apr 2026',
      '—',
      'Active',
    ])
    expect(within(metformin[7]!).getByLabelText('No stop date')).toBeInTheDocument()
    const amoxicillin = cells('Amoxicillin')
    expect(amoxicillin[6]).toHaveTextContent('1 Mar 2026')
    expect(amoxicillin[7]).toHaveTextContent('8 Mar 2026')
    expect(within(amoxicillin[4]!).getByLabelText('No indication')).toBeInTheDocument()
    expect(within(amoxicillin[5]!).getByLabelText('No prescriber')).toBeInTheDocument()
    const insulin = cells('Insulin glargine')
    expect(within(insulin[6]!).getByLabelText('No start date')).toBeInTheDocument()
  })

  it('renders a row with only a name', () => {
    render(<MedicationListTable medications={[{ name: 'Aspirin' }]} sortable={false} />)
    const aspirin = cells('Aspirin')
    expect(aspirin).toHaveLength(9)
    expect(within(aspirin[1]!).getByLabelText('No dose')).toBeInTheDocument()
    expect(within(aspirin[2]!).getByLabelText('No route')).toBeInTheDocument()
    expect(within(aspirin[3]!).getByLabelText('No frequency')).toBeInTheDocument()
    expect(aspirin[8]).toHaveTextContent('Active')
  })

  it('says High alert and Held in words, mutes discontinued rows and shows the note', () => {
    render(<MedicationListTable medications={meds} sortable={false} />)
    const insulin = row('Insulin glargine')
    expect(within(insulin).getByText('High alert')).toHaveClass('text-medkit-critical')
    expect(insulin).toHaveAttribute('data-high-alert', 'true')
    const warfarin = row('Warfarin')
    expect(within(warfarin).getByText('High alert')).toBeInTheDocument()
    expect(within(warfarin).getByText('Held')).toHaveClass('text-medkit-abnormal')
    expect(within(warfarin).getByText('Held').querySelector('svg')).not.toBeNull()
    expect(within(warfarin).getByText('Held before procedure')).toBeInTheDocument()
    expect(within(row('Paracetamol')).getByText('As needed')).toBeInTheDocument()
    const amoxicillin = row('Amoxicillin')
    expect(within(amoxicillin).getByText('Discontinued')).toHaveClass('text-muted-foreground')
    expect(amoxicillin).toHaveClass('text-muted-foreground')
    expect(amoxicillin).not.toHaveClass('line-through')
    expect(row('Metformin')).not.toHaveAttribute('data-high-alert')
    expect(within(row('Metformin')).getByText('Active')).not.toHaveClass('text-medkit-abnormal')
  })

  it('lists the input order in one body without heading rows when not grouped', () => {
    render(<MedicationListTable medications={meds} sortable={false} groupBy="none" />)
    expect(bodies()).toHaveLength(1)
    expect(groupHeadings()).toEqual([])
    expect(names()).toEqual([
      ['Metformin', 'Insulin glargine', 'Paracetamol', 'Warfarin', 'Amoxicillin', 'Ibuprofen'],
    ])
  })

  it('sorts inside each group, toggles the direction and reports the sort', async () => {
    const user = userEvent.setup()
    const onSortChange = vi.fn()
    render(<MedicationListTable medications={meds} onSortChange={onSortChange} />)
    const header = screen.getByRole('button', { name: 'Medication' })
    const th = header.closest('th')!
    expect(th).toHaveAttribute('aria-sort', 'none')
    expect(screen.queryByRole('button', { name: 'Dose' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Started' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Stopped' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Status' })).toBeInTheDocument()

    await user.click(header)
    expect(th).toHaveAttribute('aria-sort', 'ascending')
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'name', direction: 'asc' })
    expect(names()).toEqual([
      ['Insulin glargine', 'Metformin'],
      ['Paracetamol'],
      ['Warfarin'],
      ['Amoxicillin', 'Ibuprofen'],
    ])

    await user.click(header)
    expect(th).toHaveAttribute('aria-sort', 'descending')
    expect(names()[0]).toEqual(['Metformin', 'Insulin glargine'])
    expect(names()[3]).toEqual(['Ibuprofen', 'Amoxicillin'])

    await user.click(screen.getByRole('button', { name: 'Started' }))
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'startDate', direction: 'asc' })
    expect(names()[3]).toEqual(['Ibuprofen', 'Amoxicillin'])
    expect(names()[0]).toEqual(['Metformin', 'Insulin glargine'])
    expect(th).toHaveAttribute('aria-sort', 'none')
  })

  it('starts from defaultSort and sorts by status order when not grouped', async () => {
    const user = userEvent.setup()
    render(
      <MedicationListTable
        medications={meds}
        groupBy="none"
        defaultSort={{ key: 'status', direction: 'desc' }}
      />,
    )
    expect(screen.getByRole('button', { name: 'Status' }).closest('th')).toHaveAttribute(
      'aria-sort',
      'descending',
    )
    expect(names()[0]).toEqual([
      'Amoxicillin',
      'Ibuprofen',
      'Warfarin',
      'Paracetamol',
      'Metformin',
      'Insulin glargine',
    ])
    await user.click(screen.getByRole('button', { name: 'Status' }))
    expect(names()[0]).toEqual([
      'Metformin',
      'Insulin glargine',
      'Paracetamol',
      'Warfarin',
      'Amoxicillin',
      'Ibuprofen',
    ])
  })

  it('puts rows without a date last in both directions', () => {
    const asc = sortMedications(meds, { key: 'startDate', direction: 'asc' }).map((m) => m.id)
    const desc = sortMedications(meds, { key: 'startDate', direction: 'desc' }).map((m) => m.id)
    expect(asc).toEqual(['m6', 'm5', 'm1', 'm2', 'm3', 'm4'])
    expect(desc).toEqual(['m1', 'm5', 'm6', 'm2', 'm3', 'm4'])
    expect(sortMedications(meds, { key: 'stopDate', direction: 'asc' }).slice(0, 2)).toEqual([
      meds[5],
      meds[4],
    ])
    expect(sortMedications(meds)).toBe(meds)
  })

  it('renders plain headers and the input order when not sortable', () => {
    render(<MedicationListTable medications={meds} sortable={false} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(columnHeaders()).toEqual(allHeaders)
    expect(medicationRows()[0]).toBe(row('Metformin'))
  })

  it('selects rows with the mouse and the keyboard and marks the selected one', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <MedicationListTable
        medications={meds}
        sortable={false}
        onSelect={onSelect}
        selectedId="m4"
      />,
    )
    expect(row('Warfarin')).toHaveAttribute('aria-selected', 'true')
    expect(row('Warfarin')).toHaveAttribute('data-state', 'selected')
    expect(row('Metformin')).toHaveAttribute('aria-selected', 'false')
    const heading = groupRow('Active')
    expect(heading).not.toHaveAttribute('tabindex')
    expect(heading).not.toHaveAttribute('aria-selected')

    await user.click(screen.getByText('Metformin'))
    expect(onSelect).toHaveBeenLastCalledWith(meds[0])

    row('Paracetamol').focus()
    expect(row('Paracetamol')).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(meds[2])
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)

    await user.click(heading)
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('does not select the row from the actions column', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onOpen = vi.fn()
    render(
      <MedicationListTable
        medications={meds}
        sortable={false}
        onSelect={onSelect}
        renderActions={(medication) => (
          <button type="button" onClick={() => onOpen(medication.id)}>
            Open
          </button>
        )}
      />,
    )
    expect(screen.getByRole('columnheader', { name: 'Actions' })).toBeInTheDocument()
    expect(cells('Metformin')).toHaveLength(10)
    expect(within(groupRow('Active')).getByRole('columnheader')).toHaveAttribute('colspan', '10')
    const open = within(row('Warfarin')).getByRole('button', { name: 'Open' })
    await user.click(open)
    expect(onOpen).toHaveBeenCalledWith('m4')
    expect(onSelect).not.toHaveBeenCalled()
    open.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('drops the note and the Indication column when dense but keeps the words', () => {
    render(<MedicationListTable medications={meds} sortable={false} dense />)
    expect(root()).toHaveAttribute('data-dense', 'true')
    expect(columnHeaders()).toEqual(allHeaders.filter((label) => label !== 'Indication'))
    expect(screen.queryByText('Held before procedure')).not.toBeInTheDocument()
    expect(within(row('Warfarin')).getByText('Held')).toBeInTheDocument()
    expect(within(row('Warfarin')).getByText('High alert')).toBeInTheDocument()
    expect(cells('Metformin')).toHaveLength(8)
  })

  it('shows only the named columns in the fixed order, Medication and Status always', () => {
    render(
      <MedicationListTable
        medications={meds}
        sortable={false}
        columns={['route', 'dose', 'stopDate']}
      />,
    )
    expect(columnHeaders()).toEqual(['Medication', 'Dose', 'Route', 'Stopped', 'Status'])
    expect(cells('Amoxicillin').map((cell) => cell.textContent)).toEqual([
      'Amoxicillin',
      '500 mg',
      'PO',
      '8 Mar 2026',
      'Discontinued',
    ])
    expect(within(groupRow('Active')).getByRole('columnheader')).toHaveAttribute('colspan', '5')
  })

  it('brings Indication back in dense mode when columns names it', () => {
    render(
      <MedicationListTable medications={meds} sortable={false} dense columns={['indication']} />,
    )
    expect(columnHeaders()).toEqual(['Medication', 'Indication', 'Status'])
  })

  it('shows the empty message, the explicit statuses and the loading placeholders', () => {
    const { rerender } = render(<MedicationListTable medications={[]} />)
    expect(screen.getByText('No medications')).toBeInTheDocument()
    expect(screen.getByText('No medications').closest('td')).toHaveAttribute('colspan', '9')

    rerender(<MedicationListTable medications={[]} emptyMessage="Nothing charted" />)
    expect(screen.getByText('Nothing charted')).toBeInTheDocument()

    rerender(<MedicationListTable medications={[]} status="none" />)
    expect(screen.getByText(medicationListTableStatusMessage.none)).toBeInTheDocument()
    expect(screen.queryByText('No medications')).not.toBeInTheDocument()

    rerender(<MedicationListTable medications={[]} status="unknown" />)
    const unknown = screen.getByText(medicationListTableStatusMessage.unknown)
    expect(unknown).toHaveClass('text-medkit-abnormal')
    expect(unknown.querySelector('svg')).not.toBeNull()
    expect(unknown.closest('td')).toHaveAttribute('data-status', 'unknown')

    rerender(<MedicationListTable medications={meds} status="unknown" sortable={false} />)
    expect(screen.queryByText(medicationListTableStatusMessage.unknown)).not.toBeInTheDocument()
    expect(medicationRows()).toHaveLength(6)

    rerender(<MedicationListTable medications={[]} loading loadingRows={3} />)
    expect(root()).toHaveAttribute('aria-busy', 'true')
    expect(within(bodies()[0]!).getAllByRole('row')).toHaveLength(3)
    expect(screen.queryByText('No medications')).not.toBeInTheDocument()
  })

  it('takes a caption, merges className and forwards props', () => {
    render(
      <MedicationListTable
        medications={meds}
        sortable={false}
        caption="Home medications"
        className="mt-4"
        id="mar"
        now={new Date('2026-12-12T00:00:00Z')}
      />,
    )
    expect(screen.getByRole('table', { name: 'Home medications' })).toBeInTheDocument()
    expect(root()).toHaveClass('mt-4')
    expect(root()).toHaveAttribute('id', 'mar')
    expect(root()).not.toHaveAttribute('now')
  })

  it('keeps every column, group, row and word in every variant', () => {
    for (const variant of variants) {
      const { unmount } = render(
        <MedicationListTable medications={meds} sortable={false} variant={variant} />,
      )
      expect(root()).toHaveAttribute('data-variant', variant)
      expect(columnHeaders()).toEqual(allHeaders)
      expect(groupHeadings()).toEqual([
        'Active (2)',
        'As needed (1)',
        'Held (1)',
        'Discontinued (2)',
      ])
      expect(medicationRows()).toHaveLength(6)
      expect(screen.getAllByText('High alert')).toHaveLength(2)
      expect(within(row('Warfarin')).getByText('Held')).toHaveClass('text-medkit-abnormal')
      if (variant === 'plain') expect(root()).not.toHaveClass('border')
      else expect(root()).toHaveClass('border')
      if (variant === 'striped') expect(row('Metformin')).toHaveClass('even:bg-muted/40')
      else expect(row('Metformin')).not.toHaveClass('even:bg-muted/40')
      unmount()
    }
  })

  it('exports the variant classes and the column vocabulary', () => {
    expect(medicationListTableVariants({ variant: 'grid' })).toContain('border-r')
    expect(medicationListTableVariants({ variant: 'plain' })).not.toContain('border')
    expect(medicationListTableVariants({ dense: true })).toContain('text-xs')
    expect(medicationTableColumns).toHaveLength(9)
    expect(medicationTableColumnLabel.startDate).toBe('Started')
  })
})
