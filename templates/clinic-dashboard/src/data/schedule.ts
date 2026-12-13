// Fictional appointments and tasks around a fixed "today" so the demo looks the same every day.
import type { Appointment, Stat, Task } from '@/lib/medkit'
import { patients } from './patients'

/** The demo clock: Saturday 12 December 2026, 10:10 in Manila (02:10Z). */
export const demoNow = new Date('2026-12-12T02:10:00Z')
export const demoDay = '2026-12-12'

const byId = (id: string) => patients.find((p) => p.id === id)!

const reyes = { name: 'Dr. Ana Reyes', role: 'Family physician' }
const lim = { name: 'Dr. Benjamin Lim', role: 'Paediatrician' }

/** Manila clock → UTC instant on the demo day (UTC+8). */
function at(day: string, clock: string): string {
  const [h, m] = clock.split(':').map(Number)
  const d = new Date(`${day}T00:00:00Z`)
  d.setUTCHours((h ?? 0) - 8, m ?? 0)
  return d.toISOString()
}

export const appointments: Appointment[] = [
  {
    id: 'a01',
    start: at(demoDay, '08:00'),
    end: at(demoDay, '08:30'),
    status: 'completed',
    modality: 'in-person',
    type: 'Follow-up',
    reason: 'Blood pressure review',
    provider: reyes,
    patient: byId('p01'),
  },
  {
    id: 'a02',
    start: at(demoDay, '08:30'),
    end: at(demoDay, '09:15'),
    status: 'completed',
    modality: 'in-person',
    type: 'New patient',
    provider: reyes,
    patient: byId('p04'),
  },
  {
    id: 'a03',
    start: at(demoDay, '09:00'),
    end: at(demoDay, '09:30'),
    status: 'no-show',
    modality: 'video',
    type: 'Results review',
    provider: reyes,
    patient: byId('p02'),
  },
  {
    id: 'a04',
    start: at(demoDay, '08:30'),
    end: at(demoDay, '09:00'),
    status: 'completed',
    modality: 'in-person',
    type: 'Well child',
    provider: lim,
    patient: byId('p05'),
  },
  {
    id: 'a05',
    start: at(demoDay, '09:30'),
    end: at(demoDay, '10:00'),
    status: 'cancelled',
    modality: 'in-person',
    type: 'Immunisation',
    provider: lim,
    patient: byId('p09'),
  },
  {
    id: 'a06',
    start: at(demoDay, '10:00'),
    end: at(demoDay, '10:30'),
    status: 'in-progress',
    modality: 'in-person',
    type: 'Follow-up',
    reason: 'Diabetes review',
    provider: reyes,
    patient: byId('p06'),
  },
  {
    id: 'a07',
    start: at(demoDay, '10:00'),
    end: at(demoDay, '10:45'),
    status: 'checked-in',
    modality: 'in-person',
    type: 'New patient',
    provider: lim,
    patient: byId('p09'),
  },
  {
    id: 'a08',
    start: at(demoDay, '10:30'),
    end: at(demoDay, '11:00'),
    status: 'confirmed',
    modality: 'in-person',
    type: 'Wound check',
    location: 'Treatment room',
    provider: { name: 'Treatment room' },
    patient: byId('p10'),
  },
  {
    id: 'a09',
    start: at(demoDay, '11:00'),
    end: at(demoDay, '11:30'),
    status: 'scheduled',
    modality: 'phone',
    type: 'Medication review',
    provider: reyes,
    patient: byId('p08'),
  },
  {
    id: 'a10',
    start: at(demoDay, '11:30'),
    end: at(demoDay, '12:00'),
    status: 'scheduled',
    modality: 'in-person',
    type: 'Follow-up',
    provider: lim,
    patient: byId('p03'),
  },
  {
    id: 'a11',
    start: at(demoDay, '14:00'),
    end: at(demoDay, '14:30'),
    status: 'scheduled',
    modality: 'in-person',
    type: 'Annual check-up',
    provider: reyes,
    patient: byId('p11'),
  },
  {
    id: 'a12',
    start: at(demoDay, '14:30'),
    end: at(demoDay, '15:00'),
    status: 'scheduled',
    modality: 'video',
    type: 'Results review',
    provider: reyes,
    patient: byId('p12'),
  },
  // Monday
  {
    id: 'a13',
    start: at('2026-12-14', '09:00'),
    end: at('2026-12-14', '09:30'),
    status: 'scheduled',
    modality: 'in-person',
    type: 'Follow-up',
    provider: reyes,
    patient: byId('p01'),
  },
  {
    id: 'a14',
    start: at('2026-12-14', '10:00'),
    end: at('2026-12-14', '10:30'),
    status: 'confirmed',
    modality: 'in-person',
    type: 'Well child',
    provider: lim,
    patient: byId('p05'),
  },
  {
    id: 'a15',
    start: at('2026-12-14', '11:00'),
    end: at('2026-12-14', '11:30'),
    status: 'scheduled',
    modality: 'in-person',
    type: 'Dressing change',
    provider: { name: 'Treatment room' },
    patient: byId('p10'),
  },
  // Tuesday
  {
    id: 'a16',
    start: at('2026-12-15', '08:30'),
    end: at('2026-12-15', '09:00'),
    status: 'scheduled',
    modality: 'in-person',
    type: 'New patient',
    provider: reyes,
    patient: byId('p07'),
  },
  {
    id: 'a17',
    start: at('2026-12-15', '09:30'),
    end: at('2026-12-15', '10:00'),
    status: 'scheduled',
    modality: 'phone',
    type: 'Results review',
    provider: reyes,
    patient: byId('p06'),
  },
]

