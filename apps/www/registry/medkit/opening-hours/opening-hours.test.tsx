import { render, screen, within } from '@testing-library/react'
import type { OpeningHours as OpeningHoursRecord } from '@/lib/medkit'
import { OpeningHoursCard, OpeningHoursStatus, openingHoursVariants } from './opening-hours'

// Fictional clinic hours in Manila.
const hours: OpeningHoursRecord = {
  timeZone: 'Asia/Manila',
  regular: [
    {
      day: 1,
      ranges: [
        { open: '08:00', close: '12:00' },
        { open: '13:00', close: '17:00' },
      ],
    },
    { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 3, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 4, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 5, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 6, ranges: [{ open: '09:00', close: '12:00' }], note: 'Walk-in only' },
  ],
  exceptions: [
    { date: '2026-12-25', label: 'Christmas Day', ranges: [] },
    { date: '2026-12-31', label: "New Year's Eve", ranges: [{ open: '08:00', close: '12:00' }] },
  ],
  emergency: 'Emergency department open 24 hours',
  note: 'Last appointment 30 minutes before closing.',
}

// Monday 14 Dec 2026, 09:30 in Manila.
const mondayMorning = new Date('2026-12-14T01:30:00Z')

describe('OpeningHoursCard', () => {
  it('is a labelled section with a weekly table, today marked', () => {
    render(<OpeningHoursCard hours={hours} now={mondayMorning} />)
    const section = screen.getByRole('region', { name: 'Opening hours' })
    expect(section).toHaveAttribute('data-slot', 'opening-hours')
    const rows = within(section).getAllByRole('row')
    expect(rows).toHaveLength(7)
    expect(rows[0]).toHaveTextContent('Monday')
    expect(rows[0]).toHaveTextContent('Today')
    expect(rows[0]).toHaveAttribute('aria-current', 'date')
    expect(rows[0]).toHaveTextContent('08:00–12:00, 13:00–17:00')
    expect(rows[5]).toHaveTextContent('Saturday')
    expect(rows[5]).toHaveTextContent('Walk-in only')
    expect(rows[6]).toHaveTextContent('Sunday')
    expect(rows[6]).toHaveTextContent('Closed')
    expect(rows[1]).not.toHaveAttribute('aria-current')
  })

  it('says open with the closing time', () => {
    render(<OpeningHoursCard hours={hours} now={mondayMorning} />)
    expect(screen.getByText('Open now')).toBeInTheDocument()
    expect(screen.getByText('· closes 12:00')).toBeInTheDocument()
  })

  it('says closed with the next opening today, or on a later weekday', () => {
    const { rerender } = render(
      <OpeningHoursCard hours={hours} now={new Date('2026-12-14T04:30:00Z')} />,
    )
    const status = screen.getByText('· opens today 13:00').closest('p')!
    expect(status).toHaveTextContent('Closed · opens today 13:00')
    expect(status).not.toHaveAttribute('data-open')
    // Sunday 10:00 Manila.
    rerender(<OpeningHoursCard hours={hours} now={new Date('2026-12-13T02:00:00Z')} />)
    expect(screen.getByText('· opens Monday 08:00')).toBeInTheDocument()
  })

  it('names an exception in force today and lists the upcoming ones', () => {
    // Friday 25 Dec 2026, 10:00 Manila.
    render(<OpeningHoursCard hours={hours} now={new Date('2026-12-25T02:00:00Z')} />)
    expect(screen.getByText('Closed today: Christmas Day')).toBeInTheDocument()
    const friday = screen.getAllByRole('row')[4]!
    expect(friday).toHaveAttribute('aria-current', 'date')
    expect(friday).toHaveTextContent('Closed')
    expect(friday).toHaveTextContent('Christmas Day')
    const list = screen.getByRole('list')
    const items = within(list).getAllByRole('listitem')
    expect(items.map((item) => item.textContent)).toEqual([
      'Christmas Day, 25 DecClosed',
      "New Year's Eve, 31 Dec08:00–12:00",
    ])
  })

  it('shows the emergency and note lines', () => {
    render(<OpeningHoursCard hours={hours} now={mondayMorning} />)
    expect(screen.getByText('Emergency department open 24 hours')).toBeInTheDocument()
    expect(screen.getByText('Emergency:')).toHaveClass('sr-only')
    expect(screen.getByText('Last appointment 30 minutes before closing.')).toBeInTheDocument()
  })

  it('can start the week on Sunday and hide status and exceptions', () => {
    render(
      <OpeningHoursCard
        hours={hours}
        now={mondayMorning}
        weekStart="sunday"
        showStatus={false}
        showExceptions={false}
        title="Clinic hours"
      />,
    )
    const section = screen.getByRole('region', { name: 'Clinic hours' })
    expect(within(section).getAllByRole('row')[0]).toHaveTextContent('Sunday')
    expect(within(section).queryByText('Open now')).not.toBeInTheDocument()
    expect(within(section).queryByRole('list')).not.toBeInTheDocument()
  })

  it('offers the looks from openingHoursVariants and a dense mode with short day names', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = render(
        <OpeningHoursCard hours={hours} now={mondayMorning} variant={variant} />,
      )
      const section = screen.getByRole('region', { name: 'Opening hours' })
      expect(section).toHaveAttribute('data-variant', variant)
      expect(section).toHaveClass(...openingHoursVariants({ variant }).split(' '))
      unmount()
    }
    render(<OpeningHoursCard hours={hours} now={mondayMorning} dense />)
    const section = screen.getByRole('region', { name: 'Opening hours' })
    expect(section).toHaveAttribute('data-dense', 'true')
    expect(within(section).getByTitle('Monday')).toHaveTextContent('Mon')
  })
})

describe('OpeningHoursStatus', () => {
  it('renders the status line alone, open in the normal tone and closed muted', () => {
    const { rerender } = render(<OpeningHoursStatus hours={hours} now={mondayMorning} />)
    const open = screen.getByText('Open now').closest('p')!
    expect(open).toHaveAttribute('data-open', 'true')
    expect(open).toHaveClass('text-medkit-normal')
    rerender(<OpeningHoursStatus hours={{ regular: [] }} now={mondayMorning} />)
    const closed = screen.getByText('Closed').closest('p')!
    expect(closed).not.toHaveAttribute('data-open')
    expect(closed).toHaveClass('text-muted-foreground')
    expect(closed).toHaveTextContent(/^Closed$/)
  })
})
