import { useState } from 'react'
import { CalendarCheck, Phone } from 'lucide-react'
import { ClinicHero, type ClinicHeroVariant } from '@registry/medkit/clinic-hero/clinic-hero'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ClinicHeroVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

// Fictional clinic.
export function ClinicHeroDemo() {
  const [variant, setVariant] = useState<ClinicHeroVariant>('default')
  const [dense, setDense] = useState(false)
  const [centered, setCentered] = useState(false)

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
            if (value) setVariant(value as ClinicHeroVariant)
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
        <Toggle size="sm" variant="outline" pressed={centered} onPressedChange={setCentered}>
          Centered, no image
        </Toggle>
      </div>
      <div className="overflow-hidden rounded-xl border">
        <ClinicHero
          variant={variant}
          dense={dense}
          align={centered ? 'center' : 'start'}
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
          media={
            centered ? undefined : (
              <div
                aria-hidden="true"
                className="bg-muted text-muted-foreground flex aspect-[4/3] items-center justify-center rounded-xl text-sm"
              >
                Clinic photo
              </div>
            )
          }
        />
      </div>
    </div>
  )
}
