  {
    name: 'clinical-note-compact',
    exportName: 'ClinicalNoteCompact',
    title: 'Clinical Note (compact)',
    designOf: 'clinical-note',
    design: 'Compact',
    type: 'component',
    category: 'clinical',
    description:
      'The note for lists and side panels: one header line (title or kind, author and role, time, status in words), the sections as a summary with each heading and its first line, "Show full note" to expand in place, and the signing lines at the end.',
    dependsOn: ['badge', 'button', 'skeleton', 'clinical-note', 'medkit-utils', 'medkit-theme'],
    demo: ClinicalNoteCompactDemo,
    demoSource: clinicalNoteCompactDemoSource,
    source: clinicalNoteCompactSource,
    usage: `import { ClinicalNoteCompact } from '@/components/clinical-note-compact'
import { soapSections } from '@/lib/medkit'

<ClinicalNoteCompact
  variant="plain"
  note={{
    kind: 'progress',
    author: 'Dr Rosa Reyes',
    authorRole: 'Attending physician',
    authoredAt: '2026-12-12T08:30:00Z',
    status: 'signed',
    signedAt: '2026-12-12T09:05:00Z',
    sections: soapSections({
      subjective: 'Feels better.\\nSlept through the night.',
      objective: 'Afebrile, HR 72, BP 118/76.',
      assessment: 'Improving.',
      plan: 'Continue current treatment.\\nReview tomorrow.',
    }),
  }}
/>`,
    props: [
      {
        name: 'note',
        type: 'ClinicalNoteRecord',
        description:
          'The same record as clinical-note: title, kind, author, authorRole, authoredAt, status, signedAt, cosigner, cosignedAt, amendedAt, tags, sections.',
        required: true,
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Time zone for the times. Defaults to the browser's.",
      },
      {
        name: 'collapsible',
        type: 'boolean',
        description:
          'Offer "Show full note" / "Show summary". Default true; false always shows the full note.',
      },
      {
        name: 'defaultCollapsed',
        type: 'boolean',
        description: 'Start on the summary. Default true.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header line.' },
      { name: 'loading', type: 'boolean', description: 'Placeholder shapes and aria-busy.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description:
          'Framed card, a plain list row or a muted side-panel surface, from clinicalNoteCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller text.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article; className is merged.',
      },
    ],
  },
