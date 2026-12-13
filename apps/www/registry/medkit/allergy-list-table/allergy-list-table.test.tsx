import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { AllergyEntry } from '@/components/allergy-list'
import {
  AllergyListTable,
  allergyListTableStatusMessage,
  allergyListTableVariants,
  allergyTableColumnLabel,
  allergyTableColumns,
} from './allergy-list-table'

const variants = ['default', 'plain', 'striped'] as const

// Fictional record.
const allergies: AllergyEntry[] = [
  {
    id: 'a1',
    allergen: 'Latex',
    category: 'other',
    severity: 'moderate',
    reactions: ['Contact dermatitis'],
    note: 'Use nitrile gloves.',
  },
  {
    id: 'a2',
    allergen: 'Codeine',
    category: 'drug',
    severity: 'severe',
    reactions: ['Nausea'],
    verification: 'refuted',
  },
  {
    id: 'a3',
    allergen: 'Penicillin',
    category: 'drug',
    severity: 'life-threatening',
    reactions: ['Anaphylaxis', 'Urticaria'],
    onset: '2019-03-02',
    verification: 'confirmed',
    recordedAt: '2026-01-03',
    recordedBy: 'N. Panganiban, RN',
  },
  {
    id: 'a4',
    allergen: 'Lactose',
    category: 'food',
    type: 'intolerance',
    severity: 'mild',
    verification: 'unconfirmed',
  },
  {
    id: 'a5',
    allergen: 'Peanut',
    category: 'food',
    severity: 'severe',
    reactions: ['Angioedema'],
  },
]

function root() {
  return screen.getByRole('table').closest('[data-slot="allergy-list-table"]')!
}

function allergenOrder() {
  return Array.from(root().querySelectorAll('[data-slot="allergy-allergen"]')).map(
    (el) => el.textContent,
  )
}

function cells(allergen: string) {
  const row = screen.getByText(allergen).closest('tr')!
  return within(row).getAllByRole('cell')
}

describe('AllergyListTable', () => {
  it('renders the six column headers in order', () => {
    render(<AllergyListTable allergies={allergies} />)
    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual(
      allergyTableColumns.map((c) => allergyTableColumnLabel[c]),
    )
  })

  it('sorts like the base list: highest severity first, refuted last', () => {
    render(<AllergyListTable allergies={allergies} />)
    expect(allergenOrder()).toEqual(['Penicillin', 'Peanut', 'Latex', 'Lactose', 'Codeine'])
  })

  it('keeps the input order with sort="none"', () => {
    render(<AllergyListTable allergies={allergies} sort="none" />)
    expect(allergenOrder()).toEqual(['Latex', 'Codeine', 'Penicillin', 'Lactose', 'Peanut'])
  })

  it('shows type, reactions, severity, recorded and status in words', () => {
    render(<AllergyListTable allergies={allergies} />)
    const [, type, reaction, severity, recorded, status] = cells('Penicillin')
    expect(type).toHaveTextContent('Drug allergy')
    expect(reaction).toHaveTextContent('Anaphylaxis, Urticaria')
    expect(severity).toHaveTextContent('Life-threatening')
    expect(recorded).toHaveTextContent('Onset 2 Mar 2019')
    expect(recorded).toHaveTextContent('Recorded 3 Jan 2026 by N. Panganiban, RN')
    expect(status).toHaveTextContent('Confirmed')
    expect(cells('Lactose')[1]).toHaveTextContent('Food intolerance')
    expect(cells('Lactose')[5]).toHaveTextContent('Unconfirmed')
  })

  it('marks prominence on the row and names missing values', () => {
    render(<AllergyListTable allergies={allergies} />)
    expect(screen.getByText('Penicillin').closest('tr')).toHaveAttribute(
      'data-prominence',
      'critical',
    )
    expect(screen.getByText('Peanut').closest('tr')).toHaveAttribute('data-prominence', 'abnormal')
    expect(screen.getByText('Codeine').closest('tr')).toHaveAttribute('data-prominence', 'none')
    expect(within(cells('Lactose')[2]!).getByLabelText('No reaction recorded')).toBeInTheDocument()
    expect(
      within(cells('Peanut')[5]!).getByLabelText('Verification not recorded'),
    ).toBeInTheDocument()
  })

  it('shows the note unless dense', () => {
    const { rerender } = render(<AllergyListTable allergies={allergies} />)
    expect(screen.getByText('Use nitrile gloves.')).toBeInTheDocument()
    rerender(<AllergyListTable allergies={allergies} dense />)
    expect(screen.queryByText('Use nitrile gloves.')).not.toBeInTheDocument()
    expect(root()).toHaveAttribute('data-dense', 'true')
  })

  it('distinguishes "no known allergies" from "not assessed"', () => {
    const { rerender } = render(
      <AllergyListTable allergies={[]} status="none" recordedBy="Dr Reyes" />,
    )
    expect(screen.getByText(allergyListTableStatusMessage.none)).toBeInTheDocument()
    expect(screen.getByText('Recorded by Dr Reyes')).toBeInTheDocument()
    rerender(<AllergyListTable allergies={[]} />)
    expect(screen.getByText(allergyListTableStatusMessage.unknown)).toBeInTheDocument()
    expect(root()).toHaveAttribute('data-status', 'unknown')
  })

  it('shows placeholder rows and aria-busy while loading', () => {
    render(<AllergyListTable allergies={allergies} loading loadingRows={2} />)
    expect(root()).toHaveAttribute('aria-busy', 'true')
    expect(root().querySelectorAll('[data-slot="allergy-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Penicillin')).not.toBeInTheDocument()
  })

  it('selects rows by click and keyboard, and keeps action clicks separate', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onAction = vi.fn()
    render(
      <AllergyListTable
        allergies={allergies}
        selectedId="a3"
        onSelect={onSelect}
        renderActions={(entry) => (
          <button type="button" onClick={() => onAction(entry.id)}>
            Remove {entry.allergen}
          </button>
        )}
      />,
    )
    expect(screen.getByText('Penicillin').closest('tr')).toHaveAttribute('aria-selected', 'true')
    await user.click(screen.getByText('Latex'))
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'a1' }))
    const peanut = screen.getByText('Peanut').closest('tr')!
    peanut.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'a5' }))
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    await user.click(screen.getByRole('button', { name: 'Remove Codeine' }))
    expect(onAction).toHaveBeenCalledWith('a2')
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('forwards props and merges className', () => {
    render(<AllergyListTable allergies={allergies} className="mt-4" aria-label="Allergies" />)
    expect(root()).toHaveClass('mt-4')
    expect(root()).toHaveAttribute('aria-label', 'Allergies')
  })

  it.each(variants)('the %s look shows the same content', (variant) => {
    render(<AllergyListTable allergies={allergies} variant={variant} />)
    expect(root()).toHaveAttribute('data-variant', variant)
    expect(allergenOrder()).toEqual(['Penicillin', 'Peanut', 'Latex', 'Lactose', 'Codeine'])
    expect(cells('Penicillin')[3]).toHaveTextContent('Life-threatening')
    expect(cells('Codeine')[5]).toHaveTextContent('Refuted')
    expect(allergyListTableVariants({ variant })).toContain('@container/allergy-table')
  })
})
