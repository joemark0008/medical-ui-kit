import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HeartPulse } from 'lucide-react'
import type { NavItem, SiteBrand } from '@/lib/medkit'
import { SiteHeader, siteHeaderVariants } from './site-header'

// Fictional clinic.
const brand: SiteBrand = {
  name: 'Sampaguita Medical Center',
  tagline: 'Care for every family',
  icon: HeartPulse,
  href: '/',
}

const items: NavItem[] = [
  { id: 'services', label: 'Services', href: '/services' },
  {
    id: 'patients',
    label: 'For patients',
    items: [
      { id: 'hours', label: 'Hours and locations', href: '/locations' },
      { id: 'insurance', label: 'Insurance', href: '/insurance' },
    ],
  },
  { id: 'doctors', label: 'Doctors', href: '/doctors' },
]

function renderHeader(extra: Partial<React.ComponentProps<typeof SiteHeader>> = {}) {
  return render(
    <SiteHeader
      brand={brand}
      items={items}
      phone="+63 900 000 0000"
      emergency={{ phone: '+63 900 000 0911' }}
      cta={{ label: 'Book an appointment', href: '/book' }}
      currentId="doctors"
      {...extra}
    />,
  )
}

describe('SiteHeader', () => {
  it('is a banner with the brand link and the main navigation', () => {
    renderHeader()
    const header = screen.getByRole('banner')
    expect(header).toHaveAttribute('data-slot', 'site-header')
    expect(within(header).getByRole('link', { name: /Sampaguita Medical Center/ })).toHaveAttribute(
      'href',
      '/',
    )
    const nav = within(header).getAllByRole('navigation', { name: 'Main' })[0]!
    expect(within(nav).getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services')
    expect(within(nav).getByRole('link', { name: 'Doctors' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(nav).getByRole('button', { name: 'For patients' })).toBeInTheDocument()
  })

  it('shows the phone as a call link, the emergency line in words and the call to action', () => {
    renderHeader()
    const call = screen.getAllByRole('link', { name: 'Call +63 900 000 0000' })[0]!
    expect(call).toHaveAttribute('href', 'tel:+639000000000')
    const emergency = screen.getAllByRole('link', { name: 'Emergency +63 900 000 0911' })[0]!
    expect(emergency).toHaveAttribute('href', 'tel:+639000000911')
    expect(screen.getAllByRole('link', { name: 'Book an appointment' })[0]).toHaveAttribute(
      'href',
      '/book',
    )
  })

  it('opens the sub-items from the keyboard', async () => {
    const user = userEvent.setup()
    renderHeader()
    const trigger = screen.getByRole('button', { name: 'For patients' })
    trigger.focus()
    await user.keyboard('{Enter}')
    expect(await screen.findByRole('link', { name: 'Hours and locations' })).toHaveAttribute(
      'href',
      '/locations',
    )
  })

  it('opens a drawer with the same items, phone and call to action', async () => {
    const user = userEvent.setup()
    renderHeader()
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = await screen.findByRole('dialog', { name: 'Sampaguita Medical Center' })
    const nav = within(dialog).getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Services' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Insurance' })).toHaveAttribute(
      'href',
      '/insurance',
    )
    expect(within(nav).getByRole('link', { name: 'Doctors' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(dialog).getByRole('link', { name: 'Call +63 900 000 0000' })).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: 'Book an appointment' })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('reports navigation and lets the handler cancel the browser navigation', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn((_item, event) => event.preventDefault())
    renderHeader({ onNavigate })
    await user.click(screen.getByRole('link', { name: 'Services' }))
    expect(onNavigate).toHaveBeenCalledWith(items[0], expect.anything())
  })

  it('renders a logo image instead of the icon and name when given', () => {
    renderHeader({
      brand: { ...brand, logoUrl: '/logo.svg', logoAlt: 'Sampaguita Medical Center logo' },
    })
    expect(screen.getByRole('img', { name: 'Sampaguita Medical Center logo' })).toHaveAttribute(
      'src',
      '/logo.svg',
    )
  })

  it('hides the menu button when there is nothing to put in the drawer', () => {
    render(<SiteHeader brand={brand} items={[]} />)
    expect(screen.queryByRole('button', { name: 'Open menu' })).not.toBeInTheDocument()
  })

  it('exposes the look and density on the root and forwards props', () => {
    renderHeader({ variant: 'muted', dense: true, sticky: true, id: 'top', className: 'extra' })
    const header = screen.getByRole('banner')
    expect(header).toHaveAttribute('data-variant', 'muted')
    expect(header).toHaveAttribute('data-dense', 'true')
    expect(header).toHaveAttribute('id', 'top')
    expect(header).toHaveClass('extra', 'sticky')
    expect(siteHeaderVariants({ variant: 'plain' })).not.toContain('border-b')
  })
})
