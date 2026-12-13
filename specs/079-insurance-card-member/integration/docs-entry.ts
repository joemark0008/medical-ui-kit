  {
    name: 'insurance-card-member',
    exportName: 'InsuranceCardMember',
    title: 'Insurance Card (member card)',
    designOf: 'insurance-card',
    design: 'Member card',
    type: 'component',
    category: 'patient',
    description:
      'Each plan drawn like the card in the patient\'s wallet: payer and plan on a header band, the member\'s name, member and group numbers in mono, policy holder and relationship, the effective period, then copay, the payer phone as a call link and the status in words. Primary first; two cards per row on wide containers.',
    dependsOn: [
      'badge',
      'button',
      'card',
      'skeleton',
      'insurance-card',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: InsuranceCardMemberDemo,
    demoSource: insuranceCardMemberDemoSource,
    source: insuranceCardMemberSource,
    usage: `import { InsuranceCardMember } from '@/components/insurance-card-member'

<InsuranceCardMember
  memberName="Maria Clara Santos"
  coverage={[
    {
      payer: 'Bayanihan Health',
      planName: 'Silver Plus',
      memberId: 'BH-0042-7781',
      groupNumber: 'GRP-2210',
      policyHolderName: 'Maria Clara Santos',
      policyHolderRelationship: 'Self',
      effectiveFrom: '2026-01-01',
      effectiveTo: '2026-12-31',
      copay: '₱300 consultation',
      payerPhone: '+63 2 8000 1234',
    },
  ]}
/>`,
    props: [
      {
        name: 'coverage',
        type: 'InsuranceCoverage[]',
        description:
          'payer, planName, memberId, groupNumber, policyHolderName, policyHolderRelationship, status, priority, effectiveFrom, effectiveTo, copay, payerPhone, note.',
        required: true,
      },
      {
        name: 'memberName',
        type: 'string',
        description:
          'Covered person printed on every card. Defaults to the policy holder when the relationship is "Self" or not given.',
      },
      {
        name: 'sort',
        type: "'priority' | 'none'",
        description: 'Primary, secondary, tertiary (default) or the input order.',
      },
      {
        name: 'onSelect',
        type: '(coverage: InsuranceCoverage) => void',
        description: 'Makes the payer on each card a button.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading. Default "Insurance".' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered beside the heading.' },
      { name: 'loading', type: 'boolean', description: 'Card-shaped placeholders and aria-busy.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder cards. Default 2.' },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'outline'",
        description:
          'Primary-colour band, muted band or an unfilled card with a ruled band, from insuranceCardMemberVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller cards and type.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
