import { render, screen, within } from '@testing-library/react'
import { CalendarCheck } from 'lucide-react'
import { ClinicHero, clinicHeroVariants } from './clinic-hero'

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

describe('ClinicHero', () => {
  it('is a section labelled by the h1 headline with eyebrow and copy', () => {
    render(<ClinicHero {...base} />)
    const hero = screen.getByRole('region', { name: base.headline })
    expect(hero).toHaveAttribute('data-slot', 'clinic-hero')
    expect(within(hero).getByRole('heading', { level: 1, name: base.headline })).toBeInTheDocument()
    expect(within(hero).getByText(base.eyebrow)).toBeInTheDocument()
    expect(within(hero).getByText(base.copy)).toBeInTheDocument()
  })

  it('can demote the headline to an h2', () => {
    render(<ClinicHero headline="Urgent care" headingLevel={2} />)
    expect(screen.getByRole('heading', { level: 2, name: 'Urgent care' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument()
  })

  it('renders the actions as links', () => {
    render(<ClinicHero {...base} />)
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
    render(<ClinicHero {...base} />)
    expect(screen.getByText('Open today')).toBeInTheDocument()
    expect(screen.getByText('08:00–17:00')).toBeInTheDocument()
    expect(screen.getByText('Walk-ins').tagName).toBe('DT')
  })

  it('shows accreditations as a list with names, links and logos', () => {
    render(<ClinicHero {...base} />)
    expect(screen.getByText('Accredited by')).toBeInTheDocument()
    const list = screen.getByRole('list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(2)
    expect(within(list).getByRole('link', { name: 'DOH licensed' })).toHaveAttribute(
      'href',
      'https://example.org/doh',
    )
    expect(within(list).getByRole('img', { name: 'PhilHealth accredited' })).toHaveAttribute(
      'src',
      '/philhealth.svg',
    )
  })

  it('renders an image with its alt text, or any media instead', () => {
    const { rerender } = render(
      <ClinicHero headline="Welcome" image={{ src: '/lobby.jpg', alt: 'The clinic lobby' }} />,
    )
    expect(screen.getByRole('img', { name: 'The clinic lobby' })).toHaveAttribute(
      'src',
      '/lobby.jpg',
    )
    rerender(<ClinicHero headline="Welcome" media={<video data-testid="tour" />} />)
    expect(screen.getByTestId('tour')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('renders nothing optional when only the headline is given', () => {
    render(<ClinicHero headline="Welcome" />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText('Accredited by')).not.toBeInTheDocument()
  })

  it('exposes the look and density on the root and forwards props', () => {
    render(<ClinicHero headline="Welcome" variant="muted" dense id="hero" className="extra" />)
    const hero = screen.getByRole('region', { name: 'Welcome' })
    expect(hero).toHaveAttribute('data-variant', 'muted')
    expect(hero).toHaveAttribute('data-dense', 'true')
    expect(hero).toHaveAttribute('id', 'hero')
    expect(hero).toHaveClass('extra')
    expect(clinicHeroVariants({ variant: 'plain' })).not.toContain('bg-')
  })
})
