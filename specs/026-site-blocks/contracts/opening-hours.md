# opening-hours

## registry.json entry

```json
{
  "name": "opening-hours",
  "type": "registry:component",
  "title": "Opening Hours",
  "description": "Weekly opening hours as a table with today's row marked, an open-now line with the closing time or the next opening (in the site's time zone), holiday and special hours, the emergency line and a note; OpeningHoursStatus exports the status line alone for footers and location cards; default/plain/outline looks, dense.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["table", "@medkit/medkit-utils", "@medkit/medkit-theme"],
  "files": [
    { "path": "registry/medkit/opening-hours/opening-hours.tsx", "type": "registry:component" }
  ],
  "categories": ["site"]
}
```

## src/docs/registry.tsx

```tsx
import { OpeningHoursDemo } from '@/demos/opening-hours'
import openingHoursDemoSource from '@/demos/opening-hours.tsx?raw'
import openingHoursSource from '@registry/medkit/opening-hours/opening-hours.tsx?raw'

  {
    name: 'opening-hours',
    exportName: 'OpeningHoursCard',
    title: 'Opening Hours',
    type: 'component',
    category: 'site',
    description:
      "Weekly opening hours as a table with today's row marked, an open-now line with the closing time or the next opening, holiday and special hours, and the emergency line. Times are shown as the record gives them, in the site's time zone. OpeningHoursStatus is the status line alone, for footers and location cards.",
    dependsOn: ['table', 'medkit-utils', 'medkit-theme'],
    demo: OpeningHoursDemo,
    demoSource: openingHoursDemoSource,
    source: openingHoursSource,
    usage: `import { OpeningHours, OpeningHoursStatus } from '@/components/opening-hours'

<OpeningHours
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
/>

// the status line alone
<OpeningHoursStatus hours={hours} dense />`,
    props: [
      {
        name: 'hours',
        type: 'OpeningHours',
        description:
          'regular (day 0–6 with HH:MM ranges and a note), exceptions (date, label, ranges), timeZone, emergency, note.',
        required: true,
      },
      { name: 'now', type: 'Date', description: 'Reference time for today and the status; defaults to now.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Opening hours".' },
      { name: 'showStatus', type: 'boolean', description: 'Open-now line above the table (default true).' },
      { name: 'showExceptions', type: 'boolean', description: 'List exceptions on or after today (default true).' },
      { name: 'weekStart', type: "'monday' | 'sunday'", description: 'First row of the table.' },
      { name: 'locale', type: 'string', description: 'Locale for times and dates.' },
      { name: 'closedLabel', type: 'string', description: 'Word for a day with no hours.' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from openingHoursVariants.' },
      { name: 'dense', type: 'boolean', description: 'Short weekday names and tighter rows.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/opening-hours/opening-hours'
```
