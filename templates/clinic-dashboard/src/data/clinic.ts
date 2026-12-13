// Fictional clinic: brand, staff and schedule resources. Every name and number is invented.
import { CalendarDays, ClipboardList, HeartPulse, ListChecks, LogOut, Users } from 'lucide-react'
import type { AppBrand, AppUser, NavGroup, NavItem, ScheduleResource } from '@/lib/medkit'

export const timeZone = 'Asia/Manila'

export const brand: AppBrand = {
  name: 'Sampaguita Family Clinic',
  tagline: 'Quezon City',
  icon: HeartPulse,
  href: '/',
}

export const defaultUser: AppUser = {
  name: 'Dr. Ana Reyes',
  role: 'Family physician',
  email: 'a.reyes@example.org',
}

export const userMenu: NavItem[] = [{ id: 'sign-out', label: 'Sign out', icon: LogOut }]

export const navGroups: NavGroup[] = [
  {
    label: 'Clinic',
    items: [
      { id: 'overview', label: 'Overview', href: '/', icon: ClipboardList },
      { id: 'patients', label: 'Patients', href: '/patients', icon: Users },
      { id: 'schedule', label: 'Schedule', href: '/schedule', icon: CalendarDays },
      { id: 'tasks', label: 'Tasks', href: '/tasks', icon: ListChecks },
    ],
  },
  {
    label: 'Forms',
    items: [{ id: 'intake', label: 'New patient intake', href: '/forms/intake', icon: Users }],
  },
]

export const resources: ScheduleResource[] = [
  { id: 'reyes', name: 'Dr. Ana Reyes', kind: 'Family physician' },
  { id: 'lim', name: 'Dr. Benjamin Lim', kind: 'Paediatrician' },
  { id: 'treatment', name: 'Treatment room', kind: 'Room' },
]
