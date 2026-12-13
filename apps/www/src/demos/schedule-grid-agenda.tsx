import { useState } from 'react'
import {
  ScheduleGridAgenda,
  type ScheduleGridAgendaGroupBy,
  type ScheduleGridAgendaVariant,
} from '@registry/medkit/schedule-grid-agenda/schedule-grid-agenda'
import type { Appointment, ScheduleResource } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ScheduleGridAgendaVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
]

// Fictional outpatient morning, 12 December 2026, read in Manila time. The status is the
// schedule's own word; the grid never infers "late" from the clock.
const timeZone = 'Asia/Manila'
const date = '2026-12-12T00:00:00Z'
const now = new Date('2026-12-12T02:10:00Z') // 10:10 in Manila

const resources: ScheduleResource[] = [
  { id: 'reyes', name: 'Dr. A. Reyes', kind: 'Cardiologist' },
  { id: 'lim', name: 'Dr. B. Lim', kind: 'Paediatrician' },
  { id: 'echo', name: 'Echo room', kind: 'Room' },
]

const at = (clock: string) => `2026-12-12T${clock}:00+08:00`

const appointments: Appointment[] = [
  {
    id: 'a1',
    start: at('08:00'),
    end: at('08:30'),
    status: 'completed',
    modality: 'in-person',
    type: 'Follow-up',
    provider: { name: 'Dr. A. Reyes' },
    patient: { id: 'p1', name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' },
  },
  {
    id: 'a2',
    start: at('08:30'),
    end: at('09:15'),
    status: 'completed',
    modality: 'in-person',
    type: 'New patient',
    provider: { name: 'Dr. A. Reyes' },
    patient: { id: 'p2', name: 'Andres Bonifacio', mrn: 'MRN-00007', dateOfBirth: '1975-11-30' },
  },
  {
    id: 'a3',
    start: at('09:00'),
    end: at('09:30'),
    status: 'no-show',
    modality: 'video',
    type: 'Results review',
    provider: { name: 'Dr. A. Reyes' },
    patient: { id: 'p3', name: 'Jose Rizal', mrn: 'MRN-00019', dateOfBirth: '1961-06-19' },
  },
  {
    id: 'a4',
    start: at('10:00'),
    end: at('10:30'),
    status: 'in-progress',
    modality: 'in-person',
    type: 'Follow-up',
    provider: { name: 'Dr. A. Reyes' },
    patient: { id: 'p4', name: 'Gabriela Silang', mrn: 'MRN-00023', dateOfBirth: '1988-03-19' },
  },
  {
    id: 'a5',
    start: at('10:30'),
    end: at('11:00'),
    status: 'checked-in',
    modality: 'in-person',
    type: 'Pre-operative',
    provider: { name: 'Dr. A. Reyes' },
    patient: { id: 'p5', name: 'Emilio Aguinaldo', mrn: 'MRN-00031', dateOfBirth: '1952-03-22' },
  },
  {
    id: 'a6',
    start: at('11:00'),
    end: at('11:30'),
    status: 'confirmed',
    modality: 'phone',
    type: 'Medication review',
    provider: { name: 'Dr. A. Reyes' },
    patient: { id: 'p6', name: 'Melchora Aquino', mrn: 'MRN-00058', dateOfBirth: '1948-01-06' },
  },
  {
    id: 'b1',
    start: at('08:30'),
    end: at('09:00'),
    status: 'completed',
    modality: 'in-person',
    type: 'Well child',
    provider: { name: 'Dr. B. Lim' },
    patient: { id: 'p7', name: 'Lapu Santos', mrn: 'MRN-00060', dateOfBirth: '2024-05-02' },
  },
  {
    id: 'b2',
    start: at('09:30'),
    end: at('10:00'),
    status: 'cancelled',
    modality: 'in-person',
    type: 'Immunisation',
    provider: { name: 'Dr. B. Lim' },
    patient: { id: 'p8', name: 'Diego Silang', mrn: 'MRN-00061', dateOfBirth: '2025-09-14' },
  },
  {
    id: 'b3',
    start: at('10:00'),
    end: at('10:45'),
    status: 'in-progress',
    modality: 'in-person',
    type: 'New patient',
    provider: { name: 'Dr. B. Lim' },
    patient: { id: 'p9', name: 'Teodora Alonso', mrn: 'MRN-00062', dateOfBirth: '2019-11-30' },
  },
  {
    id: 'b4',
    start: at('11:30'),
    end: at('12:00'),
    status: 'scheduled',
    modality: 'video',
    type: 'Follow-up',
    provider: { name: 'Dr. B. Lim' },
    patient: { id: 'p10', name: 'Francisco Dagohoy', mrn: 'MRN-00063', dateOfBirth: '2021-02-11' },
  },
  {
    id: 'e1',
    start: at('09:00'),
    end: at('09:45'),
    status: 'completed',
    type: 'Echocardiogram',
    patient: { id: 'p2', name: 'Andres Bonifacio', mrn: 'MRN-00007', dateOfBirth: '1975-11-30' },
  },
  {
    id: 'e2',
    start: at('10:30'),
    end: at('11:15'),
    status: 'scheduled',
    type: 'Echocardiogram',
    patient: { id: 'p5', name: 'Emilio Aguinaldo', mrn: 'MRN-00031', dateOfBirth: '1952-03-22' },
  },
]

// The echo room has no provider: route by visit type instead of the provider name.
const resourceOf = (appointment: Appointment) =>
  appointment.type === 'Echocardiogram' ? 'echo' : appointment.provider?.name

export function ScheduleGridAgendaDemo() {
  const [variant, setVariant] = useState<ScheduleGridAgendaVariant>('default')
  const [groupBy, setGroupBy] = useState<ScheduleGridAgendaGroupBy>('time')
  const [dense, setDense] = useState(false)
  const [message, setMessage] = useState('Select a row or a free slot.')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Agenda look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as ScheduleGridAgendaVariant)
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
          aria-label="Group by"
          value={groupBy}
          onValueChange={(value) => {
            if (value) setGroupBy(value as ScheduleGridAgendaGroupBy)
          }}
        >
          <ToggleGroupItem value="time">By time</ToggleGroupItem>
          <ToggleGroupItem value="resource">By column</ToggleGroupItem>
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
        <p className="text-muted-foreground ml-auto text-sm" aria-live="polite">
          {message}
        </p>
      </div>

      <ScheduleGridAgenda
        title="Outpatient clinic"
        appointments={appointments}
        resources={resources}
        resourceOf={resourceOf}
        date={date}
        timeZone={timeZone}
        dayStart="08:00"
        dayEnd="13:00"
        now={now}
        groupBy={groupBy}
        variant={variant}
        dense={dense}
        onSelect={(appointment) =>
          setMessage(`Selected ${appointment.patient?.name ?? appointment.type ?? 'appointment'}`)
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="max-w-sm">
          <ScheduleGridAgenda
            title="Dr. B. Lim"
            appointments={appointments.filter((a) => a.provider?.name === 'Dr. B. Lim')}
            date={date}
            timeZone={timeZone}
            dayStart="08:00"
            dayEnd="12:00"
            slotMinutes={60}
            groupBy={groupBy}
            variant={variant}
            dense={dense}
            onSlotSelect={(resource, start) =>
              setMessage(`Book ${resource.name} at ${start.slice(11, 16)} UTC`)
            }
          />
        </div>
        <ScheduleGridAgenda appointments={[]} date={date} variant={variant} dense={dense} loading />
      </div>
    </div>
  )
}
