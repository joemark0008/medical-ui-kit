import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { encounterKindLabel, encounterKinds, type Encounter } from '@/lib/medkit'
import {
  EncounterItem,
  EncounterTimeline,
  encounterClinician,
  encounterKindIcon,
  encounterTimelineVariants,
  flaggedLabel,
  noMatchMessage,
} from './encounter-timeline'

const variants = ['default', 'plain'] as const

// Fictional history across three UTC days.
const history: Encounter[] = [
  {
    id: 'e1',
    kind: 'visit',
    at: '2026-12-10T01:30:00Z',
    title: 'Outpatient visit · Cardiology',
    summary: 'Chest pain on exertion for two weeks. ECG unremarkable; echo and troponin ordered.',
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
    summary: 'Resulted; reviewed by cardiology.',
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
    summary: 'Cancelled: patient declined; to be rebooked.',
  },
  {
    id: 'e5',
    kind: 'medication',
    at: '2026-12-11T03:00:00Z',
    title: 'Aspirin started',
    status: 'completed',
  },
  {
    id: 'e6',
    kind: 'note',
    at: '2026-12-11T09:40:00Z',
    title: 'Ward round note',
    tags: ['Teaching', 'Consent'],
  },
  {
    id: 'e7',
    kind: 'referral',
    at: '2026-12-12T08:00:00Z',
    title: 'Referred · Cardiac rehabilitation',
    status: 'planned',
  },
  {
    id: 'e8',
    kind: 'imaging',
    at: '2026-12-12T10:30:00Z',
    title: 'Chest X-ray',
  },
]

const ids = (region: HTMLElement) =>
  within(region)
    .getAllByRole('listitem')
    .filter((li) => li.getAttribute('data-slot') === 'encounter-item')
    .map((li) => li.getAttribute('data-kind'))

