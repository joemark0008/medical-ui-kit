import { useState } from 'react'
import {
  MessageThread,
  type MessageThreadVariant,
} from '@registry/medkit/message-thread/message-thread'
import type { Message } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: MessageThreadVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional conversation between a patient and her clinic.
const initialMessages: Message[] = [
  {
    id: 'm1',
    author: { name: 'Maria Clara Santos' },
    sentAt: '2026-12-12T16:40:00Z',
    body: 'Good afternoon. Are my blood test results in yet?',
    mine: true,
    status: 'read',
  },
  {
    id: 'm2',
    author: { name: 'Dr. Liwayway Magsaysay', role: 'Family medicine' },
    sentAt: '2026-12-13T08:05:00Z',
    body: 'Good morning Maria. Yes, they came in last night.\nEverything is within the expected range. I have attached the report.',
    attachments: [{ name: 'Blood-count-2026-12-12.pdf', href: '#report', detail: 'PDF, 84 KB' }],
  },
  {
    id: 'm3',
    author: { name: 'Maria Clara Santos' },
    sentAt: '2026-12-13T08:20:00Z',
    body: 'Thank you, doctor. Do I still need the follow-up next week?',
    mine: true,
    status: 'delivered',
  },
]

export function MessageThreadDemo() {
  const [variant, setVariant] = useState<MessageThreadVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [messages, setMessages] = useState(initialMessages)

  async function send(body: string) {
    await new Promise((resolve) => setTimeout(resolve, 600))
    if (fail) throw new Error('Pretend the network failed')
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
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Thread look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as MessageThreadVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
          Fail sending
        </Toggle>
      </div>
      <MessageThread
        variant={variant}
        dense={dense}
        messages={messages}
        onSend={send}
        maxHeight={360}
        className="max-w-xl"
      />
    </div>
  )
}
