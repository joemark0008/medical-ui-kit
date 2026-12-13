import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, vi } from 'vitest'
import type { AuditEvent } from '@/lib/medkit'
import {
  AuditLogTableTimeline,
  auditLogTableTimelineVariants,
  formatAuditDay,
  groupAuditEventsByDay,
} from './audit-log-table-timeline'

// Radix Select needs these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

const variants = ['default', 'muted', 'plain'] as const

// Fictional access log.
const events: AuditEvent[] = [
  {
    id: 'e1',
    at: '2026-12-14T08:00:00Z',
    actor: { name: 'Dr. Liwayway Magsaysay', role: 'Physician' },
    action: 'view',
    subject: 'Patient MRN-00042',
    source: '10.0.0.12',
  },
  {
    id: 'e2',
    at: '2026-12-14T09:30:00Z',
    actor: { name: 'Ana Reyes', role: 'Registrar' },
    action: 'update',
    subject: 'Patient MRN-00042',
    detail: 'Phone number changed',
  },
  {
    id: 'e3',
    at: '2026-12-13T22:10:00Z',
    actor: { name: 'Ben Cruz' },
    action: 'denied',
    subject: 'Lab result 8812',
    detail: 'Not on the care team',
  },
]

const dayHeadings = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
const entries = () => screen.queryAllByRole('listitem')

describe('helpers', () => {
  it('groups by local day in time order and formats the day', () => {
    expect(
      groupAuditEventsByDay(events, 'desc', 'UTC').map((g) => [g.day, g.events.map((e) => e.id)]),
    ).toEqual([
      ['2026-12-14', ['e2', 'e1']],
      ['2026-12-13', ['e3']],
    ])
    // 22:10 UTC on the 13th is already the 14th in Manila.
    expect(groupAuditEventsByDay(events, 'asc', 'Asia/Manila')).toHaveLength(1)
    expect(formatAuditDay('2026-12-14')).toBe('Monday, 14 Dec 2026')
  })
})

describe('AuditLogTableTimeline', () => {
  it('groups events by day, newest first, with time, action word, subject and who', () => {
    render(<AuditLogTableTimeline events={events} timeZone="UTC" />)
    const log = screen.getByRole('region', { name: 'Audit log' })
    expect(log).toHaveAttribute('data-slot', 'audit-log-table-timeline')
    expect(dayHeadings()).toEqual(['Monday, 14 Dec 2026', 'Sunday, 13 Dec 2026'])
    const day = screen.getByRole('region', { name: 'Monday, 14 Dec 2026' })
    const items = within(day).getAllByRole('listitem')
    expect(items.map((li) => li.querySelector('time')?.textContent)).toEqual(['09:30', '08:00'])
    expect(items[0]).toHaveTextContent(
      'UpdatedPatient MRN-00042by Ana Reyes · RegistrarPhone number changed',
    )
    expect(within(items[1]).getByText('10.0.0.12')).toBeInTheDocument()
    expect(screen.getByText('3 events')).toBeInTheDocument()
  })

  it('marks denied access in words and tone', () => {
    render(<AuditLogTableTimeline events={events} timeZone="UTC" />)
    const denied = within(screen.getByRole('region', { name: 'Sunday, 13 Dec 2026' })).getByRole(
      'listitem',
    )
    expect(denied).toHaveAttribute('data-action', 'denied')
    expect(within(denied).getByText('Access denied')).toHaveClass('text-medkit-critical')
    expect(denied).toHaveTextContent('by Ben Cruz')
  })

  it('switches between newest and oldest first', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AuditLogTableTimeline events={events} timeZone="UTC" />)
    await user.click(screen.getByRole('button', { name: 'Newest first' }))
    expect(dayHeadings()).toEqual(['Sunday, 13 Dec 2026', 'Monday, 14 Dec 2026'])
    expect(entries().map((li) => li.querySelector('time')?.textContent)).toEqual([
      '22:10',
      '08:00',
      '09:30',
    ])
    expect(screen.getByRole('button', { name: 'Oldest first' })).toBeInTheDocument()
  })

  it('filters by action and by text with the base logic, and says when nothing matches', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AuditLogTableTimeline events={events} timeZone="UTC" />)
    await user.click(screen.getByRole('combobox', { name: 'Action' }))
    const listbox = await screen.findByRole('listbox')
    expect(
      within(listbox)
        .getAllByRole('option')
        .map((o) => o.textContent),
    ).toEqual(['All actions', 'Viewed', 'Updated', 'Access denied'])
    await user.click(within(listbox).getByRole('option', { name: 'Access denied' }))
    expect(entries()).toHaveLength(1)
    expect(dayHeadings()).toEqual(['Sunday, 13 Dec 2026'])
    expect(screen.getByText('1 of 3 events')).toBeInTheDocument()
    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'magsaysay')
    expect(screen.getByText('No events match')).toBeInTheDocument()
    expect(screen.queryAllByRole('heading', { level: 3 })).toHaveLength(0)
    await user.click(screen.getByRole('combobox', { name: 'Action' }))
    await user.click(await screen.findByRole('option', { name: 'All actions' }))
    expect(entries()).toHaveLength(1)
    expect(screen.getByText('Viewed')).toBeInTheDocument()
  }, 15000)

  it('starts from defaultAction and the oldest-first defaultSort', () => {
    render(
      <AuditLogTableTimeline
        events={events}
        timeZone="UTC"
        defaultAction="view"
        defaultSort={{ key: 'at', direction: 'asc' }}
      />,
    )
    expect(entries()).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Oldest first' })).toBeInTheDocument()
  })

  it('makes entries buttons when onSelect is given, by click and keyboard', async () => {
    const user = userEvent.setup({ delay: null })
    const onSelect = vi.fn()
    render(
      <AuditLogTableTimeline
        events={events}
        timeZone="UTC"
        onSelect={onSelect}
        selectedId="e2"
        hideToolbar
      />,
    )
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(3)
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'true')
    expect(entries()[0]).toHaveAttribute('data-state', 'selected')
    await user.click(buttons[1])
    expect(onSelect).toHaveBeenLastCalledWith(events[0])
    buttons[2].focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(events[2])
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('names the log by its caption and forwards props', () => {
    render(
      <AuditLogTableTimeline
        events={events}
        caption="Access to MRN-00042"
        id="log"
        className="max-w-xl"
        dense
      />,
    )
    const log = screen.getByRole('region', { name: 'Access to MRN-00042' })
    expect(log).toHaveAttribute('id', 'log')
    expect(log).toHaveClass('max-w-xl')
    expect(log).toHaveAttribute('data-dense', 'true')
  })

  it.each(variants)('the %s look keeps every day and entry', (variant) => {
    render(<AuditLogTableTimeline events={events} timeZone="UTC" variant={variant} />)
    const log = screen.getByRole('region', { name: 'Audit log' })
    expect(log).toHaveAttribute('data-variant', variant)
    expect(dayHeadings()).toHaveLength(2)
    expect(entries()).toHaveLength(3)
    expect(screen.getByText('Access denied')).toHaveClass('text-medkit-critical')
    expect(auditLogTableTimelineVariants({ variant })).toContain('flex')
  })
})
