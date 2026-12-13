import { useState } from 'react'
import {
  AppointmentRequestSteps,
  type AppointmentRequestStepsVariant,
} from '@registry/medkit/appointment-request-steps/appointment-request-steps'
import type {
  AppointmentRequest as AppointmentRequestRecord,
  Location,
  Practitioner,
  Service,
} from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: AppointmentRequestStepsVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional clinic data.
const services: Service[] = [
  { id: 'fm', name: 'Family medicine' },
  { id: 'peds', name: 'Paediatrics' },
  { id: 'derm', name: 'Dermatology' },
]
const practitioners: Practitioner[] = [
  { id: 'd1', name: 'Dr. Ana Reyes', specialties: ['Family medicine'] },
  { id: 'd2', name: 'Dr. Luis Villanueva', specialties: ['Dermatology'] },
]
const locations: Location[] = [
  {
    id: 'main',
    name: 'Rizal Avenue Clinic',
    address: { line1: '12 Rizal Ave', city: 'Quezon City' },
  },
  { id: 'north', name: 'North Branch', address: { line1: '5 Katipunan Ave', city: 'Quezon City' } },
]

export function AppointmentRequestStepsDemo() {
  const [variant, setVariant] = useState<AppointmentRequestStepsVariant>('default')
  const [dense, setDense] = useState(false)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<AppointmentRequestRecord>()

  async function submit(request: AppointmentRequestRecord) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (fail) throw new Error('Pretend the network failed')
    setLast(request)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Form look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as AppointmentRequestStepsVariant)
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
          <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
            Fail sending
          </Toggle>
        </div>
        <AppointmentRequestSteps
          variant={variant}
          dense={dense}
          services={services}
          practitioners={practitioners}
          locations={locations}
          emergencyPhone="+63 900 911 0000"
          privacyHref="#privacy"
          now={new Date()}
          onSubmit={submit}
        />
        {last ? (
          <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
            {JSON.stringify(last, null, 2)}
          </pre>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">
          Phone width: full-width buttons, the four steps stay named.
        </p>
        <AppointmentRequestSteps
          className="max-w-sm"
          variant="outline"
          dense
          practitioners={practitioners}
          initial={{ practitionerId: 'd2' }}
          onSubmit={() => {}}
        />
      </div>
    </div>
  )
}
