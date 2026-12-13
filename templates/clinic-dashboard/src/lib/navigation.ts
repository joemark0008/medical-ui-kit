// Sidebar config: the brand, the main menu and the user menu.
import { CalendarDays, ClipboardList, HeartPulse, ListChecks, LogOut, Users } from 'lucide-react'
import type { AppBrand, NavGroup, NavItem } from '@/lib/medkit'

export const brand: AppBrand = {
  name: 'Sampaguita Family Clinic',
  tagline: 'Quezon City',
  icon: HeartPulse,
  href: '/',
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
