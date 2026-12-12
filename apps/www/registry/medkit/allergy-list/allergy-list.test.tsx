import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  AllergyItem,
  AllergyList,
  allergyProminence,
  sortAllergies,
  summarizeAllergies,
  type AllergyEntry,
} from './allergy-list'

// Fictional data.
const entries: AllergyEntry[] = [
  { id: 'a1', allergen: 'Sulfonamides', category: 'drug', severity: 'mild', reactions: ['Rash'] },
  {
    id: 'a2',
    allergen: 'Penicillin',
    category: 'drug',
    severity: 'life-threatening',
    reactions: ['Anaphylaxis', 'Urticaria'],
    onset: '2019-03-02',
    verification: 'confirmed',
    recordedAt: '2026-01-03',
    recordedBy: 'N. Panganiban, RN',
  },
  { id: 'a3', allergen: 'Peanut', category: 'food', severity: 'severe', reactions: ['Angioedema'] },
  {
    id: 'a4',
    allergen: 'Lactose',
    category: 'food',
    type: 'intolerance',
    severity: 'moderate',
    reactions: ['Bloating'],
    verification: 'unconfirmed',
  },
  { id: 'a5', allergen: 'Codeine', category: 'drug', severity: 'severe', verification: 'refuted' },
  { id: 'a6', allergen: 'Latex', category: 'other' },
]

function row(allergen: string) {
  return screen.getByText(allergen).closest('[data-slot="allergy-item"]') as HTMLElement
}

describe('sortAllergies', () => {
  it('orders by severity, refuted last, stable within a group', () => {
    expect(sortAllergies(entries).map((e) => e.allergen)).toEqual([
      'Penicillin',
      'Peanut',
      'Lactose',
      'Sulfonamides',
      'Latex',
      'Codeine',
    ])
    const two = [entries[2], { ...entries[2], allergen: 'Tree nut' }]
    expect(sortAllergies(two).map((e) => e.allergen)).toEqual(['Peanut', 'Tree nut'])
    expect(sortAllergies(entries, 'none')).toBe(entries)
  })
  it('derives prominence and counts', () => {
    expect(allergyProminence(entries[1])).toBe('critical')
    expect(allergyProminence(entries[2])).toBe('abnormal')
    expect(allergyProminence(entries[4])).toBeNull()
    expect(allergyProminence(entries[0])).toBeNull()
    expect(summarizeAllergies(entries)).toEqual({ lifeThreatening: 1, severe: 1, total: 5 })
  })
})

describe('AllergyList', () => {
  it('lists entries most dangerous first with words for everything', () => {
    render(<AllergyList allergies={entries} />)
    expect(screen.getByText('Allergies')).toBeInTheDocument()
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(6)
    expect(items[0]).toHaveTextContent('Penicillin')

    const pen = row('Penicillin')
    expect(pen).toHaveAttribute('data-prominence', 'critical')
    expect(pen).toHaveClass('bg-medkit-critical-soft')
    expect(within(pen).getByText('Life-threatening')).toHaveClass('text-medkit-critical')
    expect(within(pen).getByText('Anaphylaxis, Urticaria')).toBeInTheDocument()
    expect(within(pen).getByText('Drug')).toBeInTheDocument()
    expect(
      within(pen).getByText('Onset 2 Mar 2019 · Recorded 3 Jan 2026 by N. Panganiban, RN'),
    ).toBeInTheDocument()

    const peanut = row('Peanut')
    expect(peanut).toHaveAttribute('data-prominence', 'abnormal')
    expect(within(peanut).getByText('Severe')).toHaveClass('text-medkit-abnormal')

    const lactose = row('Lactose')
    expect(lactose).toHaveAttribute('data-prominence', 'none')
    expect(within(lactose).getByText('Intolerance')).toBeInTheDocument()
    expect(within(lactose).getByText('Unconfirmed')).toBeInTheDocument()
    expect(within(lactose).getByText('Moderate')).not.toHaveClass('text-medkit-abnormal')

    const codeine = row('Codeine')
    expect(codeine).toHaveAttribute('data-prominence', 'none')
    expect(within(codeine).getByText('Refuted')).toBeInTheDocument()
    expect(within(codeine).getByText('Codeine')).toHaveClass('line-through')

    expect(within(row('Latex')).getByText('Severity not recorded')).toBeInTheDocument()
    expect(within(row('Latex')).getByText('No reaction recorded')).toBeInTheDocument()

    expect(screen.getByText('1 life-threatening')).toBeInTheDocument()
    expect(screen.getByText('1 severe')).toBeInTheDocument()
  })

  it('tells "no known allergies" from "not assessed"', () => {
    const { rerender } = render(
      <AllergyList
        allergies={[]}
        status="none"
        recordedAt="2026-02-10"
        recordedBy="Dr. A. Reyes"
      />,
    )
    const none = screen.getByText('No known allergies').closest('[data-slot="allergy-status"]')
    expect(none).toHaveAttribute('data-status', 'none')
    expect(screen.getByText('Recorded 10 Feb 2026 by Dr. A. Reyes')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()

    rerender(<AllergyList allergies={[]} />)
    expect(screen.queryByText('No known allergies')).not.toBeInTheDocument()
    expect(screen.getByText('Allergy status not assessed')).toHaveClass('text-medkit-abnormal')
    expect(
      screen.getByText('Allergy status not assessed').closest('[data-slot="allergy-status"]'),
    ).toHaveAttribute('data-status', 'unknown')

    rerender(<AllergyList allergies={entries} />)
    expect(screen.queryByText('No known allergies')).not.toBeInTheDocument()
    expect(screen.queryByText('Allergy status not assessed')).not.toBeInTheDocument()

    rerender(<AllergyList allergies={[]} loading />)
    expect(screen.queryByText('Allergy status not assessed')).not.toBeInTheDocument()
    expect(screen.getByText('Allergies').closest('[data-slot="allergy-list"]')).toHaveAttribute(
      'aria-busy',
      'true',
    )
    expect(document.querySelectorAll('[data-slot="allergy-skeleton"]')).toHaveLength(3)
  })

  it('collapses long lists and fits a banner in dense mode', async () => {
    const user = userEvent.setup()
    render(<AllergyList allergies={entries} dense max={2} />)
    expect(screen.queryByText('Allergies')).not.toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Penicillin')
    const pen = row('Penicillin')
    expect(within(pen).getByText('Anaphylaxis, Urticaria')).toHaveAttribute(
      'title',
      'Anaphylaxis, Urticaria',
    )
    expect(within(pen).queryByText('Drug')).not.toBeInTheDocument()

    const more = screen.getByRole('button', { name: 'Show 4 more' })
    expect(more).toHaveAttribute('aria-expanded', 'false')
    await user.click(more)
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('reports the selected entry by mouse and keyboard, only when a handler exists', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const { rerender } = render(<AllergyList allergies={entries} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /Peanut/ }))
    expect(onSelect).toHaveBeenCalledWith(entries[2])
    screen.getByRole('button', { name: /Penicillin/ }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(entries[1])

    rerender(<AllergyList allergies={entries} />)
    expect(screen.queryByRole('button', { name: /Peanut/ })).not.toBeInTheDocument()
  })

  it('renders a standalone row', () => {
    render(
      <ul>
        <AllergyItem entry={entries[1]} />
      </ul>,
    )
    expect(screen.getByRole('listitem')).toHaveTextContent('Penicillin')
    expect(screen.getByText('Life-threatening')).toBeInTheDocument()
  })
})
