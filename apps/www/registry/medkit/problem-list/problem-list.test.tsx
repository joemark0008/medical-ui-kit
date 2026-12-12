import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Problem } from '@/lib/medkit'
import {
  ProblemItem,
  ProblemList,
  formatProblemOnset,
  problemCode,
  problemListVariants,
} from './problem-list'

const variants = ['default', 'plain', 'striped'] as const
const now = '2026-12-12'

// Fictional chart.
const problems: Problem[] = [
  {
    id: 'p1',
    name: 'Type 2 diabetes',
    code: { system: 'ICD-10', value: 'E11.9' },
    onset: '2024-06-20',
    status: 'chronic',
    severity: 'moderate',
    recordedBy: 'Dr Reyes',
  },
  {
    id: 'p2',
    name: 'Community-acquired pneumonia',
    code: { system: 'ICD-10', value: 'J18.9' },
    onset: '2026-11-30',
    severity: 'severe',
    recordedBy: 'Dr Santos',
    note: 'Admitted for IV antibiotics',
  },
  { id: 'p3', name: 'Lower back pain', onset: 'childhood', severity: 'mild' },
  { id: 'p4', name: 'Seasonal allergic rhinitis' },
  {
    id: 'p5',
    name: 'Hypertension',
    code: { system: 'SNOMED CT', value: '38341003' },
    onset: '2019-03-05',
    status: 'chronic',
  },
  { id: 'p6', name: 'Iron-deficiency anaemia', onset: '2022-01-10', status: 'inactive' },
  {
    id: 'p7',
    name: 'Fractured left radius',
    code: { system: 'ICD-10', value: 'S52.5' },
    onset: '2025-02-14',
    status: 'resolved',
    note: 'Healed, cast removed',
  },
  { id: 'p8', name: 'Acute otitis media', onset: '2026-03-01', status: 'resolved' },
]

