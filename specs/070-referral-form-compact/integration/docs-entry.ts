  {
    name: 'referral-form-compact',
    exportName: 'ReferralFormCompact',
    title: 'Referral Form (compact)',
    designOf: 'referral-form',
    design: 'Compact',
    type: 'component',
    category: 'workflow',
    description:
      'The referral form packed for a side sheet: labels left of their inputs on wide containers and above them on narrow ones, the priority as a segmented Routine / Urgent / STAT toggle, and the send button in a footer row. Same values, validation and onSubmit as the form design.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'select',
      'separator',
      'textarea',
      'toggle-group',
      'referral-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: ReferralFormCompactDemo,
    demoSource: referralFormCompactDemoSource,
    source: referralFormCompactSource,
    usage: `import { ReferralFormCompact } from '@/components/referral-form-compact'

<Sheet>
  <SheetContent>
    <ReferralFormCompact
      specialties={['Cardiology', 'Dermatology', 'Neurology']}
      onSubmit={async (values) => {
        await fetch('/api/referrals', { method: 'POST', body: JSON.stringify(values) })
      }}
    />
  </SheetContent>
</Sheet>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: ReferralValues) => void | Promise<void>',
        description:
          'Receives the same record as ReferralForm; a promise drives the sending and sent states.',
        required: true,
      },
      { name: 'initial', type: 'Partial<ReferralValues>', description: 'Pre-filled values.' },
      {
        name: 'specialties',
        type: 'string[]',
        description: 'Specialties to choose from; without them the specialty is typed.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Referral".' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Send referral".',
      },
      { name: 'now', type: 'Date', description: 'A see-by date before it is refused.' },
      {
        name: 'variant',
        type: "'default' | 'card' | 'muted'",
        description: 'No frame (for a sheet), card or muted panel, from referralFormCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows and shorter text areas.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
