import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Location, Practitioner } from '@/lib/medkit'
import { DoctorCardRow, doctorCardRowVariants, type DoctorCardRowVariant } from './doctor-card-row'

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

const row = (name = ana.name) => screen.getByRole('article', { name })

/** The `dd` that follows the `dt` with this label. */
function fact(root: HTMLElement, label: string) {
  return within(root).getByText(label, { selector: 'dt' }).nextElementSibling
}

describe('DoctorCardRow', () => {
  it('shows identity, availability and the facts as labelled lines', () => {
    render(<DoctorCardRow practitioner={ana} locations={locations} />)
    const root = row()
    expect(root).toHaveAttribute('data-slot', 'doctor-card-row')
    expect(
      within(root).getByRole('heading', { level: 3, name: /Dr\. Ana Reyes, MD, FPCP/ }),
    ).toBeInTheDocument()
    expect(within(root).getByText('AR')).toBeInTheDocument()
    expect(within(root).getByText('Consultant cardiologist')).toBeInTheDocument()
    expect(fact(root, 'Specialties')).toHaveTextContent('Cardiology, Internal medicine')
    expect(fact(root, 'Speaks')).toHaveTextContent('English, Filipino')
    expect(fact(root, 'Sees patients at')).toHaveTextContent('Main clinic, North branch')
    expect(within(root).getByText('Accepting new patients')).toBeInTheDocument()
    expect(within(root).getByText('Telehealth available')).toBeInTheDocument()
    expect(within(root).getByText(/practised cardiology/)).toBeInTheDocument()
  })

  it('ends with the booking and profile links', () => {
    render(<DoctorCardRow practitioner={ana} />)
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
    render(<DoctorCardRow practitioner={luis} headingLevel={2} />)
    const root = row(luis.name)
    expect(
      within(root).getByRole('heading', { level: 2, name: 'Dr. Luis Villanueva' }),
    ).toBeInTheDocument()
    expect(within(root).getByText('Not accepting new patients')).toBeInTheDocument()
    expect(fact(root, 'Sees patients at')).toHaveTextContent('elsewhere')
    expect(within(root).queryByText('Speaks')).not.toBeInTheDocument()
    expect(within(root).queryByText('Telehealth available')).not.toBeInTheDocument()
    expect(within(root).queryByRole('link')).not.toBeInTheDocument()
  })

  it('says nothing about new patients when the record does not', () => {
    render(<DoctorCardRow practitioner={{ ...luis, acceptingNewPatients: undefined }} />)
    expect(screen.queryByText(/new patients/)).not.toBeInTheDocument()
  })

  it('is a button when onSelect is given, from the keyboard too, and links inside do not select', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<DoctorCardRow practitioner={ana} onSelect={onSelect} />)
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
    render(<DoctorCardRow practitioner={ana} actions={<button type="button">Message</button>} />)
    expect(screen.getByRole('button', { name: 'Message' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Book an appointment' })).not.toBeInTheDocument()
  })

  it('shows a busy placeholder while loading', () => {
    render(<DoctorCardRow practitioner={ana} loading />)
    const root = screen.getByRole('article', { name: 'Loading doctor' })
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(within(root).queryByText(ana.name)).not.toBeInTheDocument()
  })

  it('forwards props and merges the class name', () => {
    render(<DoctorCardRow practitioner={ana} className="extra" data-testid="row" />)
    expect(screen.getByTestId('row')).toHaveClass('extra', 'bg-card')
  })

  it.each<DoctorCardRowVariant>(['default', 'plain', 'outline'])(
    'keeps the content in the %s look, dense included',
    (variant) => {
      const { rerender } = render(
        <DoctorCardRow practitioner={ana} locations={locations} variant={variant} />,
      )
      expect(row()).toHaveAttribute('data-variant', variant)
      expect(fact(row(), 'Specialties')).toHaveTextContent('Cardiology, Internal medicine')
      expect(within(row()).getByText(/practised cardiology/)).toBeInTheDocument()
      rerender(<DoctorCardRow practitioner={ana} locations={locations} variant={variant} dense />)
      expect(row()).toHaveAttribute('data-dense', 'true')
      expect(fact(row(), 'Specialties')).toHaveTextContent('Cardiology, Internal medicine')
      expect(within(row()).getByText('Accepting new patients')).toBeInTheDocument()
      expect(within(row()).getByRole('link', { name: 'Book an appointment' })).toBeInTheDocument()
      expect(within(row()).queryByText(/practised cardiology/)).not.toBeInTheDocument()
    },
  )

  it('exports the variant map with default as the house look', () => {
    expect(doctorCardRowVariants()).toContain('bg-card')
    expect(doctorCardRowVariants({ variant: 'plain' })).not.toContain('border')
  })
})
