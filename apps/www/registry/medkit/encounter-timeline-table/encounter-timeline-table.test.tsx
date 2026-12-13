import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Encounter } from '@/lib/medkit'
import {
  EncounterTimelineTable,
  encounterTableColumns,
  encounterTimelineTableVariants,
} from './encounter-timeline-table'

const variants = ['default', 'plain', 'striped'] as const
const timeZone = 'UTC'

// Fictional history across two UTC days plus an undated event.
const history: Encounter[] = [
  {
    id: 'e1',
    kind: 'visit',
    at: '2026-12-10T01:30:00Z',
    title: 'Outpatient visit · Cardiology',
    summary: 'Chest pain on exertion for two weeks.',
    location: 'Cardiology clinic, room 3',
    clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' },
    status: 'completed',
    tags: ['Follow-up due'],
  },
  {
    id: 'e2',
    kind: 'result',
    at: '2026-12-10T06:15:00Z',
    title: 'Troponin I',
    flagged: true,
    clinician: { name: 'Lab, Central' },
  },
  {
    id: 'e3',
    kind: 'admission',
    at: '2026-12-11T00:05:00Z',
    title: 'Admitted · Cardiac ward',
    location: 'Ward 4B, bed 12',
    status: 'in-progress',
  },
  {
    id: 'e4',
    kind: 'procedure',
    at: '2026-12-11T03:00:00Z',
    title: 'Coronary angiography',
    status: 'cancelled',
  },
  { id: 'e5', kind: 'note', at: 'not a date', title: 'Scanned paper note' },
]

const dayHeadings = () =>
  screen
    .getAllByRole('rowheader')
    .filter((h) => h.dataset.slot === 'encounter-day-heading')
    .map((h) => h.textContent)

const rowOf = (title: string) => screen.getByText(title).closest('tr')!

describe('EncounterTimelineTable', () => {
  it('is a region with a table named by the title and the five columns', () => {
    render(<EncounterTimelineTable encounters={history} timeZone={timeZone} />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(region).toHaveAttribute('data-slot', 'encounter-timeline-table')
    const table = within(region).getByRole('table', { name: 'History' })
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((h) => h.textContent),
    ).toEqual(encounterTableColumns)
  })

  it('groups events under a row header per day, newest first, undated last', () => {
    render(<EncounterTimelineTable encounters={history} timeZone={timeZone} />)
    expect(dayHeadings()).toEqual(['11 Dec 2026', '10 Dec 2026', 'Date unknown'])
    const rows = screen
      .getAllByRole('row')
      .filter((r) => r.dataset.slot === 'encounter-row')
      .map((r) => r.dataset.kind)
    expect(rows).toEqual(['procedure', 'admission', 'result', 'visit', 'note'])
  })

  it('lists oldest first with order="asc"', () => {
    render(<EncounterTimelineTable encounters={history} timeZone={timeZone} order="asc" />)
    expect(dayHeadings()).toEqual(['10 Dec 2026', '11 Dec 2026', 'Date unknown'])
    expect(screen.getByRole('region')).toHaveAttribute('data-order', 'asc')
  })

  it('shows one ruled row per event: time, kind word, title, clinician and location, status', () => {
    render(<EncounterTimelineTable encounters={history} timeZone={timeZone} />)
    const cells = within(rowOf('Outpatient visit · Cardiology')).getAllByRole('cell')
    expect(cells[0]).toHaveTextContent('01:30')
    expect(cells[0]!.querySelector('time')).toHaveAttribute('datetime', '2026-12-10T01:30:00.000Z')
    expect(cells[1]).toHaveTextContent('Visit')
    expect(within(cells[2]!).getByText('Chest pain on exertion for two weeks.')).toBeInTheDocument()
    expect(within(cells[2]!).getByText('Follow-up due')).toBeInTheDocument()
    expect(cells[3]).toHaveTextContent('Dr. A. Reyes, CardiologistCardiology clinic, room 3')
    expect(cells[4]).toHaveTextContent('Completed')
    expect(within(rowOf('Scanned paper note')).getAllByRole('cell')[0]).toHaveTextContent(
      'not a date',
    )
  })

  it('states the flag and the statuses in words', () => {
    render(<EncounterTimelineTable encounters={history} timeZone={timeZone} />)
    const troponin = rowOf('Troponin I')
    expect(troponin).toHaveAttribute('data-flagged', 'true')
    expect(within(troponin).getByText('Needs attention')).toBeInTheDocument()
    expect(within(rowOf('Admitted · Cardiac ward')).getByText('In progress')).toHaveClass(
      'text-medkit-normal',
    )
    expect(rowOf('Coronary angiography')).toHaveClass('text-muted-foreground')
    expect(within(rowOf('Scanned paper note')).getByText('No status')).toHaveClass('sr-only')
  })

  it('filters by kind and caps rows behind "Show N more"', async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <EncounterTimelineTable encounters={history} timeZone={timeZone} max={2} />,
    )
    expect(
      screen.getAllByRole('row').filter((r) => r.dataset.slot === 'encounter-row'),
    ).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Show 3 more' }))
    expect(
      screen.getAllByRole('row').filter((r) => r.dataset.slot === 'encounter-row'),
    ).toHaveLength(5)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    rerender(<EncounterTimelineTable encounters={history} timeZone={timeZone} filter={['visit']} />)
    expect(dayHeadings()).toEqual(['10 Dec 2026'])
    rerender(<EncounterTimelineTable encounters={history} timeZone={timeZone} filter={[]} />)
    expect(screen.getByText('No encounters match the filter')).toBeInTheDocument()
  })

  it('reports an event when its title is picked, by click or keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<EncounterTimelineTable encounters={history} timeZone={timeZone} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Troponin I' }))
    expect(onSelect).toHaveBeenCalledWith(history[1])
    screen.getByRole('button', { name: 'Coronary angiography' }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(history[3])
  })

  it('says when nothing is recorded and shows placeholders while loading', () => {
    const { rerender } = render(<EncounterTimelineTable encounters={[]} />)
    expect(screen.getByText('No encounters recorded')).toBeInTheDocument()
    rerender(<EncounterTimelineTable encounters={history} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="encounter-skeleton"]')).toHaveLength(2)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('drops summary and tags when dense and forwards props', () => {
    render(
      <EncounterTimelineTable
        encounters={history}
        timeZone={timeZone}
        dense
        className="mt-2"
        data-testid="table"
      />,
    )
    const root = screen.getByTestId('table')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('mt-2')
    expect(screen.queryByText('Chest pain on exertion for two weeks.')).not.toBeInTheDocument()
    expect(screen.getByText('Outpatient visit · Cardiology')).toHaveAttribute(
      'title',
      'Chest pain on exertion for two weeks.',
    )
  })

  it.each(variants)('the %s look shows the same table', (variant) => {
    render(<EncounterTimelineTable encounters={history} timeZone={timeZone} variant={variant} />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(region).toHaveAttribute('data-variant', variant)
    expect(dayHeadings()).toHaveLength(3)
    expect(screen.getByText('Needs attention')).toBeInTheDocument()
    expect(screen.getAllByRole('columnheader')).toHaveLength(5)
    expect(encounterTimelineTableVariants({ variant })).toContain('gap-3')
  })
})