export const tasks: Task[] = [
  {
    id: 't01',
    title: 'Call about fasting glucose result',
    kind: 'communication',
    patient: byId('p06'),
    due: at(demoDay, '09:30'),
    priority: 'urgent',
    assignee: 'RN Cruz',
  },
  {
    id: 't02',
    title: 'Record vitals before consultation',
    kind: 'vitals',
    patient: byId('p08'),
    due: at(demoDay, '10:45'),
    priority: 'routine',
    assignee: 'RN Cruz',
  },
  {
    id: 't03',
    title: 'Prepare immunisation record',
    kind: 'other',
    patient: byId('p09'),
    due: at(demoDay, '10:00'),
    priority: 'routine',
    assignee: 'RN Dela Peña',
  },
  {
    id: 't04',
    title: 'Wound dressing supplies',
    kind: 'procedure',
    patient: byId('p10'),
    due: at(demoDay, '10:30'),
    priority: 'routine',
  },
  {
    id: 't05',
    title: 'Fax referral to cardiology',
    kind: 'communication',
    patient: byId('p02'),
    due: at(demoDay, '16:00'),
    priority: 'routine',
    assignee: 'Front desk',
  },
  {
    id: 't06',
    title: 'Restock treatment room',
    kind: 'other',
    due: at(demoDay, '17:00'),
    priority: 'routine',
  },
  {
    id: 't07',
    title: 'Morning huddle notes',
    kind: 'other',
    status: 'done',
    completedAt: at(demoDay, '08:05'),
    completedBy: 'RN Cruz',
  },
]

export const overviewStats: Stat[] = [
  {
    id: 'booked',
    label: 'Booked today',
    value: 12,
    delta: 2,
    deltaLabel: 'vs last Saturday',
    tone: 'neutral',
  },
  { id: 'seen', label: 'Seen so far', value: 4, hint: 'Of 12 booked', tone: 'normal' },
  { id: 'waiting', label: 'Waiting', value: 1, hint: 'Checked in, not yet seen', tone: 'abnormal' },
  {
    id: 'wait',
    label: 'Mean wait',
    value: '9 min',
    delta: -3,
    deltaLabel: 'vs last week',
    trend: 'down',
    tone: 'normal',
  },
]
