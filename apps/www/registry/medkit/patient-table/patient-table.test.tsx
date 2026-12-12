import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  PatientTable,
  patientTableVariants,
  sortPatients,
  type PatientTablePatient,
} from './patient-table'

const now = new Date('2026-12-12T00:00:00Z')

const patients: PatientTablePatient[] = [
  {
    id: 'p1',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex', 'Peanuts'],
    lastVisit: '2026-11-30',
    status: 'active',
  },
  {
    id: 'p2',
    name: 'Andres Bonifacio',
    mrn: 'MRN-00007',
    dateOfBirth: '1975-11-30',
    sex: 'male',
    allergies: [],
    status: 'admitted',
  },
  {
    id: 'p3',
    name: 'Juan Dela Cruz',
    mrn: 'MRN-00117',
    dateOfBirth: '2025-03-20',
    sex: 'male',
    lastVisit: '2026-12-01',
    status: 'inactive',
  },
]

function bodyRows() {
  const [, body] = screen.getAllByRole('rowgroup')
  return within(body!).getAllByRole('row')
}

function firstCellText() {
  return bodyRows().map((row) => within(row).getAllByRole('cell')[0]!.textContent)
}

describe('PatientTable', () => {
  it('renders one row per patient with identity, age and allergies', () => {
    render(<PatientTable patients={patients} now={now} sortable={false} />)
    const rows = bodyRows()
    expect(rows).toHaveLength(3)
    const first = within(rows[0]!)
    expect(first.getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(first.getByText('MRN-00042')).toBeInTheDocument()
    expect(first.getByText('36 y')).toBeInTheDocument()
    expect(first.getByText('12 Apr 1990')).toBeInTheDocument()
    expect(first.getByText('30 Nov 2026')).toBeInTheDocument()
    expect(first.getByText('Active')).toBeInTheDocument()
    const allergies = first.getByRole('list', { name: 'Allergies' })
    expect(
      within(allergies)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(['Penicillin', 'Latex', '+1'])
    expect(within(rows[1]!).getByText('None known')).toBeInTheDocument()
    expect(within(rows[2]!).getByLabelText('Allergies unknown')).toBeInTheDocument()
  })

  it('shows the empty message and the loading placeholders', () => {
    const { rerender } = render(<PatientTable patients={[]} now={now} />)
    expect(screen.getByText('No patients')).toBeInTheDocument()
    rerender(<PatientTable patients={[]} now={now} loading loadingRows={3} />)
    expect(screen.getByRole('table').closest('[data-slot="patient-table"]')).toHaveAttribute(
      'aria-busy',
      'true',
    )
    expect(bodyRows()).toHaveLength(3)
    expect(screen.queryByText('No patients')).not.toBeInTheDocument()
  })

  it('sorts by a column and toggles the direction', async () => {
    const user = userEvent.setup()
    const onSortChange = vi.fn()
    render(<PatientTable patients={patients} now={now} onSortChange={onSortChange} />)
    const header = screen.getByRole('button', { name: 'Patient' })
    const th = header.closest('th')!
    expect(th).toHaveAttribute('aria-sort', 'none')

    await user.click(header)
    expect(th).toHaveAttribute('aria-sort', 'ascending')
    expect(firstCellText().map((t) => t?.slice(2))).toEqual([
      'Andres Bonifaciomale',
      'Juan Dela Cruzmale',
      'Maria Clara Santosfemale',
    ])
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'name', direction: 'asc' })

    await user.click(header)
    expect(th).toHaveAttribute('aria-sort', 'descending')
    expect(firstCellText()[0]).toContain('Maria Clara Santos')
  })

  it('puts patients without a last visit last in both directions', () => {
    const asc = sortPatients(patients, { key: 'lastVisit', direction: 'asc' }).map((p) => p.id)
    const desc = sortPatients(patients, { key: 'lastVisit', direction: 'desc' }).map((p) => p.id)
    expect(asc).toEqual(['p1', 'p3', 'p2'])
    expect(desc).toEqual(['p3', 'p1', 'p2'])
  })

  it('renders plain headers when not sortable', () => {
    render(<PatientTable patients={patients} now={now} sortable={false} />)
    expect(screen.queryByRole('button', { name: 'Patient' })).not.toBeInTheDocument()
    expect(firstCellText()[0]).toContain('Maria Clara Santos')
  })

  it('selects rows with the mouse and the keyboard and marks the selected one', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <PatientTable
        patients={patients}
        now={now}
        sortable={false}
        onSelect={onSelect}
        selectedId="p2"
      />,
    )
    const rows = bodyRows()
    expect(rows[1]).toHaveAttribute('aria-selected', 'true')
    expect(rows[0]).toHaveAttribute('aria-selected', 'false')

    await user.click(within(rows[0]!).getByText('Maria Clara Santos'))
    expect(onSelect).toHaveBeenLastCalledWith(patients[0])

    rows[2]!.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(patients[2])
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('keeps action clicks from selecting the row', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onOpen = vi.fn()
    render(
      <PatientTable
        patients={patients}
        now={now}
        sortable={false}
        onSelect={onSelect}
        renderActions={(p) => (
          <button type="button" onClick={() => onOpen(p.id)}>
            Open
          </button>
        )}
      />,
    )
    await user.click(screen.getAllByRole('button', { name: 'Open' })[0]!)
    expect(onOpen).toHaveBeenCalledWith('p1')
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('exposes the look as data attributes and classes, framed by default', () => {
    const { rerender } = render(<PatientTable patients={patients} now={now} sortable={false} />)
    const root = () => screen.getByRole('table').closest('[data-slot="patient-table"]')!
    expect(root()).toHaveAttribute('data-variant', 'default')
    expect(root()).not.toHaveAttribute('data-dense')
    expect(root()).toHaveClass('border')

    rerender(<PatientTable patients={patients} now={now} sortable={false} variant="plain" />)
    expect(root()).toHaveAttribute('data-variant', 'plain')
    expect(root()).not.toHaveClass('border')

    rerender(<PatientTable patients={patients} now={now} sortable={false} variant="striped" />)
    expect(root()).toHaveAttribute('data-variant', 'striped')
    expect(bodyRows()[1]).toHaveClass('even:bg-muted/40')

    rerender(<PatientTable patients={patients} now={now} sortable={false} variant="grid" />)
    expect(root()).toHaveAttribute('data-variant', 'grid')
    expect(root()).toHaveClass('border')
  })

  it('keeps every column in every variant', () => {
    for (const variant of ['default', 'plain', 'striped', 'grid'] as const) {
      const { unmount } = render(
        <PatientTable patients={patients} now={now} sortable={false} variant={variant} />,
      )
      expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
        'Patient',
        'MRN',
        'Age',
        'Allergies',
        'Last visit',
        'Status',
      ])
      expect(bodyRows()).toHaveLength(3)
      unmount()
    }
  })

  it('drops the avatar and secondary lines in dense mode but keeps the facts', () => {
    render(<PatientTable patients={patients} now={now} sortable={false} dense />)
    const root = screen.getByRole('table').closest('[data-slot="patient-table"]')
    expect(root).toHaveAttribute('data-dense', 'true')
    const first = within(bodyRows()[0]!)
    expect(first.queryByText('MS')).not.toBeInTheDocument()
    expect(first.queryByText('female')).not.toBeInTheDocument()
    expect(first.queryByText('12 Apr 1990')).not.toBeInTheDocument()
    expect(first.getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(first.getByText('36 y')).toBeInTheDocument()
    expect(first.getByText('MRN-00042')).toBeInTheDocument()
    expect(first.getByRole('list', { name: 'Allergies' })).toBeInTheDocument()
  })

  it('exports the variant classes for consumers composing their own wrapper', () => {
    expect(patientTableVariants({ variant: 'plain' })).not.toContain('border')
    expect(patientTableVariants({ variant: 'grid', dense: true })).toContain('text-xs')
  })
})
