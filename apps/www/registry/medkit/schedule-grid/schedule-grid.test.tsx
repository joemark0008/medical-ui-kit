import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Appointment, ScheduleResource } from '@/lib/medkit'
import {
  ScheduleGrid,
  clockOf,
  layoutBlocks,
  parseClock,
  scheduleGridVariants,
  slotInstant,
} from './schedule-grid'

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

const block = (name: RegExp | string) => screen.getByRole('group', { name })

describe('slot and lane maths', () => {
  it('parses and prints clocks', () => {
    expect(parseClock('08:30')).toBe(510)
    expect(parseClock('18:00')).toBe(1080)
    expect(clockOf(510)).toBe('08:30')
    expect(() => parseClock('8.30')).toThrow(RangeError)
  })

  it('places blocks on grid rows from the slot size and clamps to the day window', () => {
    const blocks = layoutBlocks(appointments.slice(0, 3), {
      dayStart: 480,
      dayEnd: 600,
      slotMinutes: 30,
      timeZone: 'UTC',
    })
    expect(blocks.map((b) => [b.appointment.id, b.rowStart, b.rowEnd])).toEqual([
      ['a1', 3, 4],
      ['a2', 3, 5],
    ])
    // a3 starts at 10:00, outside an 08:00–10:00 window, so it is dropped.
    const clamped = layoutBlocks([appointments[1]!], {
      dayStart: 540,
      dayEnd: 1080,
      slotMinutes: 30,
      timeZone: 'UTC',
    })
    expect(clamped[0]).toMatchObject({ startMinutes: 540, endMinutes: 570, rowStart: 2, rowEnd: 3 })
  })

  it('gives overlapping blocks lanes that share the column width', () => {
    const blocks = layoutBlocks(appointments.slice(0, 2), {
      dayStart: 480,
      dayEnd: 1080,
      slotMinutes: 30,
      timeZone: 'UTC',
    })
    expect(blocks.map((b) => [b.lane, b.lanes])).toEqual([
      [0, 2],
      [1, 2],
    ])
    const apart = layoutBlocks([appointments[0]!, appointments[2]!], {
      dayStart: 480,
      dayEnd: 1080,
      slotMinutes: 30,
      timeZone: 'UTC',
    })
    expect(apart.map((b) => [b.lane, b.lanes])).toEqual([
      [0, 1],
      [0, 1],
    ])
  })

  it('resolves a wall-clock slot to an instant in the zone', () => {
    expect(slotInstant('2026-12-12', 510, 'UTC')).toBe('2026-12-12T08:30:00.000Z')
    expect(slotInstant('2026-12-12', 510, 'Asia/Manila')).toBe('2026-12-12T00:30:00.000Z')
  })
})

