import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Calendar, FlaskConical, Settings, Users } from 'lucide-react'
import { SidebarProvider } from '@/components/ui/sidebar'
import type { AppUser, NavGroup } from '@/lib/medkit'
import { AppSidebarRail, appSidebarRailVariants } from './app-sidebar-rail'

const brand = { name: 'MedKit Clinic', icon: Users, href: '/' }
const user: AppUser = { name: 'Dr. A. Reyes', role: 'Attending' }
const groups: NavGroup[] = [
  {
    label: 'Clinical',
    items: [
      { id: 'patients', label: 'Patients', href: '/patients', icon: Users, badge: 12 },
      { id: 'schedule', label: 'Schedule', href: '/schedule', icon: Calendar },
      { id: 'results', label: 'Results', icon: FlaskConical },
    ],
  },
  { label: 'Admin', items: [{ id: 'settings', label: 'Settings', icon: Settings }] },
]

function renderRail(props: Partial<React.ComponentProps<typeof AppSidebarRail>> = {}) {
  return render(
    <SidebarProvider>
      <AppSidebarRail
        brand={brand}
        groups={groups}
        user={user}
        userMenu={[{ id: 'signout', label: 'Sign out' }]}
        activeId="patients"
        {...props}
      />
    </SidebarProvider>,
  )
}

const root = () => document.querySelector('[data-slot="app-sidebar-rail"]')!

describe('AppSidebarRail', () => {
  it('renders icon-only items with accessible names, the active one current', () => {
    renderRail()
    expect(screen.getByRole('link', { name: 'MedKit Clinic' })).toHaveAttribute('href', '/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const patients = within(nav).getByRole('link', { name: /Patients/ })
    expect(patients).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Schedule' })).not.toHaveAttribute('aria-current')
    expect(within(nav).getByRole('button', { name: 'Results' })).toBeInTheDocument()
    expect(within(nav).getByText('12')).toBeInTheDocument()
    expect(within(nav).getByRole('list', { name: 'Admin' })).toBeInTheDocument()
  })

  it('shows the label in a tooltip on focus', async () => {
    const user = userEvent.setup()
    renderRail()
    screen.getByRole('link', { name: 'Schedule' }).focus()
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Schedule')
    await user.keyboard('{Escape}')
  })

  it('opens the user menu from the avatar', async () => {
    const user = userEvent.setup()
    renderRail()
    await user.click(screen.getByRole('button', { name: /Dr\. A\. Reyes/ }))
    const menu = await screen.findByRole('menu')
    expect(within(menu).getByText('Attending')).toBeInTheDocument()
    expect(within(menu).getByRole('menuitem', { name: 'Sign out' })).toBeInTheDocument()
  })

  it('calls onNavigate with the item', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn((_, event) => event.preventDefault())
    renderRail({ onNavigate })
    await user.click(screen.getByRole('button', { name: 'Results' }))
    expect(onNavigate.mock.calls[0]![0]).toMatchObject({ id: 'results' })
  })

  it('exposes the look and keeps the items in every variant', () => {
    for (const variant of ['default', 'floating', 'plain'] as const) {
      const { unmount } = renderRail({ variant, dense: true })
      expect(root()).toHaveAttribute('data-variant', variant)
      expect(root()).toHaveAttribute('data-dense', 'true')
      expect(screen.getByRole('link', { name: /Patients/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument()
      unmount()
    }
    expect(appSidebarRailVariants({ variant: 'floating' })).toContain('rounded-xl')
  })
})
