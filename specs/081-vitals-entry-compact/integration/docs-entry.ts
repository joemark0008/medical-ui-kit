  {
    name: 'vitals-entry-compact',
    exportName: 'VitalsEntryCompact',
    title: 'Vitals Entry (compact)',
    type: 'component',
    category: 'clinical',
    designOf: 'vitals-entry',
    design: 'Compact',
    description:
      'Compact one-row design of the vitals entry for a bedside or a flowsheet: every vital as a small labelled input in a single wrapping row, the unit as a suffix and the usual range on hover (and as the description for screen readers). A value outside the usual range is flagged inline in words ("High", "Critical low") without blocking. Same props, values, validation and onSubmit as the form; one Save button.',
    dependsOn: [
      'button',
      'field',
      'input',
      'input-group',
      'tooltip',
      'vitals-entry',
      'vitals-card',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: VitalsEntryCompactDemo,
    demoSource: vitalsEntryCompactDemoSource,
    source: vitalsEntryCompactSource,
    usage: `import { VitalsEntryCompact } from '@/components/vitals-entry-compact'

<VitalsEntryCompact
  title="Bed 4 · 08:00 round"
  kinds={['bloodPressure', 'heartRate', 'temperature', 'spo2']}
  onSubmit={async (readings, { takenAt, note }) => {
    await fetch('/api/vitals', { method: 'POST', body: JSON.stringify({ readings, takenAt, note }) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(readings: VitalReading[], meta: { takenAt: string; note?: string }) => void | Promise<void>',
        description:
          'Receives the readings entered (each with takenAt); a promise drives the saving and recorded states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'kinds',
        type: 'VitalKind[]',
        description:
          'Vitals asked for, in order; defaults to blood pressure, heart rate, respiratory rate, temperature, SpO₂ and pain score.',
      },
      {
        name: 'definitions',
        type: 'Partial<Record<VitalKind, Partial<VitalDefinition>>>',
        description: 'Overrides merged over vitalDefinitions: labels, units, usual ranges and flags.',
      },
      {
        name: 'initial',
        type: 'Partial<Record<VitalKind, number | BloodPressureValue>>',
        description: 'Pre-filled values.',
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Default of "Taken at"; defaults to the time of rendering.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Small heading that names the form; defaults to "Record vital signs".',
      },
      { name: 'submitLabel', type: 'ReactNode', description: 'Defaults to "Save".' },
      {
        name: 'requireAll',
        type: 'boolean',
        description: 'Every vital must be entered. By default one value is enough.',
      },
      {
        name: 'withNote',
        type: 'boolean',
        description: 'Offer a one-line note at the end of the row. Default true.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description:
          'Look: framed strip (default), no frame for a flowsheet row, or a muted band. Classes are exported as vitalsEntryCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter inputs, smaller type, tighter gaps.' },
      {
        name: '...props',
        type: "ComponentProps<'form'>",
        description: 'Forwarded to the form; className is merged.',
      },
    ],
  },
