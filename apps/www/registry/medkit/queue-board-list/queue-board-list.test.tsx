import { render, screen, within } from '@testing-library/react'
import type { QueueTicket } from '@/lib/medkit'
import { QueueBoardList, queueBoardListVariants } from './queue-board-list'

const variants = ['default', 'plain', 'outline'] as const

// Fictional queue; tickets carry numbers only.
const tickets: QueueTicket[] = [
  { id: '1', number: 'A-041', status: 'done', station: 'Counter 1' },
  { id: '2', number: 'A-044', status: 'waiting', issuedAt: '2026-12-14T09:04:00Z' },
  { id: '3', number: 'A-043', status: 'waiting', issuedAt: '2026-12-14T09:03:00Z', lane: 'Senior' },
  {
    id: '4',
    number: 'A-042',
    status: 'called',
    station: 'Counter 1',
    calledAt: '2026-12-14T09:10:00Z',
  },
  { id: '5', number: 'B-007', status: 'in-progress', station: 'Counter 2', lane: 'PWD' },
  { id: '6', number: 'A-040', status: 'skipped' },
]

const bodyRows = (table: HTMLElement) =>
  within(table)
    .getAllByRole('row')
    .slice(1)
    .map((row) => Array.from(row.querySelectorAll('th, td'), (cell) => cell.textContent))

describe('QueueBoardList', () => {
  it('is a region named by the title with the waiting count beside it', () => {
    render(<QueueBoardList tickets={tickets} />)
    const root = screen.getByRole('region', { name: 'Queue' })
    expect(root).toHaveAttribute('data-slot', 'queue-board-list')
    expect(within(root).getByRole('heading', { level: 2 })).toHaveTextContent('Queue')
    expect(within(root).getByText('2 waiting')).toBeInTheDocument()
  })

  it('shows a station table with ticket, status and lane in words, in a polite live region', () => {
    render(<QueueBoardList tickets={tickets} />)
    const serving = screen.getByRole('region', { name: 'Now serving' })
    expect(serving).toHaveAttribute('aria-live', 'polite')
    expect(serving).toHaveAttribute('aria-atomic', 'true')
    const table = within(serving).getByRole('table', { name: 'Now serving' })
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((th) => th.textContent),
    ).toEqual(['Station', 'Ticket', 'Status', 'Lane'])
    expect(bodyRows(table)).toEqual([
      ['Counter 1', 'A-042', 'Now serving', '—No lane'],
      ['Counter 2', 'B-007', 'In progress', 'PWD'],
    ])
    expect(within(table).getByRole('rowheader', { name: 'Counter 2' })).toBeInTheDocument()
  })

  it('lists the waiting tickets in issue order with their position and lane', () => {
    render(<QueueBoardList tickets={tickets} />)
    const waiting = screen.getByRole('region', { name: 'Waiting' })
    expect(waiting).not.toHaveAttribute('aria-live')
    expect(bodyRows(within(waiting).getByRole('table', { name: 'Waiting' }))).toEqual([
      ['1', 'A-043', 'Senior'],
      ['2', 'A-044', '—No lane'],
    ])
    expect(screen.queryByText('A-041')).toBeNull()
    expect(screen.queryByText('A-040')).toBeNull()
  })

  it('keeps the given stations, says when one is idle, and still shows unlisted calls', () => {
    render(<QueueBoardList tickets={tickets} stations={['Counter 2', 'Counter 3']} />)
    const table = screen.getByRole('table', { name: 'Now serving' })
    expect(bodyRows(table)).toEqual([
      ['Counter 2', 'B-007', 'In progress', 'PWD'],
      ['Counter 3', '', 'No ticket is being called', ''],
      ['Counter 1', 'A-042', 'Now serving', '—No lane'],
    ])
  })

  it('lists finished tickets only on request', () => {
    const { rerender } = render(<QueueBoardList tickets={tickets} />)
    expect(screen.queryByRole('region', { name: 'Finished' })).toBeNull()
    rerender(<QueueBoardList tickets={tickets} showDone />)
    const finished = screen.getByRole('region', { name: 'Finished' })
    expect(bodyRows(within(finished).getByRole('table'))).toEqual([
      ['A-041', 'Done', 'Counter 1'],
      ['A-040', 'Skipped', ''],
    ])
  })

  it('announces a newly called ticket inside the same live region', () => {
    const { rerender } = render(<QueueBoardList tickets={tickets} />)
    const serving = screen.getByRole('region', { name: 'Now serving' })
    rerender(
      <QueueBoardList
        tickets={tickets.map((t) =>
          t.id === '3' ? { ...t, status: 'called', station: 'Counter 3' } : t,
        )}
      />,
    )
    expect(screen.getByRole('region', { name: 'Now serving' })).toBe(serving)
    expect(within(serving).getByRole('rowheader', { name: 'Counter 3' })).toBeInTheDocument()
    expect(screen.getByText('1 waiting')).toBeInTheDocument()
  })

  it('says when nobody is called or waiting', () => {
    render(<QueueBoardList tickets={[]} />)
    expect(screen.getByText('No ticket is being called')).toBeInTheDocument()
    expect(screen.getByText('Nobody is waiting')).toBeInTheDocument()
    expect(screen.getByText('0 waiting')).toBeInTheDocument()
    expect(screen.queryByRole('table')).toBeNull()
  })

  it('forwards props, merges className, takes a title and marks dense', () => {
    render(
      <QueueBoardList tickets={tickets} title="Pharmacy" dense className="h-80" data-testid="q" />,
    )
    const root = screen.getByTestId('q')
    expect(root).toHaveClass('h-80')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(screen.getByRole('region', { name: 'Pharmacy' })).toBe(root)
  })

  it.each(variants)('variant %s keeps the same tables and words', (variant) => {
    render(<QueueBoardList tickets={tickets} variant={variant} />)
    const root = screen.getByRole('region', { name: 'Queue' })
    expect(root).toHaveAttribute('data-variant', variant)
    for (const cls of queueBoardListVariants({ variant }).split(' ').filter(Boolean))
      expect(root).toHaveClass(cls)
    expect(screen.getAllByRole('table')).toHaveLength(2)
    expect(screen.getByText('B-007')).toBeInTheDocument()
    expect(screen.getByText('In progress')).toBeInTheDocument()
  })
})
