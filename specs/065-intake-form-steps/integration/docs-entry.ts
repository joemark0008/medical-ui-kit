  {
    name: 'intake-form-steps',
    exportName: 'IntakeFormSteps',
    title: 'Intake Form (steps)',
    designOf: 'intake-form',
    design: 'Steps',
    type: 'component',
    category: 'workflow',
    description:
      'The intake form as a wizard: one section per step under a step indicator, Back and Next with each step validated before moving on (focus on the first problem), and a review of every answer with Edit links before sending. Same IntakeFormValues, rules and onSubmit as Intake Form.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'textarea',
      'intake-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: IntakeFormStepsDemo,
    demoSource: intakeFormStepsDemoSource,
    source: intakeFormStepsSource,
    usage: `import { IntakeFormSteps } from '@/components/intake-form-steps'

<IntakeFormSteps
  privacyHref="/privacy"
  now={new Date()}
  onStepChange={(step) => console.log('Now on', step)}
  onSubmit={async (values) => {
    await fetch('/api/intake', { method: 'POST', body: JSON.stringify(values) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: IntakeFormValues) => void | Promise<void>',
        description:
          'Called from the review step with the validated values (the same record as Intake Form). Return a promise to show the sending and sent states; a rejection shows the failure line.',
        required: true,
      },
      { name: 'initial', type: 'Partial<IntakeFormValues>', description: 'Pre-filled values.' },
      {
        name: 'sections',
        type: 'IntakeFormSection[]',
        description: 'Sections asked, one per step, in this order; the review step comes last. Defaults to all six.',
      },
      {
        name: 'onStepChange',
        type: "(step: IntakeFormSection | 'review') => void",
        description: 'Called with the step shown after every move.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "New patient intake".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Words of the send button on the review step.' },
      { name: 'privacyHref', type: 'string', description: 'Link target of "privacy notice".' },
      { name: 'now', type: 'Date', description: 'Reference date: a date of birth after it is refused.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or border only. Classes are exported as intakeFormStepsVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Short fields two to a row and tighter spacing.' },
      {
        name: '...props',
        type: "ComponentProps<'form'>",
        description: 'Forwarded to the root form.',
      },
    ],
  },
