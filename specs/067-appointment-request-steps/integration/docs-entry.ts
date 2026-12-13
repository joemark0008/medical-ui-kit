  {
    name: 'appointment-request-steps',
    exportName: 'AppointmentRequestSteps',
    title: 'Appointment Request (steps)',
    designOf: 'appointment-request',
    design: 'Steps',
    type: 'component',
    category: 'site',
    description:
      'The appointment request as a mobile-first wizard: who, when and why, then a review with the consent. Each step is validated before moving on (focus on the first problem); the review has Edit per step. Same AppointmentRequest, rules and onSubmit as Appointment Request.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'select',
      'textarea',
      'appointment-request',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AppointmentRequestStepsDemo,
    demoSource: appointmentRequestStepsDemoSource,
    source: appointmentRequestStepsSource,
    usage: `import { AppointmentRequestSteps } from '@/components/appointment-request-steps'

<AppointmentRequestSteps
  services={[{ id: 'fm', name: 'Family medicine' }]}
  practitioners={[{ id: 'd1', name: 'Dr. Ana Reyes', specialties: ['Family medicine'] }]}
  emergencyPhone="+63 900 911 0000"
  privacyHref="/privacy"
  now={new Date()}
  onSubmit={async (request) => {
    await fetch('/api/appointment-requests', { method: 'POST', body: JSON.stringify(request) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(request: AppointmentRequest) => void | Promise<void>',
        description:
          'Called from the review step with the validated request (the same as Appointment Request). Return a promise to show the sending and sent states; a rejection shows the failure line.',
        required: true,
      },
      { name: 'services', type: 'Service[]', description: 'Offered on the Why step; omitted when empty.' },
      { name: 'practitioners', type: 'Practitioner[]', description: 'Offered on the When step; omitted when empty.' },
      { name: 'locations', type: 'Location[]', description: 'Offered on the When step; omitted when empty.' },
      {
        name: 'initial',
        type: 'Partial<AppointmentRequest>',
        description: 'Pre-filled values (a chosen doctor from a profile page, for instance).',
      },
      {
        name: 'onStepChange',
        type: "(step: 'who' | 'when' | 'why' | 'review') => void",
        description: 'Called with the step shown after every move.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Request an appointment".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Words of the send button on the review step.' },
      { name: 'privacyHref', type: 'string', description: 'Link target of "privacy notice" in the consent.' },
      { name: 'emergencyPhone', type: 'string', description: 'Number shown in the "For emergencies call" line.' },
      { name: 'now', type: 'Date', description: 'Reference date: preferred dates before it are refused.' },
      { name: 'maxReasonLength', type: 'number', description: 'Longest reason accepted. Default 500.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or border only. Classes are exported as appointmentRequestStepsVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Short fields two to a row and tighter spacing.' },
      {
        name: '...props',
        type: "ComponentProps<'form'>",
        description: 'Forwarded to the root form.',
      },
    ],
  },
