# vitals-entry

## registry.json entry

```json
{
  "name": "vitals-entry",
  "type": "registry:component",
  "title": "Vitals Entry",
  "description": "Form for recording a set of vital signs: one numeric input per vital labelled with its unit and showing its usual range from the vital definitions, blood pressure as a systolic and diastolic pair, a taken-at date and time and an optional note; checks numbers, input bounds and the systolic/diastolic order on submit, marks fields invalid with messages and moves focus to the first problem, warns in words about a value outside the usual range without blocking it, disables the button while saving and reports recorded (with a way to record another) or failed; default/plain/outline looks, dense three-column layout.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "field",
    "input",
    "textarea",
    "@medkit/vitals-card",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/vitals-entry/vitals-entry.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["clinical"]
}
```

## src/docs/registry.tsx

```tsx
import { VitalsEntryDemo } from '@/demos/vitals-entry'
import vitalsEntryDemoSource from '@/demos/vitals-entry.tsx?raw'
import vitalsEntrySource from '@registry/medkit/vitals-entry/vitals-entry.tsx?raw'

  {
    name: 'vitals-entry',
    exportName: 'VitalsEntryForm',
    title: 'Vitals Entry',
    type: 'component',
    category: 'clinical',
    description:
      'Form for recording a set of vital signs: one input per vital with its unit and usual range, blood pressure as a systolic and diastolic pair, when they were taken and a note. Checks numbers and limits on submit, moves focus to the first problem, warns in words about a value outside the usual range without blocking it, and reports saved or failed.',
    dependsOn: ['button', 'field', 'input', 'textarea', 'vitals-card', 'medkit-utils', 'medkit-theme'],
    demo: VitalsEntryDemo,
    demoSource: vitalsEntryDemoSource,
    source: vitalsEntrySource,
    usage: `import { VitalsEntryForm } from '@/components/vitals-entry'

<VitalsEntryForm
  kinds={['bloodPressure', 'heartRate', 'temperature', 'spo2']}
  onSubmit={async (readings, { takenAt, note }) => {
    await fetch('/api/vitals', { method: 'POST', body: JSON.stringify({ readings, takenAt, note }) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(readings: VitalReading[], meta: { takenAt: string; note?: string }) => void | Promise<void>',
        description: 'Receives the readings entered (each with takenAt); a promise drives the saving and recorded states, a rejection the failed one.',
        required: true,
      },
      { name: 'kinds', type: 'VitalKind[]', description: 'Vitals asked for, in order; defaults to blood pressure, heart rate, respiratory rate, temperature, SpO₂ and pain score.' },
      { name: 'definitions', type: 'Partial<Record<VitalKind, Partial<VitalDefinition>>>', description: 'Overrides merged over vitalDefinitions: labels, units, usual ranges.' },
      { name: 'initial', type: 'Partial<Record<VitalKind, number | BloodPressureValue>>', description: 'Pre-filled values.' },
      { name: 'now', type: 'Date', description: 'Default of "Taken at"; defaults to the time of rendering.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Record vital signs".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Record vitals".' },
      { name: 'requireAll', type: 'boolean', description: 'Every vital must be entered; by default one value is enough.' },
      { name: 'withNote', type: 'boolean', description: 'Offer a free-text note (default true).' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from vitalsEntryVariants.' },
      { name: 'dense', type: 'boolean', description: 'Three vitals to a row, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/vitals-entry/vitals-entry'
```
