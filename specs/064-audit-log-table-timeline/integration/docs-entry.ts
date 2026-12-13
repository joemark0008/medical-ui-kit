  {
    name: 'audit-log-table-timeline',
    exportName: 'AuditLogTableTimeline',
    title: 'Audit Log Table (timeline)',
    designOf: 'audit-log-table',
    design: 'Timeline',
    type: 'component',
    category: 'billing',
    description:
      'The access log as a vertical timeline grouped by day: time, the action in words with its icon, subject, who with role, detail and source, with access denied spelled out and marked. Same toolbar and filter logic as the table (action filter, search, live count) plus newest/oldest first; entries become buttons with onSelect.',
    dependsOn: [
      'button',
      'input',
      'label',
      'select',
      'audit-log-table',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AuditLogTableTimelineDemo,
    demoSource: auditLogTableTimelineDemoSource,
    source: auditLogTableTimelineSource,
    usage: `import { AuditLogTableTimeline } from '@/components/audit-log-table-timeline'

<AuditLogTableTimeline
  timeZone="Asia/Manila"
  onSelect={(event) => openEvent(event.id)}
  events={[
    {
      id: 'e1',
      at: '2026-12-14T08:00:00Z',
      actor: { name: 'Dr. Liwayway Magsaysay', role: 'Physician' },
      action: 'view',
      subject: 'Patient MRN-00042',
      source: '10.0.0.12',
    },
    {
      id: 'e2',
      at: '2026-12-14T09:12:00Z',
      actor: { name: 'Ben Cruz', role: 'Billing' },
      action: 'denied',
      subject: 'Clinical note 5120',
      detail: 'Not on the care team',
    },
  ]}
/>`,
    props: [
      {
        name: 'events',
        type: 'AuditEvent[]',
        description: 'id, at, actor (name, role), action, subject, detail, source.',
        required: true,
      },
      {
        name: 'timeZone',
        type: 'string',
        description: 'Zone the days and times are shown in; defaults to the viewer\'s.',
      },
      { name: 'locale', type: 'string', description: 'Locale for the day headings and times.' },
      { name: 'caption', type: 'ReactNode', description: 'Names the log; shown above it.' },
      {
        name: 'onSelect',
        type: '(event: AuditEvent) => void',
        description: 'Makes entries buttons (click, Enter, Space).',
      },
      { name: 'selectedId', type: 'string', description: 'Entry marked as pressed.' },
      {
        name: 'defaultSort',
        type: 'AuditLogSort',
        description: 'Initial order; only the time direction applies.',
      },
      { name: 'defaultAction', type: 'AuditAction', description: 'Initial action filter.' },
      { name: 'hideToolbar', type: 'boolean', description: 'Hide the filter toolbar.' },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Framed card, a muted panel per day or no frame, from auditLogTableTimelineVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter entries.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
