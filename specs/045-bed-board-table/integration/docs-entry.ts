  {
    name: 'bed-board-table',
    exportName: 'BedBoardTable',
    title: 'Bed Board (table)',
    designOf: 'bed-board',
    design: 'Table',
    type: 'component',
    category: 'workflow',
    description:
      "The bed board as a table for a nurse station on desktop: one row per bed under bay row headers with each bay's counts. Bed, status as an icon and a word, the patient with sex, age and MRN, triage, length of stay, flags and note.",
    dependsOn: [
      'badge',
      'button',
      'card',
      'skeleton',
      'table',
      'bed-board',
      'triage-badge',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: BedBoardTableDemo,
    demoSource: bedBoardTableDemoSource,
    source: bedBoardTableSource,
    usage: `import { BedBoardTable } from '@/components/bed-board-table'

<BedBoardTable
  title="Ward 3 West"
  beds={beds}
  bays={['Bay A', 'Bay B', 'Side rooms']}
  onSelect={(bed) => openBed(bed)}
/>

// a full-screen station list: zebra rows, tighter
<BedBoardTable beds={beds} variant="striped" dense />`,
    props: [
      {
        name: 'beds',
        type: 'Bed[]',
        description:
          'The same records as Bed Board, from medkit-utils: label, bay, status, patient, triageLevel, admittedAt, flags, note.',
        required: true,
      },
      {
        name: 'bays',
        type: 'readonly string[]',
        description: 'Bay order; bays not listed follow in first-seen order.',
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference time for ages and lengths of stay. Fix it in tests.',
      },
      {
        name: 'onSelect',
        type: '(bed: Bed) => void',
        description: 'When given, each bed label is a button named "Bed <label>".',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the name of the region and table. Default "Beds".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingTiles, default 6) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card (default), no frame, or no frame with zebra rows. Classes are exported as bedBoardTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter rows, the patient on one line without the MRN.',
      },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the root card.',
      },
    ],
  },
