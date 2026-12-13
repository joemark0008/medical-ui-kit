import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Location, Practitioner } from '@/lib/medkit'
import { DoctorCard, doctorCardVariants, type DoctorCardVariant } from './doctor-card'

// Fictional practitioners and sites.
const locations: Location[] = [
  { id: 'main', name: 'Main clinic', address: { line1: '12 Rizal Ave', city: 'Quezon City' } },
  { id: 'north', name: 'North branch', address: { line1: '8 Luna St', city: 'Caloocan' } },
]

const ana: Practitioner = {
  id: 'd1',
  name: 'Dr. Ana Reyes',
  credentials: 'MD, FPCP',
  title: 'Consultant cardiologist',
  specialties: ['Cardiology', 'Internal medicine'],
  languages: ['English', 'Filipino'],
  gender: 'female',
  locationIds: ['main', 'north'],
  acceptingNewPatients: true,
  telehealth: true,
  bio: 'Dr. Reyes has practised cardiology since 2012 and leads the heart clinic.',
  bookHref: '/book/d1',
  profileHref: '/doctors/d1',
}

const luis: Practitioner = {
  id: 'd2',
  name: 'Dr. Luis Villanueva',
  specialties: ['Dermatology'],
  acceptingNewPatients: false,
  locationIds: ['elsewhere'],
}

const card = (name = ana.name) => screen.getByRole('article', { name })

describe('DoctorCard', () => {
  it('shows identity, specialties, languages, locations and availability in words', () => {
    render(<DoctorCard practitioner={ana} locations={locations} />)
    const root = card()
    expect(root).toHaveAttribute('data-slot', 'doctor-card')
    expect(
      within(root).getByRole('heading', { level: 3, name: /Dr\. Ana Reyes, MD, FPCP/ }),
    ).toBeInTheDocument()
    expect(within(root).getByText('AR')).toBeInTheDocument()
    expect(within(root).getByText('Consultant cardiologist')).toBeInTheDocument()
    const specialties = within(root).getByRole('list', { name: 'Specialties' })
    expect(
      within(specialties)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(['Cardiology', 'Internal medicine'])
    expect(within(root).getByText('Speaks')).toBeInTheDocument()
    expect(within(root).getByText('English, Filipino')).toBeInTheDocument()
    expect(within(root).getByText('Main clinic, North branch')).toBeInTheDocument()
    expect(within(root).getByText('Accepting new patients')).toBeInTheDocument()
    expect(within(root).getByText('Telehealth available')).toBeInTheDocument()
    expect(within(root).getByText(/practised cardiology/)).toBeInTheDocument()
  })

  it('links to booking and the profile', () => {
    render(<DoctorCard practitioner={ana} />)
    expect(screen.getByRole('link', { name: 'Book an appointment' })).toHaveAttribute(
      'href',
      '/book/d1',
    )
    expect(screen.getByRole('link', { name: 'View profile' })).toHaveAttribute(
      'href',
      '/doctors/d1',
    )
  })

  it('says "Not accepting new patients", shows unknown location ids as given and omits empty facts', () => {
    render(<DoctorCard practitioner={luis} headingLevel={2} />)
    const root = card(luis.name)
    expect(
      within(root).getByRole('heading', { level: 2, name: 'Dr. Luis Villanueva' }),
    ).toBeInTheDocument()
    expect(within(root).getByText('Not accepting new patients')).toBeInTheDocument()
    expect(within(root).getByText('elsewhere')).toBeInTheDocument()
    expect(within(root).queryByText('Speaks')).not.toBeInTheDocument()
    expect(within(root).queryByText('Telehealth available')).not.toBeInTheDocument()
    expect(within(root).queryByRole('link')).not.toBeInTheDocument()
  })

  it('says nothing about new patients when the record does not', () => {
    render(<DoctorCard practitioner={{ ...luis, acceptingNewPatients: undefined }} />)
    expect(screen.queryByText(/new patients/)).not.toBeInTheDocument()
  })

  it('is a button when onSelect is given, from the keyboard too, and links inside do not select', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<DoctorCard practitioner={ana} onSelect={onSelect} />)
    const root = screen.getByRole('button', { name: ana.name })
    await user.click(root)
    expect(onSelect).toHaveBeenCalledWith(ana)
    root.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    await user.click(screen.getByRole('link', { name: 'View profile' }))
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('renders the actions slot instead of the default links', () => {
    render(<DoctorCard practitioner={ana} actions={<button type="button">Message</button>} />)
    expect(screen.getByRole('button', { name: 'Message' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Book an appointment' })).not.toBeInTheDocument()
  })

  it('shows a busy placeholder while loading', () => {
    render(<DoctorCard practitioner={ana} loading />)
    const root = screen.getByRole('article', { name: 'Loading doctor' })
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(within(root).queryByText(ana.name)).not.toBeInTheDocument()
  })

  it.each<DoctorCardVariant>(['default', 'plain', 'outline'])(
    'keeps the content in the %s look, dense and horizontal included',
    (variant) => {
      const { rerender } = render(<DoctorCard practitioner={ana} variant={variant} />)
      expect(card()).toHaveAttribute('data-variant', variant)
      expect(card()).toHaveAttribute('data-layout', 'vertical')
      rerender(<DoctorCard practitioner={ana} variant={variant} dense layout="horizontal" />)
      expect(card()).toHaveAttribute('data-dense', 'true')
      expect(card()).toHaveAttribute('data-layout', 'horizontal')
      expect(within(card()).getByText('Accepting new patients')).toBeInTheDocument()
      expect(within(card()).queryByText(/practised cardiology/)).not.toBeInTheDocument()
    },
  )

  it('exports the variant map with default as the house look', () => {
    expect(doctorCardVariants()).toContain('bg-card')
    expect(doctorCardVariants({ variant: 'plain' })).not.toContain('border')
  })
})
