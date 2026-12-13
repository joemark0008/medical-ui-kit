# intake-form

## registry.json entry

```json
{
  "name": "intake-form",
  "type": "registry:component",
  "title": "Intake Form",
  "description": "New patient intake form in sections: about you (name, date of birth not in the future, sex, preferred language, interpreter), contact (phone, optional email, address), emergency contact, optional insurance (insurer, member number), the visit (reason, allergies or a no-known-allergies tick that disables the field, medicines, conditions) and agreements (consent to treat, privacy notice with a link); validates on submit, marks fields invalid with messages and moves focus to the first problem, lets sections be left out, disables the button while sending and reports received (with a way to start again) or failed in words; default/plain/outline looks, dense two-column layout.",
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
      "path": "registry/medkit/intake-form/intake-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["workflow"]
}
```

## src/docs/registry.tsx

```tsx
import { IntakeFormDemo } from '@/demos/intake-form'
import intakeFormDemoSource from '@/demos/intake-form.tsx?raw'
import intakeFormSource from '@registry/medkit/intake-form/intake-form.tsx?raw'

  {
    name: 'intake-form',
    exportName: 'IntakeForm',
    title: 'Intake Form',
    type: 'component',
    category: 'workflow',
    description:
      'New patient intake form: about you, contact, emergency contact, insurance, the visit with allergies, medicines and conditions, and the agreements. Validates on submit, moves focus to the first problem, lets sections be left out and reports sent or failed in words. Submits an IntakeFormValues record.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'radio-group', 'textarea', 'medkit-utils', 'medkit-theme'],
    demo: IntakeFormDemo,
    demoSource: intakeFormDemoSource,
    source: intakeFormSource,
    usage: `import { IntakeForm } from '@/components/intake-form'

<IntakeForm
  privacyHref="/privacy"
  now={new Date()}
  onSubmit={async (values) => {
    await fetch('/api/intake', { method: 'POST', body: JSON.stringify(values) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: IntakeFormValues) => void | Promise<void>',
        description: 'Receives the validated values; a promise drives the sending and sent states, a rejection the failed one.',
        required: true,
      },
      { name: 'initial', type: 'Partial<IntakeFormValues>', description: 'Pre-filled values.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "New patient intake".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Submit intake form".' },
      { name: 'privacyHref', type: 'string', description: 'Link target of "privacy notice" in the agreements.' },
      { name: 'sections', type: "('about' | 'contact' | 'emergency' | 'insurance' | 'visit' | 'agreements')[]", description: 'Sections shown, in order; defaults to all. Fields of a hidden section are not required.' },
      { name: 'now', type: 'Date', description: 'A date of birth after this day is refused.' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from intakeFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Short fields two to a row, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/intake-form/intake-form'
```
