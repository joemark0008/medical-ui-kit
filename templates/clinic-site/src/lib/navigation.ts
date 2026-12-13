// Header and footer config: the brand, the main menu, the footer link groups and the legal links.
import { HeartPulse } from 'lucide-react'
import type { NavGroup, NavItem, SiteBrand } from '@/lib/medkit'

export const brand: SiteBrand = {
  name: 'Sampaguita Family Clinic',
  tagline: 'Care for every family',
  icon: HeartPulse,
  href: '/',
}

export const navigation: NavItem[] = [
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'doctors', label: 'Doctors', href: '/doctors' },
  {
    id: 'patients',
    label: 'For patients',
    items: [
      { id: 'locations', label: 'Hours and locations', href: '/locations' },
      { id: 'insurance', label: 'Insurance', href: '/insurance' },
      { id: 'faq', label: 'Questions', href: '/faq' },
    ],
  },
  { id: 'articles', label: 'Health articles', href: '/articles' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]

export const footerGroups: NavGroup[] = [
  {
    id: 'services',
    label: 'Services',
    items: [
      { id: 'family', label: 'Family medicine', href: '/services' },
      { id: 'paediatrics', label: 'Paediatrics', href: '/services' },
      { id: 'laboratory', label: 'Laboratory', href: '/services' },
      { id: 'telehealth', label: 'Telehealth', href: '/services' },
    ],
  },
  {
    id: 'patients',
    label: 'For patients',
    items: [
      { id: 'book', label: 'Book an appointment', href: '/book' },
      { id: 'insurance', label: 'Insurance accepted', href: '/insurance' },
      { id: 'faq', label: 'Questions', href: '/faq' },
      { id: 'articles', label: 'Health articles', href: '/articles' },
    ],
  },
]

export const legalLinks: NavItem[] = [
  { id: 'privacy', label: 'Privacy', href: '/faq' },
  { id: 'accessibility', label: 'Accessibility', href: '/contact' },
]
