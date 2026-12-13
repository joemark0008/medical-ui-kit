  {
    name: 'message-thread-compact',
    exportName: 'MessageThreadCompact',
    title: 'Message Thread (compact)',
    designOf: 'message-thread',
    design: 'Compact',
    type: 'component',
    category: 'workflow',
    description:
      'The thread read like an inbox: messages stacked full width and grouped by day, each with a header line of author, role, time and status in words and the body under it. Same composer and callbacks as the bubble thread.',
    dependsOn: ['avatar', 'button', 'textarea', 'message-thread', 'medkit-utils', 'medkit-theme'],
    demo: MessageThreadCompactDemo,
    demoSource: messageThreadCompactDemoSource,
    source: messageThreadCompactSource,
    usage: `import { MessageThreadCompact } from '@/components/message-thread-compact'

<MessageThreadCompact
  title="Dr. Liwayway Magsaysay"
  maxHeight={420}
  onSend={(body) => api.sendMessage(threadId, body)}
  messages={[
    {
      id: 'm1',
      author: { name: 'Dr. Liwayway Magsaysay', role: 'Family medicine' },
      sentAt: '2026-12-12T09:15:00Z',
      body: 'Your results are back.\\nNothing to worry about.',
    },
    {
      id: 'm2',
      author: { name: 'Maria Clara Santos' },
      sentAt: '2026-12-12T10:02:00Z',
      body: 'Thank you, doctor.',
      mine: true,
      status: 'read',
    },
  ]}
/>`,
    props: [
      {
        name: 'messages',
        type: 'Message[]',
        description:
          'id, author (name, role, avatarUrl), sentAt, body, mine, status, attachments (name, href, detail).',
        required: true,
      },
      {
        name: 'onSend',
        type: '(body: string) => void | Promise<void>',
        description:
          'Shows the composer; a promise drives the sending state, a rejection the failed one.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading of the thread. Default "Messages".' },
      {
        name: 'timeZone',
        type: 'string',
        description: "Zone the day headings and times are shown in; defaults to the viewer's.",
      },
      { name: 'locale', type: 'string', description: 'Locale for the day headings and times.' },
      {
        name: 'maxHeight',
        type: 'string | number',
        description: 'Height of the scrolling message area. Defaults to no limit.',
      },
      { name: 'emptyMessage', type: 'ReactNode', description: 'Shown when there are no messages.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description:
          'Framed card, no frame or a muted panel, from messageThreadCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter rows.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
