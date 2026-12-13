  {
    name: 'encounter-timeline-table',
    exportName: 'EncounterTimelineTable',
    title: 'Encounter Timeline (table)',
    designOf: 'encounter-timeline',
    design: 'Table',
    type: 'component',
    category: 'clinical',
    description:
      'The encounter history as a compact ruled table for audit-heavy review: one row per event with the time, the kind (icon and word), the title, the clinician and location and the status in words, grouped under a row header per day, newest or oldest first. The "Needs attention" flag and the statuses are the record\'s own.',
    dependsOn: [
      'badge',
      'button',
      'card',
      'skeleton',
      'table',
      'encounter-timeline',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: EncounterTimelineTableDemo,
    demoSource: encounterTimelineTableDemoSource,
    source: encounterTimelineTableSource,
    usage: `import { EncounterTimelineTable } from '@/components/encounter-timeline-table'

<EncounterTimelineTable
  title="Audit trail"
  timeZone="Asia/Manila"
  encounters={[
    { kind: 'visit', at: '2026-12-08T01:30:00Z', title: 'Outpatient visit · Cardiology', clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' }, status: 'completed' },
    { kind: 'result', at: '2026-12-08T06:15:00Z', title: 'Troponin I', flagged: true },
  ]}
  onSelect={(encounter) => openEncounter(encounter)}
/>

// oldest first, one tight line per event, zebra rows
<EncounterTimelineTable encounters={history} order="asc" variant="striped" dense max={20} />`,
    props: [
      {
        name: 'encounters',
        type: 'Encounter[] (the shared record)',
        description:
          'Events from medkit-utils: kind, at, title, summary, location, clinician { name, role }, status, flagged, tags.',
        required: true,
      },
      {
        name: 'order',
        type: "'desc' | 'asc'",
        description: 'desc (default): newest day and event first. asc: oldest first.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone for the day grouping and times. Defaults to the viewer's.",
      },
      {
        name: 'filter',
        type: 'EncounterKind[]',
        description: 'Show only these kinds; omit for all.',
      },
      {
        name: 'max',
        type: 'number',
        description: 'Show at most this many events across days behind a "Show N more" control.',
      },
      {
        name: 'onSelect',
        type: '(encounter: Encounter) => void',
        description: 'When given, each event title is a button that reports the encounter.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the name of the region and table. Default "History".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown for an empty record. Default "No encounters recorded".',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card, no frame, or zebra event rows. Classes are exported as encounterTimelineTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter rows; summary and tags drop out (summary stays as the title tooltip).',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
