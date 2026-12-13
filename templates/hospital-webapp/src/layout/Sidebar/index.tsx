// The app sidebar: the main menu, or the patient chart sidebar when a patient is open.
import type { MouseEvent } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { AppSidebar } from '@/components/app-sidebar'
import { AppSidebarPatient } from '@/components/app-sidebar-patient'
import type { NavItem, Patient } from '@/lib/medkit'
import { signOut } from '@/lib/auth-client'
import { brand, chartSections, navGroups, userMenu } from '@/lib/navigation'
import { demoNow } from '@/constants/demo'
import { useCurrentUser } from '@/hooks/useCurrentUser'

interface SidebarProps {
  /** When given, the sidebar becomes the patient chart sidebar. */
  patient?: Patient & { id: string }
  activeId?: string
}

/** Route ids for the sidebar's current item, by path prefix. */
function activeFor(pathname: string): string {
  if (pathname === '/') return 'overview'
  const first = pathname.split('/')[1] ?? ''
  return (
    {
      beds: 'beds',
      emergency: 'emergency',
      patients: 'patients',
      orders: 'orders',
      schedule: 'schedule',
      tasks: 'tasks',
    }[first] ?? ''
  )
}

export function Sidebar({ patient, activeId }: SidebarProps) {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const user = useCurrentUser()

  const onNavigate = (item: NavItem, event: MouseEvent<HTMLElement>) => {
    if (item.id === 'signout') {
      signOut()
      void navigate({ to: '/sign-in' })
      return
    }
    if (item.href) {
      event.preventDefault()
      void navigate({ to: item.href })
    }
  }

  return patient ? (
    <AppSidebarPatient
      patient={patient}
      sections={chartSections.map((s) => ({
        ...s,
        href: s.id === 'chart' ? `/patients/${patient.id}` : `/patients/${patient.id}/${s.id}`,
      }))}
      activeId={activeId}
      backHref="/patients"
      backLabel="All patients"
      user={user}
      userMenu={userMenu}
      onNavigate={onNavigate}
      now={demoNow}
    />
  ) : (
    <AppSidebar
      brand={brand}
      groups={navGroups}
      user={user}
      userMenu={userMenu}
      activeId={activeId ?? activeFor(pathname)}
      onNavigate={onNavigate}
    />
  )
}
