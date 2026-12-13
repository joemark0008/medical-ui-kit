  {
    name: 'order-list-table',
    exportName: 'OrderListTable',
    title: 'Order List (table)',
    type: 'component',
    category: 'clinical',
    designOf: 'order-list',
    design: 'Table',
    description:
      'Table design of the order list for order review on rounds, at handover and in pharmacy verification. The same Order record as the list in columns: Order (name, detail and note), Kind (with its icon), Priority as a word (STAT in the critical tone, Urgent in the abnormal tone, Routine muted), Status as a word (Active, Pending, Held with an icon, Completed, Cancelled struck through), Ordered (when and by whom) and Due. Grouped by status by default, by kind or not at all, each group under a heading row that names and counts it, STAT first. On a narrow container Kind and Ordered fold under the name.',
    dependsOn: ['badge', 'skeleton', 'table', 'order-list', 'medkit-utils', 'medkit-theme'],
    demo: OrderListTableDemo,
    demoSource: orderListTableDemoSource,
    source: orderListTableSource,
    usage: `import { OrderListTable } from '@/components/order-list-table'

<OrderListTable
  orders={[
    { id: 'o1', kind: 'imaging', name: 'Chest X-ray PA', priority: 'stat', status: 'active', orderedBy: 'Dr Santos' },
    { id: 'o2', kind: 'lab', name: 'CBC with differential', status: 'active', dueAt: '2026-12-13T06:00:00+08:00' },
    { id: 'o3', kind: 'medication', name: 'Enoxaparin 40 mg SC', detail: 'Daily', status: 'held' },
  ]}
  timeZone="Asia/Manila"
  selectedId={selectedId}
  onSelect={(order) => setSelectedId(order.id)}
  renderActions={(order) => <Button size="sm" variant="outline">Verify</Button>}
/>`,
    props: [
      {
        name: 'orders',
        type: 'Order[]',
        description:
          'The same record as order-list, from medkit-utils: kind, name, detail, priority (routine | urgent | stat, default routine), status (active | pending | held | completed | cancelled, default pending), orderedBy, orderedAt, dueAt, note. id is used for keys and selection.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'status' | 'kind' | 'none'",
        description:
          'status (default): a heading row per status in orderStatusOrder with the count ("Held (1)"). kind: one per kind. none: the input order without heading rows. STAT first inside a group.',
      },
      { name: 'timeZone', type: 'string', description: 'Time zone for the ordered and due times.' },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(order: Order) => void',
        description: 'Makes order rows interactive: click, Enter or Space. Heading rows never are.',
      },
      {
        name: 'renderActions',
        type: '(order: Order) => ReactNode',
        description: 'Adds an Actions column; clicks and keys inside it do not select the row.',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no orders. Defaults to "No orders".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Look: framed (default), no frame for embedding, or zebra rows. Classes are exported as orderListTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller type, tighter cells, no detail or note, Ordered on one line.',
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
