  {
    name: 'consent-form-document',
    exportName: 'ConsentFormDocument',
    title: 'Consent Form (document)',
    designOf: 'consent-form',
    design: 'Document',
    type: 'component',
    category: 'workflow',
    description:
      'The consent form laid out like a printed document: a title block, the procedure and clinician, the description as body text, each statement as a numbered paragraph with its own acknowledgement box, the decision, and the signature block with name and date on lines at the end. Same values, validation and onSubmit as the form design; prints without its buttons.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'separator',
      'textarea',
      'consent-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: ConsentFormDocumentDemo,
    demoSource: consentFormDocumentDemoSource,
    source: consentFormDocumentSource,
    usage: `import { ConsentFormDocument } from '@/components/consent-form-document'

<ConsentFormDocument
  printable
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
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Document title, for instance "Consent to procedure".',
        required: true,
      },
      {
        name: 'onSubmit',
        type: '(values: ConsentFormValues) => void | Promise<void>',
        description:
          'Receives the same record as ConsentForm; a promise drives the saving and saved states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'statements',
        type: 'ConsentStatement[]',
        description:
          'Numbered paragraphs, each with an acknowledgement box; required ones (the default) must be ticked to consent.',
        required: true,
      },
      { name: 'procedure', type: 'string', description: 'Shown in the title block.' },
      { name: 'clinician', type: 'string', description: 'Shown in the title block.' },
      {
        name: 'description',
        type: 'ReactNode',
        description: 'Body text of the document; a string becomes a paragraph.',
      },
      {
        name: 'allowDecline',
        type: 'boolean',
        description: 'Offer "I decline" besides "I consent" (default true).',
      },
      { name: 'showWitness', type: 'boolean', description: 'Add a witness line.' },
      { name: 'showInterpreter', type: 'boolean', description: 'Add an interpreter line.' },
      { name: 'initial', type: 'Partial<ConsentFormValues>', description: 'Pre-filled values.' },
      {
        name: 'now',
        type: 'Date',
        description: 'Default of the date line; defaults to the day of rendering.',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Sign and submit" or "Record decision".',
      },
      {
        name: 'printable',
        type: 'boolean',
        description: 'Adds a Print button that calls window.print(); buttons hide on paper.',
      },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'plain'",
        description: 'Paper sheet, border only or no frame, from consentFormDocumentVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller body text.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
