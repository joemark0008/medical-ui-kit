  {
    name: 'immunization-list-grid',
    exportName: 'ImmunizationListGrid',
    title: 'Immunization List (grid)',
    designOf: 'immunization-list',
    design: 'Grid',
    type: 'component',
    category: 'clinical',
    description:
      'The vaccination record laid out like a printed vaccination card: one row per vaccine, one column per dose plus Booster. Each cell holds the date given, or the record\'s own word (Due, Overdue, Refused, Contraindicated, Not given) with its date, so gaps in a series stand out. Never computes that a dose is overdue.',
    dependsOn: [
      'badge',
      'button',
      'card',
      'skeleton',
      'table',
      'immunization-list',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: ImmunizationListGridDemo,
    demoSource: immunizationListGridDemoSource,
    source: immunizationListGridSource,
    usage: `import { ImmunizationListGrid } from '@/components/immunization-list-grid'

<ImmunizationListGrid
  variant="ledger"
  title="Vaccination record"
  immunizations={[
    { vaccine: 'Hepatitis B', date: '2023-12-01', series: { dose: 1, of: 3 }, lot: 'HB-2311A' },
    { vaccine: 'Hepatitis B', date: '2024-01-05', series: { dose: 2, of: 3 } },
    { vaccine: 'MMR', status: 'overdue', dueDate: '2026-02-14', series: { dose: 2, of: 2 } },
    { vaccine: 'Tdap', status: 'due', dueDate: '2027-01-15', doseLabel: 'Booster' },
  ]}
  onSelect={(dose) => openDose(dose)}
/>`,
    props: [
      {
        name: 'immunizations',
        type: 'Immunization[] (the shared record)',
        description:
          'The doses. series.dose picks the column; a "Booster" doseLabel goes to the Booster column; other doses fill the first free column of their vaccine.',
        required: true,
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'none: "No immunizations recorded" (with recordedAt / recordedBy). unknown: "Immunization history not available". Defaults to known with entries, unknown without.',
      },
      {
        name: 'minColumns',
        type: 'number',
        description: 'Show at least this many Dose columns (a blank card). Default 1.',
      },
      {
        name: 'onSelect',
        type: '(immunization: Immunization) => void',
        description:
          'When given, each dose in a cell is a button named "<vaccine>, <column>: <status>".',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the name of the region and table. Default "Immunizations".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'recordedAt / recordedBy',
        type: 'DateInput / string',
        description: 'When and by whom "No immunizations recorded" was recorded (status none).',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'ledger'",
        description:
          'Framed card with ruled rows, no frame, or every cell ruled like a printed card. Classes are exported as immunizationListGridVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter cells, no frame; lot and note move to the cell tooltip.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
