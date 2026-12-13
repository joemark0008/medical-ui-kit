import { useState } from 'react'
import { Globe, HeartPulse, Share2, Video } from 'lucide-react'
import { SiteFooter, type SiteFooterVariant } from '@registry/medkit/site-footer/site-footer'
import type { NavGroup, OpeningHours, SiteBrand } from '@/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: SiteFooterVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'inverted', label: 'Inverted' },
]

// Fictional clinic.
const brand: SiteBrand = {
  name: 'Sampaguita Medical Center',
  tagline: 'Care for every family',
  icon: HeartPulse,
  href: '#',
}

const groups: NavGroup[] = [
  {
    label: 'Services',
    items: [
      { id: 'family', label: 'Family medicine', href: '#family' },
      { id: 'peds', label: 'Paediatrics', href: '#peds' },
      { id: 'labs', label: 'Laboratory', href: '#labs' },
      { id: 'imaging', label: 'Imaging', href: '#imaging' },
    ],
  },
  {
    label: 'For patients',
    items: [
      { id: 'book', label: 'Book an appointment', href: '#book' },
      { id: 'insurance', label: 'Insurance accepted', href: '#insurance' },
      { id: 'faq', label: 'Questions', href: '#faq' },
      { id: 'records', label: 'Request records', href: '#records' },
    ],
  },
]

const hours: OpeningHours = {
  timeZone: 'Asia/Manila',
  regular: [
    { day: 1, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 3, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 4, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 5, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 6, ranges: [{ open: '09:00', close: '12:00' }] },
  ],
  emergency: 'Emergency line open 24 hours',
}

export function SiteFooterDemo() {
  const [variant, setVariant] = useState<SiteFooterVariant>('default')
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
            if (value) setVariant(value as SiteFooterVariant)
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
        <SiteFooter
          variant={variant}
          dense={dense}
          brand={brand}
          description="A family clinic with two sites in Quezon City, open six days a week."
          groups={groups}
          contact={{
            phone: '+63 900 000 0000',
            emergencyPhone: '+63 900 000 0911',
            email: 'hello@example.org',
            address: { line1: '12 Rizal Ave', city: 'Quezon City', postalCode: '1100' },
          }}
          hours={hours}
          social={[
            { label: 'Facebook', href: '#', icon: Share2 },
            { label: 'Instagram', href: '#', icon: Globe },
            { label: 'YouTube', href: '#', icon: Video },
          ]}
          legal={[
            { id: 'privacy', label: 'Privacy', href: '#privacy' },
            { id: 'a11y', label: 'Accessibility', href: '#accessibility' },
            { id: 'npp', label: 'Notice of privacy practices', href: '#npp' },
          ]}
          copyright="© 2026 Sampaguita Medical Center"
          note="This site provides general information about our services. It is not medical advice; in an emergency call the emergency line."
        />
      </div>
    </div>
  )
}
