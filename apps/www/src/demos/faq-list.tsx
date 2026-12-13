import { useState } from 'react'
import { FaqList, type FaqListVariant } from '@registry/medkit/faq-list/faq-list'
import type { FaqEntry } from '@/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: FaqListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'card', label: 'Card' },
]

// Fictional clinic; general information only.
const entries: FaqEntry[] = [
  {
    id: 'book',
    question: 'How do I book an appointment?',
    answer:
      'Call reception on +63 900 000 0000 or use the appointment request form. We confirm by text or email within one working day.',
    topic: 'Appointments',
  },
  {
    id: 'cancel',
    question: 'Can I cancel or reschedule?',
    answer:
      'Yes. Let us know at least 24 hours before your visit so the slot can go to someone else.',
    topic: 'Appointments',
  },
  {
    id: 'bring',
    question: 'What should I bring to my first visit?',
    answer:
      'A photo ID, your insurance or HMO card, a list of medicines you take and any recent results you have.',
    topic: 'Appointments',
  },
  {
    id: 'insurance',
    question: 'Which insurers do you accept?',
    answer: 'See the insurance list on this page. Coverage depends on your plan; bring your card.',
    topic: 'Billing',
  },
  {
    id: 'pay',
    question: 'How can I pay?',
    answer: 'Cash, credit and debit cards, GCash and bank transfer.',
    topic: 'Billing',
  },
  {
    id: 'parking',
    question: 'Is there parking?',
    answer: 'Yes, on Mabini Street beside the main entrance, with step-free access to reception.',
  },
]

export function FaqListDemo() {
  const [variant, setVariant] = useState<FaqListVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Block look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as FaqListVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
      </div>
      <FaqList
        entries={entries}
        note="Can't find your question? Call reception and we will help."
        searchable
        defaultOpenId="book"
        variant={variant}
        dense={dense}
      />
    </div>
  )
}
