  {
    name: 'allergy-list-table',
    exportName: 'AllergyListTable',
    title: 'Allergy List (table)',
    type: 'component',
    category: 'patient',
    designOf: 'allergy-list',
    design: 'Table',
    description:
      'Table design of the allergy list for reconciliation screens. The same AllergyEntry record as the list, one row per entry in the same order (highest severity first, refuted last): Allergen (with the note), Type ("Drug allergy", "Food intolerance"), Reaction, Severity in words, Recorded (onset and who recorded it, when) and Status (Confirmed, Unconfirmed, Refuted). Life-threatening rows are tinted in the critical tone and severe rows edged in the abnormal tone; refuted entries are struck through and muted. On a narrow container Type and Recorded fold under the allergen. "No known allergies" and "Allergy status not assessed" stay explicit, distinct states.',
    dependsOn: ['skeleton', 'table', 'allergy-list', 'medkit-utils', 'medkit-theme'],
    demo: AllergyListTableDemo,
    demoSource: allergyListTableDemoSource,
    source: allergyListTableSource,
    usage: `import { AllergyListTable } from '@/components/allergy-list-table'

<AllergyListTable
  allergies={[
    { id: 'a1', allergen: 'Penicillin', category: 'drug', severity: 'life-threatening', reactions: ['Anaphylaxis'], verification: 'confirmed', onset: '2019-03-02' },
    { id: 'a2', allergen: 'Lactose', category: 'food', type: 'intolerance', severity: 'mild', verification: 'unconfirmed' },
  ]}
  selectedId={selectedId}
  onSelect={(entry) => setSelectedId(entry.id)}
  renderActions={(entry) => <Button size="sm" variant="outline">Review</Button>}
/>

// asked, nothing known
<AllergyListTable allergies={[]} status="none" recordedBy="Dr Reyes" />`,
    props: [
      {
        name: 'allergies',
        type: 'AllergyEntry[]',
        description:
          'The same record as allergy-list: allergen, category, type, severity, reactions, onset, note, verification, recordedAt, recordedBy. id is used for keys and selection.',
        required: true,
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'known when there are entries, otherwise unknown ("Allergy status not assessed"). none shows "No known allergies" with recordedAt/recordedBy.',
      },
      {
        name: 'sort',
        type: "'severity' | 'none'",
        description: 'severity (default): highest first, refuted last, as in the list. none: input order.',
      },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(entry: AllergyEntry) => void',
        description: 'Makes rows interactive: click, Enter or Space.',
      },
      {
        name: 'renderActions',
        type: '(entry: AllergyEntry) => ReactNode',
        description: 'Adds an Actions column; clicks and keys inside it do not select the row.',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'recordedAt / recordedBy',
        type: 'string | Date / string',
        description: 'When and by whom "No known allergies" was recorded.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Look: framed (default), no frame for embedding, or zebra rows. Classes are exported as allergyListTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller type, tighter cells, no note, Recorded on one line.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholder rows and aria-busy.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Defaults to 4.' },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root; className is merged.',
      },
    ],
  },
