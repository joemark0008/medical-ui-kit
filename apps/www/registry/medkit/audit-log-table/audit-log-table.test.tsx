import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, vi } from 'vitest'
import type { AuditEvent } from '@/lib/medkit'
import {
  AuditLogTable,
  auditLogTableVariants,
  filterAuditEvents,
  sortAuditEvents,
} from './audit-log-table'

// Radix Select needs these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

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

describe('AuditLogTable', () => {
  it('lists events newest first with the action in words and denied marked', () => {
    render(<AuditLogTable events={events} timeZone="UTC" caption="Access log" />)
    const table = screen.getByRole('table', { name: 'Access log' })
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(3)
    expect(
      within(rows[0])
        .getAllByRole('cell')
        .map((c) => c.textContent),
    ).toEqual([
      '14 Dec 2026, 09:30',
      'Ana ReyesRegistrar',
      'Updated',
      'Patient MRN-00042',
      'Phone number changed',
      '—',
    ])
    expect(within(rows[1]).getByText('Viewed')).toBeInTheDocument()
    expect(within(rows[1]).getByText('10.0.0.12')).toBeInTheDocument()
    expect(rows[2]).toHaveAttribute('data-action', 'denied')
    expect(within(rows[2]).getByText('Access denied')).toHaveClass('text-medkit-critical')
    expect(within(table).getByRole('columnheader', { name: /When/ })).toHaveAttribute(
      'aria-sort',
      'descending',
    )
    expect(screen.getByText('3 events')).toBeInTheDocument()
  })

  it('sorts by time and by person through the headers', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AuditLogTable events={events} timeZone="UTC" />)
    const firstWho = () => within(screen.getAllByRole('row')[1]).getAllByRole('cell')[1].textContent
    await user.click(screen.getByRole('button', { name: 'When' }))
    expect(screen.getByRole('columnheader', { name: /When/ })).toHaveAttribute(
      'aria-sort',
      'ascending',
    )
    expect(firstWho()).toBe('Ben Cruz')
    await user.click(screen.getByRole('button', { name: 'Who' }))
    expect(screen.getByRole('columnheader', { name: /Who/ })).toHaveAttribute(
      'aria-sort',
      'ascending',
    )
    expect(screen.getByRole('columnheader', { name: /When/ })).toHaveAttribute('aria-sort', 'none')
    expect(firstWho()).toBe('Ana ReyesRegistrar')
    await user.click(screen.getByRole('button', { name: 'Who' }))
    expect(firstWho()).toBe('Dr. Liwayway MagsaysayPhysician')
  })

  it('filters by action and by text, and says when nothing matches', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AuditLogTable events={events} timeZone="UTC" />)
    await user.click(screen.getByRole('combobox', { name: 'Action' }))
    const listbox = await screen.findByRole('listbox')
    expect(
      within(listbox)
        .getAllByRole('option')
        .map((o) => o.textContent),
    ).toEqual(['All actions', 'Viewed', 'Updated', 'Access denied'])
    await user.click(within(listbox).getByRole('option', { name: 'Access denied' }))
    expect(screen.getAllByRole('row')).toHaveLength(2)
    expect(screen.getByText('1 of 3 events')).toBeInTheDocument()
    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'magsaysay')
    expect(screen.getByText('No events match')).toBeInTheDocument()
    await user.click(screen.getByRole('combobox', { name: 'Action' }))
    await user.click(await screen.findByRole('option', { name: 'All actions' }))
    expect(screen.getAllByRole('row')).toHaveLength(2)
    expect(screen.getByText('Viewed')).toBeInTheDocument()
  })

  it('selects rows by click and keyboard when onSelect is given', async () => {
    const user = userEvent.setup({ delay: null })
    const onSelect = vi.fn()
    render(<AuditLogTable events={events} onSelect={onSelect} selectedId="e2" hideToolbar />)
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
    const rows = screen.getAllByRole('row').slice(1)
    expect(rows[0]).toHaveAttribute('aria-selected', 'true')
    await user.click(rows[1])
    expect(onSelect).toHaveBeenLastCalledWith(events[0])
    rows[2].focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(events[2])
  })

  it('exposes variants and density and exports the helpers', () => {
    render(<AuditLogTable events={events} variant="striped" dense />)
    const section = screen.getByRole('region', { name: 'Audit log' })
    expect(section).toHaveAttribute('data-variant', 'striped')
    expect(section).toHaveAttribute('data-dense', 'true')
    expect(auditLogTableVariants({ variant: 'plain' })).not.toContain('border')
    expect(sortAuditEvents(events, { key: 'at', direction: 'asc' }).map((e) => e.id)).toEqual([
      'e3',
      'e1',
      'e2',
    ])
    expect(filterAuditEvents(events, { query: 'lab' }).map((e) => e.id)).toEqual(['e3'])
    expect(filterAuditEvents(events, { action: 'view', query: 'reyes' })).toEqual([])
  })
})
