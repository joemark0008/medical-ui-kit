// The signed-in frame: MedKit's dashboard shell with the app sidebar. Every page renders it with
// its own title, breadcrumbs and actions.
import type { ReactNode } from 'react'
import { DashboardShell } from '@/components/dashboard-shell'
import { ThemeToggle } from '@/components/theme-toggle'
import type { Crumb } from '@/lib/medkit'
import { Sidebar } from '@/layout/Sidebar'

export interface AppLayoutProps {
  title?: ReactNode
  crumbs?: Crumb[]
  actions?: ReactNode
  children?: ReactNode
}

export function AppLayout({ title, crumbs, actions, children }: AppLayoutProps) {
  return (
    <DashboardShell
      sidebar={<Sidebar />}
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
