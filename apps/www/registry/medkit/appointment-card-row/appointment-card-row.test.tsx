import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Appointment } from '@/lib/medkit'
import {
  AppointmentCardRow,
  appointmentCardRowVariants,
  appointmentRowTime,
} from './appointment-card-row'

const now = new Date('2026-12-12T00:00:00Z')

// Fictional appointment.
const visit: Appointment = {
  id: 'a1',
  start: '2026-12-12T08:30:00Z',
  end: '2026-12-12T09:00:00Z',
  status: 'confirmed',
  modality: 'video',
  type: 'Follow-up',
  reason: 'Blood pressure review',
  location: 'Cardiology clinic, room 3',
  provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
  patient: {
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    triageLevel: 3,
  },
  note: 'Bring home readings',
}

const fullTime = '12 Dec 2026, 08:30 – 09:00 (30 min)'
const row = (name = `Maria Clara Santos, ${fullTime}`) => screen.getByRole('region', { name })

function fact(root: HTMLElement, term: string) {
  const dt = within(root).getByText(term, { selector: 'dt' })
  return dt.nextElementSibling as HTMLElement
}

describe('AppointmentCardRow', () => {
  it('shows start, end and duration in the time column', () => {
    render(<AppointmentCardRow appointment={visit} now={now} timeZone="UTC" />)
    const root = row()
    expect(root).toHaveAttribute('data-slot', 'appointment-card-row')
    const heading = within(root).getByRole('heading', { name: '08:30' })
    expect(within(heading).getByText('08:30')).toHaveAttribute(
      'datetime',
      '2026-12-12T08:30:00.000Z',
    )
    expect(within(root).getByText('09:00')).toBeInTheDocument()
    expect(within(root).getByText('30 min')).toBeInTheDocument()
    expect(root.querySelector('[data-slot="appointment-card-row-time"]')).toHaveAttribute(
      'title',
      fullTime,
    )
  })

  it('lists the details in one labelled line and the status in words', () => {
    render(<AppointmentCardRow appointment={visit} now={now} timeZone="UTC" />)
    const root = row()
    expect(fact(root, 'Patient')).toHaveTextContent('Maria Clara Santos')
    expect(fact(root, 'Patient').querySelector('[data-slot="triage-badge"]')).toBeInTheDocument()
    expect(fact(root, 'Type')).toHaveTextContent('Follow-up')
    expect(fact(root, 'Modality')).toHaveTextContent('Video')
    expect(fact(root, 'Location')).toHaveTextContent('Cardiology clinic, room 3')
    expect(fact(root, 'Provider')).toHaveTextContent('Dr. A. Reyes, Cardiologist')
    expect(fact(root, 'Reason')).toHaveTextContent('Blood pressure review')
    expect(fact(root, 'Note')).toHaveTextContent('Bring home readings')
    const status = root.querySelector('[data-slot="appointment-status"]')
    expect(status).toHaveTextContent('Confirmed')
    expect(status).toHaveAttribute('data-tone', 'neutral')
  })

  it('defaults to Scheduled and mutes a slot that did not happen', () => {
    const { rerender } = render(
      <AppointmentCardRow appointment={{ ...visit, status: undefined }} timeZone="UTC" />,
    )
    expect(row()).toHaveAttribute('data-status', 'scheduled')
    expect(within(row()).getByText('Scheduled')).toBeInTheDocument()
    rerender(<AppointmentCardRow appointment={{ ...visit, status: 'no-show' }} timeZone="UTC" />)
    expect(within(row()).getByText('No-show')).toHaveAttribute('data-tone', 'muted')
  })

  it('hides the patient and names the row by type', () => {
    render(<AppointmentCardRow appointment={visit} hidePatient timeZone="UTC" />)
    const root = row(`Follow-up, ${fullTime}`)
    expect(within(root).queryByText('Maria Clara Santos')).not.toBeInTheDocument()
  })

  it('shows only the start when there is no end, and a malformed start raw', () => {
    const { rerender } = render(
      <AppointmentCardRow appointment={{ ...visit, end: undefined }} timeZone="UTC" />,
    )
    expect(row('Maria Clara Santos, 12 Dec 2026, 08:30')).toBeInTheDocument()
    expect(screen.queryByText('30 min')).not.toBeInTheDocument()
    rerender(<AppointmentCardRow appointment={{ ...visit, start: 'soon' }} timeZone="UTC" />)
    expect(screen.getByRole('heading', { name: 'soon' })).toBeInTheDocument()
  })

  it('keeps the date of an end on another day', () => {
    const time = appointmentRowTime(
      { start: '2026-12-12T22:00:00Z', end: '2026-12-13T06:00:00Z' },
      'UTC',
    )
    expect(time).toMatchObject({ start: '22:00', end: '13 Dec 2026, 06:00', duration: '8 h' })
  })

  it('selects with click, Enter and Space, but not from the actions', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <AppointmentCardRow
        appointment={visit}
        timeZone="UTC"
        onSelect={onSelect}
        actions={<button type="button">Check in</button>}
      />,
    )
    const button = screen.getByRole('button', { name: `Maria Clara Santos, ${fullTime}` })
    await user.click(button)
    button.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    expect(onSelect).toHaveBeenCalledWith(visit)
    await user.click(screen.getByRole('button', { name: 'Check in' }))
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('forwards props and merges the class name', () => {
    render(<AppointmentCardRow appointment={visit} timeZone="UTC" id="slot-1" className="my-row" />)
    expect(row()).toHaveAttribute('id', 'slot-1')
    expect(row()).toHaveClass('my-row')
  })

  it('shows placeholders while loading', () => {
    render(<AppointmentCardRow appointment={visit} loading />)
    const root = screen.getByRole('region', { name: 'Loading appointment' })
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(within(root).queryByText('Maria Clara Santos')).not.toBeInTheDocument()
  })

  it('drops reason and note when dense', () => {
    render(<AppointmentCardRow appointment={visit} timeZone="UTC" dense />)
    expect(row()).toHaveAttribute('data-dense', 'true')
    expect(screen.queryByText('Blood pressure review')).not.toBeInTheDocument()
    expect(fact(row(), 'Type')).toHaveTextContent('Follow-up')
  })

  it.each(['default', 'plain', 'outline'] as const)(
    'the %s look keeps the same content',
    (variant) => {
      render(<AppointmentCardRow appointment={visit} timeZone="UTC" variant={variant} />)
      const root = row()
      expect(root).toHaveAttribute('data-variant', variant)
      expect(within(root).getByRole('heading', { name: '08:30' })).toBeInTheDocument()
      expect(fact(root, 'Patient')).toHaveTextContent('Maria Clara Santos')
      expect(within(root).getByText('Confirmed')).toBeInTheDocument()
    },
  )

  it('exports its variants', () => {
    expect(appointmentCardRowVariants({ variant: 'plain' })).toContain('border-b')
  })
})
