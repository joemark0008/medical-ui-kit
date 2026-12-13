import { useState } from 'react'
import {
  OpeningHoursCard,
  OpeningHoursStatus,
  type OpeningHoursVariant,
} from '@registry/medkit/opening-hours/opening-hours'
import type { OpeningHours as OpeningHoursRecord } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: OpeningHoursVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional clinic.
const hours: OpeningHoursRecord = {
  timeZone: 'Asia/Manila',
  regular: [
    {
      day: 1,
      ranges: [
        { open: '08:00', close: '12:00' },
        { open: '13:00', close: '17:00' },
      ],
    },
    { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 3, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 4, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 5, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 6, ranges: [{ open: '09:00', close: '12:00' }], note: 'Walk-in only' },
  ],
  exceptions: [
    { date: '2026-12-25', label: 'Christmas Day', ranges: [] },
    { date: '2026-12-31', label: "New Year's Eve", ranges: [{ open: '08:00', close: '12:00' }] },
  ],
  emergency: 'Emergency department open 24 hours, every day.',
  note: 'Last appointment 30 minutes before closing.',
}

const moments: { id: string; label: string; at: Date }[] = [
  { id: 'open', label: 'Monday 09:30', at: new Date('2026-12-14T01:30:00Z') },
  { id: 'lunch', label: 'Monday 12:30', at: new Date('2026-12-14T04:30:00Z') },
  { id: 'sunday', label: 'Sunday', at: new Date('2026-12-13T02:00:00Z') },
  { id: 'holiday', label: 'Christmas Day', at: new Date('2026-12-25T02:00:00Z') },
]

export function OpeningHoursDemo() {
  const [variant, setVariant] = useState<OpeningHoursVariant>('default')
  const [dense, setDense] = useState(false)
  const [moment, setMoment] = useState('open')
  const now = moments.find((m) => m.id === moment)?.at ?? new Date()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Block look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as OpeningHoursVariant)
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
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Pretend it is"
          value={moment}
          onValueChange={(value) => {
            if (value) setMoment(value)
          }}
        >
          {moments.map((m) => (
            <ToggleGroupItem key={m.id} value={m.id}>
              {m.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_16rem]">
        <OpeningHoursCard hours={hours} now={now} variant={variant} dense={dense} />
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-sm">
            Status line alone, for a footer or a card:
          </p>
          <OpeningHoursStatus hours={hours} now={now} dense />
        </div>
      </div>
    </div>
  )
}
