// Header and footer navigation: the menus, the current-item rule and client-side internal links.
import type { MouseEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import type { NavGroup, NavItem } from '@/lib/medkit'

export const nav: NavItem[] = [
  { id: 'departments', label: 'Departments', href: '/departments' },
  { id: 'doctors', label: 'Find a doctor', href: '/doctors' },
  {
    id: 'patients',
    label: 'Patients & visitors',
    items: [
      { id: 'visiting', label: 'Visiting hours & admissions', href: '/patients-visitors' },
      { id: 'insurance', label: 'Insurance', href: '/insurance' },
      { id: 'faq', label: 'Questions', href: '/faq' },
      { id: 'emergency', label: 'Emergency', href: '/emergency' },
    ],
  },
  { id: 'locations', label: 'Locations', href: '/locations' },
  { id: 'news', label: 'News', href: '/news' },
]

export const footerGroups: NavGroup[] = [
  {
    label: 'Care',
    items: [
      { id: 'departments', label: 'Departments', href: '/departments' },
      { id: 'doctors', label: 'Find a doctor', href: '/doctors' },
      { id: 'emergency', label: 'Emergency', href: '/emergency' },
      { id: 'appointments', label: 'Request an appointment', href: '/appointments' },
    ],
  },
  {
    label: 'Patients & visitors',
    items: [
      { id: 'visiting', label: 'Visiting hours & admissions', href: '/patients-visitors' },
      { id: 'insurance', label: 'Insurance accepted', href: '/insurance' },
      { id: 'faq', label: 'Questions', href: '/faq' },
      { id: 'locations', label: 'Locations', href: '/locations' },
    ],
  },
  {
    label: 'About',
    items: [
      { id: 'news', label: 'News', href: '/news' },
      { id: 'contact', label: 'Contact', href: '/contact' },
    ],
  },
]

export const legal: NavItem[] = [
  { id: 'privacy', label: 'Privacy', href: '/privacy' },
  { id: 'accessibility', label: 'Accessibility', href: '/accessibility' },
]

/** The id of the nav item for the current path, so the header marks it. */
export function currentNavId(pathname: string): string | undefined {
  const match = [...nav, ...nav.flatMap((item) => item.items ?? [])].find(
    (item) => item.href && item.href !== '/' && pathname.startsWith(item.href),
  )
  if (!match) return undefined
  const parent = nav.find((item) => item.items?.some((child) => child.id === match.id))
  return parent?.id ?? match.id
}

/**
 * Routes clicks on internal links (`href` starting with "/") through the router instead of a
 * full page load. MedKit blocks render plain anchors from the `href` fields of their records,
 * so one handler on the layout makes every one of them client-side.
 */
export function useInternalLinks(): (event: MouseEvent<HTMLElement>) => void {
  const navigate = useNavigate()
  return (event) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = (event.target as HTMLElement).closest('a[href]')
    if (!(anchor instanceof HTMLAnchorElement)) return
    if (anchor.target && anchor.target !== '_self') return
    const href = anchor.getAttribute('href') ?? ''
    if (!href.startsWith('/') || href.startsWith('//')) return
    event.preventDefault()
    void navigate({ to: href })
  }
}