describe('ProblemList', () => {
  it('is a region named by the title, with the problems grouped by status in order with counts', () => {
    render(<ProblemList problems={problems} now={now} />)
    const region = screen.getByRole('region', { name: 'Problems' })
    expect(region).toHaveAttribute('data-slot', 'problem-list')
    expect(region).toHaveAttribute('data-status', 'known')
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Active3',
      'Chronic2',
      'Inactive1',
      'Resolved2',
    ])
    expect(within(region).getAllByRole('list')).toHaveLength(4)
    expect(
      within(screen.getByRole('list', { name: 'Chronic' }))
        .getAllByRole('listitem')
        .map((row) => row.getAttribute('data-status')),
    ).toEqual(['chronic', 'chronic'])
  })

  it('sorts a group by onset, newest first, undated and free-text last in input order', () => {
    render(<ProblemList problems={problems} now={now} />)
    const active = within(screen.getByRole('list', { name: 'Active' })).getAllByRole('listitem')
    expect(active.map((row) => row.textContent)).toEqual([
      expect.stringContaining('Community-acquired pneumonia'),
      expect.stringContaining('Lower back pain'),
      expect.stringContaining('Seasonal allergic rhinitis'),
    ])
    const resolved = within(screen.getByRole('list', { name: 'Resolved' })).getAllByRole('listitem')
    expect(resolved.map((row) => row.textContent)).toEqual([
      expect.stringContaining('Acute otitis media'),
      expect.stringContaining('Fractured left radius'),
    ])
  })

  it('shows the code verbatim with its system, the onset and the time since', () => {
    render(<ProblemList problems={problems} now={now} />)
    const diabetes = screen.getByText('Type 2 diabetes').closest('li')!
    expect(within(diabetes).getByText('ICD-10 E11.9')).toHaveClass('font-mono')
    expect(diabetes).toHaveTextContent('Onset 20 Jun 2024 · 2 y ago')
    expect(screen.getByText('Hypertension').closest('li')).toHaveTextContent('SNOMED CT 38341003')
    expect(screen.getByText('Lower back pain').closest('li')).toHaveTextContent('Onset childhood')
    expect(screen.getByText('Lower back pain').closest('li')).not.toHaveTextContent('ago')
    const rhinitis = screen.getByText('Seasonal allergic rhinitis').closest('li')!
    expect(rhinitis).not.toHaveTextContent('Onset')
    expect(rhinitis).toHaveAttribute('data-severity', 'none')
  })

  it('says the severity in words, severe in the abnormal tone', () => {
    render(<ProblemList problems={problems} now={now} />)
    const pneumonia = screen.getByText('Community-acquired pneumonia').closest('li')!
    expect(within(pneumonia).getByText('Severe')).toHaveClass('text-medkit-abnormal')
    expect(pneumonia).toHaveAttribute('data-severity', 'severe')
    const diabetes = screen.getByText('Type 2 diabetes').closest('li')!
    expect(within(diabetes).getByText('Moderate')).not.toHaveClass('text-medkit-abnormal')
    expect(
      within(screen.getByText('Lower back pain').closest('li')!).getByText('Mild'),
    ).toBeVisible()
  })

  it('summarises the current problems in the header', () => {
    render(<ProblemList problems={problems} now={now} />)
    expect(screen.getByText('3 active · 2 chronic')).toBeInTheDocument()
  })

  it('says none active when only history remains', () => {
    render(<ProblemList problems={problems.filter((p) => p.status === 'resolved')} now={now} />)
    expect(screen.getByText('None active · 2 resolved')).toBeInTheDocument()
  })

  it('shows who recorded it and the note below the name', () => {
    render(<ProblemList problems={problems} now={now} />)
    expect(screen.getByText('Type 2 diabetes').closest('li')).toHaveTextContent(
      'Recorded by Dr Reyes',
    )
    expect(screen.getByText('Community-acquired pneumonia').closest('li')).toHaveTextContent(
      'Admitted for IV antibiotics',
    )
  })

  it('drops the context line when dense but keeps name, code, onset and severity', () => {
    render(<ProblemList problems={problems} now={now} dense />)
    const region = screen.getByRole('region', { name: 'Problems' })
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(region).toHaveClass('ring-0')
    const diabetes = screen.getByText('Type 2 diabetes').closest('li')!
    expect(diabetes).toHaveTextContent('ICD-10 E11.9')
    expect(diabetes).toHaveTextContent('Onset 20 Jun 2024')
    expect(diabetes).not.toHaveTextContent('ago')
    expect(diabetes).not.toHaveTextContent('Dr Reyes')
    expect(within(diabetes).getByText('Moderate')).toBeVisible()
    expect(screen.getByText('Community-acquired pneumonia').closest('li')).not.toHaveTextContent(
      'Admitted',
    )
  })

  it('renders the same groups and rows in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(<ProblemList problems={problems} now={now} variant={variant} />)
      const region = screen.getByRole('region', { name: 'Problems' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4)
      expect(within(region).getAllByRole('listitem')).toHaveLength(8)
      expect(within(region).getByText('Severe')).toBeInTheDocument()
      expect(within(region).getAllByText(/ICD-10/)).toHaveLength(3)
      unmount()
    }
  })

  it('stripes the rows only in the striped look', () => {
    const { unmount } = render(<ProblemList problems={problems} now={now} variant="striped" />)
    expect(screen.getAllByRole('listitem').every((row) => row.className.includes('even:'))).toBe(
      true,
    )
    unmount()
    render(<ProblemList problems={problems} now={now} />)
    expect(screen.getAllByRole('listitem').some((row) => row.className.includes('even:'))).toBe(
      false,
    )
  })

  it('caps the rows across groups with a Show more control', async () => {
    const user = userEvent.setup()
    render(<ProblemList problems={problems} now={now} max={3} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.queryByRole('list', { name: 'Chronic' })).not.toBeInTheDocument()
    const more = screen.getByRole('button', { name: 'Show 5 more' })
    expect(more).toHaveAttribute('aria-expanded', 'false')
    await user.click(more)
    expect(screen.getAllByRole('listitem')).toHaveLength(8)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('makes rows buttons that report the problem by click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<ProblemList problems={problems} now={now} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /Hypertension/ }))
    expect(onSelect).toHaveBeenLastCalledWith(problems[4])
    screen.getByRole('button', { name: /Type 2 diabetes/ }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(problems[0])
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('keeps one sorted list without headings when groupBy is none', () => {
    render(<ProblemList problems={problems} now={now} groupBy="none" />)
    expect(screen.queryByRole('heading', { level: 4 })).not.toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Problems' })
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((row) => row.getAttribute('data-status')),
    ).toEqual([
      'active',
      'active',
      'active',
      'chronic',
      'chronic',
      'inactive',
      'resolved',
      'resolved',
    ])
  })

  it('states no active problems with who recorded it', () => {
    render(
      <ProblemList
        problems={[]}
        status="none"
        recordedAt="2026-02-10"
        recordedBy="Dr Reyes"
        now={now}
      />,
    )
    const region = screen.getByRole('region', { name: 'Problems' })
    expect(region).toHaveAttribute('data-status', 'none')
    expect(screen.getByText('No active problems')).toBeInTheDocument()
    expect(screen.getByText('Recorded 10 Feb 2026 by Dr Reyes')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText(/active ·/)).not.toBeInTheDocument()
  })

  it('states not assessed for an empty list without a status and for status unknown', () => {
    const { unmount } = render(<ProblemList problems={[]} now={now} />)
    expect(screen.getByRole('region', { name: 'Problems' })).toHaveAttribute(
      'data-status',
      'unknown',
    )
    expect(screen.getByText('Problems not assessed')).toHaveClass('text-medkit-abnormal')
    unmount()
    render(<ProblemList problems={problems} status="unknown" now={now} />)
    expect(screen.getByText('Problems not assessed')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText('Hypertension')).not.toBeInTheDocument()
  })

  it('shows placeholder rows while loading and no problem text', () => {
    render(<ProblemList problems={problems} now={now} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'Problems' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="problem-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Hypertension')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText('Problems not assessed')).not.toBeInTheDocument()
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <ProblemList
        problems={problems}
        now={now}
        title="Active problems"
        actions={<button type="button">Add problem</button>}
        className="mt-4"
        id="problems"
      />,
    )
    const region = screen.getByRole('region', { name: 'Active problems' })
    expect(region).toHaveClass('mt-4')
    expect(region).toHaveAttribute('id', 'problems')
    expect(screen.getByRole('button', { name: 'Add problem' })).toBeInTheDocument()
  })

  it('exports the variant classes and the text helpers', () => {
    expect(problemListVariants({ variant: 'plain' })).toContain('ring-0')
    expect(problemListVariants({ dense: true })).toContain('ring-0')
    expect(problemCode({ name: 'X', code: { system: 'ICD-10', value: 'E11.9' } })).toBe(
      'ICD-10 E11.9',
    )
    expect(problemCode({ name: 'X' })).toBeNull()
    expect(formatProblemOnset({ name: 'X', onset: '2024-06-20' })).toBe('20 Jun 2024')
    expect(formatProblemOnset({ name: 'X', onset: 'childhood' })).toBe('childhood')
    expect(formatProblemOnset({ name: 'X' })).toBeNull()
  })
})

describe('ProblemItem', () => {
  it('renders a row with only a name', () => {
    render(
      <ul>
        <ProblemItem problem={{ name: 'Migraine' }} />
      </ul>,
    )
    const row = screen.getByRole('listitem')
    expect(row).toHaveTextContent('Migraine')
    expect(row).toHaveAttribute('data-status', 'active')
    expect(row).toHaveAttribute('data-severity', 'none')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
