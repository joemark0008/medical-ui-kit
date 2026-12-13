  {
    name: 'appointment-card-row',
    exportName: 'AppointmentCardRow',
    title: 'Appointment Card (row)',
    designOf: 'appointment-card',
    design: 'Row',
    type: 'component',
    category: 'workflow',
    description:
      "The appointment as one ticket-like row for dense worklists: a bold time column (start, end, duration) on the left, the patient, type, modality, location, provider and reason on one line to the right that wraps on narrow containers, and the schedule's status word and actions at the end.",
    dependsOn: [
      'badge',
      'skeleton',
      'appointment-card',
      'triage-badge',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AppointmentCardRowDemo,
    demoSource: appointmentCardRowDemoSource,
    source: appointmentCardRowSource,
    usage: `import { AppointmentCardRow } from '@/components/appointment-card-row'

{appointments.map((appointment) => (
  <AppointmentCardRow
    key={appointment.id}
    appointment={appointment}
    variant="plain"
    timeZone="Asia/Manila"
    onSelect={openAppointment}
    actions={<Button variant="outline" size="sm">Check in</Button>}
  />
))}`,
    props: [
      {
        name: 'appointment',
        type: 'Appointment (the shared record)',
        description:
          'Start, end, status, modality, type, reason, location, provider, patient (with triageLevel) and note.',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Framed ticket with a tinted time stub, a plain ruled row, or border only.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter padding and a smaller time; leaves out the reason and note.',
      },
      {
        name: 'hidePatient',
        type: 'boolean',
        description: 'Leaves the patient out and names the row by its type.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone for the times. Defaults to the viewer's.",
      },
      {
        name: 'onSelect',
        type: '(appointment: Appointment) => void',
        description: 'Makes the whole row a button (click, Enter, Space).',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered at the end of the row; clicks inside do not select the row.',
      },
      { name: 'loading', type: 'boolean', description: 'Show placeholder shapes.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
