# prescription-form

## registry.json entry

```json
{
  "name": "prescription-form",
  "type": "registry:component",
  "title": "Prescription Form",
  "description": "Prescription form: medication, dose, route from an editable list (prescriptionRoutes by default), frequency, as needed, duration in days, quantity, refills from 0 to a presentation maximum, generic substitution (allowed by default), instructions and indication, with the directions read back in one line (\"Amoxicillin 500 mg Oral three times daily for 7 days, as needed\") in a polite live region as the form is filled in; no drug data and no interaction checks; validates on submit, marks fields invalid with messages and moves focus to the first problem, disables the button while sending and reports sent (with a way to write another) or failed in words; submits PrescriptionValues; default/plain/outline looks, dense two-column layout.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "checkbox",
    "field",
    "input",
    "select",
    "textarea",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/prescription-form/prescription-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["clinical"]
}
```

## src/docs/registry.tsx

```tsx
import { PrescriptionFormDemo } from '@/demos/prescription-form'
import prescriptionFormDemoSource from '@/demos/prescription-form.tsx?raw'
import prescriptionFormSource from '@registry/medkit/prescription-form/prescription-form.tsx?raw'

  {
    name: 'prescription-form',
    exportName: 'PrescriptionForm',
    title: 'Prescription Form',
    type: 'component',
    category: 'clinical',
    description:
      'Prescription: medication, dose, route, frequency, as needed, duration, quantity, refills, substitution, instructions and indication, with the directions read back in one line as you type. No drug data and no interaction checks; the prescribing system owns those. Submits a PrescriptionValues record.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'select', 'textarea', 'medkit-utils', 'medkit-theme'],
    demo: PrescriptionFormDemo,
    demoSource: prescriptionFormDemoSource,
    source: prescriptionFormSource,
    usage: `import { PrescriptionForm } from '@/components/prescription-form'

<PrescriptionForm
  maxRefills={5}
  onSubmit={async (prescription) => {
    await fetch('/api/prescriptions', { method: 'POST', body: JSON.stringify(prescription) })
  }}
/>`,
    props: [
      { name: 'onSubmit', type: '(values: PrescriptionValues) => void | Promise<void>', description: 'Receives the validated values; a promise drives the sending and sent states, a rejection the failed one.', required: true },
      { name: 'initial', type: 'Partial<PrescriptionValues>', description: 'Pre-filled values.' },
      { name: 'routes', type: 'string[]', description: 'Routes offered; defaults to prescriptionRoutes.' },
      { name: 'maxRefills', type: 'number', description: 'Highest number of refills accepted; defaults to 11.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Prescription".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Sign and send".' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from prescriptionFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Short fields two to a row, tighter spacing.' },
      { name: '...props', type: 'ComponentProps<\'form\'>', description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/prescription-form/prescription-form'
```
