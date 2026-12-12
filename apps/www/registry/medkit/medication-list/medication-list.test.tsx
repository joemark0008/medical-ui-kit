import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Medication } from '@/lib/medkit'
import {
  MedicationItem,
  MedicationList,
  medicationListVariants,
  medicationSig,
} from './medication-list'

const variants = ['default', 'plain', 'outline'] as const

// Fictional chart.
const meds: Medication[] = [
  {
    id: 'm1',
    name: 'Metformin',
    dose: '500 mg',
    route: 'PO',
    frequency: 'twice daily',
    indication: 'Type 2 diabetes',
    prescriber: 'Dr Reyes',
    startDate: '2026-04-12',
  },
  {
    id: 'm2',
    name: 'Insulin glargine',
    dose: '12 units',
    route: 'Subcut',
    frequency: 'at bedtime',
    highAlert: true,
  },
  {
    id: 'm3',
    name: 'Paracetamol',
    dose: '1 g',
    route: 'PO',
    frequency: 'every 6 hours',
    status: 'prn',
    note: 'For pain or fever',
  },
  {
    id: 'm4',
    name: 'Warfarin',
    dose: '3 mg',
    route: 'PO',
    frequency: 'daily',
    status: 'held',
    highAlert: true,
    note: 'Held before procedure',
  },
  {
    id: 'm5',
    name: 'Amoxicillin',
    dose: '500 mg',
    route: 'PO',
    frequency: 'three times daily',
    status: 'discontinued',
    startDate: '2026-03-01',
    stopDate: '2026-03-08',
  },
]

describe('MedicationList', () => {
  it('is a region named by the title, with the orders grouped by status in order', () => {
    render(<MedicationList medications={meds} />)
    const region = screen.getByRole('region', { name: 'Medications' })
    expect(region).toHaveAttribute('data-slot', 'medication-list')
    const lists = within(region).getAllByRole('list')
    expect(lists.map((list) => list.getAttribute('aria-labelledby'))).toHaveLength(4)
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Active',
      'As needed',
      'Held',
      'Discontinued',
    ])
    const active = within(screen.getByRole('list', { name: 'Active' })).getAllByRole('listitem')
    expect(active.map((row) => row.textContent)).toEqual([
      expect.stringContaining('Metformin'),
      expect.stringContaining('Insulin glargine'),
    ])
    expect(
      within(screen.getByRole('list', { name: 'Discontinued' })).getByRole('listitem'),
    ).toHaveTextContent('Amoxicillin')
  })

  it('shows dose, route and frequency as text, in that order', () => {
    render(<MedicationList medications={meds} />)
    const row = screen.getByText('Metformin').closest('li')!
    expect(row).toHaveTextContent('500 mg · PO · twice daily')
    expect(row).toHaveAttribute('data-status', 'active')
  })

  it('says High alert and Held in words', () => {
    render(<MedicationList medications={meds} />)
    const insulin = screen.getByText('Insulin glargine').closest('li')!
    expect(within(insulin).getByText('High alert')).toBeInTheDocument()
    expect(insulin).toHaveAttribute('data-high-alert', 'true')
    const warfarin = screen.getByText('Warfarin').closest('li')!
    expect(within(warfarin).getByText('High alert')).toBeInTheDocument()
    expect(within(warfarin).getByText('Held')).toHaveClass('text-medkit-abnormal')
    expect(warfarin).toHaveTextContent('Held before procedure')
    const paracetamol = screen.getByText('Paracetamol').closest('li')!
    expect(within(paracetamol).getByText('As needed')).toBeInTheDocument()
    expect(screen.getByText('Metformin').closest('li')).not.toHaveTextContent('Active')
  })

  it('summarises the counts in the header', () => {
    render(<MedicationList medications={meds} />)
    expect(screen.getByText('2 active · 1 as needed · 1 held')).toBeInTheDocument()
  })

  it('shows indication, prescriber and formatted dates below the sig', () => {
    render(<MedicationList medications={meds} />)
    expect(screen.getByText('Metformin').closest('li')).toHaveTextContent(
      'for Type 2 diabetes · Dr Reyes · Started 12 Apr 2026',
    )
    expect(screen.getByText('Amoxicillin').closest('li')).toHaveTextContent(
      'Started 1 Mar 2026 · Stopped 8 Mar 2026',
    )
  })

  it('drops the context line when dense but keeps name, sig and words', () => {
    render(<MedicationList medications={meds} dense />)
    expect(screen.getByRole('region', { name: 'Medications' })).toHaveAttribute(
      'data-dense',
      'true',
    )
    const metformin = screen.getByText('Metformin').closest('li')!
    expect(metformin).toHaveTextContent('500 mg · PO · twice daily')
    expect(metformin).not.toHaveTextContent('Dr Reyes')
    expect(within(screen.getByText('Warfarin').closest('li')!).getByText('Held')).toBeVisible()
  })

  it('renders the same groups and rows in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(<MedicationList medications={meds} variant={variant} />)
      const region = screen.getByRole('region', { name: 'Medications' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4)
      expect(within(region).getAllByRole('listitem')).toHaveLength(5)
      expect(within(region).getAllByText('High alert')).toHaveLength(2)
      unmount()
    }
  })

  it('caps the rows across groups with a Show more control', async () => {
    const user = userEvent.setup()
    render(<MedicationList medications={meds} max={3} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.queryByRole('list', { name: 'Discontinued' })).not.toBeInTheDocument()
    const more = screen.getByRole('button', { name: 'Show 2 more' })
    expect(more).toHaveAttribute('aria-expanded', 'false')
    await user.click(more)
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('makes rows buttons that report the medication by click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<MedicationList medications={meds} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /Warfarin/ }))
    expect(onSelect).toHaveBeenLastCalledWith(meds[3])
    screen.getByRole('button', { name: /Metformin/ }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(meds[0])
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('keeps the input order in one list when groupBy is none', () => {
    render(<MedicationList medications={meds} groupBy="none" />)
    expect(screen.queryByRole('heading', { level: 4 })).not.toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Medications' })
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((row) => row.getAttribute('data-status')),
    ).toEqual(['active', 'active', 'prn', 'held', 'discontinued'])
  })

  it('says so when there are no medications', () => {
    render(<MedicationList medications={[]} />)
    expect(screen.getByText('No medications recorded')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('shows placeholder rows while loading and no medication text', () => {
    render(<MedicationList medications={meds} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'Medications' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="medication-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Metformin')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <MedicationList
        medications={meds}
        title="Home medications"
        actions={<button type="button">Reconcile</button>}
        className="mt-4"
        id="meds"
      />,
    )
    const region = screen.getByRole('region', { name: 'Home medications' })
    expect(region).toHaveClass('mt-4')
    expect(region).toHaveAttribute('id', 'meds')
    expect(screen.getByRole('button', { name: 'Reconcile' })).toBeInTheDocument()
  })

  it('exports the variant classes and the sig helper', () => {
    expect(medicationListVariants({ variant: 'plain' })).toContain('ring-0')
    expect(medicationSig({ name: 'X', dose: '5 mg', frequency: 'daily' })).toBe('5 mg · daily')
    expect(medicationSig({ name: 'X' })).toBe('')
  })
})

describe('MedicationItem', () => {
  it('renders a row with only a name', () => {
    render(
      <ul>
        <MedicationItem medication={{ name: 'Aspirin' }} />
      </ul>,
    )
    const row = screen.getByRole('listitem')
    expect(row).toHaveTextContent('Aspirin')
    expect(row).toHaveAttribute('data-status', 'active')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
