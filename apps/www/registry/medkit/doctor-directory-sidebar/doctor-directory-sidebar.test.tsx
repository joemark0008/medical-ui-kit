import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, vi } from 'vitest'
import type { Location, Practitioner } from '@/lib/medkit'
import {
  DoctorDirectorySidebar,
  doctorDirectorySidebarVariants,
  type DoctorDirectorySidebarVariant,
} from './doctor-directory-sidebar'

// Radix Select needs these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

// Fictional sites and clinicians.
const locations: Location[] = [
  { id: 'main', name: 'Main clinic', address: { line1: '12 Rizal Ave', city: 'Quezon City' } },
  { id: 'north', name: 'North branch', address: { line1: '8 Luna St', city: 'Caloocan' } },
]

const doctors: Practitioner[] = [
  {
    id: 'd1',
    name: 'Dr. Ana Reyes',
    specialties: ['Cardiology'],
    languages: ['English', 'Filipino'],
    gender: 'female',
    locationIds: ['main'],
    acceptingNewPatients: true,
  },
  {
    id: 'd2',
    name: 'Dr. Luis Villanueva',
    specialties: ['Dermatology'],
    languages: ['English', 'Cebuano'],
    gender: 'male',
    locationIds: ['north'],
    acceptingNewPatients: false,
  },
  {
    id: 'd3',
    name: 'Dr. Carmen Dizon',
    specialties: ['Paediatrics', 'Cardiology'],
    languages: ['Filipino'],
    gender: 'female',
    locationIds: ['main', 'north'],
    acceptingNewPatients: true,
  },
]

const section = () => screen.getByRole('region', { name: 'Find a doctor' })
const names = () =>
  within(section())
    .getAllByRole('article')
    .map((article) => article.getAttribute('aria-label'))

async function choose(user: ReturnType<typeof userEvent.setup>, label: string, option: string) {
  await user.click(screen.getByRole('combobox', { name: label }))
  await user.click(await screen.findByRole('option', { name: option }))
}

