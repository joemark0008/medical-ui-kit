import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Calendar, Users } from 'lucide-react'
import type { AppUser, NavItem } from '@/lib/medkit'
import { DashboardShellTopnav, dashboardShellTopnavVariants } from './dashboard-shell-topnav'

const brand = { name: 'MedKit Clinic', href: '/', icon: Users }
const user: AppUser = { name: 'Dr. A. Reyes', role: 'Attending' }
const items: NavItem[] = [
  { id: 'patients', label: 'Patients', href: '/patients', icon: Users, badge: 3 },
  { id: 'schedule', label: 'Schedule', href: '/schedule', icon: Calendar },
  { id: 'reports', label: 'Reports' },
]

function renderShell(props: Partial<React.ComponentProps<typeof DashboardShellTopnav>> = {}) {
  return render(
    <DashboardShellTopnav
      brand={brand}
      items={items}
      user={user}
      userMenu={[{ id: 'signout', label: 'Sign out' }]}
      activeId="patients"
      crumbs={[{ label: 'Home', href: '/' }, { label: 'Patients' }]}
      title="Patients"
      actions={<button type="button">New patient</button>}
      {...props}
    >
      <p>Page content</p>
    </DashboardShellTopnav>,
  )
}

const root = () => document.querySelector('[data-slot="dashboard-shell-topnav"]')!

describe('DashboardShellTopnav', () => {
  it('renders brand, navigation with the active item, user menu, page row and main', () => {
    renderShell()
    expect(screen.getByRole('link', { name: 'MedKit Clinic' })).toHaveAttribute('href', '/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: /Patients/ })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(nav).getByText('3')).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Schedule' })).not.toHaveAttribute('aria-current')
    expect(within(nav).getByRole('button', { name: 'Reports' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Dr\. A\. Reyes/ })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Patients' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'New patient' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByText('Page content')).toBeInTheDocument()
  })

  it('opens the drawer with the items from the menu button', async () => {
    const user = userEvent.setup()
    renderShell()
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = await screen.findByRole('dialog', { name: 'MedKit Clinic' })
    expect(within(dialog).getByRole('link', { name: /Patients/ })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Reports' })).toBeInTheDocument()
  })

  it('calls onNavigate for nav items and the user menu', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn((_, event) => event.preventDefault())
    renderShell({ onNavigate })
    await user.click(screen.getByRole('link', { name: 'Schedule' }))
    expect(onNavigate.mock.calls[0]![0]).toMatchObject({ id: 'schedule' })
    await user.click(screen.getByRole('button', { name: /Dr\. A\. Reyes/ }))
    await user.click(await screen.findByRole('menuitem', { name: 'Sign out' }))
    expect(onNavigate.mock.calls[1]![0]).toMatchObject({ id: 'signout' })
  })

  it('omits the page row without crumbs, title or actions', () => {
    renderShell({ crumbs: undefined, title: undefined, actions: undefined })
    expect(screen.queryByRole('navigation', { name: 'breadcrumb' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument()
  })

  it('exposes the look and keeps the landmarks in every variant', () => {
    for (const variant of ['default', 'inset', 'contained'] as const) {
      const { unmount } = renderShell({ variant, dense: true })
      expect(root()).toHaveAttribute('data-variant', variant)
      expect(root()).toHaveAttribute('data-dense', 'true')
      expect(screen.getByRole('banner')).toBeInTheDocument()
      expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
      expect(screen.getByRole('main')).toBeInTheDocument()
      unmount()
    }
    expect(dashboardShellTopnavVariants({ variant: 'inset' })).toContain('bg-sidebar')
  })
})
