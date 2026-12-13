import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HeartPulse } from 'lucide-react'
import { vi } from 'vitest'
import type { Service } from '@/lib/medkit'
import {
  ServiceGridList,
  serviceGridListVariants,
  type ServiceGridListVariant,
} from './service-grid-list'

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
const rows = () => within(section()).getAllByRole('listitem')

describe('ServiceGridList', () => {
  it('renders a labelled section with one row per service', () => {
    render(<ServiceGridList services={services} />)
    const root = section()
    expect(root).toHaveAttribute('data-slot', 'service-grid-list')
    expect(
      within(root).getByRole('heading', { level: 2, name: 'Our services' }),
    ).toBeInTheDocument()
    expect(within(root).getAllByRole('list')).toHaveLength(1)
    expect(rows()).toHaveLength(4)
    expect(within(root).getByRole('heading', { level: 3, name: 'Cardiology' })).toBeInTheDocument()
    expect(within(root).getByText('Heart and vascular care.')).toBeInTheDocument()
    expect(within(root).getByRole('link', { name: /Cardiology/ })).toHaveAttribute(
      'href',
      '/services/cardiology',
    )
  })

  it('names featured services in words', () => {
    render(<ServiceGridList services={services} />)
    const [cardio, derm] = rows()
    expect(within(cardio!).getByText('Featured')).toBeInTheDocument()
    expect(within(derm!).queryByText('Featured')).not.toBeInTheDocument()
  })

  it('says so when there are no services', () => {
    render(<ServiceGridList services={[]} title="Clinics" headingLevel={3} />)
    const root = screen.getByRole('region', { name: 'Clinics' })
    expect(within(root).getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(within(root).getByText('No services listed')).toBeInTheDocument()
    expect(within(root).queryByRole('list')).not.toBeInTheDocument()
  })

  it('groups rows by department with the ungrouped ones last', () => {
    render(<ServiceGridList services={services} grouped />)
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
    expect(within(section()).getAllByRole('list')).toHaveLength(3)
  })

  it('filters by department from a labelled toggle group', async () => {
    const user = userEvent.setup()
    render(<ServiceGridList services={services} filterable />)
    const group = screen.getByRole('radiogroup', { name: 'Department' })
    await user.click(within(group).getByRole('radio', { name: 'Diagnostics' }))
    expect(rows().map((li) => li.textContent)).toEqual([expect.stringContaining('X-ray')])
    await user.click(within(group).getByRole('radio', { name: 'All' }))
    expect(rows()).toHaveLength(4)
  })

  it('caps the list and shows all on request', async () => {
    const user = userEvent.setup()
    render(<ServiceGridList services={services} max={2} />)
    expect(rows()).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Show all 4 services' }))
    expect(rows()).toHaveLength(4)
    expect(screen.queryByRole('button', { name: /Show all/ })).not.toBeInTheDocument()
  })

  it('makes rows without a link buttons that work from the keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<ServiceGridList services={services} onSelect={onSelect} />)
    const derm = screen.getByRole('button', { name: /Dermatology/ })
    await user.click(derm)
    expect(onSelect).toHaveBeenLastCalledWith(services[1])
    derm.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(2)
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    expect(screen.getByRole('link', { name: /Cardiology/ })).toBeInTheDocument()
  })

  it('accepts the grid props and forwards the rest to the root', () => {
    render(
      <ServiceGridList
        services={services}
        columns={4}
        footer={<a href="/services">All services</a>}
        className="extra"
        data-testid="list"
      />,
    )
    expect(screen.getByTestId('list')).toHaveClass('extra')
    expect(screen.getByTestId('list')).not.toHaveAttribute('columns')
    expect(screen.getByRole('link', { name: 'All services' })).toBeInTheDocument()
  })

  it.each<ServiceGridListVariant>(['default', 'muted', 'plain'])(
    'renders the same content in the %s look, dense or not',
    (variant) => {
      const { rerender } = render(<ServiceGridList services={services} variant={variant} />)
      expect(section()).toHaveAttribute('data-variant', variant)
      expect(rows()).toHaveLength(4)
      expect(within(section()).getByText('Featured')).toBeInTheDocument()
      expect(within(section()).getByText('Heart and vascular care.')).toBeInTheDocument()
      rerender(<ServiceGridList services={services} variant={variant} dense />)
      expect(section()).toHaveAttribute('data-dense', 'true')
      expect(rows()).toHaveLength(4)
      expect(within(section()).getByText('Featured')).toBeInTheDocument()
      expect(within(section()).queryByText('Heart and vascular care.')).not.toBeInTheDocument()
    },
  )

  it('exports the variant map with default as the house look', () => {
    expect(serviceGridListVariants({ variant: 'muted' })).toContain('bg-muted/40')
    expect(serviceGridListVariants()).not.toContain('bg-muted/40')
  })
})