describe('DoctorDirectorySidebar', () => {
  it('lists every doctor with a count and labelled controls', () => {
    render(<DoctorDirectorySidebar practitioners={doctors} locations={locations} />)
    const root = section()
    expect(root).toHaveAttribute('data-slot', 'doctor-directory-sidebar')
    expect(
      within(root).getByRole('heading', { level: 2, name: 'Find a doctor' }),
    ).toBeInTheDocument()
    expect(within(root).getByRole('search', { name: 'Search doctors' })).toBeInTheDocument()
    expect(within(root).getByRole('searchbox', { name: 'Search doctors' })).toBeInTheDocument()
    for (const label of ['Specialty', 'Location', 'Language', 'Gender']) {
      expect(within(root).getByRole('combobox', { name: label })).toBeInTheDocument()
    }
    expect(
      within(root).getByRole('checkbox', { name: 'Accepting new patients' }),
    ).toBeInTheDocument()
    expect(within(root).getByRole('status')).toHaveTextContent('3 doctors')
    expect(names()).toEqual(['Dr. Ana Reyes', 'Dr. Luis Villanueva', 'Dr. Carmen Dizon'])
    expect(within(root).getAllByRole('heading', { level: 3 })).toHaveLength(3)
    expect(screen.queryByRole('button', { name: 'Clear filters' })).not.toBeInTheDocument()
  })

  it('filters by search text as it is typed', async () => {
    const user = userEvent.setup()
    render(<DoctorDirectorySidebar practitioners={doctors} />)
    await user.type(screen.getByRole('searchbox', { name: 'Search doctors' }), 'cebu')
    expect(names()).toEqual(['Dr. Luis Villanueva'])
    expect(screen.getByRole('status')).toHaveTextContent('1 doctor')
  })

  it('filters by specialty, location and new patients together, then clears', async () => {
    const user = userEvent.setup()
    render(<DoctorDirectorySidebar practitioners={doctors} locations={locations} />)
    await choose(user, 'Specialty', 'Cardiology')
    expect(names()).toEqual(['Dr. Ana Reyes', 'Dr. Carmen Dizon'])
    await choose(user, 'Location', 'North branch')
    expect(names()).toEqual(['Dr. Carmen Dizon'])
    await user.click(screen.getByRole('checkbox', { name: 'Accepting new patients' }))
    expect(names()).toEqual(['Dr. Carmen Dizon'])
    await choose(user, 'Language', 'Cebuano')
    expect(screen.getByRole('status')).toHaveTextContent('No doctors match')
    expect(screen.queryAllByRole('article')).toHaveLength(0)
    await user.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(names()).toHaveLength(3)
    expect(screen.getByRole('checkbox', { name: 'Accepting new patients' })).not.toBeChecked()
  })

  it('starts from initial filters and offers only the filters asked for', () => {
    render(
      <DoctorDirectorySidebar
        practitioners={doctors}
        filters={['gender', 'accepting']}
        initialFilters={{ gender: 'female' }}
      />,
    )
    expect(names()).toEqual(['Dr. Ana Reyes', 'Dr. Carmen Dizon'])
    expect(screen.getByRole('combobox', { name: 'Gender' })).toHaveTextContent('Female')
    expect(screen.queryByRole('combobox', { name: 'Specialty' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Clear filters' })).toBeInTheDocument()
  })

  it('supports a controlled query', async () => {
    const user = userEvent.setup()
    const onQueryChange = vi.fn()
    render(
      <DoctorDirectorySidebar
        practitioners={doctors}
        query="dizon"
        onQueryChange={onQueryChange}
      />,
    )
    expect(names()).toEqual(['Dr. Carmen Dizon'])
    await user.type(screen.getByRole('searchbox', { name: 'Search doctors' }), 'x')
    expect(onQueryChange).toHaveBeenCalledWith('dizonx')
  })

  it('pages with "Show more" and resets paging when filters change', async () => {
    const user = userEvent.setup()
    render(<DoctorDirectorySidebar practitioners={doctors} pageSize={2} />)
    expect(names()).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Show 1 more' }))
    expect(names()).toHaveLength(3)
    await user.type(screen.getByRole('searchbox', { name: 'Search doctors' }), 'dr')
    expect(names()).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Show 1 more' })).toBeInTheDocument()
  })

  it('makes cards buttons when onSelect is given and says so when there are no doctors', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const { rerender } = render(
      <DoctorDirectorySidebar practitioners={doctors} onSelect={onSelect} />,
    )
    await user.click(screen.getByRole('button', { name: 'Dr. Ana Reyes' }))
    expect(onSelect).toHaveBeenCalledWith(doctors[0])
    rerender(<DoctorDirectorySidebar practitioners={[]} />)
    expect(screen.getByRole('status')).toHaveTextContent('No doctors listed')
  })

  it('shows each result as a doctor row with its facts in lines', () => {
    render(<DoctorDirectorySidebar practitioners={doctors} locations={locations} />)
    const [ana] = screen.getAllByRole('article')
    expect(ana).toHaveAttribute('data-slot', 'doctor-card-row')
    expect(within(ana!).getByText('Specialties', { selector: 'dt' })).toBeInTheDocument()
    expect(within(ana!).getByText('English, Filipino')).toBeInTheDocument()
    expect(within(ana!).getByText('Main clinic')).toBeInTheDocument()
    expect(within(ana!).getByText('Accepting new patients')).toBeInTheDocument()
  })

  it('accepts the grid props and forwards the rest to the root', () => {
    render(
      <DoctorDirectorySidebar
        practitioners={doctors}
        columns={3}
        layout="horizontal"
        className="extra"
        data-testid="directory"
      />,
    )
    const root = screen.getByTestId('directory')
    expect(root).toHaveClass('extra')
    expect(root).not.toHaveAttribute('columns')
    expect(root).not.toHaveAttribute('layout')
  })

  it.each<DoctorDirectorySidebarVariant>(['default', 'muted', 'plain'])(
    'keeps the content in the %s look, dense included',
    (variant) => {
      const { rerender } = render(
        <DoctorDirectorySidebar practitioners={doctors} variant={variant} />,
      )
      expect(section()).toHaveAttribute('data-variant', variant)
      expect(names()).toHaveLength(3)
      rerender(<DoctorDirectorySidebar practitioners={doctors} variant={variant} dense />)
      expect(section()).toHaveAttribute('data-dense', 'true')
      expect(screen.getAllByRole('article')[0]).toHaveAttribute('data-dense', 'true')
    },
  )

  it('exports the variant map with default as the house look', () => {
    expect(doctorDirectorySidebarVariants({ variant: 'muted' })).toContain('bg-muted/40')
    expect(doctorDirectorySidebarVariants()).not.toContain('bg-muted/40')
  })
})
