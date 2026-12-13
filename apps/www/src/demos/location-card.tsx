import { useState } from 'react'
import {
  LocationCard,
  LocationList,
  type LocationCardVariant,
} from '@registry/medkit/location-card/location-card'
import type { Location } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: LocationCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional clinic sites.
const locations: Location[] = [
  {
    id: 'north',
    name: 'North Branch',
    address: {
      line1: '5 Katipunan Ave',
      line2: '2nd floor',
      city: 'Quezon City',
      postalCode: '1108',
    },
    phone: '+63 900 000 0200',
    email: 'north@example.org',
    mapUrl: 'https://www.openstreetmap.org/#map=17/14.6399/121.0742',
    hours: {
      timeZone: 'Asia/Manila',
      regular: [
        { day: 1, ranges: [{ open: '09:00', close: '18:00' }] },
        { day: 2, ranges: [{ open: '09:00', close: '18:00' }] },
        { day: 3, ranges: [{ open: '09:00', close: '18:00' }] },
        { day: 4, ranges: [{ open: '09:00', close: '18:00' }] },
        { day: 5, ranges: [{ open: '09:00', close: '18:00' }] },
      ],
    },
    parking: 'Street parking only',
    services: ['Paediatrics', 'Vaccinations'],
  },
  {
    id: 'main',
    name: 'Rizal Avenue Clinic',
    primary: true,
    address: {
      line1: '12 Rizal Ave',
      city: 'Quezon City',
      region: 'Metro Manila',
      postalCode: '1100',
    },
    phone: '+63 900 000 0100',
    fax: '+63 900 000 0101',
    email: 'rizal@example.org',
    mapUrl: 'https://www.openstreetmap.org/#map=17/14.6042/120.9822',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=120.978%2C14.600%2C120.986%2C14.608&layer=mapnik',
    hours: {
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
        { day: 6, ranges: [{ open: '09:00', close: '12:00' }] },
      ],
      emergency: 'Emergency department open 24 hours.',
    },
    parking: 'Free parking behind the building',
    transit: 'LRT-1 Doroteo Jose, 5 minutes on foot',
    accessibility: 'Step-free entrance and lift to every floor',
    services: ['Family medicine', 'Laboratory', 'Imaging', 'Emergency'],
  },
]

// Monday 14 Dec 2026, 09:30 in Manila, so the demo is stable.
const now = new Date('2026-12-14T01:30:00Z')

export function LocationCardDemo() {
  const [variant, setVariant] = useState<LocationCardVariant>('default')
  const [dense, setDense] = useState(false)
  const [horizontal, setHorizontal] = useState(false)
  const [selected, setSelected] = useState<string>()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Card look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as LocationCardVariant)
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
        <Toggle size="sm" variant="outline" pressed={horizontal} onPressedChange={setHorizontal}>
          Map beside
        </Toggle>
      </div>
      <LocationList
        locations={locations}
        now={now}
        variant={variant}
        dense={dense}
        layout={horizontal ? 'horizontal' : 'vertical'}
        onSelect={(location) => setSelected(location.name)}
        actions={
          <Button variant="outline" size="sm" onClick={() => alert('Book')}>
            Book here
          </Button>
        }
      />
      <LocationCard location={locations[1]!} variant={variant} dense={dense} loading />
      <p className="text-muted-foreground text-sm">Selected: {selected ?? 'none'}</p>
    </div>
  )
}
