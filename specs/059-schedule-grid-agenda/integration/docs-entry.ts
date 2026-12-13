  {
    name: 'schedule-grid-agenda',
    exportName: 'ScheduleGridAgenda',
    title: 'Schedule Grid (agenda)',
    designOf: 'schedule-grid',
    design: 'Agenda',
    type: 'component',
    category: 'workflow',
    description:
      'The day as a list: appointments under time-slot headings (or under each clinician, room or device), one ruled row each with time range, patient, visit type, column, modality and the status in words. Same props as Schedule Grid; rows stack on a phone.',
    dependsOn: ['button', 'skeleton', 'schedule-grid', 'medkit-utils', 'medkit-theme'],
    demo: ScheduleGridAgendaDemo,
    demoSource: scheduleGridAgendaDemoSource,
    source: scheduleGridAgendaSource,
    usage: `import { ScheduleGridAgenda } from '@/components/schedule-grid-agenda'

<ScheduleGridAgenda
  date="2026-12-12"
  timeZone="Asia/Manila"
  dayStart="08:00"
  dayEnd="17:00"
  resources={[
    { id: 'reyes', name: 'Dr. A. Reyes', kind: 'Cardiologist' },
    { id: 'echo', name: 'Echo room', kind: 'Room' },
  ]}
  appointments={appointments}
  groupBy="time"
  now={new Date()}
  onSelect={(appointment) => open(appointment)}
/>`,
    props: [
      {
        name: 'appointments',
        type: 'Appointment[]',
        description: 'Appointments on the shown day are listed; others are left out.',
        required: true,
      },
      {
        name: 'date',
        type: 'DateInput',
        description: 'The day shown, read in timeZone.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'time' | 'resource'",
        description: 'Group rows by time slot (default) or by column.',
      },
      {
        name: 'resources',
        type: 'ScheduleResource[]',
        description:
          'The columns (id, name, kind). Omitted: one per provider name, plus "Unassigned" when needed, or a single "Schedule".',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone the day and the times are read in; the viewer's by default.",
      },
      {
        name: 'title',
        type: 'string',
        description: 'Heading; "Schedule" by default. The section is named by the title and the day.',
      },
      {
        name: 'dayStart',
        type: 'string',
        description: 'First hour as "HH:MM"; "08:00" by default. Earlier appointments are left out.',
      },
      {
        name: 'dayEnd',
        type: 'string',
        description: 'Last hour as "HH:MM"; "18:00" by default.',
      },
      {
        name: 'slotMinutes',
        type: 'number',
        description: 'Minutes per time group and per bookable slot; 60 by default.',
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Puts a "Now <time>" marker before the next row when it falls on the shown day.',
      },
      {
        name: 'onSelect',
        type: '(appointment) => void',
        description: 'Makes every row a button (click, Enter, Space).',
      },
      {
        name: 'onSlotSelect',
        type: '(resource, start: string) => void',
        description:
          'Lists every slot and offers free ones as buttons named "Book <resource> at <time>"; start is an ISO instant.',
      },
      {
        name: 'resourceOf',
        type: '(appointment) => string | undefined',
        description:
          'Column id for an appointment; by default the provider name matched against a column id or name.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the agenda.' },
      {
        name: 'emptyMessage',
        type: 'string',
        description: 'Replaces "No appointments on <date>".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card, no frame, or framed with alternate rows tinted. Classes are exported as scheduleGridAgendaVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows; the type joins the patient line.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
