  {
    name: 'location-card-compact',
    exportName: 'LocationCardCompact',
    title: 'Location Card (compact)',
    designOf: 'location-card',
    design: 'Compact',
    type: 'component',
    category: 'site',
    description:
      "One row per site for lists of many locations: the name with the main-location word, the address on one line, the open state in words with today's hours, and Call and Directions buttons. Wraps under the name on narrow containers. LocationListCompact lists every site with the main one first.",
    dependsOn: [
      'badge',
      'button',
      'skeleton',
      'location-card',
      'opening-hours',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: LocationCardCompactDemo,
    demoSource: locationCardCompactDemoSource,
    source: locationCardCompactSource,
    usage: `import { LocationCardCompact, LocationListCompact } from '@/components/location-card-compact'

<LocationCardCompact
  location={{
    id: 'main',
    name: 'Rizal Avenue Clinic',
    primary: true,
    address: { line1: '12 Rizal Ave', city: 'Quezon City', postalCode: '1100' },
    phone: '+63 900 000 0100',
    mapUrl: 'https://maps.example.org/rizal',
    hours: { timeZone: 'Asia/Manila', regular: [{ day: 1, ranges: [{ open: '08:00', close: '17:00' }] }] },
  }}
/>

// every site, main one first
<LocationListCompact locations={locations} onSelect={(l) => navigate(l.id)} />`,
    props: [
      {
        name: 'location',
        type: 'Location',
        description:
          'id, name, address, phone, mapUrl, hours, primary (the other fields are kept for the card design).',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: "Reference time for today's hours; defaults to now.",
      },
      {
        name: 'showHours',
        type: 'boolean',
        description: "Open state and today's hours (default true).",
      },
      {
        name: 'showMap / layout',
        type: 'boolean / string',
        description: 'Accepted so the designs swap without changes; the row has no map.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered after the Call and Directions buttons.',
      },
      {
        name: 'onSelect',
        type: '(location) => void',
        description: 'Makes the site name a button (click, Enter, Space).',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the location.' },
      { name: 'locale', type: 'string', description: 'Locale for times.' },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'flush'",
        description: 'Framed row, border only, or a bottom rule for edge-to-edge lists.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
      {
        name: 'LocationListCompact',
        type: '{ locations, emptyMessage, ...row props }',
        description:
          'Every site as a row, main location first; "No locations listed" when empty.',
      },
    ],
  },
