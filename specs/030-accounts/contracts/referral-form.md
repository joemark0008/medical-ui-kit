# referral-form

## registry.json entry

```json
{
  "name": "referral-form",
  "type": "registry:component",
  "title": "Referral Form",
  "description": "Referral form: specialty or service (a select when the application gives a list, typed otherwise), a named recipient, priority routine/urgent/stat as a radio group in words, reason, clinical summary, the question to answer, a see-by date not before today and the patient-informed confirmation; validates on submit, marks fields invalid with messages and moves focus to the first problem, disables the button while sending and reports sent (with a way to write another) or failed in words; submits ReferralValues; default/plain/outline looks, dense two-column layout.",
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
      "path": "registry/medkit/referral-form/referral-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["workflow"]
}
```

## src/docs/registry.tsx

```tsx
import { ReferralFormDemo } from '@/demos/referral-form'
import referralFormDemoSource from '@/demos/referral-form.tsx?raw'
import referralFormSource from '@registry/medkit/referral-form/referral-form.tsx?raw'

  {
    name: 'referral-form',
    exportName: 'ReferralForm',
    title: 'Referral Form',
    type: 'component',
    category: 'workflow',
    description:
      'Referral to a specialty or service: recipient, priority in words, reason, clinical summary, the question to answer, a see-by date and the patient-informed confirmation. Validates on submit and reports sent or failed in words. Submits a ReferralValues record.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'radio-group', 'select', 'textarea', 'medkit-utils', 'medkit-theme'],
    demo: ReferralFormDemo,
    demoSource: referralFormDemoSource,
    source: referralFormSource,
    usage: `import { ReferralForm } from '@/components/referral-form'

<ReferralForm
  specialties={['Cardiology', 'Dermatology', 'Neurology']}
  now={new Date()}
  onSubmit={async (referral) => {
    await fetch('/api/referrals', { method: 'POST', body: JSON.stringify(referral) })
  }}
/>`,
    props: [
      { name: 'onSubmit', type: '(values: ReferralValues) => void | Promise<void>', description: 'Receives the validated values; a promise drives the sending and sent states, a rejection the failed one.', required: true },
      { name: 'initial', type: 'Partial<ReferralValues>', description: 'Pre-filled values.' },
      { name: 'specialties', type: 'string[]', description: 'Specialties to choose from; without them the specialty is typed.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Referral".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text.' },
      { name: 'now', type: 'Date', description: 'A see-by date before this day is refused.' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from referralFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Short fields two to a row, tighter spacing.' },
      { name: '...props', type: 'ComponentProps<\'form\'>', description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/referral-form/referral-form'
```
