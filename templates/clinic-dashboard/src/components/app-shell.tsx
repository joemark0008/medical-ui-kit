import type { ReactNode } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { AppSidebar } from '@/components/app-sidebar'
import { DashboardShell } from '@/components/dashboard-shell'
import { ThemeToggle } from '@/components/theme-toggle'
import { brand, navGroups, userMenu } from '@/data/clinic'
import type { Crumb, NavItem } from '@/lib/medkit'
import { signOut, useSession } from '@/lib/session'

export interface AppShellProps {
  title?: ReactNode
  crumbs?: Crumb[]
  actions?: ReactNode
  children?: ReactNode
}

/** Which sidebar item the current path belongs to. */
function activeIdFor(pathname: string): string {
  if (pathname.startsWith('/patients')) return 'patients'
  if (pathname.startsWith('/schedule')) return 'schedule'
  if (pathname.startsWith('/tasks')) return 'tasks'
  if (pathname.startsWith('/forms/intake')) return 'intake'
  return 'overview'
}

/** The dashboard frame every signed-in page renders in: sidebar, breadcrumbs, title, actions. */
export function AppShell({ title, crumbs, actions, children }: AppShellProps) {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const user = useSession() ?? undefined

  function onNavigate(item: NavItem, event: React.MouseEvent<HTMLElement>) {
    if (item.id === 'sign-out') {
      signOut()
      void navigate({ to: '/sign-in' })
      return
    }
    if (item.href) {
      event.preventDefault()
      void navigate({ to: item.href })
    }
  }

  return (
    <DashboardShell
      sidebar={
        <AppSidebar
          brand={brand}
          groups={navGroups}
          user={user}
          userMenu={userMenu}
          activeId={activeIdFor(pathname)}
          onNavigate={onNavigate}
        />
      }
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
