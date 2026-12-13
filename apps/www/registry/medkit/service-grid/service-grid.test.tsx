import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HeartPulse } from 'lucide-react'
import { vi } from 'vitest'
import type { Service } from '@/lib/medkit'
import { ServiceGrid, serviceGridVariants, type ServiceGridVariant } from './service-grid'

// Fictional services.
const services: Service[] = [
  {
    id: 'cardio',
    name: 'Cardiology',
    summary: 'Heart and vascular care.',
    department: 'Specialist clinics',
    icon: HeartPulse,
    href: '/services/cardiology',
    featured: true,
  },
  {
    id: 'derm',
    name: 'Dermatology',
    summary: 'Skin, hair and nail consultations.',
    department: 'Specialist clinics',
  },
  { id: 'xray', name: 'X-ray', summary: 'Plain film imaging.', department: 'Diagnostics' },
  { id: 'vax', name: 'Vaccinations', summary: 'Routine and travel vaccines.' },
]

const section = () => screen.getByRole('region', { name: 'Our services' })

describe('ServiceGrid', () => {
  it('renders a labelled section with one list item per service', () => {
    render(<ServiceGrid services={services} />)
    const root = section()
    expect(root).toHaveAttribute('data-slot', 'service-grid')
    expect(
      within(root).getByRole('heading', { level: 2, name: 'Our services' }),
    ).toBeInTheDocument()
    expect(within(root).getAllByRole('listitem')).toHaveLength(4)
    expect(within(root).getByRole('heading', { level: 3, name: 'Cardiology' })).toBeInTheDocument()
    expect(within(root).getByText('Heart and vascular care.')).toBeInTheDocument()
    expect(within(root).getByText('Featured')).toBeInTheDocument()
    expect(within(root).getByRole('link', { name: /Cardiology/ })).toHaveAttribute(
      'href',
      '/services/cardiology',
    )
  })

  it('says so when there are no services', () => {
    render(<ServiceGrid services={[]} title="Clinics" headingLevel={3} />)
    const root = screen.getByRole('region', { name: 'Clinics' })
    expect(within(root).getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(within(root).getByText('No services listed')).toBeInTheDocument()
  })

  it('groups by department with the ungrouped ones last', () => {
    render(<ServiceGrid services={services} grouped />)
    const headings = within(section())
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    expect(headings).toEqual([
      'Specialist clinics',
      'Cardiology',
      'Dermatology',
      'Diagnostics',
      'X-ray',
      'Other services',
      'Vaccinations',
    ])
  })

  it('filters by department from a labelled toggle group', async () => {
    const user = userEvent.setup()
    render(<ServiceGrid services={services} filterable />)
    const group = screen.getByRole('radiogroup', { name: 'Department' })
    expect(within(group).getByRole('radio', { name: 'All' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    await user.click(within(group).getByRole('radio', { name: 'Diagnostics' }))
    expect(
      within(section())
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual([expect.stringContaining('X-ray')])
    await user.click(within(group).getByRole('radio', { name: 'All' }))
    expect(within(section()).getAllByRole('listitem')).toHaveLength(4)
  })

  it('caps the list and shows all on request', async () => {
    const user = userEvent.setup()
    render(<ServiceGrid services={services} max={2} />)
    expect(within(section()).getAllByRole('listitem')).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Show all 4 services' }))
    expect(within(section()).getAllByRole('listitem')).toHaveLength(4)
    expect(screen.queryByRole('button', { name: /Show all/ })).not.toBeInTheDocument()
  })

  it('makes cards without a link buttons that work from the keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<ServiceGrid services={services} onSelect={onSelect} />)
    const derm = screen.getByRole('button', { name: /Dermatology/ })
    await user.click(derm)
    expect(onSelect).toHaveBeenLastCalledWith(services[1])
    derm.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(2)
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    // Cards with an href stay links.
    expect(screen.getByRole('link', { name: /Cardiology/ })).toBeInTheDocument()
  })

  it.each<ServiceGridVariant>(['default', 'muted', 'plain'])(
    'renders the same content in the %s look, dense or not',
    (variant) => {
      const { rerender } = render(<ServiceGrid services={services} variant={variant} />)
      expect(section()).toHaveAttribute('data-variant', variant)
      expect(within(section()).getAllByRole('listitem')).toHaveLength(4)
      rerender(<ServiceGrid services={services} variant={variant} dense />)
      expect(section()).toHaveAttribute('data-dense', 'true')
      expect(within(section()).getAllByRole('listitem')).toHaveLength(4)
      expect(within(section()).queryByText('Heart and vascular care.')).not.toBeInTheDocument()
    },
  )

  it('exports the variant map with default as the house look', () => {
    expect(serviceGridVariants({ variant: 'muted' })).toContain('bg-muted/40')
    expect(serviceGridVariants()).not.toContain('bg-muted/40')
  })
})
