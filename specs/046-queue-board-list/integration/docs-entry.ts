  {
    name: 'queue-board-list',
    exportName: 'QueueBoardList',
    title: 'Queue Board (list)',
    designOf: 'queue-board',
    design: 'List',
    type: 'component',
    category: 'workflow',
    description:
      'The queue board for a reception desk monitor: a compact table of stations with the ticket now being served, its status and lane in words (announced politely), then the waiting tickets in order with their position and lane. Numbers only, never names. Takes QueueTicket records.',
    dependsOn: ['table', 'queue-board', 'medkit-utils', 'medkit-theme'],
    demo: QueueBoardListDemo,
    demoSource: queueBoardListDemoSource,
    source: queueBoardListSource,
    usage: `import { QueueBoardList } from '@/components/queue-board-list'

<QueueBoardList
  title="Pharmacy"
  stations={['Window 1', 'Window 2']}
  tickets={[
    { id: 't1', number: 'A-041', status: 'called', station: 'Window 1' },
    { id: 't2', number: 'S-012', status: 'in-progress', station: 'Window 2', lane: 'Senior' },
    { id: 't3', number: 'A-042', status: 'waiting', issuedAt: '2026-12-14T09:01:00Z' },
  ]}
/>

// a side panel next to the desk's own work
<QueueBoardList tickets={tickets} variant="outline" dense showDone />`,
    props: [
      {
        name: 'tickets',
        type: 'QueueTicket[]',
        description:
          'The same records as Queue Board, from medkit-utils: number, status (waiting | called | in-progress | done | skipped), station, issuedAt, calledAt, lane.',
        required: true,
      },
      {
        name: 'stations',
        type: 'string[]',
        description:
          'Stations to list, in order; an idle one reads "No ticket is being called". Defaults to the stations of the called tickets.',
      },
      {
        name: 'showDone',
        type: 'boolean',
        description: 'Also list the done and skipped tickets.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading and region name. Default "Queue".' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or border only. Classes are exported as queueBoardListVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows and a smaller heading.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
