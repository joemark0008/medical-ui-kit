// The signed-in frame: MedKit's dashboard shell with the hospital sidebar, wired to the router.
import type { MouseEvent, ReactNode } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { AppSidebar } from '@/components/app-sidebar'
import { AppSidebarPatient } from '@/components/app-sidebar-patient'
import { DashboardShell } from '@/components/dashboard-shell'
import { ThemeToggle } from '@/components/theme-toggle'
import type { Crumb, NavItem, Patient } from '@/lib/medkit'
import { signOut, useSession } from '@/lib/session'
import { brand, chartSections, defaultUser, navGroups, userMenu } from '@/data/people'

interface AppFrameProps {
  title?: ReactNode
  crumbs?: Crumb[]
  actions?: ReactNode
  /** When given, the sidebar becomes the patient chart sidebar. */
  patient?: Patient & { id: string }
  activeId?: string
  children: ReactNode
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

export function AppFrame({ title, crumbs, actions, patient, activeId, children }: AppFrameProps) {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const user = useSession() ?? defaultUser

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

  const sidebar = patient ? (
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
      now={new Date('2026-12-12T10:10:00Z')}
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

  return (
    <DashboardShell
      sidebar={sidebar}
      crumbs={crumbs}
      title={title}
      actions={
        <div className="flex items-center gap-2">
          {actions}
          <ThemeToggle />
        </div>
      }
    >
      {children}
    </DashboardShell>
  )
}
