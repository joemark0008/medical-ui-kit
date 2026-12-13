# discharge-summary

## registry.json entry

```json
{
  "name": "discharge-summary",
  "type": "registry:component",
  "title": "Discharge Summary",
  "description": "A discharge document from a DischargeSummaryRecord: status word, admission and discharge times with the length of stay, attending, service and disposition in words, primary and secondary diagnoses, procedures, the hospital course in paragraphs, condition at discharge, medications grouped by change (New, Changed, Continue, Stop) with instructions and reasons, follow-up, numbered instructions, pending results, return precautions as \"Seek care if ...\" and the signature; optional patient facts, collapsible sections, a Print button and an actions slot; default/plain/outline looks, dense and loading. Empty sections are left out.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "badge",
    "button",
    "collapsible",
    "skeleton",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/discharge-summary/discharge-summary.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["clinical"]
}
```

## src/docs/registry.tsx

```tsx
import { DischargeSummaryDemo } from '@/demos/discharge-summary'
import dischargeSummaryDemoSource from '@/demos/discharge-summary.tsx?raw'
import dischargeSummarySource from '@registry/medkit/discharge-summary/discharge-summary.tsx?raw'

  {
    name: 'discharge-summary',
    exportName: 'DischargeSummary',
    title: 'Discharge Summary',
    type: 'component',
    category: 'clinical',
    description:
      'A discharge document: admission facts with the length of stay and the disposition in words, diagnoses, procedures, hospital course, condition at discharge, medications grouped by change, follow-up, instructions, pending results, return precautions as "Seek care if ..." and the signature with the status word. Sections can collapse; a Print button is optional.',
    dependsOn: ['badge', 'button', 'collapsible', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: DischargeSummaryDemo,
    demoSource: dischargeSummaryDemoSource,
    source: dischargeSummarySource,
    usage: `import { DischargeSummary } from '@/components/discharge-summary'

<DischargeSummary
  showPatient
  printable
  summary={{
    patient: { name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' },
    admittedAt: '2026-12-09T14:20:00Z',
    dischargedAt: '2026-12-12T10:00:00Z',
    attending: 'Dr Rosa Reyes',
    service: 'Cardiology',
    disposition: 'home-with-services',
    primaryDiagnosis: 'Decompensated heart failure',
    hospitalCourse: 'Treated with intravenous diuretics; weight fell 2.4 kg over three days.',
    medications: [{ name: 'Furosemide', instructions: '40 mg once daily', change: 'new' }],
    followUp: [{ with: 'Cardiology clinic', when: '2026-12-26' }],
    returnPrecautions: ['you are breathless at rest'],
    status: 'signed',
    signedAt: '2026-12-12T11:30:00Z',
  }}
/>`,
    props: [
      { name: 'summary', type: 'DischargeSummaryRecord', description: 'patient, admittedAt, dischargedAt, attending, service, disposition, primaryDiagnosis, secondaryDiagnoses, procedures, hospitalCourse, conditionAtDischarge, medications, followUp, instructions, pendingResults, returnPrecautions, status, signedAt, cosigner.', required: true },
      { name: 'title', type: 'string', description: 'Heading and accessible name; "Discharge summary" by default.' },
      { name: 'now', type: 'Date', description: 'Reference date for the patient\'s age; today by default.' },
      { name: 'timeZone', type: 'string', description: 'IANA zone for the admission, discharge and signing times.' },
      { name: 'showPatient', type: 'boolean', description: 'Adds a Patient section with name, MRN and date of birth with age.' },
      { name: 'collapsible', type: 'boolean', description: 'Every section heading becomes a trigger that hides its body; open at first.' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      { name: 'printable', type: 'boolean', description: 'Adds a Print button that calls window.print().' },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the summary.' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from dischargeSummaryVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller type.' },
      { name: '...props', type: "ComponentProps<'article'>", description: 'Forwarded to the root article.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/discharge-summary/discharge-summary'
```
