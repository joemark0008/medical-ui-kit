# schedule-grid

## registry.json entry

```json
{
  "name": "schedule-grid",
  "type": "registry:component",
  "title": "Schedule Grid",
  "description": "A day schedule on a CSS grid: a time axis with hour labels and one column per clinician, room or device; appointments as blocks named by patient, type, time range and status word, overlapping blocks split into lanes, free slots bookable as \"Book <resource> at <time>\", a Now line on the shown day, cancelled and no-show blocks muted with the word; horizontally scrollable, default/plain/striped looks, dense (15-minute slots) and loading. Exports the pure slot and lane maths.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["skeleton", "@medkit/medkit-utils", "@medkit/medkit-theme"],
  "files": [
    { "path": "registry/medkit/schedule-grid/schedule-grid.tsx", "type": "registry:component" }
  ],
  "categories": ["workflow"]
}
```

## src/docs/registry.tsx

```tsx
import { ScheduleGridDemo } from '@/demos/schedule-grid'
import scheduleGridDemoSource from '@/demos/schedule-grid.tsx?raw'
import scheduleGridSource from '@registry/medkit/schedule-grid/schedule-grid.tsx?raw'

  {
    name: 'schedule-grid',
    exportName: 'ScheduleGrid',
    title: 'Schedule Grid',
    type: 'component',
    category: 'workflow',
    description:
      'A day on a CSS grid: a time axis and one column per clinician, room or device, appointments as blocks named by patient, type, time range and status word, overlapping blocks in lanes, free slots bookable, a Now line. Cancelled and no-show blocks are muted and say so; nothing is inferred from the clock.',
    dependsOn: ['skeleton', 'medkit-utils', 'medkit-theme'],
    demo: ScheduleGridDemo,
    demoSource: scheduleGridDemoSource,
    source: scheduleGridSource,
    usage: `import { ScheduleGrid } from '@/components/schedule-grid'

<ScheduleGrid
  date="2026-12-12"
  timeZone="Asia/Manila"
  dayStart="08:00"
  dayEnd="17:00"
  resources={[
    { id: 'reyes', name: 'Dr. A. Reyes', kind: 'Cardiologist' },
    { id: 'echo', name: 'Echo room', kind: 'Room' },
  ]}
  appointments={appointments}
  now={new Date()}
  onSelect={(appointment) => open(appointment)}
  onSlotSelect={(resource, start) => book(resource, start)}
/>`,
    props: [
      { name: 'appointments', type: 'Appointment[]', description: 'Appointments on the shown day are placed; others are left out.', required: true },
      { name: 'date', type: 'DateInput', description: 'The day shown, read in timeZone.', required: true },
      { name: 'resources', type: 'ScheduleResource[]', description: 'The columns (id, name, kind). Omitted: one column per provider name, plus "Unassigned" when needed, or a single "Schedule" column.' },
      { name: 'timeZone', type: 'string', description: 'IANA zone the day and the times are read in; the viewer\'s by default.' },
      { name: 'title', type: 'string', description: 'Heading; "Schedule" by default. The section is named by the title and the day.' },
      { name: 'dayStart', type: 'string', description: 'First hour shown as "HH:MM"; "08:00" by default.' },
      { name: 'dayEnd', type: 'string', description: 'Last hour shown as "HH:MM"; "18:00" by default.' },
      { name: 'slotMinutes', type: 'number', description: 'Minutes per grid row; 30, or 15 when dense.' },
      { name: 'now', type: 'Date', description: 'Draws a "Now <time>" line when it falls on the shown day within the hours.' },
      { name: 'onSelect', type: '(appointment) => void', description: 'Makes every block a button (click, Enter, Space).' },
      { name: 'onSlotSelect', type: '(resource, start: string) => void', description: 'Makes every free slot a button named "Book <resource> at <time>"; start is an ISO instant.' },
      { name: 'resourceOf', type: '(appointment) => string | undefined', description: 'Column id for an appointment; by default the provider name matched against a column id or name. Unmatched appointments are left out.' },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the schedule.' },
      { name: 'emptyMessage', type: 'string', description: 'Replaces "No appointments on <date>".' },
      { name: 'variant', type: "'default' | 'plain' | 'striped'", description: 'Look, from scheduleGridVariants; striped tints alternate hours.' },
      { name: 'dense', type: 'boolean', description: 'Shorter rows, 15-minute slots, one-line blocks.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/schedule-grid/schedule-grid'
```
