  {
    name: 'faq-list-tabs',
    exportName: 'FaqListTabs',
    title: 'FAQ List (tabs)',
    designOf: 'faq-list',
    design: 'Tabs',
    type: 'component',
    category: 'site',
    description:
      'The FAQ with its topics as tabs (or a side list) and the chosen topic’s questions as an accordion. A #id link opens the entry in its topic; the search covers every topic and each tab says how many questions match. Same FaqEntry records.',
    dependsOn: ['tabs', 'accordion', 'input', 'faq-list', 'medkit-utils'],
    demo: FaqListTabsDemo,
    demoSource: faqListTabsDemoSource,
    source: faqListTabsSource,
    usage: `import { FaqListTabs } from '@/components/faq-list-tabs'

<FaqListTabs
  entries={[
    { id: 'book', question: 'How do I book?', answer: 'Call reception or use the form.', topic: 'Appointments' },
    { id: 'pay', question: 'How can I pay?', answer: 'Cash, cards and GCash.', topic: 'Billing' },
    { id: 'parking', question: 'Is there parking?', answer: 'Yes, on Mabini Street.' },
  ]}
  orientation="vertical"
  searchable
/>

// /faq#pay opens "How can I pay?" under Billing`,
    props: [
      {
        name: 'entries',
        type: 'FaqEntry[]',
        description: 'The same records as FAQ List: id, question, answer, topic. Grouped with groupFaq.',
        required: true,
      },
      {
        name: 'orientation',
        type: "'horizontal' | 'vertical'",
        description:
          'Topics as tabs above the answers (default), or a side list on wide containers (stacked on narrow ones; Up/Down move).',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Frequently asked questions".' },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'grouped',
        type: 'boolean',
        description: 'Topics as tabs. Defaults to true when any entry has a topic; false gives one accordion.',
      },
      {
        name: 'type',
        type: "'single' | 'multiple'",
        description: 'One answer open at a time (collapsible), or several. Default single.',
      },
      {
        name: 'defaultOpenId',
        type: 'string',
        description: 'Entry open at first render, in its topic. A matching #id in the address wins.',
      },
      { name: 'openId', type: 'string', description: 'Controlled open entry (single).' },
      {
        name: 'onOpenChange',
        type: '(id: string | undefined) => void',
        description: 'Called with the open entry, or undefined when all are closed.',
      },
      {
        name: 'searchable',
        type: 'boolean',
        description:
          'Search box over every topic; topics without matches drop out and the status line reads "N questions" or "No questions match".',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title. Default 2.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'card'",
        description:
          'Pill tabs with rules (default), underlined tabs without rules, or a framed card. Classes are exported as faqListTabsVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter questions and a smaller heading.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
