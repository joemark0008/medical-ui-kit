import { render, screen, within } from '@testing-library/react'
import { HeartPulse, Share2 } from 'lucide-react'
import type { NavGroup, OpeningHours, SiteBrand } from '@/lib/medkit'
import { SiteFooter, siteFooterVariants } from './site-footer'

// Fictional clinic.
const brand: SiteBrand = { name: 'Sampaguita Medical Center', icon: HeartPulse, href: '/' }

const groups: NavGroup[] = [
  {
    label: 'Services',
    items: [
      { id: 'family', label: 'Family medicine', href: '/services/family' },
      { id: 'labs', label: 'Laboratory', href: '/services/labs' },
    ],
  },
  { label: 'About', items: [{ id: 'team', label: 'Our doctors', href: '/doctors' }] },
]

const hours: OpeningHours = {
  regular: [
    { day: 1, ranges: [{ open: '08:00', close: '17:00' }] },
    { day: 6, ranges: [{ open: '09:00', close: '12:00' }] },
  ],
  emergency: 'Emergency line open 24 hours',
}

const full = {
  brand,
  description: 'A family clinic with two sites in Quezon City.',
  groups,
  contact: {
    phone: '+63 900 000 0000',
    emergencyPhone: '+63 900 000 0911',
    email: 'hello@example.org',
    address: { line1: '12 Rizal Ave', city: 'Quezon City', postalCode: '1100' },
  },
  social: [{ label: 'Facebook', href: 'https://example.org/fb', icon: Share2 }],
  legal: [
    { id: 'privacy', label: 'Privacy', href: '/privacy' },
    { id: 'a11y', label: 'Accessibility', href: '/accessibility' },
  ],
  copyright: '© 2026 Sampaguita Medical Center',
  note: 'This site provides general information, not medical advice.',
}

describe('SiteFooter', () => {
  it('is a contentinfo landmark with the brand link and description', () => {
    render(<SiteFooter {...full} />)
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveAttribute('data-slot', 'site-footer')
    expect(within(footer).getByRole('link', { name: /Sampaguita Medical Center/ })).toHaveAttribute(
      'href',
      '/',
    )
    expect(within(footer).getByText(full.description)).toBeInTheDocument()
  })

  it('renders each link group as a named navigation', () => {
    render(<SiteFooter {...full} />)
    const services = screen.getByRole('navigation', { name: 'Services' })
    expect(
      within(services).getByRole('heading', { level: 2, name: 'Services' }),
    ).toBeInTheDocument()
    expect(within(services).getByRole('link', { name: 'Laboratory' })).toHaveAttribute(
      'href',
      '/services/labs',
    )
    expect(
      within(screen.getByRole('navigation', { name: 'About' })).getByRole('link', {
        name: 'Our doctors',
      }),
    ).toBeInTheDocument()
  })

  it('shows contact facts with call and mail links and the address in lines', () => {
    render(<SiteFooter {...full} />)
    const contact = screen.getByRole('region', { name: 'Contact' })
    expect(within(contact).getByRole('link', { name: '+63 900 000 0000' })).toHaveAttribute(
      'href',
      'tel:+639000000000',
    )
    expect(within(contact).getByRole('link', { name: '+63 900 000 0911' })).toHaveAttribute(
      'href',
      'tel:+639000000911',
    )
    expect(within(contact).getByRole('link', { name: 'hello@example.org' })).toHaveAttribute(
      'href',
      'mailto:hello@example.org',
    )
    expect(within(contact).getByText('Emergency')).toBeInTheDocument()
    expect(within(contact).getByText(/12 Rizal Ave/)).toHaveTextContent(
      '12 Rizal Ave Quezon City 1100',
    )
  })

  it('shows an hours summary, or the weekly hours with closed days and the emergency line', () => {
    const { rerender } = render(<SiteFooter brand={brand} hoursSummary="Mon–Fri 08:00–17:00" />)
    expect(
      within(screen.getByRole('region', { name: 'Hours' })).getByText('Mon–Fri 08:00–17:00'),
    ).toBeInTheDocument()
    rerender(<SiteFooter brand={brand} hours={hours} />)
    const region = screen.getByRole('region', { name: 'Hours' })
    expect(within(region).getByText('Mon')).toBeInTheDocument()
    expect(within(region).getByText('08:00–17:00')).toBeInTheDocument()
    expect(within(region).getAllByText('Closed')).toHaveLength(5)
    expect(within(region).getByText('Emergency line open 24 hours')).toBeInTheDocument()
  })

  it('gives social links their network name and lists the legal links', () => {
    render(<SiteFooter {...full} />)
    expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
      'href',
      'https://example.org/fb',
    )
    const legal = screen.getByRole('navigation', { name: 'Legal' })
    expect(within(legal).getByRole('link', { name: 'Accessibility' })).toHaveAttribute(
      'href',
      '/accessibility',
    )
    expect(screen.getByText(full.copyright)).toBeInTheDocument()
    expect(screen.getByText(full.note)).toBeInTheDocument()
  })

  it('renders only the brand when nothing else is given', () => {
    render(<SiteFooter brand={{ name: 'Clinic' }} />)
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Clinic')
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
  })

  it('exposes the look and density on the root and forwards props', () => {
    render(<SiteFooter brand={brand} variant="inverted" dense id="bottom" className="extra" />)
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveAttribute('data-variant', 'inverted')
    expect(footer).toHaveAttribute('data-dense', 'true')
    expect(footer).toHaveAttribute('id', 'bottom')
    expect(footer).toHaveClass('extra', 'bg-sidebar')
    expect(siteFooterVariants({ variant: 'plain' })).toContain('bg-background')
  })
})
