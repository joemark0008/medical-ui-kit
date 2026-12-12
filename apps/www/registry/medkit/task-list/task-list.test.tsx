import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Task } from '@/lib/medkit'
import { TaskItem, TaskList, formatDue, summarizeTasksLine, taskListVariants } from './task-list'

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

describe('TaskList', () => {
  it('is a region named by the title with the tasks grouped by bucket in order', () => {
    render(<TaskList tasks={tasks} now={now} timeZone="UTC" />)
    const region = screen.getByRole('region', { name: 'Tasks' })
    expect(region).toHaveAttribute('data-slot', 'task-list')
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Overdue',
      'Due now',
      'Later',
      'Done',
      'Cancelled',
    ])
    expect(
      within(screen.getByRole('list', { name: 'Overdue' })).getByRole('listitem'),
    ).toHaveTextContent('Blood cultures')
    expect(
      within(screen.getByRole('list', { name: 'Due now' })).getByRole('listitem'),
    ).toHaveTextContent('Insulin')
    expect(
      within(screen.getByRole('list', { name: 'Later' }))
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual([expect.stringContaining('Observations'), expect.stringContaining('Wound dressing')])
  })

  it('shows priority, due and overdue as words, plus kind, patient, bed, assignee and note', () => {
    render(<TaskList tasks={tasks} now={now} timeZone="UTC" />)
    const cultures = screen.getByText('Blood cultures').closest('li')!
    expect(within(cultures).getByText('Urgent')).toHaveClass('text-medkit-abnormal')
    expect(within(cultures).getByText('Overdue · due 11:15')).toHaveClass('text-medkit-abnormal')
    expect(cultures).toHaveTextContent('Lab')
    expect(cultures).toHaveTextContent('Maria Clara Santos · A1')
    expect(cultures).toHaveTextContent('Before antibiotics')
    expect(cultures).toHaveAttribute('data-bucket', 'overdue')
    expect(cultures).toHaveAttribute('data-priority', 'urgent')
    const insulin = screen.getByText('Insulin').closest('li')!
    expect(within(insulin).getByText('STAT')).toHaveClass('text-medkit-critical')
    expect(within(insulin).getByText('Due 12:30')).toBeInTheDocument()
    const obs = screen.getByText('Observations').closest('li')!
    expect(obs).toHaveTextContent('RN Reyes')
    expect(within(obs).queryByText('Routine')).not.toBeInTheDocument()
    expect(screen.getByText('Handover note').closest('li')).toHaveTextContent('Done by RN Reyes')
    expect(screen.getByText('Old order').closest('li')).toHaveTextContent('Cancelled')
  })

  it('summarises pending counts in the header', () => {
    render(<TaskList tasks={tasks} now={now} timeZone="UTC" />)
    expect(screen.getByText('1 overdue · 1 due now · 2 later')).toBeInTheDocument()
    expect(summarizeTasksLine([{ title: 'x', status: 'done' }], now)).toBe('All 1 done')
    expect(summarizeTasksLine([], now)).toBe('')
  })

  it('formats due on another day with its date', () => {
    expect(formatDue('2026-12-13T09:00:00Z', now, 'UTC')).toBe('13 Dec 2026, 09:00')
    expect(formatDue('2026-12-12T09:00:00Z', now, 'UTC')).toBe('09:00')
    expect(formatDue(undefined, now)).toBe('')
  })

  it('offers a checkbox per task that reports the new done state', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(<TaskList tasks={tasks} now={now} timeZone="UTC" onToggle={onToggle} />)
    const box = screen.getByRole('checkbox', { name: 'Mark Insulin done' })
    expect(box).not.toBeChecked()
    await user.click(box)
    expect(onToggle).toHaveBeenLastCalledWith(tasks[4], true)
    const done = screen.getByRole('checkbox', { name: 'Mark Handover note not done' })
    expect(done).toBeChecked()
    await user.click(done)
    expect(onToggle).toHaveBeenLastCalledWith(tasks[2], false)
    expect(screen.getByRole('checkbox', { name: 'Mark Old order done' })).toBeDisabled()
  })

  it('makes titles buttons that report the task', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<TaskList tasks={tasks} now={now} timeZone="UTC" onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Wound dressing' }))
    expect(onSelect).toHaveBeenCalledWith(tasks[3])
    screen.getByRole('button', { name: 'Insulin' }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(tasks[4])
  })

  it('keeps title, patient and words in dense mode and drops notes and assignee', () => {
    render(<TaskList tasks={tasks} now={now} timeZone="UTC" dense />)
    expect(screen.getByRole('region', { name: 'Tasks' })).toHaveAttribute('data-dense', 'true')
    const cultures = screen.getByText('Blood cultures').closest('li')!
    expect(cultures).toHaveTextContent('Maria Clara Santos · A1')
    expect(cultures).toHaveTextContent('Urgent')
    expect(cultures).toHaveTextContent('Overdue · due 11:15')
    expect(cultures).not.toHaveTextContent('Before antibiotics')
    expect(screen.getByText('Observations').closest('li')).not.toHaveTextContent('RN Reyes')
  })

  it('renders the same groups and rows in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(
        <TaskList tasks={tasks} now={now} timeZone="UTC" variant={variant} />,
      )
      const region = screen.getByRole('region', { name: 'Tasks' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(5)
      expect(within(region).getAllByRole('listitem')).toHaveLength(6)
      unmount()
    }
  })

  it('caps the rows across groups with a Show more control', async () => {
    const user = userEvent.setup()
    render(<TaskList tasks={tasks} now={now} timeZone="UTC" max={2} />)
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      expect.stringContaining('Blood cultures'),
      expect.stringContaining('Insulin'),
    ])
    await user.click(screen.getByRole('button', { name: 'Show 4 more' }))
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('keeps the input order in one list when groupBy is none', () => {
    render(<TaskList tasks={tasks} now={now} timeZone="UTC" groupBy="none" />)
    expect(screen.queryByRole('heading', { level: 4 })).not.toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Tasks' })
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((li) => li.getAttribute('data-bucket')),
    ).toEqual(['later', 'overdue', 'done', 'later', 'due', 'cancelled'])
  })

  it('shows placeholder rows while loading and says so when there are no tasks', () => {
    const { rerender } = render(<TaskList tasks={tasks} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'Tasks' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="task-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Insulin')).not.toBeInTheDocument()
    rerender(<TaskList tasks={[]} />)
    expect(screen.getByText('No tasks')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <TaskList
        tasks={tasks}
        now={now}
        title="My tasks"
        actions={<button type="button">Add task</button>}
        className="mt-4"
        id="tasks"
      />,
    )
    const region = screen.getByRole('region', { name: 'My tasks' })
    expect(region).toHaveClass('mt-4')
    expect(region).toHaveAttribute('id', 'tasks')
    expect(screen.getByRole('button', { name: 'Add task' })).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(taskListVariants({ variant: 'plain' })).toContain('ring-0')
  })
})

describe('TaskItem', () => {
  it('renders a task with only a title as pending, later, routine', () => {
    render(
      <ul>
        <TaskItem task={{ title: 'Turn patient' }} now={now} />
      </ul>,
    )
    const row = screen.getByRole('listitem')
    expect(row).toHaveTextContent('Turn patient')
    expect(row).toHaveAttribute('data-bucket', 'later')
    expect(row).toHaveAttribute('data-priority', 'routine')
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
