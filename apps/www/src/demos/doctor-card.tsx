import { useState } from 'react'
import {
  DoctorCard,
  type DoctorCardLayout,
  type DoctorCardVariant,
} from '@registry/medkit/doctor-card/doctor-card'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Location, Practitioner } from '@/lib/medkit'

const variants: { id: DoctorCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional sites and clinicians.
export const demoLocations: Location[] = [
  {
    id: 'main',
    name: 'Main clinic, Quezon City',
    address: { line1: '12 Rizal Ave', city: 'Quezon City' },
  },
  {
    id: 'north',
    name: 'North branch, Caloocan',
    address: { line1: '8 Luna St', city: 'Caloocan' },
  },
]

export const demoDoctors: Practitioner[] = [
  {
    id: 'd1',
    name: 'Dr. Ana Reyes',
    credentials: 'MD, FPCP',
    title: 'Consultant cardiologist',
    specialties: ['Cardiology', 'Internal medicine'],
    languages: ['English', 'Filipino'],
    gender: 'female',
    locationIds: ['main', 'north'],
    acceptingNewPatients: true,
    telehealth: true,
    bio: 'Dr. Reyes leads the heart clinic and sees adults for consultations, ECG and echocardiography.',
    bookHref: '#book-d1',
    profileHref: '#doctor-d1',
  },
  {
    id: 'd2',
    name: 'Dr. Luis Villanueva',
    credentials: 'MD, FPDS',
    title: 'Dermatologist',
    specialties: ['Dermatology'],
    languages: ['English', 'Cebuano'],
    gender: 'male',
    locationIds: ['north'],
    acceptingNewPatients: false,
    bio: 'Skin, hair and nail consultations for adults and children.',
    bookHref: '#book-d2',
    profileHref: '#doctor-d2',
  },
  {
    id: 'd3',
    name: 'Dr. Carmen Dizon',
    credentials: 'MD, FPPS',
    title: 'Paediatrician',
    specialties: ['Paediatrics'],
    languages: ['English', 'Filipino', 'Ilocano'],
    gender: 'female',
    locationIds: ['main'],
    acceptingNewPatients: true,
    bio: 'Well-child visits, growth checks and vaccinations from birth to 18.',
    bookHref: '#book-d3',
    profileHref: '#doctor-d3',
  },
  {
    id: 'd4',
    name: 'Dr. Rafael Ocampo',
    credentials: 'MD',
    title: 'Family physician',
    specialties: ['Family medicine'],
    languages: ['English', 'Filipino'],
    gender: 'male',
    locationIds: ['main', 'north'],
    acceptingNewPatients: true,
    telehealth: true,
    bio: 'Consultations for every age, including follow-up by video.',
    bookHref: '#book-d4',
    profileHref: '#doctor-d4',
  },
]

export function DoctorCardDemo() {
  const [variant, setVariant] = useState<DoctorCardVariant>('default')
  const [layout, setLayout] = useState<DoctorCardLayout>('vertical')
  const [dense, setDense] = useState(false)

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
            if (value) setVariant(value as DoctorCardVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Layout"
          value={layout}
          onValueChange={(value) => {
            if (value) setLayout(value as DoctorCardLayout)
          }}
        >
          <ToggleGroupItem value="vertical">Vertical</ToggleGroupItem>
          <ToggleGroupItem value="horizontal">Horizontal</ToggleGroupItem>
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
      </div>
      <div className={layout === 'vertical' ? 'grid gap-3 sm:grid-cols-2' : 'flex flex-col gap-3'}>
        {demoDoctors.slice(0, 3).map((doctor) => (
          <DoctorCard
            key={doctor.id}
            practitioner={doctor}
            locations={demoLocations}
            variant={variant}
            layout={layout}
            dense={dense}
          />
        ))}
        <DoctorCard
          practitioner={demoDoctors[0]!}
          variant={variant}
          layout={layout}
          dense={dense}
          loading
        />
      </div>
    </div>
  )
}
