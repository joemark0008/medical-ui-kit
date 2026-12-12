import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Immunization } from '@/lib/medkit'
import {
  ImmunizationItem,
  ImmunizationList,
  immunizationDateText,
  immunizationDetails,
  immunizationDoseCount,
  immunizationDoseLabel,
  immunizationListVariants,
  immunizationStatusIcon,
  immunizationStatusTone,
  immunizationSummaryText,
  noneMessage,
  unknownMessage,
} from './immunization-list'

const variants = ['default', 'plain', 'striped'] as const
const now = '2026-12-12'

// Fictional record: six vaccines, every status, a series in progress, a refused dose.
const record: Immunization[] = [
  {
    id: 'i1',
    vaccine: 'Hepatitis B',
    date: '2023-12-01',
    series: { dose: 1, of: 3 },
    site: 'Left deltoid',
    route: 'IM',
    lot: 'HB-2311A',
    manufacturer: 'Fictional Biologics',
    administeredBy: 'L. Villanueva',
  },
  { id: 'i2', vaccine: 'Hepatitis B', date: '2024-01-05', series: { dose: 2, of: 3 } },
  { id: 'i3', vaccine: 'Hepatitis B', date: '2024-06-20', series: { dose: 3, of: 3 } },
  { id: 'i4', vaccine: 'MMR', date: '2023-05-10', series: { dose: 1, of: 2 } },
  {
    id: 'i5',
    vaccine: 'MMR',
    status: 'overdue',
    dueDate: '2024-05-10',
    series: { dose: 2, of: 2 },
  },
  { id: 'i6', vaccine: 'Influenza', date: '2025-10-01', doseLabel: '2025–26 season' },
  {
    id: 'i7',
    vaccine: 'Influenza',
    date: '2026-10-05',
    status: 'refused',
    doseLabel: '2026–27 season',
    note: 'Patient declined; leaflet given',
  },
  { id: 'i8', vaccine: 'Tdap', date: '2016-03-14' },
  { id: 'i9', vaccine: 'Tdap', status: 'due', dueDate: '2027-01-15', doseLabel: 'Booster' },
  {
    id: 'i10',
    vaccine: 'HPV',
    status: 'contraindicated',
    date: '2026-11-02',
    note: 'Allergy to a component',
  },
  { id: 'i11', vaccine: 'Varicella', status: 'not-given', note: 'History of chickenpox' },
]

const row = (text: string | RegExp) => screen.getByText(text).closest('li')!

