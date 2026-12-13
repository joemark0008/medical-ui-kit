// Fictional navigation, people and figures shared by the app shell demos.
import {
  Activity,
  BedDouble,
  CalendarDays,
  ClipboardList,
  FileText,
  FlaskConical,
  ListChecks,
  LogOut,
  Pill,
  Settings,
  Stethoscope,
  UserRound,
  Users,
} from 'lucide-react'
import type { AppBrand, AppUser, NavGroup, NavItem, Stat } from '@registry/medkit/lib/medkit'

export const brand: AppBrand = {
  name: 'MedKit Clinic',
  tagline: 'Ward 3',
  icon: Stethoscope,
  href: '#',
}

export const user: AppUser = {
  name: 'Dr. A. Reyes',
  role: 'Attending physician',
  email: 'a.reyes@example.org',
}

export const userMenu: NavItem[] = [
  { id: 'profile', label: 'Profile', icon: UserRound, href: '#' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '#' },
  { id: 'signout', label: 'Sign out', icon: LogOut },
]

export const navGroups: NavGroup[] = [
  {
    label: 'Clinical',
    items: [
      { id: 'patients', label: 'Patients', href: '#', icon: Users, badge: 28 },
      { id: 'beds', label: 'Bed board', href: '#', icon: BedDouble },
      { id: 'tasks', label: 'Tasks', href: '#', icon: ListChecks, badge: 7 },
      { id: 'schedule', label: 'Schedule', href: '#', icon: CalendarDays },
      {
        id: 'results',
        label: 'Results',
        icon: FlaskConical,
        items: [
          { id: 'labs', label: 'Labs', href: '#', badge: 3 },
          { id: 'imaging', label: 'Imaging', href: '#' },
        ],
      },
    ],
  },
  {
    label: 'Records',
    items: [
      { id: 'notes', label: 'Notes', href: '#', icon: FileText },
      { id: 'reports', label: 'Reports', href: '#', icon: Activity },
    ],
  },
  { label: 'Admin', items: [{ id: 'settings', label: 'Settings', href: '#', icon: Settings }] },
]

export const topnavItems: NavItem[] = [
  { id: 'patients', label: 'Patients', href: '#', icon: Users, badge: 28 },
  { id: 'schedule', label: 'Schedule', href: '#', icon: CalendarDays },
  { id: 'results', label: 'Results', href: '#', icon: FlaskConical, badge: 3 },
  { id: 'reports', label: 'Reports', href: '#', icon: Activity },
]

export const chartSections: NavItem[] = [
  { id: 'summary', label: 'Summary', href: '#', icon: ClipboardList },
  { id: 'problems', label: 'Problems', href: '#', icon: Activity, badge: 4 },
  { id: 'meds', label: 'Medications', href: '#', icon: Pill, badge: 6 },
  { id: 'allergies', label: 'Allergies', href: '#', icon: FlaskConical, badge: 2 },
  { id: 'results', label: 'Results', href: '#', icon: FlaskConical, badge: 3 },
  { id: 'notes', label: 'Notes', href: '#', icon: FileText, badge: 12 },
]

export const wardStats: Stat[] = [
  {
    id: 'census',
    label: 'Patients on the ward',
    value: 24,
    unit: 'beds',
    max: 28,
    delta: 2,
    deltaLabel: 'since 08:00',
  },
  {
    id: 'free',
    label: 'Beds free',
    value: 4,
    delta: -2,
    deltaLabel: 'since 08:00',
    tone: 'abnormal',
    hint: 'Two discharges due before noon',
  },
  {
    id: 'wait',
    label: 'Mean ED wait',
    value: 42,
    unit: 'min',
    target: 30,
    delta: 6,
    deltaLabel: 'vs last week',
    tone: 'critical',
  },
  {
    id: 'results',
    label: 'Results reviewed',
    value: 1180,
    unit: 'tests',
    max: 1280,
    delta: 140,
    deltaLabel: 'today',
    tone: 'normal',
  },
]
