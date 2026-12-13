  {
    name: 'discharge-summary-patient',
    exportName: 'DischargeSummaryPatient',
    title: 'Discharge Summary (patient)',
    designOf: 'discharge-summary',
    design: 'Patient',
    type: 'component',
    category: 'clinical',
    description:
      'The discharge record for the patient and family: large plain-language cards with "Come back or get help if" first, then what happened, your medicines (start, change, keep, stop taking), follow-up appointments, things to do at home, results still to come and who looked after you. Only the record\'s own words under friendly headings; prints card after card.',
    dependsOn: [
      'button',
      'card',
      'skeleton',
      'discharge-summary',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: DischargeSummaryPatientDemo,
    demoSource: dischargeSummaryPatientDemoSource,
    source: dischargeSummaryPatientSource,
    usage: `import { DischargeSummaryPatient } from '@/components/discharge-summary-patient'

<DischargeSummaryPatient
  printable
  contact={<p>Ward 4B: (02) 8123 4567, any time of day</p>}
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
  }}
/>`,
    props: [
      {
        name: 'summary',
        type: 'DischargeSummaryRecord',
        description:
          'The same record as the clinical design; every sentence shown comes from it.',
        required: true,
      },
      {
        name: 'title',
        type: 'string',
        description: 'Heading and accessible name; "Your hospital stay" by default.',
      },
      {
        name: 'contact',
        type: 'ReactNode',
        description: 'Phone numbers and the like, in the "Who looked after you" card.',
      },
      {
        name: 'printable',
        type: 'boolean',
        description: 'Adds a Print button that calls window.print().',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the summary.' },
      {
        name: 'variant',
        type: "'default' | 'soft' | 'plain'",
        description: 'Framed cards, soft muted panels or no surfaces, from dischargeSummaryPatientVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and spacing.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
