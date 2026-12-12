import { useState } from 'react'
import {
  AppointmentCard,
  type AppointmentCardVariant,
} from '@registry/medkit/appointment-card/appointment-card'
import type { Appointment } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: AppointmentCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional half-day clinic, 12 December 2026, shown in Manila time. Every status and
// modality appears once; the status is the schedule's own word, never inferred from the clock.
const timeZone = 'Asia/Manila'
const now = new Date('2026-12-12T01:00:00Z')

const clinic: { appointment: Appointment; action?: string }[] = [
  {
    appointment: {
      id: 'a1',
      start: '2026-12-12T00:00:00Z',
      end: '2026-12-12T00:30:00Z',
      status: 'completed',
      modality: 'in-person',
      type: 'Follow-up',
      reason: 'Blood pressure review',
      location: 'Cardiology clinic, room 3',
      provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
      patient: {
        id: 'p1',
        name: 'Maria Clara Santos',
        mrn: 'MRN-00042',
        dateOfBirth: '1990-04-12',
        sex: 'female',
      },
    },
    action: 'Open note',
  },
  {
    appointment: {
      id: 'a2',
      start: '2026-12-12T00:30:00Z',
      end: '2026-12-12T01:00:00Z',
      status: 'in-progress',
      modality: 'in-person',
      type: 'New patient',
      reason: 'Chest pain on exertion',
      location: 'Cardiology clinic, room 3',
      provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
      patient: {
        id: 'p2',
        name: 'Andres Bonifacio',
        mrn: 'MRN-00007',
        dateOfBirth: '1975-11-30',
        sex: 'male',
      },
    },
    action: 'Open chart',
  },
  {
    appointment: {
      id: 'a3',
      start: '2026-12-12T01:00:00Z',
      end: '2026-12-12T01:15:00Z',
      status: 'checked-in',
      modality: 'in-person',
      type: 'Urgent visit',
      reason: 'Abdominal pain since last night',
      location: 'Cardiology clinic, room 4',
      provider: { name: 'L. Villanueva', role: 'Nurse practitioner' },
      patient: {
        id: 'p3',
        name: 'Gabriela Silang',
        mrn: 'MRN-00088',
        dateOfBirth: '1963-03-19',
        sex: 'female',
        triageLevel: 3,
      },
      note: 'Interpreter booked (Ilocano)',
    },
    action: 'Start',
  },
  {
    appointment: {
      id: 'a4',
      start: '2026-12-12T01:30:00Z',
      end: '2026-12-12T01:50:00Z',
      status: 'confirmed',
      modality: 'video',
      type: 'Results review',
      reason: 'Echocardiogram results',
      provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
      patient: {
        id: 'p4',
        name: 'Juan Dela Cruz',
        mrn: 'MRN-00117',
        dateOfBirth: '2001-07-08',
        sex: 'male',
      },
    },
    action: 'Join',
  },
  {
    appointment: {
      id: 'a5',
      start: '2026-12-12T02:00:00Z',
      end: '2026-12-12T02:15:00Z',
      status: 'scheduled',
      modality: 'phone',
      type: 'Medication check',
      reason: 'Dose adjustment, two weeks on',
      provider: { name: 'L. Villanueva', role: 'Nurse practitioner' },
      patient: {
        id: 'p5',
        name: 'Lapu Lapu',
        mrn: 'MRN-00231',
        dateOfBirth: '1958-10-02',
        sex: 'male',
      },
    },
    action: 'Call',
  },
  {
    appointment: {
      id: 'a6',
      start: '2026-12-12T02:30:00Z',
      end: '2026-12-12T03:00:00Z',
      status: 'cancelled',
      modality: 'in-person',
      type: 'Annual physical',
      location: 'Cardiology clinic, room 3',
      provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
      patient: {
        id: 'p6',
        name: 'Jose Rizal',
        mrn: 'MRN-00305',
        dateOfBirth: '1986-06-19',
        sex: 'male',
      },
      note: 'Patient asked to move to January',
    },
    action: 'Reschedule',
  },
  {
    appointment: {
      id: 'a7',
      start: '2026-12-12T03:00:00Z',
      end: '2026-12-12T03:30:00Z',
      status: 'no-show',
      modality: 'in-person',
      type: 'Follow-up',
      location: 'Cardiology clinic, room 4',
      provider: { name: 'L. Villanueva', role: 'Nurse practitioner' },
      patient: {
        id: 'p7',
        name: 'Melchora Aquino',
        mrn: 'MRN-00412',
        dateOfBirth: '1949-01-06',
        sex: 'female',
      },
    },
    action: 'Reschedule',
  },
]

// What a patient sees on the portal: their own appointment, identity implicit.
const portal: Appointment = {
  id: 'portal-1',
  start: '2026-12-12T01:30:00Z',
  end: '2026-12-12T01:50:00Z',
  status: 'confirmed',
  modality: 'video',
  type: 'Results review',
  provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
  note: 'Have your medication list ready',
}

export function AppointmentCardDemo() {
  const [selectedId, setSelectedId] = useState<string | undefined>()
  const [lastAction, setLastAction] = useState<string | undefined>()
  const [variant, setVariant] = useState<AppointmentCardVariant>('default')
  const [dense, setDense] = useState(false)
  const selected = clinic.find((c) => c.appointment.id === selectedId)?.appointment

  return (
    <div className="flex flex-col gap-6">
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
              if (value) setVariant(value as AppointmentCardVariant)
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
        <div className={dense ? 'flex flex-col gap-2' : 'grid gap-3 md:grid-cols-2'}>
          {clinic.map(({ appointment, action }) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              now={now}
              timeZone={timeZone}
              variant={variant}
              dense={dense}
              onSelect={(a) => setSelectedId(a.id)}
              actions={
                action ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setLastAction(`${action} (${appointment.patient?.name})`)}
                  >
                    {action}
                  </Button>
                ) : undefined
              }
            />
          ))}
          <AppointmentCard
            appointment={clinic[0]!.appointment}
            now={now}
            timeZone={timeZone}
            variant={variant}
            dense={dense}
            loading
          />
        </div>
        <p className="text-muted-foreground text-sm">
          Selected: {selected ? `${selected.patient?.name}, ${selected.type}` : 'none'} · Last
          action: {lastAction ?? 'none'}
        </p>
      </div>

      <section aria-label="Patient portal" className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">
          On a patient portal the patient is implicit: <code>hidePatient</code> leaves the identity
          line out and the join link rides in <code>actions</code>.
        </p>
        <div className="max-w-md">
          <AppointmentCard
            appointment={portal}
            now={now}
            timeZone={timeZone}
            variant={variant}
            dense={dense}
            hidePatient
            actions={
              <Button size="sm" onClick={() => setLastAction('Join video visit (portal)')}>
                Join video visit
              </Button>
            }
          />
        </div>
      </section>
    </div>
  )
}
