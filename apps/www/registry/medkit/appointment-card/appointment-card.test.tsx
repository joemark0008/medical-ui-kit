import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@/components/ui/button'
import { appointmentStatuses, type Appointment } from '@/lib/medkit'
import { AppointmentCard, appointmentCardVariants, appointmentStatusTone } from './appointment-card'

const now = new Date('2026-12-12T00:00:00Z')

// Fictional appointment.
const visit: Appointment = {
  id: 'a1',
  start: '2026-12-12T08:30:00Z',
  end: '2026-12-12T09:00:00Z',
  status: 'confirmed',
  modality: 'in-person',
  type: 'Follow-up',
  reason: 'Blood pressure review',
  location: 'Cardiology clinic, room 3',
  provider: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
  patient: {
    id: 'p1',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    triageLevel: 3,
  },
  note: 'Bring home readings',
}

const fullTime = '12 Dec 2026, 08:30 – 09:00 (30 min)'
const card = (name = `Maria Clara Santos, ${fullTime}`) => screen.getByRole('region', { name })
const statusBadge = (root: HTMLElement) => root.querySelector('[data-slot="appointment-status"]')

describe('AppointmentCard', () => {
  it('renders the time line, the status word, the facts and the patient line', () => {
    render(<AppointmentCard appointment={visit} now={now} timeZone="UTC" />)
    const root = card()
    expect(root).toHaveAttribute('data-slot', 'appointment-card')
    expect(root).toHaveAttribute('data-status', 'confirmed')
    expect(root).not.toHaveAttribute('role')

    const heading = within(root).getByRole('heading', { name: fullTime })
    expect(heading).toHaveAttribute('title', fullTime)
    expect(within(heading).getByText(fullTime)).toHaveAttribute(
      'datetime',
      '2026-12-12T08:30:00.000Z',
    )
    expect(within(root).getByText('Confirmed')).toBeInTheDocument()

    for (const [label, value] of [
      ['Type', 'Follow-up'],
      ['Modality', 'In person'],
      ['Location', 'Cardiology clinic, room 3'],
      ['Provider', 'Dr. A. Reyes, Cardiologist'],
      ['Reason', 'Blood pressure review'],
      ['Note', 'Bring home readings'],
    ]) {
      expect(within(root).getByText(label!)).toBeInTheDocument()
      expect(within(root).getByText(value!)).toBeInTheDocument()
    }
    const labels = Array.from(root.querySelectorAll('dt')).map((dt) => dt.textContent)
    expect(labels).toEqual(['Type', 'Modality', 'Location', 'Provider', 'Reason', 'Note'])
    // The modality word sits next to its icon, never the icon alone.
    const modality = within(root).getByText('In person').closest('dd')
    expect(modality?.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')

    expect(within(root).getByText('MS')).toBeInTheDocument()
    expect(within(root).getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(within(root).getByText('MRN-00042 · 36 y · Female')).toBeInTheDocument()
    expect(within(root).getByTitle('ESI level 3, Urgent')).toHaveTextContent(
      'Triage level 3, Urgent',
    )
  })

  it('shows the start alone, no facts and no patient line from a bare record', () => {
    render(
      <AppointmentCard appointment={{ start: '2026-12-12T08:30:00Z' }} now={now} timeZone="UTC" />,
    )
    const root = card('Appointment, 12 Dec 2026, 08:30')
    expect(within(root).getByRole('heading', { name: '12 Dec 2026, 08:30' })).toBeInTheDocument()
    expect(within(root).getByText('Scheduled')).toBeInTheDocument()
    expect(within(root).queryByText(/min/)).not.toBeInTheDocument()
    expect(root.querySelector('dl')).toBeNull()
    expect(root.querySelector('[data-slot="appointment-patient"]')).toBeNull()
    expect(root).toHaveAttribute('data-status', 'scheduled')
  })

  it('shows the full end date when the end falls on another day', () => {
    render(
      <AppointmentCard
        appointment={{ ...visit, end: '2026-12-13T09:00:00Z' }}
        now={now}
        timeZone="UTC"
      />,
    )
    expect(
      screen.getByRole('heading', {
        name: '12 Dec 2026, 08:30 – 13 Dec 2026, 09:00 (24 h 30 min)',
      }),
    ).toBeInTheDocument()
  })

  it('reads a zero duration when the end is before the start and keeps the order', () => {
    render(
      <AppointmentCard
        appointment={{ ...visit, end: '2026-12-12T08:00:00Z' }}
        now={now}
        timeZone="UTC"
      />,
    )
    expect(
      screen.getByRole('heading', { name: '12 Dec 2026, 08:30 – 08:00 (0 min)' }),
    ).toBeInTheDocument()
  })

  it('shows a malformed start verbatim with no end, no duration and no time element', () => {
    render(<AppointmentCard appointment={{ ...visit, start: 'next week' }} now={now} />)
    const root = card('Maria Clara Santos, next week')
    const heading = within(root).getByRole('heading', { name: 'next week' })
    expect(heading.querySelector('time')).not.toHaveAttribute('datetime')
    expect(within(root).queryByText(/min\)/)).not.toBeInTheDocument()
    expect(within(root).getByText('Follow-up')).toBeInTheDocument()
  })

  it('ignores a malformed end', () => {
    render(<AppointmentCard appointment={{ ...visit, end: 'later' }} now={now} timeZone="UTC" />)
    expect(screen.getByRole('heading', { name: '12 Dec 2026, 08:30' })).toBeInTheDocument()
  })

  it('formats the times in the given zone', () => {
    render(<AppointmentCard appointment={visit} now={now} timeZone="Asia/Manila" />)
    expect(
      screen.getByRole('heading', { name: '12 Dec 2026, 16:30 – 17:00 (30 min)' }),
    ).toBeInTheDocument()
  })

  it('reads the provider name alone without a role', () => {
    render(
      <AppointmentCard
        appointment={{ ...visit, provider: { name: 'Dr. A. Reyes' } }}
        now={now}
        timeZone="UTC"
      />,
    )
    expect(screen.getByText('Dr. A. Reyes')).toBeInTheDocument()
    expect(screen.queryByText(/Reyes,/)).not.toBeInTheDocument()
  })

  it('drops the age for a malformed date of birth and the badge without a level', () => {
    render(
      <AppointmentCard
        appointment={{
          ...visit,
          patient: { name: 'Andres Bonifacio', mrn: 'MRN-00007', dateOfBirth: 'unknown' },
        }}
        now={now}
        timeZone="UTC"
      />,
    )
    const root = card(`Andres Bonifacio, ${fullTime}`)
    expect(within(root).getByText('MRN-00007')).toBeInTheDocument()
    expect(within(root).queryByText(/ y/)).not.toBeInTheDocument()
    expect(within(root).queryByTitle(/ESI level/)).not.toBeInTheDocument()
  })

  it('hides the patient everywhere with hidePatient and names the card by its type', () => {
    render(<AppointmentCard appointment={visit} now={now} timeZone="UTC" hidePatient />)
    const root = card(`Follow-up, ${fullTime}`)
    expect(within(root).queryByText('Maria Clara Santos')).not.toBeInTheDocument()
    expect(within(root).queryByText(/MRN-00042/)).not.toBeInTheDocument()
    expect(root.querySelector('[data-slot="appointment-patient"]')).toBeNull()
    expect(within(root).getByText('Dr. A. Reyes, Cardiologist')).toBeInTheDocument()
  })

  it('shows every status as a word with its tone and never infers one from the clock', () => {
    const expected = {
      scheduled: ['Scheduled', 'neutral'],
      confirmed: ['Confirmed', 'neutral'],
      'checked-in': ['Checked in', 'active'],
      'in-progress': ['In progress', 'active'],
      completed: ['Completed', 'neutral'],
      cancelled: ['Cancelled', 'muted'],
      'no-show': ['No-show', 'muted'],
    } as const
    for (const status of appointmentStatuses) {
      const [word, tone] = expected[status]
      expect(appointmentStatusTone[status]).toBe(tone)
      const { unmount } = render(
        <AppointmentCard
          appointment={{ ...visit, status, start: '2020-01-01T08:00:00Z', end: undefined }}
          now={now}
          timeZone="UTC"
        />,
      )
      const root = card('Maria Clara Santos, 1 Jan 2020, 08:00')
      expect(root).toHaveAttribute('data-status', status)
      const badge = statusBadge(root)
      expect(badge).toHaveTextContent(word)
      expect(badge).toHaveAttribute('data-tone', tone)
      if (tone === 'active') expect(badge).toHaveClass('text-medkit-normal')
      if (tone === 'muted') {
        expect(badge).toHaveClass('text-muted-foreground')
        expect(root).toHaveClass('text-muted-foreground')
      } else {
        expect(root).not.toHaveClass('text-muted-foreground')
      }
      expect(root.querySelector('.line-through')).toBeNull()
      expect(within(root).queryByText(/late|overdue/i)).not.toBeInTheDocument()
      unmount()
    }
  })

  it('selects with the mouse and the keyboard when onSelect is given', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<AppointmentCard appointment={visit} now={now} timeZone="UTC" onSelect={onSelect} />)
    const button = screen.getByRole('button', { name: `Maria Clara Santos, ${fullTime}` })
    expect(button).toHaveAttribute('tabindex', '0')
    expect(button).toHaveClass('cursor-pointer')

    await user.click(within(button).getByText('Follow-up'))
    expect(onSelect).toHaveBeenLastCalledWith(visit)

    button.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('is static without onSelect', () => {
    render(<AppointmentCard appointment={visit} now={now} timeZone="UTC" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(card()).not.toHaveAttribute('tabindex')
    expect(card()).not.toHaveClass('cursor-pointer')
  })

  it('keeps actions from selecting the card', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onJoin = vi.fn()
    render(
      <AppointmentCard
        appointment={{ ...visit, modality: 'video', location: undefined }}
        now={now}
        timeZone="UTC"
        onSelect={onSelect}
        actions={
          <Button size="sm" onClick={onJoin}>
            Join
          </Button>
        }
      />,
    )
    const join = screen.getByRole('button', { name: 'Join' })
    expect(screen.getByText('Video')).toBeInTheDocument()
    await user.click(join)
    join.focus()
    await user.keyboard('{Enter}')
    expect(onJoin).toHaveBeenCalledTimes(2)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('exposes the look as data attributes and classes, framed by default', () => {
    const { rerender } = render(<AppointmentCard appointment={visit} now={now} timeZone="UTC" />)
    expect(card()).toHaveAttribute('data-variant', 'default')
    expect(card()).not.toHaveAttribute('data-dense')
    expect(card()).toHaveClass('border', 'bg-card')

    rerender(<AppointmentCard appointment={visit} now={now} timeZone="UTC" variant="plain" />)
    expect(card()).toHaveAttribute('data-variant', 'plain')
    expect(card()).not.toHaveClass('border')
    expect(card()).not.toHaveClass('bg-card')

    rerender(<AppointmentCard appointment={visit} now={now} timeZone="UTC" variant="outline" />)
    expect(card()).toHaveAttribute('data-variant', 'outline')
    expect(card()).toHaveClass('border')
    expect(card()).not.toHaveClass('bg-card')
  })

  it('keeps the same content in every variant', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = render(
        <AppointmentCard appointment={visit} now={now} timeZone="UTC" variant={variant} />,
      )
      const root = card()
      expect(within(root).getByRole('heading', { name: fullTime })).toBeInTheDocument()
      expect(within(root).getByText('Confirmed')).toBeInTheDocument()
      expect(within(root).getByText('Maria Clara Santos')).toBeInTheDocument()
      expect(root.querySelectorAll('dt')).toHaveLength(6)
      expect(within(root).getByTitle('ESI level 3, Urgent')).toBeInTheDocument()
      unmount()
    }
  })

  it('reduces to one row when dense: time of day, patient, modality icon, status, actions', () => {
    render(
      <AppointmentCard
        appointment={visit}
        now={now}
        timeZone="UTC"
        dense
        actions={<Button size="sm">Check in</Button>}
      />,
    )
    const root = card()
    expect(root).toHaveAttribute('data-dense', 'true')
    const heading = within(root).getByRole('heading', { name: '08:30 – 09:00' })
    expect(heading).toHaveAttribute('title', fullTime)
    expect(within(root).getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(within(root).getByTitle('ESI level 3, Urgent')).toBeInTheDocument()
    expect(within(root).queryByText(/MRN-00042/)).not.toBeInTheDocument()
    expect(within(root).queryByText('MS')).not.toBeInTheDocument()
    expect(root.querySelector('dl')).toBeNull()
    expect(within(root).getByText('In person')).toHaveClass('sr-only')
    expect(within(root).getByText('Confirmed')).toBeInTheDocument()
    expect(within(root).getByRole('button', { name: 'Check in' })).toBeInTheDocument()
  })

  it('shows the type in the dense row when the patient is hidden, else nothing', () => {
    const { rerender } = render(
      <AppointmentCard appointment={visit} now={now} timeZone="UTC" dense hidePatient />,
    )
    let root = card(`Follow-up, ${fullTime}`)
    expect(within(root).getByText('Follow-up')).toBeInTheDocument()
    expect(within(root).queryByText('Maria Clara Santos')).not.toBeInTheDocument()

    rerender(
      <AppointmentCard
        appointment={{ ...visit, type: undefined }}
        now={now}
        timeZone="UTC"
        dense
        hidePatient
      />,
    )
    root = card(`Appointment, ${fullTime}`)
    expect(within(root).queryByText('Follow-up')).not.toBeInTheDocument()
    expect(within(root).getByText('Confirmed')).toBeInTheDocument()
  })

  it('shows placeholders while loading, busy, not interactive, actions kept', () => {
    render(
      <AppointmentCard
        appointment={visit}
        now={now}
        loading
        onSelect={vi.fn()}
        actions={<Button size="sm">Check in</Button>}
      />,
    )
    const root = screen.getByRole('region', { name: 'Loading appointment' })
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(root).not.toHaveAttribute('role', 'button')
    expect(within(root).queryByText('Maria Clara Santos')).not.toBeInTheDocument()
    expect(within(root).queryByText(/Dec 2026/)).not.toBeInTheDocument()
    expect(root.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(0)
    expect(within(root).getByRole('button', { name: 'Check in' })).toBeInTheDocument()
  })

  it('merges className and forwards other props to the root', () => {
    render(
      <AppointmentCard
        appointment={visit}
        now={now}
        timeZone="UTC"
        className="custom"
        id="slot-1"
        data-testid="slot"
      />,
    )
    const root = card()
    expect(root).toHaveClass('custom', 'border')
    expect(root).toHaveAttribute('id', 'slot-1')
    expect(root).toHaveAttribute('data-testid', 'slot')
  })

  it('exports the variant classes for consumers composing their own wrapper', () => {
    expect(appointmentCardVariants({ variant: 'plain' })).not.toContain('border')
    expect(appointmentCardVariants({ variant: 'outline', dense: true })).toContain('p-3')
  })
})
