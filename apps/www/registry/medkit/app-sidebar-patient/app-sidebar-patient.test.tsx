import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ClipboardList, FlaskConical, Pill } from 'lucide-react'
import { SidebarProvider } from '@/components/ui/sidebar'
import type { AppUser, NavItem, Patient } from '@/lib/medkit'
import { AppSidebarPatient, appSidebarPatientVariants } from './app-sidebar-patient'

const now = new Date('2026-12-12T00:00:00Z')

// Fictional patient.
const maria: Patient = {
  id: 'p1',
  name: 'Maria Clara Santos',
  mrn: 'MRN-00042',
  dateOfBirth: '1990-04-12',
  sex: 'female',
  allergies: ['Penicillin', 'Latex'],
}
const user: AppUser = { name: 'Dr. A. Reyes', role: 'Attending' }
const sections: NavItem[] = [
  { id: 'summary', label: 'Summary', href: '/chart/p1', icon: ClipboardList },
  { id: 'meds', label: 'Medications', href: '/chart/p1/meds', icon: Pill, badge: 6 },
  { id: 'results', label: 'Results', icon: FlaskConical, badge: 0 },
]

function renderSidebar(props: Partial<React.ComponentProps<typeof AppSidebarPatient>> = {}) {
  return render(
    <SidebarProvider>
      <AppSidebarPatient
        patient={maria}
        sections={sections}
        activeId="meds"
        user={user}
        now={now}
        collapsible="none"
        onBack={vi.fn()}
        {...props}
      />
    </SidebarProvider>,
  )
}

const root = () => document.querySelector('[data-slot="app-sidebar-patient"]')!

describe('AppSidebarPatient', () => {
  it('shows the patient identity and the allergy line', () => {
    renderSidebar()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Maria Clara Santos' }),
    ).toBeInTheDocument()
    expect(screen.getByText('MRN-00042 · 36 y · Female')).toBeInTheDocument()
    expect(screen.getByText('MS')).toBeInTheDocument()
    const line = screen.getByText('2 allergies')
    expect(line).toHaveAttribute('title', 'Penicillin, Latex')
    expect(line).toHaveTextContent('Penicillin, Latex')
  })

  it('states no known allergies and shows nothing when not recorded', () => {
    const { rerender } = renderSidebar({ patient: { ...maria, allergies: [] } })
    expect(screen.getByText('No known allergies')).toBeInTheDocument()
    rerender(
      <SidebarProvider>
        <AppSidebarPatient
          patient={{ ...maria, allergies: undefined }}
          collapsible="none"
          now={now}
        />
      </SidebarProvider>,
    )
    expect(screen.queryByText(/allerg/i)).not.toBeInTheDocument()
  })

  it('lists the sections with counts, the active one current', () => {
    renderSidebar()
    const nav = screen.getByRole('navigation', { name: 'Chart' })
    expect(within(nav).getByRole('link', { name: 'Medications' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(nav).getByRole('link', { name: 'Summary' })).not.toHaveAttribute('aria-current')
    expect(within(nav).getByLabelText('6 Medications')).toHaveTextContent('6')
    expect(within(nav).getByRole('button', { name: 'Results' })).toBeInTheDocument()
    expect(within(nav).queryByText('0')).not.toBeInTheDocument()
  })

  it('runs onBack from the back control and uses a custom label or a link', async () => {
    const user = userEvent.setup()
    const onBack = vi.fn()
    const { rerender } = renderSidebar({ onBack })
    await user.click(screen.getByRole('button', { name: 'Back to patients' }))
    expect(onBack).toHaveBeenCalledTimes(1)
    rerender(
      <SidebarProvider>
        <AppSidebarPatient
          patient={maria}
          collapsible="none"
          now={now}
          backHref="/patients"
          backLabel="Ward list"
        />
      </SidebarProvider>,
    )
    expect(screen.getByRole('link', { name: 'Ward list' })).toHaveAttribute('href', '/patients')
  })

  it('calls onNavigate with the section and shows the user menu', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn((_, event) => event.preventDefault())
    renderSidebar({ onNavigate })
    await user.click(screen.getByRole('link', { name: 'Summary' }))
    expect(onNavigate.mock.calls[0]![0]).toMatchObject({ id: 'summary' })
    expect(screen.getByRole('button', { name: /Dr\. A\. Reyes/ })).toBeInTheDocument()
  })

  it('tolerates a malformed date of birth', () => {
    renderSidebar({ patient: { ...maria, dateOfBirth: 'unknown' } })
    expect(screen.getByText('MRN-00042 · Female')).toBeInTheDocument()
  })

  it('exposes the look and keeps the content in every variant', () => {
    for (const variant of ['default', 'floating', 'inset'] as const) {
      const { unmount } = renderSidebar({ variant, dense: true })
      expect(root()).toHaveAttribute('data-variant', variant)
      expect(root()).toHaveAttribute('data-dense', 'true')
      expect(screen.getByRole('link', { name: 'Medications' })).toHaveAttribute('data-size', 'sm')
      expect(screen.getByText('2 allergies')).toBeInTheDocument()
      unmount()
    }
    expect(appSidebarPatientVariants({ dense: true })).toContain('text-xs')
  })
})
