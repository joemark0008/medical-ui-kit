  {
    name: 'insurance-list-grid',
    exportName: 'InsuranceListGrid',
    title: 'Insurance List (grid)',
    designOf: 'insurance-list',
    design: 'Grid',
    type: 'component',
    category: 'site',
    description:
      'Accepted insurers as tiles grouped by scheme: the logo or the initials, the name, the scheme and a plans summary. The same live search, payment options and note as the list design. Says "No insurers listed" when empty.',
    dependsOn: ['avatar', 'badge', 'input', 'insurance-list', 'medkit-utils'],
    demo: InsuranceListGridDemo,
    demoSource: insuranceListGridDemoSource,
    source: insuranceListGridSource,
    usage: `import { InsuranceListGrid } from '@/components/insurance-list-grid'

<InsuranceListGrid
  insurers={[
    { id: 'i1', name: 'Lakambini HealthPlan', group: 'HMO', plans: ['Gold', 'Silver'] },
    { id: 'i2', name: 'National health scheme', group: 'Government', note: 'Bring your member ID.' },
  ]}
  logos={{ i1: '/logos/lakambini.svg' }}
  paymentOptions={['Cash', 'Cards', 'GCash']}
  searchable
/>`,
    props: [
      {
        name: 'insurers',
        type: 'Insurer[]',
        description:
          'id, name, group, plans, note, href. Grouped with groupInsurers, searched with matchInsurers.',
        required: true,
      },
      {
        name: 'logos',
        type: 'Record<string, string>',
        description: "Logo image URLs keyed by insurer id; others show the insurer's initials.",
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Insurance and payment".',
      },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'paymentOptions',
        type: 'string[]',
        description: 'Ways to pay, listed after the insurers.',
      },
      { name: 'searchable', type: 'boolean', description: 'Adds a live search box.' },
      {
        name: 'grouped',
        type: 'boolean',
        description: 'Group tiles under their scheme heading (default true).',
      },
      {
        name: 'columns',
        type: '1 | 2 | 3',
        description: 'Tile density on wide containers: up to 2, 3 or 4 tiles a row (default 2).',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Level of the title; scheme headings are one below.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from insuranceListGridVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller tiles, no notes.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
