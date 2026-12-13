import { useState } from 'react'
import { HeartPulse, Share2 } from 'lucide-react'
import {
  SiteFooterCompact,
  type SiteFooterCompactVariant,
} from '@registry/medkit/site-footer-compact/site-footer-compact'
import type { NavGroup, OpeningHours, SiteBrand } from '@/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: SiteFooterCompactVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'inverted', label: 'Inverted' },
]

// Fictional clinic.
const brand: SiteBrand = { name: 'Sampaguita Medical Center', icon: HeartPulse, href: '#' }

const groups: NavGroup[] = [
  {
    label: 'Services',
    items: [
      { id: 'family', label: 'Family medicine', href: '#family' },
      { id: 'labs', label: 'Laboratory', href: '#labs' },
    ],
  },
  {
    label: 'About',
    items: [
      { id: 'doctors', label: 'Our doctors', href: '#doctors' },
      { id: 'careers', label: 'Careers', href: '#careers' },
    ],
  },
]

const hours: OpeningHours = {
  regular: [
    { day: 1, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 3, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 4, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 5, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 6, ranges: [{ open: '09:00', close: '12:00' }] },
  ],
}

const legal = [
  { id: 'privacy', label: 'Privacy', href: '#privacy' },
  { id: 'a11y', label: 'Accessibility', href: '#accessibility' },
  { id: 'npp', label: 'Notice of privacy practices', href: '#npp' },
]

export function SiteFooterCompactDemo() {
  const [variant, setVariant] = useState<SiteFooterCompactVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Footer look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as SiteFooterCompactVariant)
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
      <div className="overflow-hidden rounded-xl border">
        <SiteFooterCompact
          variant={variant}
          dense={dense}
          brand={brand}
          groups={groups}
          contact={{
            phone: '+63 900 000 0000',
            emergencyPhone: '+63 900 000 0911',
            email: 'hello@example.org',
          }}
          hours={hours}
          social={[{ label: 'Facebook', href: '#facebook', icon: Share2 }]}
          legal={legal}
          copyright="© 2026 Sampaguita Medical Center"
          note="This site provides general information, not medical advice."
        />
      </div>
      <div className="max-w-sm overflow-hidden rounded-xl border">
        <SiteFooterCompact
          dense
          brand={brand}
          groups={groups}
          contact={{ phone: '+63 900 000 0000', email: 'hello@example.org' }}
          hoursSummary="Mon–Fri 08:00–17:00"
          legal={legal.slice(0, 2)}
          copyright="© 2026 Sampaguita Medical Center"
        />
      </div>
    </div>
  )
}
