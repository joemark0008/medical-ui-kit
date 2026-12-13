# message-thread

## registry.json entry

```json
{
  "name": "message-thread",
  "type": "registry:component",
  "title": "Message Thread",
  "description": "Secure messaging thread: messages grouped by day in time order, the viewer's own on the right with their status in words (sending, sent, delivered, read, not sent), author name and role, times, preserved line breaks and attachments as links with detail; an optional composer shown when onSend is given, where Enter sends and Shift+Enter breaks a line, the button is disabled while empty, busy while the promise is pending and a failure is reported in words; empty state and a scrolling maximum height; default/plain/outline looks and a dense setting.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "avatar",
    "button",
    "textarea",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/message-thread/message-thread.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["workflow"]
}
```

## src/docs/registry.tsx

```tsx
import { MessageThreadDemo } from '@/demos/message-thread'
import messageThreadDemoSource from '@/demos/message-thread.tsx?raw'
import messageThreadSource from '@registry/medkit/message-thread/message-thread.tsx?raw'

  {
    name: 'message-thread',
    exportName: 'MessageThread',
    title: 'Message Thread',
    type: 'component',
    category: 'workflow',
    description:
      'Secure messaging between a patient and the clinic: messages grouped by day, the viewer\'s own on the right with their status in words, attachments as links, and a composer where Enter sends. Takes Message records.',
    dependsOn: ['avatar', 'button', 'textarea', 'medkit-utils', 'medkit-theme'],
    demo: MessageThreadDemo,
    demoSource: messageThreadDemoSource,
    source: messageThreadSource,
    usage: `import { MessageThread } from '@/components/message-thread'

<MessageThread
  messages={messages}
  maxHeight={400}
  onSend={async (body) => {
    await fetch('/api/messages', { method: 'POST', body: JSON.stringify({ body }) })
  }}
/>`,
    props: [
      { name: 'messages', type: 'Message[]', description: 'The conversation, in any order; grouped by day and sorted by time.', required: true },
      { name: 'onSend', type: '(body: string) => void | Promise<void>', description: 'Shows the composer; a promise drives the sending state, a rejection the failed one.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Messages".' },
      { name: 'timeZone', type: 'string', description: 'Zone of the day headings and times; defaults to the viewer\'s.' },
      { name: 'locale', type: 'string', description: 'Locale of the dates and times.' },
      { name: 'maxHeight', type: 'string | number', description: 'Height of the scrolling message area.' },
      { name: 'emptyMessage', type: 'ReactNode', description: 'Shown when there are no messages; defaults to "No messages yet".' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from messageThreadVariants.' },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter bubbles.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/message-thread/message-thread'
```
