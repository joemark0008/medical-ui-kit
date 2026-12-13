import { render, screen, within } from '@testing-library/react'
import type { QueueTicket } from '@/lib/medkit'
import { QueueBoard, queueBoardVariants } from './queue-board'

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

describe('QueueBoard', () => {
  it('shows now serving per station in a live region, then the waiting list with a count', () => {
    render(<QueueBoard tickets={tickets} />)
    const board = screen.getByRole('region', { name: 'Queue' })
    expect(board).toHaveAttribute('data-slot', 'queue-board')
    const serving = within(board).getByRole('region', { name: 'Now serving' })
    expect(serving).toHaveAttribute('aria-live', 'polite')
    const panels = within(serving).getAllByRole('listitem')
    expect(panels.map((p) => p.textContent)).toEqual([
      'Counter 1A-042Now serving',
      'Counter 2B-007In progress · PWD',
    ])
    const waiting = within(board).getByRole('region', { name: /Waiting/ })
    expect(within(waiting).getByRole('heading', { level: 3 })).toHaveTextContent('2 waiting')
    expect(
      within(waiting)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(['A-043Senior', 'A-044'])
    expect(screen.queryByText('A-041')).not.toBeInTheDocument()
    expect(screen.queryByText('A-040')).not.toBeInTheDocument()
  })

  it('lists the given stations even without a called ticket, and done tickets on request', () => {
    render(<QueueBoard tickets={tickets} stations={['Counter 2', 'Counter 3']} showDone />)
    const serving = screen.getByRole('region', { name: 'Now serving' })
    const panels = within(serving).getAllByRole('listitem')
    expect(panels[0]).toHaveTextContent('Counter 2')
    expect(panels[0]).toHaveTextContent('B-007')
    expect(panels[1]).toHaveTextContent('Counter 3')
    expect(panels[1]).toHaveTextContent('No ticket is being called')
    // A called ticket at an unlisted station is still shown rather than hidden.
    expect(panels[2]).toHaveTextContent('Counter 1')
    expect(panels[2]).toHaveTextContent('A-042')
    const finished = screen.getByRole('region', { name: 'Finished' })
    expect(
      within(finished)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(['A-041 (Done)', 'A-040 (Skipped)'])
  })

  it('says when nobody is called or waiting', () => {
    render(<QueueBoard tickets={[]} />)
    expect(screen.getByText('No ticket is being called')).toBeInTheDocument()
    expect(screen.getByText('Nobody is waiting')).toBeInTheDocument()
    expect(screen.getByText('0 waiting')).toBeInTheDocument()
  })

  it('exposes variants and density on the root', () => {
    const { rerender } = render(<QueueBoard tickets={tickets} variant="outline" dense />)
    const board = screen.getByRole('region', { name: 'Queue' })
    expect(board).toHaveAttribute('data-variant', 'outline')
    expect(board).toHaveAttribute('data-dense', 'true')
    rerender(<QueueBoard tickets={tickets} variant="plain" title="Pharmacy" />)
    expect(screen.getByRole('region', { name: 'Pharmacy' })).toHaveAttribute(
      'data-variant',
      'plain',
    )
    expect(queueBoardVariants({ variant: 'default' })).toContain('bg-card')
    expect(queueBoardVariants({ variant: 'plain' })).not.toContain('border')
  })
})
