import { useState } from 'react'
import {
  LocationCardCompact,
  LocationListCompact,
  type LocationCardCompactVariant,
} from '@registry/medkit/location-card-compact/location-card-compact'
import type { Location, OpeningHours } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: LocationCardCompactVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'outline', label: 'Outline' },
  { id: 'flush', label: 'Flush' },
]

const weekdayHours = (open: string, close: string, saturday?: string): OpeningHours => ({
  timeZone: 'Asia/Manila',
  regular: [
    ...([1, 2, 3, 4, 5] as const).map((day) => ({ day, ranges: [{ open, close }] })),
    ...(saturday ? [{ day: 6 as const, ranges: [{ open, close: saturday }] }] : []),
  ],
})

// Fictional clinic sites.
const locations: Location[] = [
  {
    id: 'north',
    name: 'North Branch',
    address: { line1: '5 Katipunan Ave', line2: '2nd floor', city: 'Quezon City' },
    phone: '+63 900 000 0200',
    mapUrl: 'https://www.openstreetmap.org/#map=17/14.6399/121.0742',
    hours: weekdayHours('09:00', '18:00'),
  },
  {
    id: 'main',
    name: 'Rizal Avenue Clinic',
    primary: true,
    address: { line1: '12 Rizal Ave', city: 'Quezon City', region: 'Metro Manila' },
    phone: '+63 900 000 0100',
    mapUrl: 'https://www.openstreetmap.org/#map=17/14.6042/120.9822',
    hours: weekdayHours('08:00', '17:00', '12:00'),
  },
  {
    id: 'south',
    name: 'Alabang Satellite Clinic',
    address: { line1: '88 Madrigal Business Park', city: 'Muntinlupa', postalCode: '1780' },
    phone: '+63 900 000 0300',
    mapUrl: 'https://www.openstreetmap.org/#map=17/14.4199/121.0337',
    hours: weekdayHours('10:00', '19:00'),
  },
  {
    id: 'east',
    name: 'Marikina Riverbanks Annex',
    address: { line1: '3 Riverbanks Ave', city: 'Marikina' },
    phone: '+63 900 000 0400',
    hours: weekdayHours('13:00', '20:00'),
  },
]

// Monday 14 Dec 2026, 09:30 in Manila, so the demo is stable.
const now = new Date('2026-12-14T01:30:00Z')

export function LocationCardCompactDemo() {
  const [variant, setVariant] = useState<LocationCardCompactVariant>('default')
  const [dense, setDense] = useState(false)
  const [selected, setSelected] = useState<string>()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Row look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as LocationCardCompactVariant)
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
      </div>
      <LocationListCompact
        locations={locations}
        now={now}
        variant={variant}
        dense={dense}
        onSelect={(location) => setSelected(location.name)}
      />
      <p className="text-muted-foreground text-sm">Selected: {selected ?? 'none'}</p>
      <div className="max-w-sm">
        <LocationCardCompact location={locations[1]!} now={now} variant={variant} dense={dense} />
      </div>
      <LocationCardCompact location={locations[0]!} variant={variant} dense={dense} loading />
    </div>
  )
}
