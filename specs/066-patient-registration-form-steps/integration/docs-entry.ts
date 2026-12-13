  {
    name: 'patient-registration-form-steps',
    exportName: 'PatientRegistrationFormSteps',
    title: 'Patient Registration Form (steps)',
    designOf: 'patient-registration-form',
    design: 'Steps',
    type: 'component',
    category: 'patient',
    description:
      'Patient registration as a wizard: one section per step under a step indicator, Back and Next with each step validated before moving on (focus on the first problem), and a review of the record with Edit links before saving. Same PatientRegistration, rules and onSubmit as Patient Registration Form.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'patient-registration-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: PatientRegistrationFormStepsDemo,
    demoSource: patientRegistrationFormStepsDemoSource,
    source: patientRegistrationFormStepsSource,
    usage: `import { PatientRegistrationFormSteps } from '@/components/patient-registration-form-steps'

<PatientRegistrationFormSteps
  mrnField
  privacyHref="/privacy"
  now={new Date()}
  onSubmit={async (registration) => {
    await fetch('/api/patients', { method: 'POST', body: JSON.stringify(registration) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: PatientRegistration) => void | Promise<void>',
        description:
          'Called from the review step with the validated record (the same as Patient Registration Form). Return a promise to show the saving and saved states; a rejection shows the failure line.',
        required: true,
      },
      { name: 'initial', type: 'Partial<PatientRegistration>', description: 'Pre-filled values.' },
      {
        name: 'sections',
        type: 'PatientRegistrationSection[]',
        description: 'Sections asked, one per step, in this order; the review step comes last. Defaults to all seven.',
      },
      {
        name: 'mrnField',
        type: 'boolean',
        description: 'Adds an optional "Record number" field to Identity for registrars who assign it by hand.',
      },
      {
        name: 'onStepChange',
        type: "(step: PatientRegistrationSection | 'review') => void",
        description: 'Called with the step shown after every move.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Register patient".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Words of the save button on the review step.' },
      { name: 'privacyHref', type: 'string', description: 'Link target of "privacy notice".' },
      { name: 'now', type: 'Date', description: 'Reference date: a date of birth after it is refused.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or border only. Classes are exported as patientRegistrationFormStepsVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Short fields two to a row and tighter spacing.' },
      {
        name: '...props',
        type: "ComponentProps<'form'>",
        description: 'Forwarded to the root form.',
      },
    ],
  },