describe('ScheduleGrid', () => {
  it('is a section named by the title and the day, with a column per resource', () => {
    render(
      <ScheduleGrid appointments={appointments} resources={resources} date={date} timeZone="UTC" />,
    )
    const grid = screen.getByRole('region', { name: 'Schedule Sat, 12 Dec 2026' })
    expect(grid).toHaveAttribute('data-slot', 'schedule-grid')
    const headers = grid.querySelectorAll('[data-slot="schedule-column-header"]')
    expect([...headers].map((h) => h.textContent)).toEqual([
      'Dr. A. ReyesCardiologist',
      'Dr. B. LimClinician',
      'Room 1Room',
    ])
    expect(grid.querySelectorAll('[data-slot="schedule-hour"]')).toHaveLength(10)
    expect(screen.getByText('08:00')).toBeInTheDocument()
  })

  it('names every block by patient, type, time range and status, muting cancelled ones', () => {
    render(
      <ScheduleGrid appointments={appointments} resources={resources} date={date} timeZone="UTC" />,
    )
    const santos = block('Maria Clara Santos, Follow-up, 08:30–09:00, Confirmed')
    expect(santos).toHaveAttribute('data-status', 'confirmed')
    expect(santos).toHaveTextContent('Confirmed')
    expect(within(santos).getByText('In person')).toHaveClass('sr-only')
    const rizal = block('Jose Rizal, Review, 10:00–10:30, Cancelled')
    expect(rizal).toHaveAttribute('data-tone', 'muted')
    expect(rizal).toHaveTextContent('Cancelled')
    expect(screen.queryByRole('group', { name: /Gabriela Silang/ })).not.toBeInTheDocument()
  })

  it('splits overlapping blocks into lanes', () => {
    render(
      <ScheduleGrid appointments={appointments} resources={resources} date={date} timeZone="UTC" />,
    )
    expect(block(/Maria Clara Santos/)).toHaveStyle({ width: 'calc(50% - 2px)' })
    expect(block(/Andres Bonifacio/)).toHaveStyle({ marginLeft: 'calc(50% + 1px)' })
    expect(block(/Jose Rizal/)).toHaveStyle({ width: 'calc(100% - 2px)' })
  })

  it('derives columns from provider names when resources are omitted', () => {
    render(<ScheduleGrid appointments={appointments} date={date} timeZone="UTC" />)
    const headers = screen
      .getByRole('region')
      .querySelectorAll('[data-slot="schedule-column-header"]')
    expect([...headers].map((h) => h.textContent)).toEqual([
      'Dr. A. ReyesCardiologist',
      'Dr. B. Lim',
    ])
  })

  it('makes blocks buttons that select on click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <ScheduleGrid
        appointments={appointments}
        resources={resources}
        date={date}
        timeZone="UTC"
        onSelect={onSelect}
      />,
    )
    const santos = screen.getByRole('button', { name: /Maria Clara Santos/ })
    await user.click(santos)
    expect(onSelect).toHaveBeenLastCalledWith(appointments[0])
    santos.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(2)
    await user.tab()
    expect(screen.getByRole('button', { name: /Andres Bonifacio/ })).toHaveFocus()
  })

  it('offers free slots as Book buttons with the slot instant', async () => {
    const user = userEvent.setup()
    const onSlotSelect = vi.fn()
    render(
      <ScheduleGrid
        appointments={appointments}
        resources={resources}
        date={date}
        timeZone="Asia/Manila"
        dayStart="08:00"
        dayEnd="10:00"
        onSlotSelect={onSlotSelect}
      />,
    )
    // Room 1 has no appointments: four free half-hour slots.
    expect(screen.getAllByRole('button', { name: /^Book Room 1 at/ })).toHaveLength(4)
    await user.click(screen.getByRole('button', { name: 'Book Room 1 at 08:30' }))
    expect(onSlotSelect).toHaveBeenCalledWith(resources[2], '2026-12-12T00:30:00.000Z')
    // Dr. Reyes is busy 16:30–17:30 Manila time, outside this window, so all slots are free.
    expect(screen.getAllByRole('button', { name: /^Book Dr\. A\. Reyes at/ })).toHaveLength(4)
  })

  it('leaves taken slots without a Book button', () => {
    render(
      <ScheduleGrid
        appointments={appointments}
        resources={resources}
        date={date}
        timeZone="UTC"
        dayStart="08:00"
        dayEnd="10:00"
        onSlotSelect={vi.fn()}
      />,
    )
    const reyes = screen.getAllByRole('button', { name: /^Book Dr\. A\. Reyes at/ })
    expect(reyes.map((b) => b.getAttribute('aria-label'))).toEqual([
      'Book Dr. A. Reyes at 08:00',
      'Book Dr. A. Reyes at 09:30',
    ])
  })

  it('draws a Now line only when now is on the shown day within the hours', () => {
    const { rerender } = render(
      <ScheduleGrid
        appointments={appointments}
        resources={resources}
        date={date}
        timeZone="UTC"
        now={new Date('2026-12-12T10:42:00Z')}
      />,
    )
    const line = screen.getByRole('region').querySelector('[data-slot="schedule-now"]')
    expect(line).toHaveTextContent('Now 10:42')
    expect(line).toHaveStyle({ gridRow: '7' })
    rerender(
      <ScheduleGrid
        appointments={appointments}
        resources={resources}
        date={date}
        timeZone="UTC"
        now={new Date('2026-12-13T10:42:00Z')}
      />,
    )
    expect(screen.getByRole('region').querySelector('[data-slot="schedule-now"]')).toBeNull()
  })

  it('shows an empty message for a day without appointments', () => {
    render(
      <ScheduleGrid
        appointments={appointments}
        resources={resources}
        date="2026-12-14"
        timeZone="UTC"
      />,
    )
    expect(screen.getByText('No appointments on Mon, 14 Dec 2026')).toBeInTheDocument()
    expect(screen.getByRole('region').querySelector('[data-slot="schedule-table"]')).toBeNull()
    render(
      <ScheduleGrid
        appointments={[]}
        date="2026-12-14"
        timeZone="UTC"
        emptyMessage="Nothing booked"
      />,
    )
    expect(screen.getByText('Nothing booked')).toBeInTheDocument()
  })

  it('defaults dense to 15-minute slots and exposes variant and dense on the root', () => {
    render(
      <ScheduleGrid
        appointments={appointments}
        resources={resources}
        date={date}
        timeZone="UTC"
        dayStart="08:00"
        dayEnd="09:00"
        dense
        variant="striped"
        onSlotSelect={vi.fn()}
      />,
    )
    const root = screen.getByRole('region')
    expect(root).toHaveAttribute('data-variant', 'striped')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(screen.getAllByRole('button', { name: /^Book Room 1 at/ })).toHaveLength(4)
  })

  it.each(variants)('has the %s look', (variant) => {
    const { container } = render(
      <ScheduleGrid
        appointments={appointments}
        resources={resources}
        date={date}
        variant={variant}
      />,
    )
    expect(container.firstChild).toHaveAttribute('data-variant', variant)
    expect(container.firstChild).toHaveClass(scheduleGridVariants({ variant }).split(' ')[0]!)
  })

  it('shows placeholders while loading', () => {
    render(<ScheduleGrid appointments={[]} date={date} loading />)
    const root = screen.getByLabelText('Loading schedule')
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(root.querySelector('[data-slot="schedule-table"]')).toBeNull()
  })
})
