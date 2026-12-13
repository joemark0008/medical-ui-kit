import { useState } from 'react'
import {
  DoctorCardRow,
  type DoctorCardRowVariant,
} from '@registry/medkit/doctor-card-row/doctor-card-row'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { demoDoctors, demoLocations } from '@/demos/doctor-card'

const variants: { id: DoctorCardRowVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional clinicians from the Doctor Card demo.
export function DoctorCardRowDemo() {
  const [variant, setVariant] = useState<DoctorCardRowVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-6">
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
              if (value) setVariant(value as DoctorCardRowVariant)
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
        <div className="flex flex-col gap-3">
          {demoDoctors.slice(0, 3).map((doctor) => (
            <DoctorCardRow
              key={doctor.id}
              practitioner={doctor}
              locations={demoLocations}
              variant={variant}
              dense={dense}
            />
          ))}
          <DoctorCardRow practitioner={demoDoctors[0]!} variant={variant} dense={dense} loading />
        </div>
      </div>
      <div className="max-w-sm">
        <DoctorCardRow practitioner={demoDoctors[3]!} locations={demoLocations} />
      </div>
    </div>
  )
}
