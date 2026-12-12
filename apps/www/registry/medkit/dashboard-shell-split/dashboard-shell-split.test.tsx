import { render, screen, within } from '@testing-library/react'
import { Sidebar, SidebarContent } from '@/components/ui/sidebar'
import { DashboardShellSplit, dashboardShellSplitVariants } from './dashboard-shell-split'

function renderShell(props: Partial<React.ComponentProps<typeof DashboardShellSplit>> = {}) {
  return render(
    <DashboardShellSplit
      sidebar={
        <Sidebar collapsible="none">
          <SidebarContent>
            <a href="/patients">Patients</a>
          </SidebarContent>
        </Sidebar>
      }
      crumbs={[{ label: 'Home', href: '/' }, { label: 'Worklist' }]}
      title="Worklist"
      listTitle="Patients on the ward"
      listActions={<button type="button">Filter</button>}
      list={
        <ul>
          <li>Maria Clara Santos</li>
          <li>Andres Bonifacio</li>
        </ul>
      }
      {...props}
    >
      <p>Chart of Maria Clara Santos</p>
    </DashboardShellSplit>,
  )
}

const root = () => document.querySelector('[data-slot="dashboard-shell-split"]')!

describe('DashboardShellSplit', () => {
  it('renders the list pane and the detail inside main', () => {
    renderShell()
    const pane = screen.getByRole('complementary', { name: 'Patients on the ward' })
    expect(
      within(pane).getByRole('heading', { level: 2, name: 'Patients on the ward' }),
    ).toBeInTheDocument()
    expect(within(pane).getByText('Andres Bonifacio')).toBeInTheDocument()
    expect(within(pane).getByRole('button', { name: 'Filter' })).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(within(main).getByRole('region', { name: 'Detail' })).toHaveTextContent(
      'Chart of Maria Clara Santos',
    )
    expect(screen.getByRole('button', { name: 'Toggle Sidebar' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Worklist' })).toBeInTheDocument()
  })

  it('shows the placeholder when there is no detail', () => {
    render(<DashboardShellSplit list={<p>rows</p>} listTitle="Patients" />)
    expect(screen.getByText('Select an item to see its details.')).toBeInTheDocument()
  })

  it('exposes the look and keeps the panes in every variant', () => {
    for (const variant of ['default', 'inset', 'contained'] as const) {
      const { unmount } = renderShell({ variant, dense: true })
      expect(root()).toHaveAttribute('data-variant', variant)
      expect(root()).toHaveAttribute('data-dense', 'true')
      expect(
        screen.getByRole('complementary', { name: 'Patients on the ward' }),
      ).toBeInTheDocument()
      expect(screen.getByRole('region', { name: 'Detail' })).toBeInTheDocument()
      unmount()
    }
    expect(dashboardShellSplitVariants({ variant: 'inset' })).toContain('bg-sidebar')
  })
})
