// Fictional staff and schedule resources. Every name is invented.
import type { AppUser, ScheduleResource } from '@/lib/medkit'

export const defaultUser: AppUser = {
  name: 'Dr. Ana Reyes',
  role: 'Family physician',
  email: 'a.reyes@example.org',
}

export const resources: ScheduleResource[] = [
  { id: 'reyes', name: 'Dr. Ana Reyes', kind: 'Family physician' },
  { id: 'lim', name: 'Dr. Benjamin Lim', kind: 'Paediatrician' },
  { id: 'treatment', name: 'Treatment room', kind: 'Room' },
]
