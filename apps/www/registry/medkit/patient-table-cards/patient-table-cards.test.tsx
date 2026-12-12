import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  PatientTableCards,
  patientTableCardsVariants,
  type PatientTableCardsPatient,
} from './patient-table-cards'

const now = new Date('2026-12-12T00:00:00Z')

const patients: PatientTableCardsPatient[] = [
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

function list() {
  return screen.getByRole('list', { name: 'Patients' })
}

/** Direct cards only; allergy lists inside a card have their own list items. */
function cards() {
  const ul = list()
  return within(ul)
    .getAllByRole('listitem')
    .filter((li) => li.parentElement === ul)
}

describe('PatientTableCards', () => {
  it('renders one card per patient with identity, age, status and allergies', () => {
    render(<PatientTableCards patients={patients} now={now} />)
    const all = cards()
    expect(all).toHaveLength(3)
    const first = within(all[0]!)
    expect(first.getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(first.getByText('MRN-00042')).toBeInTheDocument()
    expect(first.getByText('36 y')).toBeInTheDocument()
    expect(first.getByText('12 Apr 1990')).toBeInTheDocument()
    expect(first.getByText('30 Nov 2026')).toBeInTheDocument()
    expect(first.getByText('Active')).toBeInTheDocument()
    expect(
      within(first.getByRole('list', { name: 'Allergies' }))
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(['Penicillin', 'Latex', '+1'])
    expect(within(all[1]!).getByText('None known')).toBeInTheDocument()
    expect(within(all[2]!).getByLabelText('Allergies unknown')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows the empty message and the loading placeholders', () => {
    const { rerender } = render(<PatientTableCards patients={[]} now={now} />)
    expect(within(list()).getByText('No patients')).toBeInTheDocument()
    rerender(<PatientTableCards patients={[]} now={now} loading loadingCards={4} />)
    expect(list()).toHaveAttribute('aria-busy', 'true')
    expect(cards()).toHaveLength(4)
    expect(screen.queryByText('No patients')).not.toBeInTheDocument()
  })

  it('selects with the mouse and the keyboard and marks the selected card', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<PatientTableCards patients={patients} now={now} onSelect={onSelect} selectedId="p2" />)
    const all = cards()
    expect(all[1]).toHaveAttribute('aria-current', 'true')
    expect(all[0]).not.toHaveAttribute('aria-current')

    await user.click(screen.getByRole('button', { name: 'Maria Clara Santos' }))
    expect(onSelect).toHaveBeenLastCalledWith(patients[0])

    // The clicked button holds focus; two tabs reach the third card.
    await user.tab()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Juan Dela Cruz' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(patients[2])
  })

  it('keeps action clicks from selecting the card', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onOpen = vi.fn()
    render(
      <PatientTableCards
        patients={patients}
        now={now}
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

  it('exposes the look as data attributes and keeps every card in every variant', () => {
    for (const variant of ['default', 'plain'] as const) {
      const { unmount } = render(
        <PatientTableCards patients={patients} now={now} variant={variant} />,
      )
      expect(list()).toHaveAttribute('data-variant', variant)
      expect(cards()).toHaveLength(3)
      unmount()
    }
    render(<PatientTableCards patients={patients} now={now} variant="plain" />)
    expect(list()).not.toHaveClass('[&>li]:border')
  })

  it('drops the avatar and the detail list in dense mode but keeps the facts', () => {
    render(<PatientTableCards patients={patients} now={now} dense />)
    expect(list()).toHaveAttribute('data-dense', 'true')
    const first = within(cards()[0]!)
    expect(first.queryByText('MS')).not.toBeInTheDocument()
    expect(first.queryByText('12 Apr 1990')).not.toBeInTheDocument()
    expect(first.getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(first.getByText('36 y')).toBeInTheDocument()
    expect(first.getByText('MRN-00042')).toBeInTheDocument()
    expect(first.getByText('Active')).toBeInTheDocument()
    expect(first.getByRole('list', { name: 'Allergies' })).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(patientTableCardsVariants({ variant: 'default' })).toContain('[&>li]:border')
    expect(patientTableCardsVariants({ variant: 'plain', dense: true })).toContain('gap-2')
  })
})
