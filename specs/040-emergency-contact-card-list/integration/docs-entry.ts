  {
    name: 'emergency-contact-card-list',
    exportName: 'EmergencyContactCardList',
    title: 'Emergency Contact Card (list)',
    designOf: 'emergency-contact-card',
    design: 'List',
    type: 'component',
    category: 'patient',
    description:
      'The emergency contacts as one ruled row each: name and relationship, the call link prominent with the number in full, "Call first" in words on the primary, alternate phone and language under the name.',
    dependsOn: ['button', 'skeleton', 'emergency-contact-card', 'medkit-utils', 'medkit-theme'],
    demo: EmergencyContactCardListDemo,
    demoSource: emergencyContactCardListDemoSource,
    source: emergencyContactCardListSource,
    usage: `import { EmergencyContactCardList } from '@/components/emergency-contact-card-list'

<EmergencyContactCardList
  contacts={[
    { name: 'Rosa Santos', relationship: 'Mother', phone: '0917 555 0133', primary: true },
    { name: 'Pedro Santos', relationship: 'Brother', phone: '0917 555 0144' },
  ]}
  variant="plain"
  dense
/>`,
    props: [
      {
        name: 'contacts',
        type: 'EmergencyContact[] (the shared record)',
        description:
          'Name, relationship, phone, alternatePhone, language and primary. Email, address and note stay on the card design.',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description: 'Framed panel, a plain list, or a quiet muted band.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows and a smaller call button.' },
      {
        name: 'sort',
        type: "'primary' | 'none'",
        description: 'The primary contact first (default), or the input order.',
      },
      {
        name: 'onSelect',
        type: '(contact: EmergencyContact) => void',
        description: 'Makes each name a button that reports the contact.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading. Defaults to "Emergency contacts".' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the heading row.' },
      { name: 'loading', type: 'boolean', description: 'Show placeholder rows.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Default 2.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
