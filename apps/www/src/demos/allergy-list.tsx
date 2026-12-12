import { AllergyList, type AllergyEntry } from '@registry/medkit/allergy-list/allergy-list'
import { Button } from '@/components/ui/button'

// Fictional record.
const allergies: AllergyEntry[] = [
  {
    id: 'al-1',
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
    id: 'al-2',
    allergen: 'Peanut',
    category: 'food',
    severity: 'severe',
    reactions: ['Angioedema', 'Wheeze'],
    verification: 'confirmed',
  },
  {
    id: 'al-3',
    allergen: 'Latex',
    category: 'other',
    severity: 'moderate',
    reactions: ['Contact dermatitis'],
    note: 'Use nitrile gloves.',
  },
  {
    id: 'al-4',
    allergen: 'Lactose',
    category: 'food',
    type: 'intolerance',
    severity: 'mild',
    reactions: ['Bloating'],
    verification: 'unconfirmed',
  },
  {
    id: 'al-5',
    allergen: 'Codeine',
    category: 'drug',
    severity: 'severe',
    reactions: ['Nausea'],
    verification: 'refuted',
    note: 'Tolerated in 2024; reaction was dose-related nausea.',
  },
]

export function AllergyListDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <AllergyList
        allergies={allergies}
        onSelect={() => {}}
        actions={
          <Button variant="outline" size="sm">
            Record
          </Button>
        }
      />
      <div className="flex flex-col gap-4">
        <div className="bg-card rounded-xl border p-3">
          <AllergyList allergies={allergies} dense max={3} title="Allergies" />
        </div>
        <AllergyList
          allergies={[]}
          status="none"
          recordedAt="2026-02-10"
          recordedBy="Dr. A. Reyes"
        />
        <AllergyList allergies={[]} />
      </div>
    </div>
  )
}
