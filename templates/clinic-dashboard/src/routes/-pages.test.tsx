import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'
import { authContext } from '@/context/auth'
import { signIn } from '@/lib/auth-client'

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

beforeEach(() => {
  localStorage.clear()
  signIn('a.reyes@example.org')
})

describe('signed-in pages', () => {
  it('overview: stats, upcoming appointments and tasks', async () => {
    await renderAt('/')
    expect(await screen.findByRole('heading', { level: 1, name: 'Overview' })).toBeInTheDocument()
    expect(await screen.findByRole('region', { name: 'Today in numbers' })).toBeInTheDocument()
    expect(await screen.findByText('Booked today')).toBeInTheDocument()
    expect((await screen.findAllByText('Teodora Alonso')).length).toBeGreaterThan(0)
  })

  it('sidebar navigation reaches the patients page', async () => {
    const user = userEvent.setup()
    const router = await renderAt('/')
    await screen.findByRole('heading', { level: 1, name: 'Overview' })
    await user.click(screen.getByRole('link', { name: 'Patients' }))
    expect(router.state.location.pathname).toBe('/patients')
    expect(await screen.findByRole('heading', { level: 1, name: 'Patients' })).toBeInTheDocument()
  })

  it('patients: the table lists every patient', async () => {
    await renderAt('/patients')
    const table = await screen.findByRole('table')
    expect(await within(table).findByText('Maria Clara Santos')).toBeInTheDocument()
    expect(within(table).getByText('MRN-00042')).toBeInTheDocument()
  })

  it('patient chart: banner and chart sections', async () => {
    await renderAt('/patients/p01')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Maria Clara Santos' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Patient Maria Clara Santos' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Chart sections' })).toBeInTheDocument()
    expect(screen.getByText('Amlodipine')).toBeInTheDocument()
    expect(screen.getByText('Essential hypertension')).toBeInTheDocument()
  })

  it('patient chart: unknown id says so', async () => {
    await renderAt('/patients/nope')
    expect(await screen.findByText('No patient with id nope.')).toBeInTheDocument()
  })

  it('schedule: the grid shows the day and its columns', async () => {
    await renderAt('/schedule')
    expect(await screen.findByRole('heading', { level: 1, name: 'Schedule' })).toBeInTheDocument()
    expect(await screen.findByText('Dr. Benjamin Lim')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next day' })).toBeInTheDocument()
  })

  it('tasks: the list renders with a toggle per task', async () => {
    await renderAt('/tasks')
    expect(await screen.findByRole('heading', { level: 1, name: 'Tasks' })).toBeInTheDocument()
    expect(await screen.findByText('Call about fasting glucose result')).toBeInTheDocument()
    expect(screen.getAllByRole('checkbox').length).toBeGreaterThan(3)
  })

  it('intake form: renders the form', async () => {
    await renderAt('/forms/intake')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'New patient intake' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('form', { name: 'New patient intake' })).toBeInTheDocument()
  })

  it('record vitals: the form for the patient', async () => {
    await renderAt('/patients/p01/vitals')
    expect(await screen.findByRole('form', { name: 'Record vital signs' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Patient Maria Clara Santos' })).toBeInTheDocument()
  })

  it('consent: the form for the patient', async () => {
    await renderAt('/patients/p01/consent')
    expect(
      await screen.findByRole('form', { name: 'Consent to a minor procedure' }),
    ).toBeInTheDocument()
  })

  it('sign-in page redirects a signed-in user home', async () => {
    const router = await renderAt('/sign-in')
    await screen.findByRole('heading', { level: 1, name: 'Overview' })
    expect(router.state.location.pathname).toBe('/')
  })
})
