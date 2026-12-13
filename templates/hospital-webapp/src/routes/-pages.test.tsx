import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'
import { authContext } from '@/context/auth'
import { signIn, signOut } from '@/lib/auth-client'

async function renderAt(path: string) {
  const router = createRouter({
    routeTree,
    context: authContext,
    history: createMemoryHistory({ initialEntries: [path] }),
  })
  render(<RouterProvider router={router} />)
  await router.load()
  return router
}

const heading = (name: string | RegExp) =>
  screen.findByRole('heading', { level: 1, name }, { timeout: 5000 })

describe('signed out', () => {
  beforeEach(() => signOut())

  it('shows the sign-in page and signs in with any name', async () => {
    const user = userEvent.setup()
    const router = await renderAt('/sign-in')
    expect(await heading('San Lorenzo General Hospital')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Your name'), 'Dr. Test')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await heading('Ward overview')).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/')
  })

  it('redirects an app page to sign-in', async () => {
    const router = await renderAt('/patients')
    expect(await heading('San Lorenzo General Hospital')).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/sign-in')
  })
})

describe('signed in', () => {
  beforeEach(() => signIn('Dr. Test'))
  afterEach(() => signOut())

  it('ward overview: figures, bed board and tasks', async () => {
    await renderAt('/')
    expect(await heading('Ward overview')).toBeInTheDocument()
    expect(await screen.findByRole('region', { name: 'Key figures' })).toBeInTheDocument()
    expect((await screen.findAllByText(/Ward 3 West/)).length).toBeGreaterThan(0)
    expect(screen.getByRole('group', { name: 'Ward' })).toBeInTheDocument()
  })

  it('bed board: every ward', async () => {
    await renderAt('/beds')
    expect(await heading('Bed board')).toBeInTheDocument()
    expect(await screen.findByText(/Ward 5 \(Paediatrics\)/)).toBeInTheDocument()
  })

  it('emergency board: arrivals sorted by triage level', async () => {
    await renderAt('/emergency')
    expect(await heading('Emergency board')).toBeInTheDocument()
    const table = await screen.findByRole('table')
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows.length).toBe(8)
    expect(rows[0]).toHaveTextContent('Ligaya Mendoza')
    expect(rows[0]).toHaveTextContent('Resuscitation')
  })

  it('patients: search and table', async () => {
    await renderAt('/patients')
    expect(await heading('Patients')).toBeInTheDocument()
    expect(await screen.findByRole('combobox', { name: 'Search patients' })).toBeInTheDocument()
    expect(await screen.findByText('Maria Clara Santos')).toBeInTheDocument()
  })

  it('patient chart: banner, vitals, fluids, orders and team', async () => {
    await renderAt('/patients/p1')
    expect(await heading(/Maria Clara Santos · Chart/)).toBeInTheDocument()
    expect(await screen.findByRole('region', { name: /Fluid balance/ })).toBeInTheDocument()
    expect(await screen.findByText('Furosemide')).toBeInTheDocument()
    expect(screen.getAllByText('Penicillin').length).toBeGreaterThan(0)
  }, 15000)

  it('paediatric chart: growth chart', async () => {
    await renderAt('/patients/p14')
    expect(await heading(/Bayani Lim · Chart/)).toBeInTheDocument()
    expect(await screen.findByRole('region', { name: /Weight for age/ })).toBeInTheDocument()
  }, 15000)

  it('unknown patient', async () => {
    await renderAt('/patients/nope')
    expect(await screen.findByText('Patient not found.')).toBeInTheDocument()
  })

  it('record vitals form', async () => {
    await renderAt('/patients/p1/vitals')
    expect(await screen.findByRole('form', { name: 'Record vital signs' })).toBeInTheDocument()
  })

  it('discharge summary', async () => {
    await renderAt('/patients/p1/discharge')
    expect(await screen.findByRole('article', { name: /Discharge summary/ })).toBeInTheDocument()
    expect(await screen.findByText('Decompensated heart failure')).toBeInTheDocument()
  })

  it('consent form', async () => {
    await renderAt('/patients/p1/consent')
    expect(await screen.findByRole('form', { name: 'Consent to procedure' })).toBeInTheDocument()
  })

  it('keeps the patient sidebar when moving between chart sections', async () => {
    const user = userEvent.setup()
    const router = await renderAt('/patients/p8/vitals')
    const chartNav = await screen.findByRole('navigation', { name: 'Chart' }, { timeout: 5000 })
    await user.click(within(chartNav).getByRole('link', { name: 'Discharge summary' }))
    await router.load()
    // Right after navigating, before the patient reloads, the main menu must not flash in.
    expect(screen.queryByRole('navigation', { name: 'Main' })).not.toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Chart' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/patients/p8/discharge')
  })

  it('orders by patient', async () => {
    await renderAt('/orders')
    expect(await heading('Orders')).toBeInTheDocument()
    expect(await screen.findByText('Potassium chloride 20 mmol')).toBeInTheDocument()
  })

  it('schedule grid with resources and day navigation', async () => {
    const user = userEvent.setup()
    await renderAt('/schedule')
    expect(await heading('Theatre and clinic schedule')).toBeInTheDocument()
    expect(await screen.findByText('Theatre 1')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next day' }))
    expect(await screen.findByText(/Thyroidectomy/)).toBeInTheDocument()
  })

  it('tasks: toggling marks a task done', async () => {
    const user = userEvent.setup()
    await renderAt('/tasks')
    expect(await heading('Tasks')).toBeInTheDocument()
    const box = await screen.findByRole('checkbox', { name: /Blood cultures/ })
    await user.click(box)
    expect(
      await screen.findByRole('checkbox', { name: /Blood cultures/, checked: true }),
    ).toBeInTheDocument()
  })
})
