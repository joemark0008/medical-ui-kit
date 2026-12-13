import { useState } from 'react'
import {
  DoctorDirectory,
  type DoctorDirectoryVariant,
} from '@registry/medkit/doctor-directory/doctor-directory'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { demoDoctors, demoLocations } from '@/demos/doctor-card'

const variants: { id: DoctorDirectoryVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

export function DoctorDirectoryDemo() {
  const [variant, setVariant] = useState<DoctorDirectoryVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Block look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as DoctorDirectoryVariant)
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
      <DoctorDirectory
        practitioners={demoDoctors}
        locations={demoLocations}
        intro="Search by name, specialty or language, or narrow the list by site."
        variant={variant}
        dense={dense}
        pageSize={3}
      />
    </div>
  )
}