describe('ImmunizationList', () => {
  it('is a region named by the title with one list per vaccine, in order, with dose counts', () => {
    render(<ImmunizationList immunizations={record} now={now} />)
    const region = screen.getByRole('region', { name: 'Immunizations' })
    expect(region).toHaveAttribute('data-slot', 'immunization-list')
    expect(region).toHaveAttribute('data-status', 'known')
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Hepatitis B3 of 3',
      'MMR1 of 2',
      'Influenza1 dose',
      'Tdap1 dose',
      'HPVNone given',
      'VaricellaNone given',
    ])
    expect(within(region).getAllByRole('list')).toHaveLength(6)
    expect(within(region).getAllByRole('listitem')).toHaveLength(11)
  })

  it('lists the doses of a vaccine oldest first with pending doses last', () => {
    render(<ImmunizationList immunizations={record} now={now} />)
    const hepB = within(screen.getByRole('list', { name: 'Hepatitis B' })).getAllByRole('listitem')
    expect(hepB.map((li) => li.textContent)).toEqual([
      expect.stringContaining('Dose 1 of 3'),
      expect.stringContaining('Dose 2 of 3'),
      expect.stringContaining('Dose 3 of 3'),
    ])
    const tdap = within(screen.getByRole('list', { name: 'Tdap' })).getAllByRole('listitem')
    expect(tdap.map((li) => li.getAttribute('data-status'))).toEqual(['given', 'due'])
    expect(tdap[0]).toHaveTextContent('14 Mar 2016')
    expect(tdap[1]).toHaveTextContent('Booster')
  })

  it('shows the dose label, date, time since, site, route, lot, manufacturer, who gave it and the note', () => {
    render(<ImmunizationList immunizations={record} now={now} />)
    const first = row('Dose 1 of 3')
    expect(first).toHaveTextContent('1 Dec 2023 · 3 y ago · Left deltoid · IM')
    expect(within(first).getByText('Lot HB-2311A')).toHaveClass('font-mono')
    expect(first).toHaveTextContent('Lot HB-2311A · Fictional Biologics · by L. Villanueva')
    expect(row('2025–26 season')).toHaveTextContent('1 Oct 2025')
    expect(row('Patient declined; leaflet given')).toHaveTextContent('2026–27 season')
    // Without a series or a label the date leads the row and is not repeated.
    const tdap = within(screen.getByRole('list', { name: 'Tdap' })).getAllByRole('listitem')[0]!
    expect(tdap.textContent?.match(/14 Mar 2016/g)).toHaveLength(1)
    expect(tdap).toHaveTextContent('10 y ago')
    expect(row('History of chickenpox')).not.toHaveTextContent('ago')
  })

  it('keeps one list led by the vaccine name, newest first, when groupBy is none', () => {
    render(<ImmunizationList immunizations={record} now={now} groupBy="none" />)
    expect(screen.queryByRole('heading', { level: 4 })).not.toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Immunizations' })
    const rows = within(list).getAllByRole('listitem')
    expect(rows.map((li) => li.getAttribute('data-status'))).toEqual([
      'contraindicated',
      'refused',
      'given',
      'given',
      'given',
      'given',
      'given',
      'given',
      'overdue',
      'due',
      'not-given',
    ])
    expect(rows.map((li) => li.textContent)).toEqual([
      expect.stringMatching(/^HPV/),
      expect.stringMatching(/^Influenza2026–27 season/),
      expect.stringMatching(/^Influenza2025–26 season/),
      expect.stringMatching(/^Hepatitis BDose 3 of 3/),
      expect.stringMatching(/^Hepatitis BDose 2 of 3/),
      expect.stringMatching(/^Hepatitis BDose 1 of 3/),
      expect.stringMatching(/^MMRDose 1 of 2/),
      expect.stringMatching(/^Tdap14 Mar 2016/),
      expect.stringMatching(/^MMRDose 2 of 2/),
      expect.stringMatching(/^TdapBooster/),
      expect.stringMatching(/^Varicella/),
    ])
    expect(row('Dose 3 of 3')).toHaveTextContent('Hepatitis B')
  })

  it('says every status in words with its tone and icon, never from the dates', () => {
    render(<ImmunizationList immunizations={record} now={now} />)
    const overdue = row('Dose 2 of 2')
    expect(overdue).toHaveAttribute('data-status', 'overdue')
    expect(overdue).toHaveAttribute('data-tone', 'abnormal')
    const overdueWord = within(overdue).getByText('Overdue')
    expect(overdueWord).toHaveClass('text-medkit-abnormal')
    expect(overdueWord.querySelector('svg')).not.toBeNull()
    expect(overdue).toHaveTextContent('Due 10 May 2024')

    const given = row('Dose 1 of 3')
    const givenWord = within(given).getByText('Given')
    expect(givenWord).not.toHaveClass('text-medkit-abnormal')
    expect(givenWord.querySelector('svg')).not.toBeNull()

    const due = row('Booster')
    expect(due).toHaveAttribute('data-tone', 'neutral')
    expect(within(due).getByText('Due').querySelector('svg')).not.toBeNull()
    expect(due).toHaveTextContent('Due 15 Jan 2027')

    const refused = row('Patient declined; leaflet given')
    expect(refused).toHaveAttribute('data-tone', 'muted')
    expect(within(refused).getByText('Refused')).toHaveClass('text-muted-foreground')
    expect(within(refused).getByText('Refused').querySelector('svg')).toBeNull()
    expect(refused).toHaveTextContent('5 Oct 2026')
    expect(refused.className).not.toContain('line-through')
    expect(within(row('Allergy to a component')).getByText('Contraindicated')).toBeVisible()
    expect(within(row('History of chickenpox')).getByText('Not given')).toBeVisible()
  })

  it('reads a past due date as due when the record says due', () => {
    render(
      <ImmunizationList
        immunizations={[{ vaccine: 'MMR', status: 'due', dueDate: '2020-01-01' }]}
        now={now}
      />,
    )
    const li = screen.getByRole('listitem')
    expect(within(li).getByText('Due')).toBeInTheDocument()
    expect(li).toHaveTextContent('Due 1 Jan 2020')
    expect(screen.queryByText('Overdue')).not.toBeInTheDocument()
  })

  it('summarises the statuses in the header, zero counts left out', () => {
    render(<ImmunizationList immunizations={record} now={now} />)
    expect(
      screen.getByText('6 given · 1 due · 1 overdue · 1 refused · 1 contraindicated · 1 not given'),
    ).toBeInTheDocument()
    expect(immunizationSummaryText(record.slice(0, 3))).toBe('3 given')
  })

  it('drops the details when dense but keeps the label, date and status word', () => {
    render(<ImmunizationList immunizations={record} now={now} dense />)
    const region = screen.getByRole('region', { name: 'Immunizations' })
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(region).toHaveClass('ring-0')
    const first = row('Dose 1 of 3')
    expect(first).toHaveTextContent('1 Dec 2023')
    expect(first).not.toHaveTextContent('ago')
    expect(first).not.toHaveTextContent('Left deltoid')
    expect(first).not.toHaveTextContent('Lot')
    expect(first).not.toHaveTextContent('Villanueva')
    expect(within(first).getByText('Given')).toBeVisible()
    expect(row('2026–27 season')).not.toHaveTextContent('declined')
    expect(row('Booster')).toHaveTextContent('Due 15 Jan 2027')
  })

  it('renders the same groups and rows in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(
        <ImmunizationList immunizations={record} now={now} variant={variant} />,
      )
      const region = screen.getByRole('region', { name: 'Immunizations' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(6)
      expect(within(region).getAllByRole('listitem')).toHaveLength(11)
      expect(within(region).getByText('Overdue')).toBeInTheDocument()
      expect(within(region).getAllByText('Given')).toHaveLength(6)
      unmount()
    }
  })

  it('stripes the rows only in the striped look', () => {
    const { unmount } = render(
      <ImmunizationList immunizations={record} now={now} variant="striped" />,
    )
    expect(screen.getAllByRole('listitem').every((li) => li.className.includes('even:'))).toBe(true)
    unmount()
    render(<ImmunizationList immunizations={record} now={now} />)
    expect(screen.getAllByRole('listitem').some((li) => li.className.includes('even:'))).toBe(false)
  })

  it('caps the entries across vaccines with a Show more control', async () => {
    const user = userEvent.setup()
    render(<ImmunizationList immunizations={record} now={now} max={4} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(2)
    expect(screen.queryByRole('list', { name: 'Influenza' })).not.toBeInTheDocument()
    const more = screen.getByRole('button', { name: 'Show 7 more' })
    expect(more).toHaveAttribute('aria-expanded', 'false')
    await user.click(more)
    expect(screen.getAllByRole('listitem')).toHaveLength(11)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await user.click(screen.getByRole('button', { name: 'Show less' }))
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
  })

  it('shows no control when max covers every entry', () => {
    render(<ImmunizationList immunizations={record} now={now} max={11} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('makes rows buttons that report the immunization by click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<ImmunizationList immunizations={record} now={now} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /Dose 2 of 2/ }))
    expect(onSelect).toHaveBeenLastCalledWith(record[4])
    screen.getByRole('button', { name: /Booster/ }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(record[8])
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('keeps rows static without onSelect', () => {
    render(<ImmunizationList immunizations={record} now={now} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('states no immunizations recorded with who recorded it', () => {
    render(
      <ImmunizationList
        immunizations={[]}
        status="none"
        recordedAt="2026-02-10"
        recordedBy="Dr Reyes"
        now={now}
      />,
    )
    const region = screen.getByRole('region', { name: 'Immunizations' })
    expect(region).toHaveAttribute('data-status', 'none')
    expect(screen.getByText(noneMessage)).toBeInTheDocument()
    expect(screen.getByText('Recorded 10 Feb 2026 by Dr Reyes')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText(/given/)).not.toBeInTheDocument()
  })

  it('states the history is not available for an empty list without a status and for status unknown', () => {
    const { unmount } = render(<ImmunizationList immunizations={[]} now={now} />)
    expect(screen.getByRole('region', { name: 'Immunizations' })).toHaveAttribute(
      'data-status',
      'unknown',
    )
    expect(screen.getByText(unknownMessage)).toHaveClass('text-medkit-abnormal')
    unmount()
    render(<ImmunizationList immunizations={record} status="unknown" now={now} />)
    expect(screen.getByText(unknownMessage)).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText('Dose 1 of 3')).not.toBeInTheDocument()
    expect(screen.queryByText(/given ·/)).not.toBeInTheDocument()
  })

  it('shows placeholder rows while loading and no entry text', () => {
    render(<ImmunizationList immunizations={record} now={now} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'Immunizations' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="immunization-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Dose 1 of 3')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText(unknownMessage)).not.toBeInTheDocument()
    expect(screen.queryByText(/given/)).not.toBeInTheDocument()
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <ImmunizationList
        immunizations={record}
        now={now}
        title="Vaccination record"
        actions={<button type="button">Record dose</button>}
        className="mt-4"
        id="immunizations"
      />,
    )
    const region = screen.getByRole('region', { name: 'Vaccination record' })
    expect(region).toHaveClass('mt-4')
    expect(region).toHaveAttribute('id', 'immunizations')
    expect(screen.getByRole('button', { name: 'Record dose' })).toBeInTheDocument()
  })

  it('exports the variant classes, the vocabulary tables and the text helpers', () => {
    expect(immunizationListVariants({ variant: 'plain' })).toContain('ring-0')
    expect(immunizationListVariants({ dense: true })).toContain('ring-0')
    expect(immunizationStatusTone.overdue).toBe('abnormal')
    expect(immunizationStatusTone['not-given']).toBe('muted')
    expect(immunizationStatusIcon.overdue).toBeDefined()
    expect(immunizationStatusIcon.refused).toBeUndefined()
    expect(immunizationDoseLabel({ vaccine: 'X', series: { dose: 2, of: 3 } })).toBe('Dose 2 of 3')
    expect(immunizationDoseLabel({ vaccine: 'X', series: { dose: 2 } })).toBe('Dose 2')
    expect(immunizationDoseLabel({ vaccine: 'X', doseLabel: 'Booster', series: { dose: 4 } })).toBe(
      'Booster',
    )
    expect(immunizationDoseLabel({ vaccine: 'X' })).toBeNull()
    expect(immunizationDateText({ vaccine: 'X', date: '2026-10-12' })).toBe('12 Oct 2026')
    expect(immunizationDateText({ vaccine: 'X', status: 'due', dueDate: '2027-01-15' })).toBe(
      'Due 15 Jan 2027',
    )
    expect(immunizationDateText({ vaccine: 'X', status: 'overdue', date: '2026-10-12' })).toBe(
      '12 Oct 2026',
    )
    expect(immunizationDateText({ vaccine: 'X', date: 'unknown' })).toBeNull()
    expect(immunizationDateText({ vaccine: 'X' })).toBeNull()
    expect(immunizationDoseCount({ given: 2, of: 3 })).toBe('2 of 3')
    expect(immunizationDoseCount({ given: 0, of: 3 })).toBe('0 of 3')
    expect(immunizationDoseCount({ given: 1 })).toBe('1 dose')
    expect(immunizationDoseCount({ given: 2 })).toBe('2 doses')
    expect(immunizationDoseCount({ given: 0 })).toBe('None given')
    expect(immunizationDetails(record[0]!)).toBe(
      'Lot HB-2311A · Fictional Biologics · by L. Villanueva',
    )
    expect(immunizationDetails({ vaccine: 'X' })).toBe('')
  })
})

describe('ImmunizationItem', () => {
  it('renders a row with only a vaccine name', () => {
    render(
      <ul>
        <ImmunizationItem immunization={{ vaccine: 'Rabies' }} showVaccine />
      </ul>,
    )
    const li = screen.getByRole('listitem')
    expect(li).toHaveTextContent('Rabies')
    expect(li).toHaveAttribute('data-status', 'given')
    expect(li).toHaveAttribute('data-tone', 'neutral')
    expect(within(li).getByText('Given')).toBeVisible()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('falls back to the vaccine name when a grouped row has no label and no date', () => {
    render(
      <ul>
        <ImmunizationItem immunization={{ vaccine: 'Rabies', status: 'not-given' }} />
      </ul>,
    )
    const li = screen.getByRole('listitem')
    expect(li).toHaveTextContent('Rabies')
    expect(within(li).getByText('Not given')).toHaveClass('text-muted-foreground')
  })
})
