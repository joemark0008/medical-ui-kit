import { render, screen, within } from '@testing-library/react'
import { CalendarCheck } from 'lucide-react'
import {
  ClinicHeroCentered,
  clinicHeroCenteredVariants,
  type ClinicHeroCenteredVariant,
} from './clinic-hero-centered'

// Fictional clinic.
const base = {
  eyebrow: 'Family medicine in Quezon City',
  headline: 'Care for every family, close to home',
  copy: 'Same-week appointments, extended hours and doctors who take time to listen.',
  primaryAction: { label: 'Book an appointment', href: '/book', icon: CalendarCheck },
  secondaryAction: { label: 'See our services', href: '/services' },
  facts: [
    { label: 'Open today', value: '08:00–17:00' },
    { label: 'Walk-ins', value: 'Welcome' },
  ],
  accreditations: [
    { label: 'DOH licensed', href: 'https://example.org/doh' },
    { label: 'PhilHealth accredited', logoUrl: '/philhealth.svg' },
  ],
}

describe('ClinicHeroCentered', () => {
  it('is a section labelled by the h1 headline with eyebrow and copy', () => {
    render(<ClinicHeroCentered {...base} />)
    const hero = screen.getByRole('region', { name: base.headline })
    expect(hero).toHaveAttribute('data-slot', 'clinic-hero-centered')
    expect(within(hero).getByRole('heading', { level: 1, name: base.headline })).toBeInTheDocument()
    expect(within(hero).getByText(base.eyebrow)).toBeInTheDocument()
    expect(within(hero).getByText(base.copy)).toBeInTheDocument()
  })

  it('can demote the headline to an h2', () => {
    render(<ClinicHeroCentered headline="Urgent care" headingLevel={2} />)
    expect(screen.getByRole('heading', { level: 2, name: 'Urgent care' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument()
  })

  it('renders the actions as links', () => {
    render(<ClinicHeroCentered {...base} />)
    expect(screen.getByRole('link', { name: 'Book an appointment' })).toHaveAttribute(
      'href',
      '/book',
    )
    expect(screen.getByRole('link', { name: 'See our services' })).toHaveAttribute(
      'href',
      '/services',
    )
  })

  it('lists facts as a description list', () => {
    render(<ClinicHeroCentered {...base} />)
    const terms = screen.getAllByRole('term').map((el) => el.textContent)
    const values = screen.getAllByRole('definition').map((el) => el.textContent)
    expect(terms).toEqual(['Open today', 'Walk-ins'])
    expect(values).toEqual(['08:00–17:00', 'Welcome'])
  })

  it('shows the trust line as logos or names, linked when given', () => {
    render(<ClinicHeroCentered {...base} />)
    expect(screen.getByText('Accredited by')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'DOH licensed' })).toHaveAttribute(
      'href',
      'https://example.org/doh',
    )
    expect(screen.getByRole('img', { name: 'PhilHealth accredited' })).toHaveAttribute(
      'src',
      '/philhealth.svg',
    )
  })

  it('turns the image into a full-bleed backdrop that keeps its description', () => {
    render(<ClinicHeroCentered {...base} image={{ src: '/lobby.jpg', alt: 'Clinic lobby' }} />)
    const hero = screen.getByRole('region', { name: base.headline })
    expect(hero).toHaveAttribute('data-backdrop', 'true')
    const img = within(hero).getByRole('img', { name: 'Clinic lobby' })
    expect(img).toHaveAttribute('src', '/lobby.jpg')
    expect(img).toHaveClass('absolute', 'inset-0')
  })

  it('places other media under the copy instead of the image', () => {
    render(
      <ClinicHeroCentered
        {...base}
        image={{ src: '/lobby.jpg', alt: 'Clinic lobby' }}
        media={<figure aria-label="Map to the clinic" />}
      />,
    )
    const hero = screen.getByRole('region', { name: base.headline })
    expect(hero).not.toHaveAttribute('data-backdrop')
    expect(screen.queryByRole('img', { name: 'Clinic lobby' })).not.toBeInTheDocument()
    const map = screen.getByRole('figure', { name: 'Map to the clinic' })
    expect(
      screen.getByRole('link', { name: 'Book an appointment' }).compareDocumentPosition(map) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('renders a headline alone without empty lists', () => {
    render(<ClinicHeroCentered headline="Urgent care" />)
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.queryByRole('term')).not.toBeInTheDocument()
  })

  it('centres by default and can align to the start', () => {
    const { rerender } = render(<ClinicHeroCentered {...base} />)
    const column = () => screen.getByRole('heading', { level: 1 }).parentElement!.parentElement!
    expect(column()).toHaveClass('items-center', 'text-center')
    rerender(<ClinicHeroCentered {...base} align="start" />)
    expect(column()).toHaveClass('items-start', 'text-start')
  })

  it('exposes the look and density on the root and forwards props', () => {
    render(<ClinicHeroCentered {...base} variant="muted" dense id="hero" className="extra" />)
    const hero = screen.getByRole('region', { name: base.headline })
    expect(hero).toHaveAttribute('data-variant', 'muted')
    expect(hero).toHaveAttribute('data-dense', 'true')
    expect(hero).toHaveAttribute('id', 'hero')
    expect(hero).toHaveClass('extra', 'py-10')
    expect(clinicHeroCenteredVariants({ variant: 'plain' })).not.toContain('bg-')
  })

  it.each<ClinicHeroCenteredVariant>(['default', 'muted', 'plain'])(
    'shows the same content in the %s look',
    (variant) => {
      render(
        <ClinicHeroCentered {...base} variant={variant} image={{ src: '/a.jpg', alt: 'Lobby' }} />,
      )
      const hero = screen.getByRole('region', { name: base.headline })
      expect(hero).toHaveAttribute('data-variant', variant)
      expect(within(hero).getByRole('link', { name: 'Book an appointment' })).toBeInTheDocument()
      expect(within(hero).getAllByRole('term')).toHaveLength(2)
      expect(within(hero).getByRole('img', { name: 'Lobby' })).toBeInTheDocument()
    },
  )
})
