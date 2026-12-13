import { useState } from 'react'
import {
  QueueBoardList,
  type QueueBoardListVariant,
} from '@registry/medkit/queue-board-list/queue-board-list'
import type { QueueTicket } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: QueueBoardListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional morning queue at an outpatient pharmacy. Tickets carry numbers only.
const initialTickets: QueueTicket[] = [
  { id: 't1', number: 'A-038', status: 'done', station: 'Window 1' },
  { id: 't2', number: 'A-039', status: 'done', station: 'Window 2' },
  { id: 't3', number: 'A-040', status: 'skipped' },
  {
    id: 't4',
    number: 'A-041',
    status: 'called',
    station: 'Window 1',
    calledAt: '2026-12-14T09:10:00Z',
  },
  {
    id: 't5',
    number: 'S-012',
    status: 'in-progress',
    station: 'Window 2',
    lane: 'Senior',
    calledAt: '2026-12-14T09:08:00Z',
  },
  { id: 't6', number: 'A-042', status: 'waiting', issuedAt: '2026-12-14T09:01:00Z' },
  { id: 't7', number: 'A-043', status: 'waiting', issuedAt: '2026-12-14T09:02:00Z' },
  {
    id: 't8',
    number: 'S-013',
    status: 'waiting',
    issuedAt: '2026-12-14T09:03:00Z',
    lane: 'Senior',
  },
  { id: 't9', number: 'A-044', status: 'waiting', issuedAt: '2026-12-14T09:05:00Z' },
]

export function QueueBoardListDemo() {
  const [variant, setVariant] = useState<QueueBoardListVariant>('default')
  const [dense, setDense] = useState(false)
  const [showDone, setShowDone] = useState(false)
  const [tickets, setTickets] = useState(initialTickets)

  /** Finish the ticket at Window 1 and call the next waiting one there. */
  function callNext() {
    setTickets((current) => {
      const next = current
        .filter((t) => t.status === 'waiting')
        .sort((a, b) => String(a.issuedAt).localeCompare(String(b.issuedAt)))[0]
      return current.map((t) => {
        if (t.status === 'called' && t.station === 'Window 1') return { ...t, status: 'done' }
        if (next && t.id === next.id) {
          return { ...t, status: 'called', station: 'Window 1', calledAt: new Date().toISOString() }
        }
        return t
      })
    })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="List look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as QueueBoardListVariant)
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
        <Toggle size="sm" variant="outline" pressed={showDone} onPressedChange={setShowDone}>
          Show finished
        </Toggle>
        <Button size="sm" variant="outline" onClick={callNext}>
          Call next at Window 1
        </Button>
      </div>
      <QueueBoardList
        variant={variant}
        dense={dense}
        showDone={showDone}
        title="Pharmacy"
        stations={['Window 1', 'Window 2']}
        tickets={tickets}
      />
      <div className="max-w-sm">
        <QueueBoardList
          variant="outline"
          dense
          title="Laboratory"
          stations={['Room 1', 'Room 2']}
          tickets={[
            { id: 'l1', number: 'L-201', status: 'called', station: 'Room 1' },
            { id: 'l2', number: 'L-202', status: 'waiting', lane: 'Emergency' },
          ]}
        />
      </div>
    </div>
  )
}
