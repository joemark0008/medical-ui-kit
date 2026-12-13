  {
    name: 'problem-list-table',
    exportName: 'ProblemListTable',
    title: 'Problem List (table)',
    type: 'component',
    category: 'clinical',
    designOf: 'problem-list',
    design: 'Table',
    description:
      'Table design of the problem list for admission, handover and coding review. The same Problem record as the list in columns: Problem (with the severity in words, "Severe" in the abnormal tone), Code (the system and value verbatim, "ICD-10 E11.9"), Status, Onset (a date with "N ago", or free text such as "childhood") and Recorded / note. One row group per status (active, chronic, inactive, resolved) with a heading row that names and counts it; newest onset first inside a group. On a narrow container Code and Recorded / note fold under the name. "No active problems" and "Problems not assessed" stay explicit, distinct states.',
    dependsOn: ['skeleton', 'table', 'problem-list', 'medkit-utils', 'medkit-theme'],
    demo: ProblemListTableDemo,
    demoSource: problemListTableDemoSource,
    source: problemListTableSource,
    usage: `import { ProblemListTable } from '@/components/problem-list-table'

<ProblemListTable
  problems={[
    { id: 'p1', name: 'Type 2 diabetes mellitus', code: { system: 'ICD-10', value: 'E11.9' }, onset: '2018-05-10', status: 'chronic', recordedBy: 'Dr Reyes' },
    { id: 'p2', name: 'Acute kidney injury', onset: '2026-12-01', severity: 'severe', note: 'Creatinine trending down' },
    { id: 'p3', name: 'Asthma', onset: 'childhood', status: 'chronic' },
  ]}
  selectedId={selectedId}
  onSelect={(problem) => setSelectedId(problem.id)}
/>

// assessed, nothing active
<ProblemListTable problems={[]} status="none" recordedBy="Dr Reyes" />`,
    props: [
      {
        name: 'problems',
        type: 'Problem[]',
        description:
          'The same record as problem-list, from medkit-utils: name, code { system, value }, onset (date or free text), status (active | chronic | inactive | resolved, default active), severity, recordedBy, note. id is used for keys and selection.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'status' | 'none'",
        description:
          'status (default): one row group per status in problemStatusOrder, each with a heading row showing the word and the count ("Chronic (2)"). none: one list without heading rows.',
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'known when there are problems, otherwise unknown ("Problems not assessed"). none shows "No active problems" with recordedAt/recordedBy.',
      },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(problem: Problem) => void',
        description: 'Makes problem rows interactive: click, Enter or Space. Heading rows never are.',
      },
      {
        name: 'renderActions',
        type: '(problem: Problem) => ReactNode',
        description: 'Adds an Actions column; clicks and keys inside it do not select the row.',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'recordedAt / recordedBy',
        type: 'DateInput / string',
        description: 'When and by whom "No active problems" was recorded.',
      },
      { name: 'now', type: 'DateInput', description: 'Reference date for "N ago". Defaults to today.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'grid'",
        description:
          'Look: framed (default), no frame for embedding, or a shaded header with column rules. Classes are exported as problemListTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller type, tighter cells, no note and no "N ago".',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholder rows and aria-busy.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Defaults to 4.' },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root; className is merged.',
      },
    ],
  },
