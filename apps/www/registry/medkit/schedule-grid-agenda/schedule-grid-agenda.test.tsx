import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Appointment, ScheduleResource } from '@/lib/medkit'
import { ScheduleGridAgenda, scheduleGridAgendaVariants } from './schedule-grid-agenda'

const variants = ['default', 'plain', 'striped'] as const
const date = '2026-12-12'

// Fictional clinic day, 12 December 2026, read in UTC.
const appointments: Appointment[] = [
  {
    id: 'a1',
    start: '2026-12-12T08:30:00Z',
    end: '2026-12-12T09:00:00Z',
    status: 'confirmed',
    modality: 'in-person',
    type: 'Follow-up',
    provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    patient: { id: 'p1', name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' },
  },
  {
    id: 'a2',
    start: '2026-12-12T08:45:00Z',
    end: '2026-12-12T09:30:00Z',
    status: 'in-progress',
    modality: 'video',
    type: 'New patient',
    provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    patient: { id: 'p2', name: 'Andres Bonifacio', mrn: 'MRN-00007', dateOfBirth: '1975-11-30' },
  },
  {
    id: 'a3',
    start: '2026-12-12T10:00:00Z',
    status: 'cancelled',
    type: 'Review',
    provider: { name: 'Dr. B. Lim' },
    patient: { id: 'p3', name: 'Jose Rizal', mrn: 'MRN-00019', dateOfBirth: '1961-06-19' },
  },
  {
    id: 'a4',
    start: '2026-12-13T09:00:00Z',
    end: '2026-12-13T09:30:00Z',
    type: 'Tomorrow',
    provider: { name: 'Dr. B. Lim' },
    patient: { id: 'p4', name: 'Gabriela Silang', mrn: 'MRN-00023', dateOfBirth: '1988-03-19' },
  },
]

const resources: ScheduleResource[] = [
  { id: 'reyes', name: 'Dr. A. Reyes', kind: 'Cardiologist' },
  { id: 'lim', name: 'Dr. B. Lim', kind: 'Clinician' },
  { id: 'room1', name: 'Room 1', kind: 'Room' },
]

const list = (name: string | RegExp) => screen.getByRole('list', { name })

describe('ScheduleGridAgenda', () => {
  it('names the section by title and day and groups the day by hour', () => {
    render(<ScheduleGridAgenda appointments={appointments} date={date} timeZone="UTC" />)
    expect(screen.getByRole('region', { name: 'Schedule Sat, 12 Dec 2026' })).toBeInTheDocument()
    const eight = list('08:00–09:00')
    expect(within(eight).getAllByRole('listitem')).toHaveLength(2)
    expect(within(list('10:00–11:00')).getByText('Jose Rizal')).toBeInTheDocument()
    expect(screen.queryByText('Gabriela Silang')).not.toBeInTheDocument()
    expect(screen.queryByRole('list', { name: '09:00–10:00' })).not.toBeInTheDocument()
  })

  it('shows time range, patient, type, column, modality and status in words per row', () => {
    render(<ScheduleGridAgenda appointments={appointments} date={date} timeZone="UTC" />)
    const [first, second] = within(list('08:00–09:00')).getAllByRole('listitem')
    expect(first).toHaveTextContent('08:30–09:00')
    expect(first).toHaveTextContent('Maria Clara Santos')
    expect(first).toHaveTextContent('Follow-up')
    expect(first).toHaveTextContent('Dr. A. Reyes')
    expect(first).toHaveTextContent('In person')
    expect(within(first!).getByText('Confirmed')).toHaveAttribute('data-tone', 'neutral')
    expect(within(second!).getByText('In progress')).toHaveAttribute('data-tone', 'active')
    expect(second).toHaveTextContent('Video')
  })

  it('mutes cancelled rows but keeps the word, and gives an open end one slot', () => {
    render(<ScheduleGridAgenda appointments={appointments} date={date} timeZone="UTC" />)
    const row = within(list('10:00–11:00')).getByRole('listitem')
    expect(row).toHaveAttribute('data-tone', 'muted')
    expect(row).toHaveTextContent('Cancelled')
    expect(row).toHaveTextContent('10:00–11:00')
  })

  it('groups by column with groupBy="resource", in resource order', () => {
    render(
      <ScheduleGridAgenda
        appointments={appointments}
        resources={resources}
        resourceOf={(a) => (a.provider?.name === 'Dr. B. Lim' ? 'lim' : 'reyes')}
        date={date}
        timeZone="UTC"
        groupBy="resource"
      />,
    )
    const headings = screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)
    expect(headings).toEqual(['Dr. A. ReyesCardiologist', 'Dr. B. LimClinician'])
    const reyes = within(list(/Dr\. A\. Reyes/)).getAllByRole('listitem')
    expect(reyes.map((r) => r.textContent)).toEqual([
      expect.stringContaining('Maria Clara Santos'),
      expect.stringContaining('Andres Bonifacio'),
    ])
    // The column is the heading, so rows do not repeat it.
    expect(reyes[0]).not.toHaveTextContent('Dr. A. Reyes')
  })

  it('derives columns from provider names when resources are omitted', () => {
    render(
      <ScheduleGridAgenda
        appointments={appointments}
        date={date}
        timeZone="UTC"
        groupBy="resource"
      />,
    )
    expect(screen.getByRole('heading', { name: /Dr\. A\. Reyes/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Dr\. B\. Lim/ })).toBeInTheDocument()
  })

  it('calls onSelect from a row button by click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <ScheduleGridAgenda
        appointments={appointments}
        date={date}
        timeZone="UTC"
        onSelect={onSelect}
      />,
    )
    const button = screen.getByRole('button', {
      name: 'Maria Clara Santos, Follow-up, 08:30–09:00, Confirmed',
    })
    await user.click(button)
    expect(onSelect).toHaveBeenLastCalledWith(appointments[0])
    screen.getByRole('button', { name: /Andres Bonifacio/ }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(appointments[1])
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('offers free slots as booking buttons with onSlotSelect', async () => {
    const user = userEvent.setup()
    const onSlotSelect = vi.fn()
    render(
      <ScheduleGridAgenda
        appointments={appointments}
        resources={resources.slice(0, 2)}
        resourceOf={(a) => (a.provider?.name === 'Dr. B. Lim' ? 'lim' : 'reyes')}
        date={date}
        timeZone="UTC"
        dayStart="08:00"
        dayEnd="11:00"
        onSlotSelect={onSlotSelect}
      />,
    )
    // Every hour is listed; Reyes is busy 08:30–09:30, Lim 10:00–11:00.
    expect(screen.queryByRole('button', { name: 'Book Dr. A. Reyes at 08:00' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Book Dr. B. Lim at 10:00' })).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Book Dr. A. Reyes at 10:00' }))
    expect(onSlotSelect).toHaveBeenCalledWith(resources[0], '2026-12-12T10:00:00.000Z')
    expect(screen.getByRole('button', { name: 'Book Dr. B. Lim at 08:00' })).toBeInTheDocument()
  })

  it('marks Now before the first row that starts after it', () => {
    render(
      <ScheduleGridAgenda
        appointments={appointments}
        date={date}
        timeZone="UTC"
        now={new Date('2026-12-12T09:10:00Z')}
      />,
    )
    const items = within(list('10:00–11:00')).getAllByRole('listitem')
    expect(items[0]).toHaveTextContent('Now 09:10')
    expect(items[1]).toHaveTextContent('Jose Rizal')
    expect(screen.getAllByText(/^Now/)).toHaveLength(1)
  })

  it('says when the day is empty and shows placeholders while loading', () => {
    const { rerender } = render(<ScheduleGridAgenda appointments={[]} date={date} timeZone="UTC" />)
    expect(screen.getByText('No appointments on Sat, 12 Dec 2026')).toBeInTheDocument()
    rerender(<ScheduleGridAgenda appointments={[]} date={date} emptyMessage="Clinic closed" />)
    expect(screen.getByText('Clinic closed')).toBeInTheDocument()
    rerender(<ScheduleGridAgenda appointments={appointments} date={date} loading />)
    const region = screen.getByRole('region', { name: 'Loading schedule' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByText('Maria Clara Santos')).not.toBeInTheDocument()
  })

  it.each(variants)('renders the same content in the %s look', (variant) => {
    render(
      <ScheduleGridAgenda
        appointments={appointments}
        date={date}
        timeZone="UTC"
        variant={variant}
        dense
        data-testid="agenda"
        className="extra"
      />,
    )
    const root = screen.getByTestId('agenda')
    expect(root).toHaveAttribute('data-slot', 'schedule-grid-agenda')
    expect(root).toHaveAttribute('data-variant', variant)
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('extra')
    expect(within(list('08:00–09:00')).getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('In progress')).toBeInTheDocument()
    expect(screen.getByText('Cancelled')).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(scheduleGridAgendaVariants({ variant: 'plain' })).not.toContain('border')
    expect(scheduleGridAgendaVariants()).toContain('bg-card')
  })
})
