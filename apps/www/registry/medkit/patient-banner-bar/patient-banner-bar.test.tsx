import { render, screen, within } from '@testing-library/react'
import { PatientBannerBar, patientBannerBarVariants } from './patient-banner-bar'
import type { Patient } from '@/lib/medkit'

const now = new Date('2026-12-12T00:00:00Z')

const maria: Patient = {
  name: 'Maria Clara Santos',
  mrn: 'MRN-00042',
  dateOfBirth: '1990-04-12',
  sex: 'female',
  allergies: ['Penicillin', 'Latex'],
}

function bar(name = 'Maria Clara Santos') {
  return screen.getByRole('region', { name: `Patient ${name}` })
}

function fact(term: string) {
  const dt = screen.getByText(term, { selector: 'dt' })
  return dt.nextElementSibling as HTMLElement
}

describe('PatientBannerBar', () => {
  it('shows name, sex and age, date of birth and MRN on one bar', () => {
    render(<PatientBannerBar now={now} patient={maria} />)
    const region = bar()
    expect(within(region).getByRole('heading', { name: 'Maria Clara Santos' })).toBeInTheDocument()
    expect(fact('Sex and age')).toHaveTextContent('FFemale·36 y')
    expect(within(fact('Sex and age')).getByTitle('Female')).toBeInTheDocument()
    expect(fact('DOB')).toHaveTextContent('12 Apr 1990')
    expect(fact('MRN')).toHaveTextContent('MRN-00042')
  })

  it('names the allergies in words inside one chip', () => {
    render(<PatientBannerBar now={now} patient={maria} />)
    const chip = fact('Allergies')
    expect(chip).toHaveTextContent('Allergies:Penicillin, Latex')
    expect(chip).toHaveAttribute('data-tone', 'critical')
    expect(chip).toHaveAttribute('title', 'Penicillin, Latex')
  })

  it('says "No known allergies" for an empty list and hides the chip when unknown', () => {
    const { rerender } = render(
      <PatientBannerBar now={now} patient={{ ...maria, allergies: [] }} />,
    )
    expect(fact('Allergies')).toHaveTextContent('No known allergies')
    expect(fact('Allergies')).toHaveAttribute('data-tone', 'neutral')
    rerender(<PatientBannerBar now={now} patient={{ ...maria, allergies: undefined }} />)
    expect(screen.queryByText('Allergies', { selector: 'dt' })).not.toBeInTheDocument()
  })

  it('omits sex when not given and shows the status word when given', () => {
    render(
      <PatientBannerBar now={now} patient={{ ...maria, sex: undefined, status: 'admitted' }} />,
    )
    expect(fact('Sex and age')).toHaveTextContent(/^36 y$/)
    expect(fact('Status')).toHaveTextContent('Admitted')
  })

  it('renders actions and forwards props', () => {
    render(
      <PatientBannerBar
        now={now}
        patient={maria}
        id="chart-header"
        className="sticky top-0"
        actions={<button type="button">Open chart</button>}
      />,
    )
    const region = bar()
    expect(region).toHaveAttribute('id', 'chart-header')
    expect(region).toHaveClass('sticky', 'top-0')
    expect(region).toHaveAttribute('data-slot', 'patient-banner-bar')
    expect(within(region).getByRole('button', { name: 'Open chart' })).toBeInTheDocument()
  })

  it('can hide the avatar', () => {
    const { container, rerender } = render(<PatientBannerBar now={now} patient={maria} />)
    expect(container.querySelector('[data-slot="avatar"]')).toBeInTheDocument()
    rerender(<PatientBannerBar now={now} patient={maria} showAvatar={false} />)
    expect(container.querySelector('[data-slot="avatar"]')).not.toBeInTheDocument()
  })

  it('shows placeholders while loading', () => {
    render(<PatientBannerBar now={now} patient={maria} loading />)
    const region = screen.getByRole('region', { name: 'Patient' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(within(region).queryByText('Maria Clara Santos')).not.toBeInTheDocument()
  })

  it.each(['default', 'header', 'muted'] as const)(
    'the %s look keeps the same content',
    (variant) => {
      render(<PatientBannerBar now={now} patient={maria} variant={variant} dense />)
      const region = bar()
      expect(region).toHaveAttribute('data-variant', variant)
      expect(region).toHaveAttribute('data-dense', 'true')
      expect(fact('MRN')).toHaveTextContent('MRN-00042')
      expect(fact('Allergies')).toHaveTextContent('Penicillin, Latex')
    },
  )

  it('exports its variants', () => {
    expect(patientBannerBarVariants({ variant: 'header' })).toContain('border-b')
  })
})
