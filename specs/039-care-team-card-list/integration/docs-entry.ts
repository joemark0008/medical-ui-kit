  {
    name: 'care-team-card-list',
    exportName: 'CareTeamCardList',
    title: 'Care Team Card (list)',
    designOf: 'care-team-card',
    design: 'List',
    type: 'component',
    category: 'workflow',
    description:
      'The care team as a compact avatar list for side panels: name, role and service, Primary and On call in words, and an inline call link and page action on each row.',
    dependsOn: ['avatar', 'button', 'skeleton', 'care-team-card', 'medkit-utils', 'medkit-theme'],
    demo: CareTeamCardListDemo,
    demoSource: careTeamCardListDemoSource,
    source: careTeamCardListSource,
    usage: `import { CareTeamCardList } from '@/components/care-team-card-list'

<CareTeamCardList
  members={[
    { name: 'Dr. Ana Reyes', role: 'Attending physician', specialty: 'Cardiology', primary: true, contact: { phone: '0917 555 0101' } },
    { name: 'Jose Bautista, RN', role: 'Primary nurse', onCall: true, contact: { pager: '4471' } },
  ]}
  variant="plain"
  max={4}
  onPage={(member) => sendPage(member)}
/>`,
    props: [
      {
        name: 'members',
        type: 'CareTeamMember[] (the shared record)',
        description: 'Name, role, specialty, service, primary, onCall, contact (phone, pager), photo.',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description: 'Framed panel, a plain list, or a quiet muted band.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller avatars and tighter rows.' },
      {
        name: 'sort',
        type: "'primary' | 'none'",
        description: 'Primary members first (default), or the input order.',
      },
      { name: 'max', type: 'number', description: 'Show at most this many behind "Show N more".' },
      {
        name: 'onSelect',
        type: '(member: CareTeamMember) => void',
        description: 'Makes each name a button that reports the member.',
      },
      {
        name: 'onPage',
        type: '(member: CareTeamMember) => void',
        description:
          'Members with a pager get a Page button that reports them; without it the pager number shows as text.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading. Defaults to "Care team".' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the heading row.' },
      { name: 'loading', type: 'boolean', description: 'Show placeholder rows.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Default 3.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
