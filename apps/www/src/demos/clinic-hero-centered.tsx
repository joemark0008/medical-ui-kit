import { useState } from 'react'
import { CalendarCheck, Phone } from 'lucide-react'
import {
  ClinicHeroCentered,
  type ClinicHeroCenteredVariant,
} from '@registry/medkit/clinic-hero-centered/clinic-hero-centered'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ClinicHeroCenteredVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

// A stand-in photo: soft stripes, so the scrim and the full-bleed backdrop are visible.
const backdrop =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="#7aa7c7"/><stop offset="1" stop-color="#9fc9a8"/></linearGradient></defs><rect width="1200" height="600" fill="url(#g)"/><g fill="#fff" fill-opacity=".25"><circle cx="220" cy="140" r="160"/><circle cx="980" cy="460" r="220"/></g></svg>',
  )

// Fictional clinic.
export function ClinicHeroCenteredDemo() {
  const [variant, setVariant] = useState<ClinicHeroCenteredVariant>('default')
  const [dense, setDense] = useState(false)
  const [withImage, setWithImage] = useState(true)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Hero look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as ClinicHeroCenteredVariant)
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
        <Toggle size="sm" variant="outline" pressed={withImage} onPressedChange={setWithImage}>
          Backdrop image
        </Toggle>
      </div>
      <div className="overflow-hidden rounded-xl border">
        <ClinicHeroCentered
          variant={variant}
          dense={dense}
          eyebrow="Family medicine in Quezon City"
          headline="Care for every family, close to home"
          headingLevel={2}
          copy="Same-week appointments, extended hours and doctors who take time to listen. Walk-ins welcome at both sites."
          primaryAction={{ label: 'Book an appointment', href: '#book', icon: CalendarCheck }}
          secondaryAction={{
            label: 'Call +63 900 000 0000',
            href: 'tel:+639000000000',
            icon: Phone,
          }}
          facts={[
            { label: 'Open today', value: '08:00–17:00' },
            { label: 'Walk-ins', value: 'Welcome' },
            { label: 'Sites', value: '2' },
          ]}
          accreditations={[
            { label: 'DOH licensed' },
            { label: 'PhilHealth accredited' },
            { label: 'ISO 9001' },
          ]}
          image={withImage ? { src: backdrop, alt: '' } : undefined}
        />
      </div>
      <div className="max-w-sm overflow-hidden rounded-xl border">
        <ClinicHeroCentered
          variant="muted"
          dense
          headline="Urgent care, open late"
          headingLevel={2}
          copy="No appointment needed until 22:00."
          primaryAction={{ label: 'Get directions', href: '#map' }}
          facts={[
            { label: 'Today', value: '08:00–22:00' },
            { label: 'Wait', value: 'About 20 min' },
          ]}
          media={
            <div
              aria-hidden="true"
              className="bg-muted text-muted-foreground flex aspect-video items-center justify-center rounded-xl text-sm"
            >
              Map
            </div>
          }
        />
      </div>
    </div>
  )
}
