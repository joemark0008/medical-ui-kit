import { render, screen, within } from '@testing-library/react'
import { HeartPulse, Share2 } from 'lucide-react'
import type { NavGroup, OpeningHours, SiteBrand } from '@/lib/medkit'
import {
  SiteFooterCompact,
  siteFooterCompactHours,
  siteFooterCompactVariants,
  type SiteFooterCompactVariant,
} from './site-footer-compact'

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
  {
    label: 'About',
    items: [
      { id: 'team', label: 'Our doctors', href: '/doctors' },
      { id: 'labs', label: 'Laboratory', href: '/services/labs' },
    ],
  },
]

const hours: OpeningHours = {
  regular: [1, 2, 3, 4, 5].map((day) => ({
    day: day as 1,
    ranges: [{ open: '08:00', close: '17:00' }],
  })),
  emergency: 'Emergency line open 24 hours',
}
hours.regular.push({ day: 6, ranges: [{ open: '09:00', close: '12:00' }] })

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

describe('SiteFooterCompact', () => {
  it('is a contentinfo landmark with the brand link', () => {
    render(<SiteFooterCompact {...full} />)
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveAttribute('data-slot', 'site-footer-compact')
    expect(within(footer).getByRole('link', { name: /Sampaguita Medical Center/ })).toHaveAttribute(
      'href',
      '/',
    )
  })

  it('puts every link group into one named inline navigation, each link once', () => {
    render(<SiteFooterCompact {...full} />)
    const nav = screen.getByRole('navigation', { name: 'Footer' })
    expect(
      within(nav)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['Family medicine', 'Laboratory', 'Our doctors'])
    expect(within(nav).getByRole('link', { name: 'Laboratory' })).toHaveAttribute(
      'href',
      '/services/labs',
    )
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })

  it('shows contact as call and mail links, the emergency line in words and the address', () => {
    render(<SiteFooterCompact {...full} />)
    const contact = screen.getByRole('region', { name: 'Contact' })
    expect(within(contact).getByRole('link', { name: 'Call +63 900 000 0000' })).toHaveAttribute(
      'href',
      'tel:+639000000000',
    )
    const emergency = within(contact).getByRole('link', { name: 'Emergency +63 900 000 0911' })
    expect(emergency).toHaveAttribute('href', 'tel:+639000000911')
    expect(within(emergency).getByText('Emergency')).toBeInTheDocument()
    expect(within(contact).getByRole('link', { name: 'Email hello@example.org' })).toHaveAttribute(
      'href',
      'mailto:hello@example.org',
    )
    expect(within(contact).getByText(/12 Rizal Ave, Quezon City 1100/)).toBeInTheDocument()
  })

  it('summarises the weekly hours on one line with the emergency words', () => {
    render(<SiteFooterCompact {...full} hours={hours} />)
    expect(screen.getByText('Mon–Fri 08:00–17:00 · Sat 09:00–12:00 · Sun Closed')).toBeVisible()
    expect(screen.getByText('Emergency line open 24 hours')).toBeInTheDocument()
    expect(siteFooterCompactHours({ regular: [] })).toBe('Mon–Sun Closed')
  })

  it('prefers the hours summary when both are given', () => {
    render(<SiteFooterCompact {...full} hours={hours} hoursSummary="Mon–Sat 08:00–17:00" />)
    expect(screen.getByText('Mon–Sat 08:00–17:00')).toBeInTheDocument()
    expect(screen.queryByText(/Sun Closed/)).not.toBeInTheDocument()
  })

  it('names the social links and the legal navigation, with copyright and note', () => {
    render(<SiteFooterCompact {...full} />)
    expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
      'href',
      'https://example.org/fb',
    )
    const legal = screen.getByRole('navigation', { name: 'Legal' })
    expect(within(legal).getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy')
    expect(screen.getByText(full.copyright)).toBeInTheDocument()
    expect(screen.getByText(full.note)).toBeInTheDocument()
  })

  it('renders only the brand without empty navigations or rules', () => {
    render(<SiteFooterCompact brand={brand} />)
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('exposes the look and density on the root and forwards props', () => {
    render(<SiteFooterCompact {...full} variant="inverted" dense id="foot" className="extra" />)
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveAttribute('data-variant', 'inverted')
    expect(footer).toHaveAttribute('data-dense', 'true')
    expect(footer).toHaveAttribute('id', 'foot')
    expect(footer).toHaveClass('extra', 'py-3')
    expect(siteFooterCompactVariants({ variant: 'inverted' })).toContain('bg-sidebar')
  })

  it.each<SiteFooterCompactVariant>(['default', 'plain', 'inverted'])(
    'shows the same content in the %s look',
    (variant) => {
      render(<SiteFooterCompact {...full} variant={variant} />)
      const footer = screen.getByRole('contentinfo')
      expect(footer).toHaveAttribute('data-variant', variant)
      expect(within(footer).getByRole('navigation', { name: 'Footer' })).toBeInTheDocument()
      expect(within(footer).getByRole('navigation', { name: 'Legal' })).toBeInTheDocument()
      expect(
        within(footer).getByRole('link', { name: 'Emergency +63 900 000 0911' }),
      ).toBeInTheDocument()
    },
  )
})
