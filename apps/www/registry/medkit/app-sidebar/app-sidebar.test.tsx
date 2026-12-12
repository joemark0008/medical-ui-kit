import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Calendar, FlaskConical, Settings, Users } from 'lucide-react'
import { SidebarProvider } from '@/components/ui/sidebar'
import type { AppUser, NavGroup } from '@/lib/medkit'
import { AppSidebar, appSidebarVariants } from './app-sidebar'

// Fictional product and user.
const brand = { name: 'MedKit Clinic', tagline: 'Ward 3', icon: Users }
const user: AppUser = { name: 'Dr. A. Reyes', role: 'Attending', email: 'a.reyes@example.org' }
const groups: NavGroup[] = [
  {
    label: 'Clinical',
    items: [
      { id: 'patients', label: 'Patients', href: '/patients', icon: Users, badge: 12 },
      { id: 'schedule', label: 'Schedule', href: '/schedule', icon: Calendar, badge: 0 },
      {
        id: 'results',
        label: 'Results',
        icon: FlaskConical,
        items: [
          { id: 'labs', label: 'Labs', href: '/results/labs' },
          { id: 'imaging', label: 'Imaging', href: '/results/imaging' },
        ],
      },
    ],
  },
  {
    label: 'Admin',
    items: [{ id: 'settings', label: 'Settings', icon: Settings, disabled: true }],
  },
]
const userMenu = [
  { id: 'profile', label: 'Profile', href: '/me' },
  { id: 'signout', label: 'Sign out' },
]

function renderSidebar(props: Partial<React.ComponentProps<typeof AppSidebar>> = {}) {
  return render(
    <SidebarProvider>
      <AppSidebar brand={brand} groups={groups} user={user} userMenu={userMenu} {...props} />
    </SidebarProvider>,
  )
}

const root = () => document.querySelector('[data-slot="app-sidebar"]')!

describe('AppSidebar', () => {
  it('renders the brand, groups, links and buttons with their labels', () => {
    renderSidebar({ collapsible: 'none' })
    expect(screen.getByText('MedKit Clinic')).toBeInTheDocument()
    expect(screen.getByText('Ward 3')).toBeInTheDocument()
    expect(screen.getByText('Clinical')).toBeInTheDocument()
    expect(screen.getByText('Admin')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Patients' })).toHaveAttribute('href', '/patients')
    expect(screen.getByRole('button', { name: 'Results' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Settings' })).toBeDisabled()
  })

  it('shows counts but not zero', () => {
    renderSidebar({ collapsible: 'none' })
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.queryByText('0')).not.toBeInTheDocument()
  })

  it('marks the active item current', () => {
    renderSidebar({ collapsible: 'none', activeId: 'patients' })
    expect(screen.getByRole('link', { name: 'Patients' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Schedule' })).not.toHaveAttribute('aria-current')
  })

  it('opens the section holding the active item and toggles it with the chevron', async () => {
    const user = userEvent.setup()
    renderSidebar({ collapsible: 'none', activeId: 'imaging' })
    const imaging = screen.getByRole('link', { name: 'Imaging' })
    expect(imaging).toHaveAttribute('aria-current', 'page')
    const toggle = screen.getByRole('button', { name: 'Toggle Results' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Imaging' })).not.toBeInTheDocument()
  })

  it('keeps a section closed when it holds no active item, and opens it from the row', async () => {
    const user = userEvent.setup()
    renderSidebar({ collapsible: 'none', activeId: 'patients' })
    expect(screen.queryByRole('link', { name: 'Labs' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Results' }))
    expect(screen.getByRole('link', { name: 'Labs' })).toBeInTheDocument()
  })

  it('calls onNavigate with the item for links, buttons and sub-items', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn((_, event) => event.preventDefault())
    renderSidebar({ collapsible: 'none', activeId: 'labs', onNavigate })
    await user.click(screen.getByRole('link', { name: 'Patients' }))
    expect(onNavigate.mock.calls[0]![0]).toMatchObject({ id: 'patients' })
    await user.click(screen.getByRole('link', { name: 'Labs' }))
    expect(onNavigate.mock.calls[1]![0]).toMatchObject({ id: 'labs' })
  })

  it('opens the user menu with the keyboard and lists its items', async () => {
    const user = userEvent.setup()
    renderSidebar({ collapsible: 'none' })
    const trigger = screen.getByRole('button', { name: /Dr\. A\. Reyes/ })
    expect(trigger).toHaveTextContent('Attending')
    trigger.focus()
    await user.keyboard('{Enter}')
    const menu = await screen.findByRole('menu')
    expect(within(menu).getByText('a.reyes@example.org')).toBeInTheDocument()
    expect(within(menu).getByRole('menuitem', { name: 'Profile' })).toHaveAttribute('href', '/me')
    expect(within(menu).getByRole('menuitem', { name: 'Sign out' })).toBeInTheDocument()
  })

  it('renders without a user footer', () => {
    renderSidebar({ collapsible: 'none', user: undefined })
    expect(screen.queryByRole('button', { name: /Reyes/ })).not.toBeInTheDocument()
  })

  it('exposes the look as data attributes and keeps the content in every look', () => {
    for (const variant of ['default', 'floating', 'inset'] as const) {
      const { unmount } = renderSidebar({ variant, collapsible: 'none' })
      expect(root()).toHaveAttribute('data-variant', variant)
      expect(screen.getByRole('link', { name: 'Patients' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Results' })).toBeInTheDocument()
      unmount()
    }
  })

  it('reports dense and uses small rows', () => {
    renderSidebar({ collapsible: 'none', dense: true })
    expect(root()).toHaveAttribute('data-dense', 'true')
    expect(screen.getByRole('link', { name: 'Patients' })).toHaveAttribute('data-size', 'sm')
  })

  it('renders the collapsible desktop sidebar with a rail', () => {
    renderSidebar()
    expect(screen.getByRole('button', { name: 'Toggle Sidebar' })).toBeInTheDocument()
    expect(root()).toHaveAttribute('data-variant', 'default')
  })

  it('exports the variant classes', () => {
    expect(appSidebarVariants({ dense: true })).toContain('text-xs')
  })
})
