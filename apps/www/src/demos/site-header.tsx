import { useState } from 'react'
import { HeartPulse } from 'lucide-react'
import { SiteHeader, type SiteHeaderVariant } from '@registry/medkit/site-header/site-header'
import type { NavItem, SiteBrand } from '@/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: SiteHeaderVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

// Fictional clinic.
const brand: SiteBrand = {
  name: 'Sampaguita Medical Center',
  tagline: 'Care for every family',
  icon: HeartPulse,
  href: '#',
}

const items: NavItem[] = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'doctors', label: 'Doctors', href: '#doctors' },
  {
    id: 'patients',
    label: 'For patients',
    items: [
      { id: 'hours', label: 'Hours and locations', href: '#locations' },
      { id: 'insurance', label: 'Insurance', href: '#insurance' },
      { id: 'faq', label: 'Questions', href: '#faq' },
    ],
  },
  { id: 'about', label: 'About', href: '#about' },
]

export function SiteHeaderDemo() {
  const [variant, setVariant] = useState<SiteHeaderVariant>('default')
  const [dense, setDense] = useState(false)
  const [currentId, setCurrentId] = useState('services')

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Header look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as SiteHeaderVariant)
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
        <SiteHeader
          brand={brand}
          items={items}
          phone="+63 900 000 0000"
          emergency={{ phone: '+63 900 000 0911' }}
          cta={{ label: 'Book an appointment', href: '#book' }}
          currentId={currentId}
          variant={variant}
          dense={dense}
          onNavigate={(item, event) => {
            event.preventDefault()
            setCurrentId(item.id)
          }}
        />
        <div className="text-muted-foreground p-6 text-sm">
          Current page: {currentId}. Narrow the viewport to see the menu button.
        </div>
      </div>
    </div>
  )
}
