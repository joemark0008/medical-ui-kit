import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Task } from '@/lib/medkit'
import { TaskListBoard, taskListBoardVariants } from './task-list-board'

const variants = ['default', 'plain', 'outline'] as const
const now = new Date('2026-12-12T12:00:00Z')
const santos = { name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' }

// Fictional worklist.
const tasks: Task[] = [
  {
    id: 't1',
    title: 'Observations',
    kind: 'vitals',
    patient: santos,
    bed: 'A1',
    due: '2026-12-12T13:30:00Z',
    assignee: 'RN Reyes',
  },
  {
    id: 't2',
    title: 'Blood cultures',
    kind: 'lab',
    patient: santos,
    bed: 'A1',
    due: '2026-12-12T11:15:00Z',
    priority: 'urgent',
    note: 'Before antibiotics',
  },
  {
    id: 't3',
    title: 'Handover note',
    kind: 'communication',
    status: 'done',
    completedBy: 'RN Reyes',
  },
  { id: 't4', title: 'Wound dressing', kind: 'procedure', patient: santos, bed: 'A1' },
  {
    id: 't5',
    title: 'Insulin',
    kind: 'medication',
    patient: santos,
    bed: 'A1',
    due: '2026-12-12T12:30:00Z',
    priority: 'stat',
  },
  { id: 't6', title: 'Old order', status: 'cancelled', due: '2026-12-11T09:00:00Z' },
]

const column = (name: string) => screen.getByRole('region', { name })
const cardTitles = (name: string) =>
  within(column(name))
    .queryAllByRole('listitem')
    .map((li) => li.textContent)

describe('TaskListBoard', () => {
  it('is a region named by the title with one column per group, in order', () => {
    render(<TaskListBoard tasks={tasks} now={now} timeZone="UTC" />)
    const board = screen.getByRole('region', { name: 'Tasks' })
    expect(board).toHaveAttribute('data-slot', 'task-list-board')
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Overdue',
      'Due now',
      'Later',
      'Done',
      'Cancelled',
    ])
    expect(cardTitles('Overdue')).toEqual([expect.stringContaining('Blood cultures')])
    expect(cardTitles('Due now')).toEqual([expect.stringContaining('Insulin')])
    expect(cardTitles('Later')).toEqual([
      expect.stringContaining('Observations'),
      expect.stringContaining('Wound dressing'),
    ])
    expect(within(column('Later')).getByText('2')).toHaveTextContent('2 tasks')
  })

  it('shows priority, due and overdue as words, plus kind, patient, bed, assignee and note', () => {
    render(<TaskListBoard tasks={tasks} now={now} timeZone="UTC" />)
    const cultures = screen.getByText('Blood cultures').closest('li')!
    expect(within(cultures).getByText('Urgent')).toHaveClass('text-medkit-abnormal')
    expect(within(cultures).getByText('Overdue · due 11:15')).toHaveClass('text-medkit-abnormal')
    expect(within(cultures).getByText('Lab · Maria Clara Santos · A1')).toBeInTheDocument()
    expect(within(cultures).getByText('Before antibiotics')).toBeInTheDocument()
    const insulin = screen.getByText('Insulin').closest('li')!
    expect(within(insulin).getByText('STAT')).toHaveClass('text-medkit-critical')
    expect(within(insulin).getByText('Due 12:30')).toBeInTheDocument()
    expect(within(column('Later')).getByText('RN Reyes')).toBeInTheDocument()
    expect(within(column('Done')).getByText('Done by RN Reyes')).toBeInTheDocument()
    expect(
      within(column('Cancelled')).getByText('Cancelled', { selector: 'li span' }),
    ).toBeVisible()
  })

  it('summarises the pending counts in the header', () => {
    render(<TaskListBoard tasks={tasks} now={now} timeZone="UTC" title="Ward 3" />)
    expect(screen.getByText('1 overdue · 1 due now · 2 later')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Ward 3' })).toBeInTheDocument()
  })

  it('keeps the pending columns with a word when empty and drops empty done/cancelled', () => {
    render(<TaskListBoard tasks={[tasks[0]]} now={now} timeZone="UTC" />)
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Overdue',
      'Due now',
      'Later',
    ])
    expect(within(column('Overdue')).getByText('Nothing overdue')).toBeInTheDocument()
    expect(within(column('Due now')).getByText('Nothing due now')).toBeInTheDocument()
  })

  it('reports toggles from the checkbox and keeps cancelled ones disabled', async () => {
    const onToggle = vi.fn()
    render(<TaskListBoard tasks={tasks} now={now} timeZone="UTC" onToggle={onToggle} />)
    await userEvent.click(screen.getByRole('checkbox', { name: 'Mark Insulin done' }))
    expect(onToggle).toHaveBeenCalledWith(tasks[4], true)
    await userEvent.click(screen.getByRole('checkbox', { name: 'Mark Handover note not done' }))
    expect(onToggle).toHaveBeenLastCalledWith(tasks[2], false)
    expect(screen.getByRole('checkbox', { name: 'Mark Old order done' })).toBeDisabled()
  })

  it('opens a task from its title with the keyboard', async () => {
    const onSelect = vi.fn()
    render(<TaskListBoard tasks={tasks} now={now} timeZone="UTC" onSelect={onSelect} />)
    screen.getByRole('button', { name: 'Observations' }).focus()
    await userEvent.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledWith(tasks[0])
  })

  it('caps each column behind its own "Show N more" control', async () => {
    render(<TaskListBoard tasks={tasks} now={now} timeZone="UTC" max={1} />)
    expect(cardTitles('Later')).toHaveLength(1)
    const more = within(column('Later')).getByRole('button', { name: 'Show 1 more' })
    expect(more).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(more)
    expect(cardTitles('Later')).toHaveLength(2)
    expect(within(column('Later')).getByRole('button', { name: 'Show less' })).toBeVisible()
    expect(within(column('Overdue')).queryByRole('button')).toBeNull()
  })

  it('puts every task in one column with groupBy="none"', () => {
    render(<TaskListBoard tasks={tasks} now={now} timeZone="UTC" groupBy="none" />)
    expect(cardTitles('All tasks')).toHaveLength(tasks.length)
  })

  it('says "No tasks" when empty and shows placeholders while loading', () => {
    const { rerender, container } = render(<TaskListBoard tasks={[]} />)
    expect(screen.getByText('No tasks')).toBeInTheDocument()
    rerender(<TaskListBoard tasks={[]} loading loadingRows={2} />)
    expect(screen.getByRole('region', { name: 'Tasks' })).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelectorAll('[data-slot="task-board-skeleton"]')).toHaveLength(3)
    expect(screen.queryByText('No tasks')).toBeNull()
  })

  it('forwards props, merges className and marks dense', () => {
    render(<TaskListBoard tasks={tasks} now={now} dense className="h-96" data-testid="board" />)
    const board = screen.getByTestId('board')
    expect(board).toHaveClass('h-96')
    expect(board).toHaveAttribute('data-dense', 'true')
    expect(screen.queryByText('Before antibiotics')).toBeNull()
  })

  it.each(variants)('variant %s keeps the same columns and words', (variant) => {
    render(<TaskListBoard tasks={tasks} now={now} timeZone="UTC" variant={variant} />)
    const board = screen.getByRole('region', { name: 'Tasks' })
    expect(board).toHaveAttribute('data-variant', variant)
    for (const cls of taskListBoardVariants({ variant }).split(' ').filter(Boolean))
      expect(board).toHaveClass(cls)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(5)
    expect(screen.getByText('Overdue · due 11:15')).toBeInTheDocument()
    expect(screen.getByText('STAT')).toBeInTheDocument()
  })
})
