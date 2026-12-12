import { render, screen, within } from '@testing-library/react'
import { Sidebar, SidebarContent } from '@/components/ui/sidebar'
import { DashboardShell, dashboardShellVariants } from './dashboard-shell'

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Ward 3' }, { label: 'Today' }]

function renderShell(props: Partial<React.ComponentProps<typeof DashboardShell>> = {}) {
  return render(
    <DashboardShell
      sidebar={
        <Sidebar collapsible="none" aria-label="Main">
          <SidebarContent>
            <a href="/patients">Patients</a>
          </SidebarContent>
        </Sidebar>
      }
      crumbs={crumbs}
      title="Patients"
      actions={<button type="button">New patient</button>}
      {...props}
    >
      <p>Page content</p>
    </DashboardShell>,
  )
}

const root = () => document.querySelector('[data-slot="dashboard-shell"]')!

describe('DashboardShell', () => {
  it('lays out sidebar, header, breadcrumbs, title, actions and main content', () => {
    renderShell()
    expect(screen.getByRole('link', { name: 'Patients' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Toggle Sidebar' })).toBeInTheDocument()
    const trail = screen.getByRole('navigation', { name: 'breadcrumb' })
    expect(within(trail).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(within(trail).getByText('Ward 3')).toBeInTheDocument()
    expect(within(trail).getByText('Today')).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('heading', { level: 1, name: 'Patients' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'New patient' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByText('Page content')).toBeInTheDocument()
  })

  it('renders no breadcrumb navigation or heading when none are given', () => {
    renderShell({ crumbs: undefined, title: undefined })
    expect(screen.queryByRole('navigation', { name: 'breadcrumb' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Toggle Sidebar' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'New patient' })).toBeInTheDocument()
  })

  it('exposes the look and keeps the landmarks in every variant', () => {
    for (const variant of ['default', 'inset', 'contained'] as const) {
      const { unmount } = renderShell({ variant, dense: true })
      expect(root()).toHaveAttribute('data-variant', variant)
      expect(root()).toHaveAttribute('data-dense', 'true')
      expect(screen.getByRole('main')).toBeInTheDocument()
      expect(screen.getByRole('banner')).toBeInTheDocument()
      expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toBeInTheDocument()
      unmount()
    }
    expect(dashboardShellVariants({ variant: 'inset' })).toContain('bg-sidebar')
  })
})
