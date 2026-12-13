import { useState } from 'react'
import {
  OpeningHoursCompact,
  type OpeningHoursCompactVariant,
} from '@registry/medkit/opening-hours-compact/opening-hours-compact'
import type { OpeningHours as OpeningHoursRecord } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: OpeningHoursCompactVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'outline', label: 'Outline' },
  { id: 'muted', label: 'Muted' },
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
}

const moments: { id: string; label: string; at: Date }[] = [
  { id: 'open', label: 'Monday 09:30', at: new Date('2026-12-14T01:30:00Z') },
  { id: 'sunday', label: 'Sunday', at: new Date('2026-12-13T02:00:00Z') },
  { id: 'holiday', label: 'Christmas Day', at: new Date('2026-12-25T02:00:00Z') },
]

export function OpeningHoursCompactDemo() {
  const [variant, setVariant] = useState<OpeningHoursCompactVariant>('default')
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
            if (value) setVariant(value as OpeningHoursCompactVariant)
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
          aria-label="Moment"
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
      <OpeningHoursCompact hours={hours} now={now} variant={variant} dense={dense} />
      <div className="max-w-sm">
        <OpeningHoursCompact
          hours={hours}
          now={now}
          variant={variant}
          dense={dense}
          title="North Branch hours"
        />
      </div>
    </div>
  )
}
