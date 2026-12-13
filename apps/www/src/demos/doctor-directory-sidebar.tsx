import { useState } from 'react'
import {
  DoctorDirectorySidebar,
  type DoctorDirectorySidebarVariant,
} from '@registry/medkit/doctor-directory-sidebar/doctor-directory-sidebar'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { demoDoctors, demoLocations } from '@/demos/doctor-card'

const variants: { id: DoctorDirectorySidebarVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

// Fictional clinicians from the Doctor Card demo.
export function DoctorDirectorySidebarDemo() {
  const [variant, setVariant] = useState<DoctorDirectorySidebarVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-8">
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
              if (value) setVariant(value as DoctorDirectorySidebarVariant)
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
        <DoctorDirectorySidebar
          practitioners={demoDoctors}
          locations={demoLocations}
          intro="Search by name, specialty or language, or narrow the list by site."
          variant={variant}
          dense={dense}
          pageSize={3}
        />
      </div>
      <div className="max-w-sm">
        <DoctorDirectorySidebar
          practitioners={demoDoctors}
          locations={demoLocations}
          title="Our doctors"
          headingLevel={3}
          filters={['specialty', 'accepting']}
          pageSize={2}
          dense
        />
      </div>
    </div>
  )
}
