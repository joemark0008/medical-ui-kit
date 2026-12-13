import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Problem } from '@/lib/medkit'
import {
  ProblemListTable,
  problemListTableStatusMessage,
  problemListTableVariants,
  problemTableColumnLabel,
  problemTableColumns,
} from './problem-list-table'

const variants = ['default', 'plain', 'grid'] as const
const now = new Date('2026-12-13T00:00:00Z')

// Fictional chart.
const problems: Problem[] = [
  {
    id: 'p1',
    name: 'Community-acquired pneumonia',
    code: { system: 'ICD-10', value: 'J18.9' },
    onset: '2024-02-01',
    status: 'resolved',
  },
  {
    id: 'p2',
    name: 'Type 2 diabetes mellitus',
    code: { system: 'ICD-10', value: 'E11.9' },
    onset: '2018-05-10',
    status: 'chronic',
    severity: 'moderate',
    recordedBy: 'Dr Reyes',
    note: 'On metformin; HbA1c reviewed quarterly.',
  },
  {
    id: 'p3',
    name: 'Acute kidney injury',
    code: { system: 'SNOMED CT', value: '14669001' },
    onset: '2026-12-01',
    severity: 'severe',
  },
  { id: 'p4', name: 'Asthma', onset: 'childhood', status: 'chronic' },
  { id: 'p5', name: 'Cellulitis, left leg', onset: '2026-10-02' },
]

function root() {
  return screen.getByRole('table').closest('[data-slot="problem-list-table"]')!
}

function names() {
  return Array.from(root().querySelectorAll('[data-slot="problem-name"]')).map(
    (el) => el.textContent,
  )
}

function groupHeadings() {
  return screen
    .getAllByRole('columnheader')
    .filter((th) => th.getAttribute('scope') === 'colgroup')
    .map((th) => th.textContent)
}

function cells(name: string) {
  const row = screen.getByText(name).closest('tr')!
  return within(row).getAllByRole('cell')
}

describe('ProblemListTable', () => {
  it('renders the five column headers in order', () => {
    render(<ProblemListTable problems={problems} now={now} />)
    expect(
      screen
        .getAllByRole('columnheader')
        .filter((th) => th.getAttribute('scope') !== 'colgroup')
        .map((th) => th.textContent),
    ).toEqual(problemTableColumns.map((c) => problemTableColumnLabel[c]))
  })

  it('groups by status with heading rows and counts, newest onset first', () => {
    render(<ProblemListTable problems={problems} now={now} />)
    expect(groupHeadings()).toEqual(['Active (2)', 'Chronic (2)', 'Resolved (1)'])
    expect(names()).toEqual([
      'Acute kidney injury',
      'Cellulitis, left leg',
      'Type 2 diabetes mellitus',
      'Asthma',
      'Community-acquired pneumonia',
    ])
    expect(screen.getAllByRole('rowgroup')).toHaveLength(4)
  })

  it('shows one list without heading rows with groupBy="none"', () => {
    render(<ProblemListTable problems={problems} groupBy="none" now={now} />)
    expect(groupHeadings()).toEqual([])
    expect(names()[0]).toBe('Acute kidney injury')
  })

  it('shows code with system, status, onset and recorded/note', () => {
    render(<ProblemListTable problems={problems} now={now} />)
    const [problem, code, status, onset, recorded] = cells('Type 2 diabetes mellitus')
    expect(problem).toHaveTextContent('Moderate')
    expect(code).toHaveTextContent('ICD-10 E11.9')
    expect(status).toHaveTextContent('Chronic')
    expect(onset).toHaveTextContent('10 May 2018')
    expect(onset).toHaveTextContent('ago')
    expect(recorded).toHaveTextContent('Recorded by Dr Reyes')
    expect(recorded).toHaveTextContent('On metformin; HbA1c reviewed quarterly.')
    expect(cells('Asthma')[3]).toHaveTextContent('childhood')
  })

  it('names missing values and shows severe in words', () => {
    render(<ProblemListTable problems={problems} now={now} />)
    expect(within(cells('Asthma')[1]!).getByLabelText('No code')).toBeInTheDocument()
    expect(
      within(cells('Cellulitis, left leg')[4]!).getByLabelText('Not recorded'),
    ).toBeInTheDocument()
    expect(within(cells('Acute kidney injury')[0]!).getByText('Severe')).toHaveClass(
      'text-medkit-abnormal',
    )
  })

  it('drops the note and "ago" when dense', () => {
    render(<ProblemListTable problems={problems} now={now} dense />)
    expect(screen.queryByText('On metformin; HbA1c reviewed quarterly.')).not.toBeInTheDocument()
    expect(cells('Asthma')[0]).not.toHaveTextContent('ago')
    expect(cells('Type 2 diabetes mellitus')[3]).not.toHaveTextContent('ago')
    expect(root()).toHaveAttribute('data-dense', 'true')
  })

  it('distinguishes "no active problems" from "not assessed"', () => {
    const { rerender } = render(
      <ProblemListTable problems={[]} status="none" recordedAt="2026-11-02" />,
    )
    expect(screen.getByText(problemListTableStatusMessage.none)).toBeInTheDocument()
    expect(screen.getByText('Recorded 2 Nov 2026')).toBeInTheDocument()
    rerender(<ProblemListTable problems={[]} />)
    expect(screen.getByText(problemListTableStatusMessage.unknown)).toBeInTheDocument()
    expect(root()).toHaveAttribute('data-status', 'unknown')
  })

  it('shows placeholder rows and aria-busy while loading', () => {
    render(<ProblemListTable problems={problems} loading loadingRows={3} />)
    expect(root()).toHaveAttribute('aria-busy', 'true')
    expect(root().querySelectorAll('[data-slot="problem-skeleton"]')).toHaveLength(3)
    expect(screen.queryByText('Asthma')).not.toBeInTheDocument()
  })

  it('selects rows by click and keyboard, never heading rows', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<ProblemListTable problems={problems} now={now} selectedId="p4" onSelect={onSelect} />)
    expect(screen.getByText('Asthma').closest('tr')).toHaveAttribute('aria-selected', 'true')
    await user.click(screen.getByText('Acute kidney injury'))
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'p3' }))
    await user.click(
      screen.getAllByRole('columnheader').find((th) => th.textContent === 'Chronic (2)')!,
    )
    expect(onSelect).toHaveBeenCalledTimes(1)
    screen.getByText('Asthma').closest('tr')!.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'p4' }))
  })

  it('forwards props and merges className', () => {
    render(<ProblemListTable problems={problems} className="mt-4" aria-label="Problems" />)
    expect(root()).toHaveClass('mt-4')
    expect(root()).toHaveAttribute('aria-label', 'Problems')
  })

  it.each(variants)('the %s look shows the same content', (variant) => {
    render(<ProblemListTable problems={problems} variant={variant} now={now} />)
    expect(root()).toHaveAttribute('data-variant', variant)
    expect(groupHeadings()).toEqual(['Active (2)', 'Chronic (2)', 'Resolved (1)'])
    expect(cells('Community-acquired pneumonia')[2]).toHaveTextContent('Resolved')
    expect(cells('Acute kidney injury')[1]).toHaveTextContent('SNOMED CT 14669001')
    expect(problemListTableVariants({ variant })).toContain('@container/problem-table')
  })
})
