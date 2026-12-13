// Fictional staff and brand. No real people.
import {
  Activity,
  BedDouble,
  CalendarDays,
  ClipboardList,
  FileText,
  FlaskConical,
  Hospital,
  ListChecks,
  LogOut,
  Pill,
  Settings,
  Siren,
  Stethoscope,
  UserRound,
  Users,
} from 'lucide-react'
import type { AppBrand, AppUser, NavGroup, NavItem } from '@/lib/medkit'

export const brand: AppBrand = {
  name: 'San Lorenzo General Hospital',
  tagline: 'Inpatient',
  icon: Hospital,
  href: '/',
}

export const defaultUser: AppUser = {
  name: 'Dr. Liwayway Magsaysay',
  role: 'Attending physician',
  email: 'l.magsaysay@example.org',
}

export const userMenu: NavItem[] = [
  { id: 'profile', label: 'Profile', icon: UserRound, href: '/profile' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
  { id: 'signout', label: 'Sign out', icon: LogOut },
]

export const navGroups: NavGroup[] = [
  {
    label: 'Wards',
    items: [
      { id: 'overview', label: 'Ward overview', href: '/', icon: Activity },
      { id: 'beds', label: 'Bed board', href: '/beds', icon: BedDouble },
    ],
  },
  {
    label: 'Emergency',
    items: [{ id: 'emergency', label: 'Emergency board', href: '/emergency', icon: Siren }],
  },
  {
    label: 'Patients',
    items: [
      { id: 'patients', label: 'Patients', href: '/patients', icon: Users },
      { id: 'orders', label: 'Orders', href: '/orders', icon: FlaskConical },
    ],
  },
  {
    label: 'Theatre & clinics',
    items: [{ id: 'schedule', label: 'Schedule', href: '/schedule', icon: CalendarDays }],
  },
  {
    label: 'Ward work',
    items: [{ id: 'tasks', label: 'Tasks', href: '/tasks', icon: ListChecks }],
  },
]

/** Sections of a patient chart, used by the patient sidebar. */
export const chartSections: NavItem[] = [
  { id: 'chart', label: 'Chart', icon: ClipboardList },
  { id: 'vitals', label: 'Record vitals', icon: Stethoscope },
  { id: 'discharge', label: 'Discharge summary', icon: FileText },
  { id: 'consent', label: 'Consent', icon: Pill },
]