describe('EncounterTimeline', () => {
  it('is a region named by the title holding a list of days, each with a heading and a list of events', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(region).toHaveAttribute('data-slot', 'encounter-timeline')
    expect(region).toHaveAttribute('data-order', 'desc')
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      '12 Dec 2026',
      '11 Dec 2026',
      '10 Dec 2026',
    ])
    const days = within(region)
      .getAllByRole('listitem')
      .filter((li) => li.getAttribute('data-slot') === 'encounter-day')
    expect(days.map((d) => d.getAttribute('data-day'))).toEqual([
      '2026-12-12',
      '2026-12-11',
      '2026-12-10',
    ])
    expect(
      within(screen.getByRole('list', { name: '11 Dec 2026' }))
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual([
      expect.stringContaining('Ward round note'),
      expect.stringContaining('Coronary angiography'),
      expect.stringContaining('Aspirin started'),
      expect.stringContaining('Admitted · Cardiac ward'),
    ])
  })

  it('shows the time, the kind word, the title, the summary, the location and the clinician', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" />)
    const visit = screen.getByText('Outpatient visit · Cardiology').closest('li')!
    expect(visit).toHaveAttribute('data-kind', 'visit')
    expect(within(visit).getByText('01:30')).toHaveAttribute('dateTime', '2026-12-10T01:30:00.000Z')
    expect(within(visit).getByText('Visit')).toBeInTheDocument()
    expect(within(visit).getByText(/Chest pain on exertion/)).toHaveClass('line-clamp-2')
    expect(within(visit).getByText(/Chest pain on exertion/)).toHaveAttribute(
      'title',
      expect.stringContaining('troponin ordered'),
    )
    expect(visit).toHaveTextContent('Cardiology clinic, room 3')
    expect(visit).toHaveTextContent('Dr. A. Reyes, Cardiologist')
    const result = screen.getByText('Troponin I').closest('li')!
    expect(result).toHaveTextContent('Lab, Central')
    expect(result).not.toHaveTextContent('Lab, Central,')
    const xray = screen.getByText('Chest X-ray').closest('li')!
    expect(xray).toHaveTextContent('10:30Chest X-rayImaging')
  })

  it('has an icon and a word for every kind', () => {
    const all: Encounter[] = encounterKinds.map((kind, i) => ({
      id: kind,
      kind,
      at: `2026-12-12T0${i}:00:00Z`,
      title: `${kind} event`,
    }))
    render(<EncounterTimeline encounters={all} timeZone="UTC" />)
    for (const kind of encounterKinds) {
      const row = screen.getByText(`${kind} event`).closest('li')!
      expect(within(row).getByText(encounterKindLabel[kind])).toBeInTheDocument()
      expect(row.querySelector('[data-slot="encounter-marker"] svg')).not.toBeNull()
      expect(encounterKindIcon[kind]).toBeDefined()
    }
  })

  it('reverses the days and the events within a day when ascending', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" order="asc" />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(region).toHaveAttribute('data-order', 'asc')
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      '10 Dec 2026',
      '11 Dec 2026',
      '12 Dec 2026',
    ])
    expect(ids(region)).toEqual([
      'visit',
      'result',
      'admission',
      'procedure',
      'medication',
      'note',
      'referral',
      'imaging',
    ])
  })

  it('groups and shows times in the display zone', () => {
    render(<EncounterTimeline encounters={history} timeZone="Asia/Manila" />)
    // 00:05Z on the 11th is 08:05 on the 11th in Manila; 01:30Z on the 10th is 09:30 the same day.
    const admitted = screen.getByText('Admitted · Cardiac ward').closest('li')!
    expect(within(admitted).getByText('08:05')).toBeInTheDocument()
    const day = screen.getByRole('list', { name: '11 Dec 2026' })
    expect(within(day).getByText('Admitted · Cardiac ward')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(3)
  })

  it('puts an event with a malformed time in a last Date unknown group showing the raw value', () => {
    render(
      <EncounterTimeline
        encounters={[...history, { id: 'bad', kind: 'other', at: 'last winter', title: 'Flu' }]}
        timeZone="UTC"
      />,
    )
    const headings = screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)
    expect(headings[headings.length - 1]).toBe('Date unknown')
    const row = screen.getByText('Flu').closest('li')!
    expect(within(row).getByText('last winter')).toBeInTheDocument()
    expect(row.querySelector('time')).toBeNull()
  })

  it('says the status in words with its tone and mutes a cancelled row', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" />)
    const admitted = screen.getByText('Admitted · Cardiac ward').closest('li')!
    expect(admitted).toHaveAttribute('data-status', 'in-progress')
    expect(within(admitted).getByText('In progress')).toHaveClass('text-medkit-normal')
    const angio = screen.getByText('Coronary angiography').closest('li')!
    expect(angio).toHaveAttribute('data-status', 'cancelled')
    expect(within(angio).getByText('Cancelled')).toHaveAttribute('data-tone', 'muted')
    expect(angio.querySelector('[data-slot="encounter-item"] > *')).toHaveClass(
      'text-muted-foreground',
    )
    expect(angio.innerHTML).not.toContain('line-through')
    expect(
      within(screen.getByText('Referred · Cardiac rehabilitation').closest('li')!).getByText(
        'Planned',
      ),
    ).toBeInTheDocument()
    const xray = screen.getByText('Chest X-ray').closest('li')!
    expect(xray).toHaveAttribute('data-status', 'none')
    expect(xray.querySelector('[data-slot="encounter-status"]')).toBeNull()
  })

  it('shows Needs attention only when the record is flagged', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" />)
    const result = screen.getByText('Troponin I').closest('li')!
    expect(result).toHaveAttribute('data-flagged', 'true')
    expect(within(result).getByText(flaggedLabel)).toHaveClass('text-medkit-abnormal')
    expect(screen.getAllByText(flaggedLabel)).toHaveLength(1)
    expect(screen.getByText('Coronary angiography').closest('li')).not.toHaveAttribute(
      'data-flagged',
    )
  })

  it('shows tags as badges in order', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" />)
    const note = screen.getByText('Ward round note').closest('li')!
    expect(
      Array.from(note.querySelectorAll('[data-slot="encounter-tag"]')).map((b) => b.textContent),
    ).toEqual(['Teaching', 'Consent'])
    expect(
      screen.getByText('Chest X-ray').closest('li')!.querySelector('[data-slot="encounter-tag"]'),
    ).toBeNull()
  })

  it('makes rows buttons that report the encounter by click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<EncounterTimeline encounters={history} timeZone="UTC" onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /Chest X-ray/ }))
    expect(onSelect).toHaveBeenLastCalledWith(history[7])
    screen.getByRole('button', { name: /Troponin I/ }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(history[1])
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    expect(screen.getByRole('button', { name: /Troponin I/ })).toHaveClass(
      'focus-visible:ring-[3px]',
    )
  })

  it('has no buttons without onSelect', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('keeps only the filtered kinds and drops days without a match', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" filter={['result', 'note']} />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(ids(region)).toEqual(['note', 'result'])
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      '11 Dec 2026',
      '10 Dec 2026',
    ])
  })

  it('says no encounters match when the filter is empty', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" filter={[]} />)
    expect(screen.getByText(noMatchMessage)).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('caps the events across days with a Show more control counting events', async () => {
    const user = userEvent.setup()
    render(<EncounterTimeline encounters={history} timeZone="UTC" max={3} />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(ids(region)).toEqual(['imaging', 'referral', 'note'])
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(2)
    const more = screen.getByRole('button', { name: 'Show 5 more' })
    expect(more).toHaveAttribute('aria-expanded', 'false')
    await user.click(more)
    expect(ids(region)).toHaveLength(8)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('shows no control when max covers every event', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" max={8} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('renders the same days and rows in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(
        <EncounterTimeline encounters={history} timeZone="UTC" variant={variant} />,
      )
      const region = screen.getByRole('region', { name: 'History' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(3)
      expect(ids(region)).toHaveLength(8)
      expect(within(region).getByText(flaggedLabel)).toBeInTheDocument()
      expect(within(region).getByText('Cancelled')).toBeInTheDocument()
      unmount()
    }
  })

  it('reduces each row to one line when dense but keeps time, kind word, title, flag and status', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" dense />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(region).toHaveAttribute('data-dense', 'true')
    const visit = screen.getByText('Outpatient visit · Cardiology').closest('li')!
    expect(within(visit).getByText('01:30')).toBeInTheDocument()
    expect(within(visit).getByText('Visit')).toHaveClass('sr-only')
    expect(visit).not.toHaveTextContent('Chest pain')
    expect(visit).not.toHaveTextContent('room 3')
    expect(visit).not.toHaveTextContent('Reyes')
    expect(visit).not.toHaveTextContent('Follow-up due')
    expect(visit).toHaveTextContent('Completed')
    expect(
      within(screen.getByText('Troponin I').closest('li')!).getByText(flaggedLabel),
    ).toBeVisible()
  })

  it('shows placeholder rows while loading and no event text', () => {
    render(<EncounterTimeline encounters={history} timeZone="UTC" loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'History' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="encounter-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Chest X-ray')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('reads the empty message without events', () => {
    const { unmount } = render(<EncounterTimeline encounters={[]} timeZone="UTC" />)
    expect(screen.getByText('No encounters recorded')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    unmount()
    render(<EncounterTimeline encounters={[]} timeZone="UTC" emptyMessage="Nothing yet" />)
    expect(screen.getByText('Nothing yet')).toBeInTheDocument()
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <EncounterTimeline
        encounters={history}
        timeZone="UTC"
        title="Encounters"
        actions={<button type="button">Add note</button>}
        className="mt-4"
        id="timeline"
      />,
    )
    const region = screen.getByRole('region', { name: 'Encounters' })
    expect(region).toHaveClass('mt-4')
    expect(region).toHaveAttribute('id', 'timeline')
    expect(screen.getByRole('button', { name: 'Add note' })).toBeInTheDocument()
  })

  it('exports the variant classes and the text helper', () => {
    expect(encounterTimelineVariants({ variant: 'plain' })).toContain('ring-0')
    expect(encounterTimelineVariants({ dense: true })).toContain('gap-1')
    expect(encounterClinician({ clinician: { name: 'Dr Reyes', role: 'Cardiologist' } })).toBe(
      'Dr Reyes, Cardiologist',
    )
    expect(encounterClinician({ clinician: { name: 'Dr Reyes' } })).toBe('Dr Reyes')
    expect(encounterClinician({})).toBeNull()
  })
})

describe('EncounterItem', () => {
  it('renders a row with only a kind, a time and a title', () => {
    render(
      <ol>
        <EncounterItem
          encounter={{ kind: 'note', at: '2026-12-12T08:00:00Z', title: 'Nursing note' }}
          timeZone="UTC"
        />
      </ol>,
    )
    const row = screen.getByRole('listitem')
    expect(row).toHaveTextContent('08:00')
    expect(row).toHaveTextContent('Nursing note')
    expect(row).toHaveTextContent('Note')
    expect(row).toHaveAttribute('data-kind', 'note')
    expect(row).toHaveAttribute('data-status', 'none')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
