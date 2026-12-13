import { useState } from 'react'
import {
  AppointmentCardRow,
  type AppointmentCardRowVariant,
} from '@registry/medkit/appointment-card-row/appointment-card-row'
import { MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Appointment } from '@/lib/medkit'

const variants: { id: AppointmentCardRowVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional schedule.
const worklist: Appointment[] = [
  {
    id: 'a1',
    start: '2026-12-12T08:30:00Z',
    end: '2026-12-12T09:00:00Z',
    status: 'in-progress',
    modality: 'in-person',
    type: 'Follow-up',
    reason: 'Blood pressure review',
    location: 'Cardiology clinic, room 3',
    provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    patient: {
      name: 'Maria Clara Santos',
      mrn: 'MRN-00042',
      dateOfBirth: '1990-04-12',
      triageLevel: 3,
    },
  },
  {
    id: 'a2',
    start: '2026-12-12T09:00:00Z',
    end: '2026-12-12T09:45:00Z',
    status: 'confirmed',
    modality: 'video',
    type: 'New patient',
    reason: 'Palpitations on exertion',
    provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    patient: { name: 'Juan Dela Cruz', mrn: 'MRN-00117', dateOfBirth: '1971-08-03' },
    note: 'Interpreter (Cebuano) booked',
  },
  {
    id: 'a3',
    start: '2026-12-12T10:00:00Z',
    end: '2026-12-12T10:15:00Z',
    status: 'no-show',
    modality: 'phone',
    type: 'Results call',
    patient: { name: 'Ana Reyes-Villanueva', mrn: 'MRN-00305', dateOfBirth: '1958-11-02' },
  },
]

export function AppointmentCardRowDemo() {
  const [variant, setVariant] = useState<AppointmentCardRowVariant>('default')
  const [selected, setSelected] = useState<string>()

  return (
    <div className="flex w-full flex-col gap-4">
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={variant}
        onValueChange={(value) => value && setVariant(value as AppointmentCardRowVariant)}
        aria-label="Look"
      >
        {variants.map((v) => (
          <ToggleGroupItem key={v.id} value={v.id}>
            {v.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="flex flex-col gap-2">
        {worklist.map((appointment) => (
          <AppointmentCardRow
            key={appointment.id}
            variant={variant}
            appointment={appointment}
            timeZone="UTC"
            onSelect={(a) => setSelected(a.id)}
            aria-current={selected === appointment.id || undefined}
            actions={
              <Button variant="ghost" size="icon-sm" aria-label="More actions">
                <MoreHorizontal data-icon="inline-start" />
              </Button>
            }
          />
        ))}
      </div>

      <p className="text-muted-foreground text-sm">Dense, on a narrow container:</p>
      <div className="flex max-w-sm flex-col">
        {worklist.map((appointment) => (
          <AppointmentCardRow
            key={appointment.id}
            variant="plain"
            dense
            appointment={appointment}
            timeZone="UTC"
          />
        ))}
      </div>

      <AppointmentCardRow loading appointment={worklist[0]!} />
    </div>
  )
}
