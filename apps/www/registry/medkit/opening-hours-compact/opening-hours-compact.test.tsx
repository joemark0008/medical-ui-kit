import { render, screen, within } from '@testing-library/react'
import type { OpeningHours as OpeningHoursRecord } from '@/lib/medkit'
import { OpeningHoursCompact, openingHoursCompactVariants } from './opening-hours-compact'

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

function block() {
  return screen.getByRole('region', { name: 'Opening hours' })
}

function strip() {
  return within(screen.getByRole('list', { name: 'Hours by weekday' })).getAllByRole('listitem')
}

describe('OpeningHoursCompact', () => {
  it("shows today's hours large with the open-now line", () => {
    render(<OpeningHoursCompact hours={hours} now={mondayMorning} />)
    const today = block().querySelector('[data-slot="opening-hours-compact-today"]') as HTMLElement
    expect(today).toHaveTextContent('Today · Monday')
    expect(within(today).getByText('08:00–12:00, 13:00–17:00')).toBeInTheDocument()
    expect(within(today).getByText('Open now')).toBeInTheDocument()
    expect(within(today).getByText('· closes 12:00')).toBeInTheDocument()
  })

  it('lists the week as a seven-day strip with words for every day', () => {
    render(<OpeningHoursCompact hours={hours} now={mondayMorning} />)
    const days = strip()
    expect(days).toHaveLength(7)
    expect(within(days[0]).getByText('Monday (today): 08:00–12:00, 13:00–17:00')).toBeVisible()
    expect(days[0]).toHaveAttribute('aria-current', 'date')
    expect(days[1]).not.toHaveAttribute('aria-current')
    expect(within(days[6]).getByText('Sunday: Closed')).toBeInTheDocument()
    expect(within(days[6]).getByTitle('Sunday')).toHaveTextContent('S')
  })

  it('starts the strip on Sunday when asked', () => {
    render(<OpeningHoursCompact hours={hours} now={mondayMorning} weekStart="sunday" />)
    expect(within(strip()[0]).getByText('Sunday: Closed')).toBeInTheDocument()
  })

  it('says closed and the next opening in words', () => {
    render(<OpeningHoursCompact hours={hours} now={new Date('2026-12-13T02:00:00Z')} />)
    const today = block().querySelector('[data-slot="opening-hours-compact-today"]') as HTMLElement
    expect(within(today).getByText('Closed', { selector: 'p' })).toBeInTheDocument()
    expect(within(today).getByText('· opens Monday 08:00')).toBeInTheDocument()
  })

  it("uses today's exception in the big line and the strip", () => {
    render(<OpeningHoursCompact hours={hours} now={new Date('2026-12-25T02:00:00Z')} />)
    const today = block().querySelector('[data-slot="opening-hours-compact-today"]') as HTMLElement
    expect(within(today).getByText('Christmas Day', { selector: 'p' })).toBeInTheDocument()
    expect(within(today).getByText('Closed today: Christmas Day')).toBeInTheDocument()
    expect(within(strip()[4]).getByText('Friday (today): Closed')).toBeInTheDocument()
  })

  it('lists upcoming special hours, day notes, emergency and note below', () => {
    render(<OpeningHoursCompact hours={hours} now={mondayMorning} />)
    const region = block()
    expect(within(region).getByText('Christmas Day, 25 Dec:', { exact: false })).toHaveTextContent(
      'Christmas Day, 25 Dec: Closed',
    )
    expect(within(region).getByText("New Year's Eve, 31 Dec:", { exact: false })).toHaveTextContent(
      '08:00–12:00',
    )
    expect(within(region).getByText('Saturday: Walk-in only')).toBeInTheDocument()
    expect(within(region).getByText('Emergency department open 24 hours')).toBeInTheDocument()
    expect(within(region).getByText('Emergency:')).toHaveClass('sr-only')
    expect(
      within(region).getByText('Last appointment 30 minutes before closing.'),
    ).toBeInTheDocument()
  })

  it('can hide the status line and the exceptions', () => {
    render(
      <OpeningHoursCompact
        hours={hours}
        now={mondayMorning}
        showStatus={false}
        showExceptions={false}
      />,
    )
    expect(screen.queryByText('Open now')).not.toBeInTheDocument()
    expect(screen.queryByText(/Christmas Day/)).not.toBeInTheDocument()
  })

  it('takes a title, a closed word and forwards props', () => {
    render(
      <OpeningHoursCompact
        hours={hours}
        now={mondayMorning}
        title="Clinic hours"
        closedLabel="Sarado"
        id="hours"
        className="max-w-sm"
      />,
    )
    const region = screen.getByRole('region', { name: 'Clinic hours' })
    expect(region).toHaveAttribute('id', 'hours')
    expect(region).toHaveClass('max-w-sm')
    expect(region).toHaveAttribute('data-slot', 'opening-hours-compact')
    expect(within(strip()[6]).getByText('Sunday: Sarado')).toBeInTheDocument()
  })

  it('shows a whole-day range in words', () => {
    render(
      <OpeningHoursCompact
        hours={{ regular: [{ day: 1, ranges: [{ open: '00:00', close: '24:00' }] }] }}
        now={new Date('2026-12-14T10:00:00')}
      />,
    )
    expect(within(strip()[0]).getAllByText(/Open 24 hours/).length).toBeGreaterThan(0)
  })

  it.each(['default', 'outline', 'muted'] as const)(
    'the %s look keeps the same content',
    (variant) => {
      render(<OpeningHoursCompact hours={hours} now={mondayMorning} variant={variant} dense />)
      const region = block()
      expect(region).toHaveAttribute('data-variant', variant)
      expect(region).toHaveAttribute('data-dense', 'true')
      expect(strip()).toHaveLength(7)
      expect(within(region).getByText('Open now')).toBeInTheDocument()
    },
  )

  it('exports its variants', () => {
    expect(openingHoursCompactVariants({ variant: 'muted' })).toContain('bg-muted/60')
  })
})
