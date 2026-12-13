import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Location } from '@/lib/medkit'
import {
  LocationCardCompact,
  LocationListCompact,
  locationCardCompactVariants,
} from './location-card-compact'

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
  mapUrl: 'https://maps.example.org/rizal',
  mapEmbedUrl: 'https://maps.example.org/embed/rizal',
  hours: {
    timeZone: 'Asia/Manila',
    regular: [{ day: 1, ranges: [{ open: '08:00', close: '17:00' }] }],
  },
  parking: 'Free parking behind the building',
  services: ['Family medicine'],
}

const north: Location = {
  id: 'north',
  name: 'North Branch',
  address: { line1: '5 Katipunan Ave', city: 'Quezon City' },
  phone: '+63 900 000 0200',
}

// Monday 14 Dec 2026, 09:30 in Manila.
const now = new Date('2026-12-14T01:30:00Z')

function row(name = 'Rizal Avenue Clinic') {
  return screen.getByRole('region', { name })
}

describe('LocationCardCompact', () => {
  it('shows the name, the main-location word and the address on one line', () => {
    render(<LocationCardCompact location={main} now={now} />)
    const region = row()
    expect(region).toHaveAttribute('data-slot', 'location-card-compact')
    expect(within(region).getByRole('heading', { name: 'Rizal Avenue Clinic' })).toBeVisible()
    expect(within(region).getByText('Main location')).toBeInTheDocument()
    expect(
      within(region).getByText('12 Rizal Ave, Quezon City, Metro Manila 1100'),
    ).toBeInTheDocument()
  })

  it("says the open state in words with today's hours", () => {
    render(<LocationCardCompact location={main} now={now} />)
    const region = row()
    expect(within(region).getByText('Open now')).toBeInTheDocument()
    expect(within(region).getByText('· closes 17:00')).toBeInTheDocument()
    expect(within(region).getByText('Today: 08:00–17:00')).toBeInTheDocument()
  })

  it('offers call and directions buttons named for the site', () => {
    render(<LocationCardCompact location={main} now={now} />)
    const call = screen.getByRole('link', { name: /Call Rizal Avenue Clinic/ })
    expect(call).toHaveAttribute('href', 'tel:+639000000100')
    const directions = screen.getByRole('link', { name: /Directions to Rizal Avenue Clinic/ })
    expect(directions).toHaveAttribute('href', 'https://maps.example.org/rizal')
    expect(directions).toHaveAttribute('target', '_blank')
  })

  it('leaves out the map, the notes and absent parts', () => {
    render(<LocationCardCompact location={north} now={now} showMap layout="horizontal" />)
    const region = row('North Branch')
    expect(region.querySelector('iframe')).toBeNull()
    expect(within(region).queryByText('Main location')).not.toBeInTheDocument()
    expect(within(region).queryByRole('link', { name: /Directions/ })).not.toBeInTheDocument()
    expect(within(region).queryByText('Open now')).not.toBeInTheDocument()
    expect(region).not.toHaveAttribute('layout')
  })

  it('can hide the hours', () => {
    render(<LocationCardCompact location={main} now={now} showHours={false} />)
    expect(screen.queryByText(/Today:/)).not.toBeInTheDocument()
  })

  it('selects through the name button with the mouse or the keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<LocationCardCompact location={main} now={now} onSelect={onSelect} />)
    const name = screen.getByRole('button', { name: 'Rizal Avenue Clinic' })
    await user.click(name)
    name.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(2)
    expect(onSelect).toHaveBeenCalledWith(main)
    await user.click(screen.getByRole('link', { name: /Call/ }))
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('renders actions and forwards props', () => {
    render(
      <LocationCardCompact
        location={main}
        now={now}
        id="site-main"
        className="max-w-xl"
        actions={<button type="button">Book here</button>}
      />,
    )
    const region = row()
    expect(region).toHaveAttribute('id', 'site-main')
    expect(region).toHaveClass('max-w-xl')
    expect(within(region).getByRole('button', { name: 'Book here' })).toBeInTheDocument()
  })

  it('shows placeholders while loading', () => {
    render(<LocationCardCompact location={main} now={now} loading />)
    const region = screen.getByRole('region', { name: 'Loading location' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(within(region).queryByText('Rizal Avenue Clinic')).not.toBeInTheDocument()
  })

  it.each(['default', 'outline', 'flush'] as const)(
    'the %s look keeps the same content',
    (variant) => {
      render(<LocationCardCompact location={main} now={now} variant={variant} dense />)
      const region = row()
      expect(region).toHaveAttribute('data-variant', variant)
      expect(region).toHaveAttribute('data-dense', 'true')
      expect(within(region).getByText('Open now')).toBeInTheDocument()
      expect(within(region).getByRole('link', { name: /Call/ })).toBeInTheDocument()
    },
  )

  it('exports its variants', () => {
    expect(locationCardCompactVariants({ variant: 'flush' })).toContain('border-b')
  })
})

describe('LocationListCompact', () => {
  it('lists the main location first', () => {
    render(<LocationListCompact locations={[north, main]} now={now} />)
    const items = screen.getAllByRole('listitem')
    expect(within(items[0]).getByRole('heading')).toHaveTextContent('Rizal Avenue Clinic')
    expect(within(items[1]).getByRole('heading')).toHaveTextContent('North Branch')
  })

  it('says so when there are no locations', () => {
    render(<LocationListCompact locations={[]} />)
    expect(screen.getByText('No locations listed')).toBeInTheDocument()
  })
})
