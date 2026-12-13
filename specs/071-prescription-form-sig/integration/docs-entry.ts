  {
    name: 'prescription-form-sig',
    exportName: 'PrescriptionFormSig',
    title: 'Prescription Form (sig)',
    designOf: 'prescription-form',
    design: 'Sig',
    type: 'component',
    category: 'clinical',
    description:
      'The prescription written as one sentence: "Take [1] [tablet] [by mouth] [twice daily] for [7] days, dispense [14], refills [0]", with the directions read back live in plain language. Same values, validation and onSubmit as the form design; no drug data and no interaction checks.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'select',
      'separator',
      'textarea',
      'prescription-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: PrescriptionFormSigDemo,
    demoSource: prescriptionFormSigDemoSource,
    source: prescriptionFormSigSource,
    usage: `import { PrescriptionFormSig } from '@/components/prescription-form-sig'

<PrescriptionFormSig
  maxRefills={5}
  onSubmit={async (values) => {
    await fetch('/api/prescriptions', { method: 'POST', body: JSON.stringify(values) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: PrescriptionValues) => void | Promise<void>',
        description:
          'Receives the same record as PrescriptionForm, the dose amount and unit joined ("1 tablet"); a promise drives the sending and sent states.',
        required: true,
      },
      {
        name: 'initial',
        type: 'Partial<PrescriptionValues>',
        description: 'Pre-filled values; a dose like "500 mg" splits into amount and unit.',
      },
      {
        name: 'routes',
        type: 'string[]',
        description:
          'Routes offered; defaults to prescriptionRoutes. Each reads in the preview through prescriptionRoutePhrase.',
      },
      { name: 'maxRefills', type: 'number', description: 'Highest number of refills; default 11.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Prescription".' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Sign and send".',
      },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'plain'",
        description: 'Card, border only or no frame, from prescriptionFormSigVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller text.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
