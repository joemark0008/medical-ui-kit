# audit-log-table

## registry.json entry

```json
{
  "name": "audit-log-table",
  "type": "registry:component",
  "title": "Audit Log Table",
  "description": "The access log as a table of AuditEvent records: when, who with role, the action in words with an icon (viewed, created, updated, deleted, printed, exported, signed in, signed out, access denied with a warning cue), subject, detail and source; a toolbar with an action filter listing only the actions present and a text search over subject and person with a live count; sorting by time (newest first) and by person through header buttons with aria-sort; selectable rows by click, Enter and Space; \"no events match\" state; default/striped/plain looks and a dense setting.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "input",
    "label",
    "select",
    "table",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/audit-log-table/audit-log-table.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["billing"]
}
```

## src/docs/registry.tsx

```tsx
import { AuditLogTableDemo } from '@/demos/audit-log-table'
import auditLogTableDemoSource from '@/demos/audit-log-table.tsx?raw'
import auditLogTableSource from '@registry/medkit/audit-log-table/audit-log-table.tsx?raw'

  {
    name: 'audit-log-table',
    exportName: 'AuditLogTable',
    title: 'Audit Log Table',
    type: 'component',
    category: 'billing',
    description:
      'Who viewed or changed a record, when: the access log with the action in words and an icon, access denied marked, an action filter and text search, sorting by time or person, and selectable rows. Takes AuditEvent records.',
    dependsOn: ['button', 'input', 'label', 'select', 'table', 'medkit-utils', 'medkit-theme'],
    demo: AuditLogTableDemo,
    demoSource: auditLogTableDemoSource,
    source: auditLogTableSource,
    usage: `import { AuditLogTable } from '@/components/audit-log-table'

<AuditLogTable
  events={events}
  timeZone="Asia/Manila"
  onSelect={(event) => openEvent(event.id)}
/>`,
    props: [
      { name: 'events', type: 'AuditEvent[]', description: 'The log entries, in any order.', required: true },
      { name: 'timeZone', type: 'string', description: 'Zone the times are shown in; defaults to the viewer\'s.' },
      { name: 'locale', type: 'string', description: 'Locale of the dates and times.' },
      { name: 'caption', type: 'ReactNode', description: 'Table caption; also names the region when a string.' },
      { name: 'onSelect', type: '(event: AuditEvent) => void', description: 'Makes rows interactive (click, Enter, Space).' },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      { name: 'defaultSort', type: "{ key: 'at' | 'actor'; direction: 'asc' | 'desc' }", description: 'Initial sort; defaults to newest first.' },
      { name: 'defaultAction', type: 'AuditAction', description: 'Initial action filter.' },
      { name: 'hideToolbar', type: 'boolean', description: 'Hide the filter toolbar.' },
      { name: 'variant', type: "'default' | 'striped' | 'plain'", description: 'Look, from auditLogTableVariants.' },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter cells.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/audit-log-table/audit-log-table'
```
