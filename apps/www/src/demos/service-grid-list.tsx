import { useState } from 'react'
import {
  ServiceGridList,
  type ServiceGridListVariant,
} from '@registry/medkit/service-grid-list/service-grid-list'
import {
  Baby,
  Bone,
  Eye,
  HeartPulse,
  Microscope,
  ScanLine,
  Stethoscope,
  Syringe,
} from 'lucide-react'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Service } from '@/lib/medkit'

const variants: { id: ServiceGridListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

// Fictional clinic services.
const services: Service[] = [
  {
    id: 'family',
    name: 'Family medicine',
    summary: 'Consultations for every age, from check-ups to ongoing care.',
    department: 'Primary care',
    icon: Stethoscope,
    href: '#family-medicine',
    featured: true,
  },
  {
    id: 'paeds',
    name: 'Paediatrics',
    summary: 'Well-child visits, growth checks and childhood vaccines.',
    department: 'Primary care',
    icon: Baby,
    href: '#paediatrics',
  },
  {
    id: 'vax',
    name: 'Vaccinations',
    summary: 'Routine and travel vaccines, walk-in on Saturdays.',
    department: 'Primary care',
    icon: Syringe,
    href: '#vaccinations',
  },
  {
    id: 'cardio',
    name: 'Cardiology',
    summary: 'Heart and vascular consultations, ECG and echocardiography.',
    department: 'Specialist clinics',
    icon: HeartPulse,
    href: '#cardiology',
  },
  {
    id: 'ortho',
    name: 'Orthopaedics',
    summary: 'Bone, joint and sports injury care.',
    department: 'Specialist clinics',
    icon: Bone,
    href: '#orthopaedics',
  },
  {
    id: 'eye',
    name: 'Eye clinic',
    summary: 'Eye examinations and prescriptions.',
    department: 'Specialist clinics',
    icon: Eye,
    href: '#eye-clinic',
  },
  {
    id: 'lab',
    name: 'Laboratory',
    summary: 'Blood tests with same-day results for routine panels.',
    department: 'Diagnostics',
    icon: Microscope,
    href: '#laboratory',
  },
  {
    id: 'imaging',
    name: 'Imaging',
    summary: 'X-ray and ultrasound by appointment.',
    department: 'Diagnostics',
    icon: ScanLine,
    href: '#imaging',
  },
]

export function ServiceGridListDemo() {
  const [variant, setVariant] = useState<ServiceGridListVariant>('default')
  const [dense, setDense] = useState(false)
  const [grouped, setGrouped] = useState(true)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="List look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as ServiceGridListVariant)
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
          <Toggle size="sm" variant="outline" pressed={grouped} onPressedChange={setGrouped}>
            Grouped
          </Toggle>
        </div>
        <ServiceGridList
          services={services}
          intro="Care for the whole family, under one roof in Quezon City."
          variant={variant}
          dense={dense}
          grouped={grouped}
          filterable
          max={6}
        />
      </div>
      <div className="max-w-sm">
        <ServiceGridList
          services={services.slice(0, 4)}
          title="Clinics"
          headingLevel={3}
          variant="plain"
        />
      </div>
    </div>
  )
}
