# consent-form

## registry.json entry

```json
{
  "name": "consent-form",
  "type": "registry:component",
  "title": "Consent Form",
  "description": "Consent form: title, procedure and clinician, a description of what the consent covers in the application's words, statements to acknowledge as checkboxes, a consent-or-decline choice, and a typed signature with the date, relationship to the patient, optional witness and interpreter and a note; required statements must be ticked to consent while declining needs only the signature and changes the button to Record decision; validates on submit, marks problems with messages and moves focus to the first, disables the button while saving and reports recorded (with a way to start again) or failed in words; default/plain/outline looks, dense two-column signer fields.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "checkbox",
    "field",
    "input",
    "radio-group",
    "textarea",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/consent-form/consent-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["workflow"]
}
```

## src/docs/registry.tsx

```tsx
import { ConsentFormDemo } from '@/demos/consent-form'
import consentFormDemoSource from '@/demos/consent-form.tsx?raw'
import consentFormSource from '@registry/medkit/consent-form/consent-form.tsx?raw'

  {
    name: 'consent-form',
    exportName: 'ConsentForm',
    title: 'Consent Form',
    type: 'component',
    category: 'workflow',
    description:
      'Consent form: what the consent is for, the statements to acknowledge, consent or decline, and a typed signature with the date. Required statements must be acknowledged to consent; declining needs only the signature. Validates on submit, moves focus to the first problem and reports saved or failed in words. The wording of the statements and description comes from the application.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'radio-group', 'textarea', 'medkit-utils', 'medkit-theme'],
    demo: ConsentFormDemo,
    demoSource: consentFormDemoSource,
    source: consentFormSource,
    usage: `import { ConsentForm } from '@/components/consent-form'

<ConsentForm
  title="Consent to procedure"
  procedure="Removal of a skin lesion"
  clinician="Dr. Ana Reyes"
  description="This consent covers the procedure named above and the local anaesthetic used for it."
  statements={[
    { id: 'explained', text: 'The procedure, its benefits and risks have been explained to me.' },
    { id: 'photos', text: 'Photographs may be used for teaching.', required: false },
  ]}
  showWitness
  onSubmit={async (values) => {
    await fetch('/api/consents', { method: 'POST', body: JSON.stringify(values) })
  }}
/>`,
    props: [
      { name: 'title', type: 'ReactNode', description: 'Heading, for instance "Consent to procedure".', required: true },
      {
        name: 'onSubmit',
        type: '(values: ConsentFormValues) => void | Promise<void>',
        description: 'Receives the decision, the acknowledged statement ids and the signature; a promise drives the saving and saved states, a rejection the failed one.',
        required: true,
      },
      { name: 'statements', type: 'ConsentStatement[]', description: 'Statements to acknowledge; required ones (the default) must be ticked to consent.', required: true },
      { name: 'procedure', type: 'string', description: 'Shown as "Procedure: …".' },
      { name: 'clinician', type: 'string', description: 'Shown as "Clinician: …".' },
      { name: 'description', type: 'ReactNode', description: 'What the consent covers; a string becomes a paragraph.' },
      { name: 'allowDecline', type: 'boolean', description: 'Offer "I decline" besides "I consent" (default true). Declining skips the statements and labels the button "Record decision".' },
      { name: 'showWitness', type: 'boolean', description: 'Ask for a witness name.' },
      { name: 'showInterpreter', type: 'boolean', description: 'Ask for an interpreter name.' },
      { name: 'initial', type: 'Partial<ConsentFormValues>', description: 'Pre-filled values.' },
      { name: 'now', type: 'Date', description: 'Default of the date field; defaults to the day of rendering.' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Sign and submit" or "Record decision".' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from consentFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Signer fields two to a row, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/consent-form/consent-form'
```
