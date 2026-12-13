  {
    name: 'doctor-card-row',
    exportName: 'DoctorCardRow',
    title: 'Doctor Card (row)',
    designOf: 'doctor-card',
    design: 'Row',
    type: 'component',
    category: 'site',
    description:
      'One practitioner as a horizontal row for directories and search results: photo left, name with credentials, title and availability in words, then specialties, languages and sites as labelled lines, Book / View profile at the end. Wraps under the name on narrow containers.',
    dependsOn: ['avatar', 'button', 'skeleton', 'doctor-card', 'medkit-utils', 'medkit-theme'],
    demo: DoctorCardRowDemo,
    demoSource: doctorCardRowDemoSource,
    source: doctorCardRowSource,
    usage: `import { DoctorCardRow } from '@/components/doctor-card-row'

<DoctorCardRow
  practitioner={{
    id: 'd1',
    name: 'Dr. Ana Reyes',
    credentials: 'MD, FPCP',
    title: 'Consultant cardiologist',
    specialties: ['Cardiology'],
    languages: ['English', 'Filipino'],
    locationIds: ['main'],
    acceptingNewPatients: true,
    bookHref: '/book/d1',
    profileHref: '/doctors/d1',
  }}
  locations={[{ id: 'main', name: 'Main clinic', address: { line1: '12 Rizal Ave', city: 'Quezon City' } }]}
/>`,
    props: [
      {
        name: 'practitioner',
        type: 'Practitioner',
        description:
          'The same record as Doctor Card: id, name, credentials, title, specialties, languages, locationIds, acceptingNewPatients, telehealth, photoUrl, bio, profileHref, bookHref.',
        required: true,
      },
      {
        name: 'locations',
        type: 'Location[]',
        description: 'Resolves locationIds to names; unknown ids are shown as given.',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Element of the name heading; 3 by default.',
      },
      {
        name: 'onSelect',
        type: '(practitioner) => void',
        description: 'Makes the whole row a button (click, Enter, Space); links inside still work.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Replaces the default Book and View profile links at the end of the row.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the practitioner.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed row (default), no frame, or border only. Classes are exported as doctorCardRowVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller photo, tighter spacing, no bio.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
