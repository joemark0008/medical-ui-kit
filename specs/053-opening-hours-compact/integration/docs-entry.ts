  {
    name: 'opening-hours-compact',
    exportName: 'OpeningHoursCompact',
    title: 'Opening Hours (compact)',
    designOf: 'opening-hours',
    design: 'Compact',
    type: 'component',
    category: 'site',
    description:
      "Today's hours large with the open-now line, and the week as a small seven-day strip: the day initial and the hours, or Closed in words. Holiday and special hours, day notes, the emergency line and the note sit below. Same record, props and time-zone logic as the table design.",
    dependsOn: ['opening-hours', 'medkit-utils', 'medkit-theme'],
    demo: OpeningHoursCompactDemo,
    demoSource: openingHoursCompactDemoSource,
    source: openingHoursCompactSource,
    usage: `import { OpeningHoursCompact } from '@/components/opening-hours-compact'

<OpeningHoursCompact
  hours={{
    timeZone: 'Asia/Manila',
    regular: [
      { day: 1, ranges: [{ open: '08:00', close: '12:00' }, { open: '13:00', close: '17:00' }] },
      { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
      { day: 6, ranges: [{ open: '09:00', close: '12:00' }], note: 'Walk-in only' },
    ],
    exceptions: [{ date: '2026-12-25', label: 'Christmas Day', ranges: [] }],
    emergency: 'Emergency department open 24 hours',
  }}
/>`,
    props: [
      {
        name: 'hours',
        type: 'OpeningHours',
        description:
          'regular (day 0–6 with HH:MM ranges and a note), exceptions (date, label, ranges), timeZone, emergency, note.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference time for today and the status; defaults to now.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Opening hours".' },
      {
        name: 'showStatus',
        type: 'boolean',
        description: "Open-now line under today's hours (default true).",
      },
      {
        name: 'showExceptions',
        type: 'boolean',
        description: 'List exceptions on or after today (default true).',
      },
      { name: 'weekStart', type: "'monday' | 'sunday'", description: 'First day of the strip.' },
      { name: 'locale', type: 'string', description: 'Locale for times and dates.' },
      { name: 'closedLabel', type: 'string', description: 'Word for a day with no hours.' },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'muted'",
        description: 'Look, from openingHoursCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller type.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
