  {
    name: 'clinic-hero-centered',
    exportName: 'ClinicHeroCentered',
    title: 'Clinic Hero (centered)',
    designOf: 'clinic-hero',
    design: 'Centered',
    type: 'component',
    category: 'site',
    description:
      'Centred, full-bleed design of the clinic hero: the copy, calls to action, facts and trust line in one centred column across the page. An image becomes the backdrop of the whole section behind a scrim in the surface colour; other media sits full width under the copy. Same props as Clinic Hero.',
    dependsOn: ['button', 'clinic-hero', 'medkit-utils'],
    demo: ClinicHeroCenteredDemo,
    demoSource: clinicHeroCenteredDemoSource,
    source: clinicHeroCenteredSource,
    usage: `import { ClinicHeroCentered } from '@/components/clinic-hero-centered'

<ClinicHeroCentered
  eyebrow="Family medicine in Quezon City"
  headline="Care for every family, close to home"
  copy="Same-week appointments, extended hours and doctors who take time to listen."
  primaryAction={{ label: 'Book an appointment', href: '/book', icon: CalendarCheck }}
  secondaryAction={{ label: 'Call +63 900 000 0000', href: 'tel:+639000000000', icon: Phone }}
  facts={[{ label: 'Open today', value: '08:00–17:00' }, { label: 'Walk-ins', value: 'Welcome' }]}
  accreditations={[{ label: 'DOH licensed' }, { label: 'PhilHealth accredited' }]}
  image={{ src: '/lobby.jpg', alt: '' }}
/>`,
    props: [
      { name: 'headline', type: 'string', description: 'The heading.', required: true },
      {
        name: 'headingLevel',
        type: '1 | 2',
        description: 'h1 on a landing page (default), h2 further down.',
      },
      { name: 'eyebrow', type: 'string', description: 'Short line above the headline.' },
      { name: 'copy', type: 'string', description: 'Supporting paragraph.' },
      {
        name: 'primaryAction',
        type: '{ label, href, icon? }',
        description: 'Primary call to action, a link styled as the primary button.',
      },
      {
        name: 'secondaryAction',
        type: '{ label, href, icon? }',
        description: 'Secondary call to action, an outline button link.',
      },
      {
        name: 'facts',
        type: '{ label, value }[]',
        description: 'Short facts in a framed description list.',
      },
      {
        name: 'accreditations',
        type: 'Accreditation[]',
        description: 'Trust line: logos or names, linked when href is given.',
      },
      {
        name: 'image',
        type: '{ src, alt }',
        description:
          'Full-bleed backdrop behind a scrim; alt "" marks it decorative. Ignored when media is given.',
      },
      { name: 'media', type: 'ReactNode', description: 'Any media, full width under the copy.' },
      {
        name: 'align',
        type: "'center' | 'start'",
        description: 'Alignment of the column. Default: center.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Surface and scrim: page (default), muted band, or none with a lighter scrim. Classes are exported as clinicHeroCenteredVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and a smaller headline.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
