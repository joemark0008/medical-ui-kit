import {
  MessageThreadCompact,
  type MessageThreadCompactVariant,
} from '@registry/medkit/message-thread-compact/message-thread-compact'
import type { Message } from '@registry/medkit/lib/medkit'
import { useState } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: MessageThreadCompactVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'muted', label: 'Muted' },
]

// Fictional conversation.
const initial: Message[] = [
  {
    id: 'm1',
    author: { name: 'Maria Clara Santos' },
    sentAt: '2026-12-12T07:40:00Z',
    body: 'Good morning, doctor. Are my blood test results in?',
    mine: true,
    status: 'read',
  },
  {
    id: 'm2',
    author: { name: 'Dr. Liwayway Magsaysay', role: 'Family medicine' },
    sentAt: '2026-12-12T09:15:00Z',
    body: 'Good morning, Maria. Yes, they came back this morning.\nEverything is within the reference range. No change to your plan.',
    attachments: [{ name: 'Lab results.pdf', href: '#', detail: 'PDF, 240 KB' }],
  },
  {
    id: 'm3',
    author: { name: 'Maria Clara Santos' },
    sentAt: '2026-12-13T08:02:00Z',
    body: 'Thank you. Should I still come in next week?',
    mine: true,
    status: 'delivered',
  },
]

export function MessageThreadCompactDemo() {
  const [variant, setVariant] = useState<MessageThreadCompactVariant>('default')
  const [messages, setMessages] = useState(initial)

  async function send(body: string) {
    await new Promise((resolve) => setTimeout(resolve, 400))
    setMessages((current) => [
      ...current,
      {
        id: `m${current.length + 1}`,
        author: { name: 'Maria Clara Santos' },
        sentAt: new Date().toISOString(),
        body,
        mine: true,
        status: 'sent',
      },
    ])
  }

  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup
        type="single"
        size="sm"
        variant="outline"
        spacing={0}
        aria-label="Thread look"
        value={variant}
        onValueChange={(value) => {
          if (value) setVariant(value as MessageThreadCompactVariant)
        }}
      >
        {variants.map((v) => (
          <ToggleGroupItem key={v.id} value={v.id}>
            {v.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <MessageThreadCompact
        title="Dr. Liwayway Magsaysay"
        messages={messages}
        onSend={send}
        variant={variant}
        maxHeight={420}
      />
      <div className="max-w-sm">
        <MessageThreadCompact
          title="Care team"
          messages={initial}
          variant="muted"
          dense
          timeZone="Asia/Manila"
        />
      </div>
    </div>
  )
}
