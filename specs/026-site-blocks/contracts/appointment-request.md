# appointment-request

## registry.json entry

```json
{
  "name": "appointment-request",
  "type": "registry:component",
  "title": "Appointment Request",
  "description": "Appointment request form for a public site: full name, phone, optional email, new or returning, reason with a length counter, optional service, doctor, location, preferred date and time, a note and consent with a privacy-notice link; validates on submit, marks fields invalid with messages and moves focus to the first problem, disables the button while sending and reports sent (with a way to start again) or failed in words; default/plain/outline looks, dense two-column layout.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "checkbox",
    "field",
    "input",
    "radio-group",
    "select",
    "textarea",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/appointment-request/appointment-request.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["site"]
}
```

## src/docs/registry.tsx

```tsx
import { AppointmentRequestDemo } from '@/demos/appointment-request'
import appointmentRequestDemoSource from '@/demos/appointment-request.tsx?raw'
import appointmentRequestSource from '@registry/medkit/appointment-request/appointment-request.tsx?raw'

  {
    name: 'appointment-request',
    exportName: 'AppointmentRequestForm',
    title: 'Appointment Request',
    type: 'component',
    category: 'site',
    description:
      'Appointment request form for a public site: contact, new or returning, reason, optional service, doctor, location, date and time, and consent. Validates on submit, moves focus to the first problem and reports sent or failed in words. A request, not a booking: the clinic confirms.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'radio-group', 'select', 'textarea', 'medkit-utils', 'medkit-theme'],
    demo: AppointmentRequestDemo,
    demoSource: appointmentRequestDemoSource,
    source: appointmentRequestSource,
    usage: `import { AppointmentRequest } from '@/components/appointment-request'

<AppointmentRequest
  services={services}
  practitioners={practitioners}
  locations={locations}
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
        description: 'Receives the validated request; a promise drives the sending and sent states, a rejection the failed one.',
        required: true,
      },
      { name: 'services', type: 'Service[]', description: 'Service choices; the select is omitted when empty.' },
      { name: 'practitioners', type: 'Practitioner[]', description: 'Doctor choices; omitted when empty.' },
      { name: 'locations', type: 'Location[]', description: 'Location choices; omitted when empty.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Request an appointment".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Send request".' },
      { name: 'privacyHref', type: 'string', description: 'Link target of "privacy notice" in the consent line.' },
      { name: 'emergencyPhone', type: 'string', description: 'Shown as "For emergencies call …" under the title.' },
      { name: 'initial', type: 'Partial<AppointmentRequest>', description: 'Pre-filled values, such as a chosen doctor.' },
      { name: 'now', type: 'Date', description: 'Preferred dates before this day are refused.' },
      { name: 'maxReasonLength', type: 'number', description: 'Longest reason accepted (default 500).' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from appointmentRequestVariants.' },
      { name: 'dense', type: 'boolean', description: 'Short fields two to a row, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/appointment-request/appointment-request'
```
