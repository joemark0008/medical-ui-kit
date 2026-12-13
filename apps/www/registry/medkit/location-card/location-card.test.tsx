import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Location } from '@/lib/medkit'
import { LocationCard, LocationList, locationCardVariants } from './location-card'

// Fictional sites.
const main: Location = {
  id: 'main',
  name: 'Rizal Avenue Clinic',
  primary: true,
  address: {
    line1: '12 Rizal Ave',
    city: 'Quezon City',
    region: 'Metro Manila',
    postalCode: '1100',
  },
  phone: '+63 900 000 0100',
  fax: '+63 900 000 0101',
  email: 'rizal@example.org',
  mapUrl: 'https://maps.example.org/rizal',
  mapEmbedUrl: 'https://maps.example.org/embed/rizal',
  hours: {
    timeZone: 'Asia/Manila',
    regular: [{ day: 1, ranges: [{ open: '08:00', close: '17:00' }] }],
  },
  parking: 'Free parking behind the building',
  transit: 'LRT-1 Doroteo Jose, 5 minutes on foot',
  accessibility: 'Step-free entrance and lift',
  services: ['Family medicine', 'Laboratory'],
}

const north: Location = {
  id: 'north',
  name: 'North Branch',
  address: { line1: '5 Katipunan Ave', city: 'Quezon City' },
  phone: '+63 900 000 0200',
}

// Monday 14 Dec 2026, 09:30 in Manila.
const now = new Date('2026-12-14T01:30:00Z')

describe('LocationCard', () => {
  it('renders the name, address, links and the main-location word', () => {
    render(<LocationCard location={main} now={now} />)
    const card = screen.getByRole('region', { name: 'Rizal Avenue Clinic' })
    expect(card).toHaveAttribute('data-slot', 'location-card')
    expect(within(card).getByRole('heading', { name: 'Rizal Avenue Clinic' })).toBeInTheDocument()
    expect(within(card).getByText('Main location')).toBeInTheDocument()
    expect(within(card).getByText(/12 Rizal Ave/)).toHaveTextContent(
      'Quezon City, Metro Manila 1100',
    )
    const directions = within(card).getByRole('link', { name: /Get directions/ })
    expect(directions).toHaveAttribute('href', 'https://maps.example.org/rizal')
    expect(directions).toHaveAttribute('target', '_blank')
    expect(directions).toHaveAttribute('rel', 'noopener noreferrer')
    expect(directions).toHaveTextContent('(opens in a new tab)')
    expect(within(card).getByRole('link', { name: /\+63 900 000 0100/ })).toHaveAttribute(
      'href',
      'tel:+639000000100',
    )
    expect(within(card).getByRole('link', { name: /rizal@example.org/ })).toHaveAttribute(
      'href',
      'mailto:rizal@example.org',
    )
    expect(within(card).getByText(/\+63 900 000 0101/)).toBeInTheDocument()
  })

  it("shows today's hours with the open state, and no hours line without a record", () => {
    render(<LocationCard location={main} now={now} />)
    expect(screen.getByText('Open now')).toBeInTheDocument()
    expect(screen.getByText('Today: 08:00–17:00')).toBeInTheDocument()
    render(<LocationCard location={north} now={now} />)
    const card = screen.getByRole('region', { name: 'North Branch' })
    expect(within(card).queryByText(/Today:/)).not.toBeInTheDocument()
  })

  it('lists access notes as a description list and services as badges', () => {
    render(<LocationCard location={main} now={now} />)
    expect(screen.getByText('Parking').tagName).toBe('DT')
    expect(screen.getByText('Free parking behind the building').tagName).toBe('DD')
    expect(screen.getByText('Public transport')).toBeInTheDocument()
    expect(screen.getByText('Accessibility')).toBeInTheDocument()
    const services = screen.getByRole('list', { name: 'Services here' })
    expect(within(services).getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('Family medicine')).toBeInTheDocument()
    expect(screen.getByText('Laboratory')).toBeInTheDocument()
  })

  it('embeds the map only when asked and only with an embed URL', () => {
    const { rerender } = render(<LocationCard location={main} now={now} />)
    expect(screen.getByTitle('Map of Rizal Avenue Clinic')).toHaveAttribute(
      'src',
      'https://maps.example.org/embed/rizal',
    )
    rerender(<LocationCard location={main} now={now} showMap={false} />)
    expect(screen.queryByTitle('Map of Rizal Avenue Clinic')).not.toBeInTheDocument()
    rerender(<LocationCard location={north} now={now} />)
    expect(screen.queryByTitle(/Map of/)).not.toBeInTheDocument()
  })

  it('is a button when onSelect is given, from the mouse and the keyboard, and links do not select', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <LocationCard
        location={north}
        now={now}
        onSelect={onSelect}
        actions={<button>Call</button>}
      />,
    )
    const card = screen.getByRole('button', { name: 'North Branch' })
    await user.click(card)
    card.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    expect(onSelect).toHaveBeenLastCalledWith(north)
    await user.click(screen.getByRole('button', { name: 'Call' }))
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('shows placeholders while loading', () => {
    render(<LocationCard location={main} loading />)
    const card = screen.getByRole('region', { name: 'Loading location' })
    expect(card).toHaveAttribute('aria-busy', 'true')
    expect(within(card).queryByText('Rizal Avenue Clinic')).not.toBeInTheDocument()
  })

  it('offers the looks from locationCardVariants and a dense mode without notes or services', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = render(<LocationCard location={main} now={now} variant={variant} />)
      const card = screen.getByRole('region', { name: 'Rizal Avenue Clinic' })
      expect(card).toHaveAttribute('data-variant', variant)
      expect(card).toHaveClass(...locationCardVariants({ variant }).split(' '))
      unmount()
    }
    render(<LocationCard location={main} now={now} dense layout="horizontal" />)
    const card = screen.getByRole('region', { name: 'Rizal Avenue Clinic' })
    expect(card).toHaveAttribute('data-dense', 'true')
    expect(card).toHaveAttribute('data-layout', 'horizontal')
    expect(within(card).queryByText('Parking')).not.toBeInTheDocument()
    expect(within(card).queryByText('Laboratory')).not.toBeInTheDocument()
    expect(within(card).queryByText(/0101/)).not.toBeInTheDocument()
  })
})

describe('LocationList', () => {
  it('lists every location with the main one first, and says when there are none', () => {
    const { rerender } = render(<LocationList locations={[north, main]} now={now} />)
    const items = screen
      .getAllByRole('listitem')
      .filter((item) => within(item).queryByRole('region'))
    expect(
      items.map((item) => within(item).getByRole('region').getAttribute('aria-label')),
    ).toEqual(['Rizal Avenue Clinic', 'North Branch'])
    rerender(<LocationList locations={[]} />)
    expect(screen.getByText('No locations listed')).toBeInTheDocument()
  })
})
