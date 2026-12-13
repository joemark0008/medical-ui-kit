import { FaqListTabs } from '@registry/medkit/faq-list-tabs/faq-list-tabs'
import type { FaqEntry } from '@/lib/medkit'

// Fictional clinic; general information only.
const entries: FaqEntry[] = [
  {
    id: 'tabs-book',
    question: 'How do I book an appointment?',
    answer:
      'Call reception on +63 900 000 0000 or use the appointment request form. We confirm by text or email within one working day.',
    topic: 'Appointments',
  },
  {
    id: 'tabs-cancel',
    question: 'Can I cancel or reschedule?',
    answer:
      'Yes. Let us know at least 24 hours before your visit so the slot can go to someone else.',
    topic: 'Appointments',
  },
  {
    id: 'tabs-bring',
    question: 'What should I bring to my first visit?',
    answer:
      'A photo ID, your insurance or HMO card, a list of medicines you take and any recent results you have.',
    topic: 'Appointments',
  },
  {
    id: 'tabs-insurance',
    question: 'Which insurers do you accept?',
    answer: 'See the insurance list on this page. Coverage depends on your plan; bring your card.',
    topic: 'Billing',
  },
  {
    id: 'tabs-pay',
    question: 'How can I pay?',
    answer: 'Cash, credit and debit cards, GCash and bank transfer.',
    topic: 'Billing',
  },
  {
    id: 'tabs-results',
    question: 'How do I get my laboratory results?',
    answer: 'By email once they are released, or printed at the laboratory counter with your ID.',
    topic: 'Tests and results',
  },
  {
    id: 'tabs-parking',
    question: 'Is there parking?',
    answer: 'Yes, on Mabini Street beside the main entrance, with step-free access to reception.',
  },
]

export function FaqListTabsDemo() {
  return (
    <div className="flex flex-col gap-10">
      <FaqListTabs entries={entries} note="Topics as tabs; link to any answer with #its-id." />
      <FaqListTabs
        entries={entries}
        title="Help for patients"
        orientation="vertical"
        variant="card"
        searchable
        defaultOpenId="tabs-pay"
      />
      <div className="max-w-sm">
        <FaqListTabs
          entries={entries}
          title="FAQ"
          variant="plain"
          dense
          orientation="vertical"
          headingLevel={3}
        />
      </div>
    </div>
  )
}
