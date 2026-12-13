// The signed-in frame: MedKit's dashboard shell with the app sidebar. Every page renders it with
// its own title, breadcrumbs and actions.
import type { ReactNode } from 'react'
import { DashboardShell } from '@/components/dashboard-shell'
import { ThemeToggle } from '@/components/theme-toggle'
import type { Crumb, Patient } from '@/lib/medkit'
import { Sidebar } from '@/layout/Sidebar'

interface AppLayoutProps {
  title?: ReactNode
  crumbs?: Crumb[]
  actions?: ReactNode
  /** When given, the sidebar becomes the patient chart sidebar. */
  patient?: Patient & { id: string }
  activeId?: string
  children: ReactNode
}

export function AppLayout({ title, crumbs, actions, patient, activeId, children }: AppLayoutProps) {
  return (
    <DashboardShell
      sidebar={<Sidebar patient={patient} activeId={activeId} />}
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
