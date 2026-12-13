# patient-registration-form

## registry.json entry

```json
{
  "name": "patient-registration-form",
  "type": "registry:component",
  "title": "Patient Registration Form",
  "description": "Front-desk patient registration form in sections: identity (family, given and middle names, date of birth not in the future, sex, optional record number and national ID), contact (phone, optional email, preferred contact method), address, emergency contact, insurance (insurer, member and group number, policy holder), care (primary clinician, preferred language, interpreter) and consents (privacy notice, appointment reminders); validates on submit, marks fields invalid with messages and moves focus to the first problem, lets sections be left out, disables the button while saving and reports saved (with a way to register another) or failed in words; submits a PatientRegistration; default/plain/outline looks, dense two-column layout.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "checkbox",
    "field",
    "input",
    "radio-group",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/patient-registration-form/patient-registration-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["patient"]
}
```

## src/docs/registry.tsx

```tsx
import { PatientRegistrationFormDemo } from '@/demos/patient-registration-form'
import patientRegistrationFormDemoSource from '@/demos/patient-registration-form.tsx?raw'
import patientRegistrationFormSource from '@registry/medkit/patient-registration-form/patient-registration-form.tsx?raw'

  {
    name: 'patient-registration-form',
    exportName: 'PatientRegistrationForm',
    title: 'Patient Registration Form',
    type: 'component',
    category: 'patient',
    description:
      'Front-desk registration of a new patient: identity, contact with the preferred method, address, emergency contact, insurance, care team and language, and consents. Validates on submit, moves focus to the first problem, lets sections be left out and reports saved or failed in words. Submits a PatientRegistration record; clinical history belongs to the intake form.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'radio-group', 'medkit-utils', 'medkit-theme'],
    demo: PatientRegistrationFormDemo,
    demoSource: patientRegistrationFormDemoSource,
    source: patientRegistrationFormSource,
    usage: `import { PatientRegistrationForm } from '@/components/patient-registration-form'

<PatientRegistrationForm
  privacyHref="/privacy"
  now={new Date()}
  onSubmit={async (registration) => {
    await fetch('/api/patients', { method: 'POST', body: JSON.stringify(registration) })
  }}
/>`,
    props: [
      { name: 'onSubmit', type: '(values: PatientRegistration) => void | Promise<void>', description: 'Receives the validated record; a promise drives the saving and saved states, a rejection the failed one.', required: true },
      { name: 'initial', type: 'Partial<PatientRegistration>', description: 'Pre-filled values.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Register patient".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text.' },
      { name: 'privacyHref', type: 'string', description: 'Link target of "privacy notice" in the consents.' },
      { name: 'sections', type: '(\'identity\' | \'contact\' | \'address\' | \'emergency\' | \'insurance\' | \'care\' | \'consents\')[]', description: 'Sections shown, in order; defaults to all. Fields of a hidden section are not required.' },
      { name: 'mrnField', type: 'boolean', description: 'Show an optional "Record number" field for registrars who assign it by hand.' },
      { name: 'now', type: 'Date', description: 'A date of birth after this day is refused.' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from patientRegistrationFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Short fields two to a row, tighter spacing.' },
      { name: '...props', type: 'ComponentProps<\'form\'>', description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/patient-registration-form/patient-registration-form'
```
