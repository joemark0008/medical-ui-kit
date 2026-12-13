# queue-board

## registry.json entry

```json
{
  "name": "queue-board",
  "type": "registry:component",
  "title": "Queue Board",
  "description": "Waiting-room display: the ticket now being served at each station in large type with its status and priority lane in words (a polite live region), then the waiting numbers in issue order with a count, finished tickets on request, and explicit states when no ticket is called or nobody is waiting; stations can be listed so an idle counter still shows; numbers only, never names; default/plain/outline looks and a dense setting for a side panel.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["@medkit/medkit-utils", "@medkit/medkit-theme"],
  "files": [
    {
      "path": "registry/medkit/queue-board/queue-board.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["workflow"]
}
```

## src/docs/registry.tsx

```tsx
import { QueueBoardDemo } from '@/demos/queue-board'
import queueBoardDemoSource from '@/demos/queue-board.tsx?raw'
import queueBoardSource from '@registry/medkit/queue-board/queue-board.tsx?raw'

  {
    name: 'queue-board',
    exportName: 'QueueBoard',
    title: 'Queue Board',
    type: 'component',
    category: 'workflow',
    description:
      'Waiting-room display: now serving per station in large type with status and lane in words, the waiting numbers in order with a count, finished tickets on request. Numbers only, never names. Takes QueueTicket records.',
    dependsOn: ['medkit-utils', 'medkit-theme'],
    demo: QueueBoardDemo,
    demoSource: queueBoardDemoSource,
    source: queueBoardSource,
    usage: `import { QueueBoard } from '@/components/queue-board'

<QueueBoard
  title="Pharmacy"
  stations={['Window 1', 'Window 2']}
  tickets={[
    { number: 'A-041', status: 'called', station: 'Window 1', calledAt: '2026-12-14T09:10:00Z' },
    { number: 'A-042', status: 'waiting', issuedAt: '2026-12-14T09:01:00Z' },
  ]}
/>`,
    props: [
      { name: 'tickets', type: 'QueueTicket[]', description: 'The queue, in any order; sorted with sortQueue.', required: true },
      { name: 'stations', type: 'string[]', description: 'Stations to show a now-serving panel for, in order; defaults to those of the called tickets.' },
      { name: 'showDone', type: 'boolean', description: 'Also list done and skipped tickets.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Queue".' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from queueBoardVariants.' },
      { name: 'dense', type: 'boolean', description: 'Smaller numbers and tighter spacing.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/queue-board/queue-board'
```
