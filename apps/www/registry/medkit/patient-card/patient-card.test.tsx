import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PatientCard, patientCardVariants, type PatientCardPatient } from './patient-card'

const now = new Date('2026-12-12T00:00:00Z')

// Fictional patients.
const maria: PatientCardPatient = {
  id: 'p1',
  name: 'Maria Clara Santos',
  mrn: 'MRN-00042',
  dateOfBirth: '1990-04-12',
  sex: 'female',
  allergies: ['Penicillin', 'Latex', 'Peanuts', 'Shellfish'],
  codeStatus: 'dnr',
  precautions: ['airborne'],
  alerts: ['Falls risk', 'Interpreter needed'],
  primaryCareProvider: 'Dr. A. Reyes',
  payer: 'PhilHealth',
  contact: { phone: '+63 900 000 0000', email: 'maria.santos@example.org' },
}

const andres: PatientCardPatient = {
  id: 'p2',
  name: 'Andres Bonifacio',
  mrn: 'MRN-00007',
  dateOfBirth: '1975-11-30',
  sex: 'male',
  allergies: [],
  codeStatus: 'full',
}

const card = (name = maria.name) => screen.getByRole('region', { name })

describe('PatientCard', () => {
  it('renders the identity row with initials, MRN, date of birth and age', () => {
    render(<PatientCard patient={maria} now={now} />)
    const root = card()
    expect(within(root).getByRole('heading', { name: 'Maria Clara Santos' })).toHaveAttribute(
      'title',
      'Maria Clara Santos',
    )
    expect(within(root).getByText('MS')).toBeInTheDocument()
    expect(within(root).getByText('Female')).toBeInTheDocument()
    expect(within(root).getByText('MRN')).toBeInTheDocument()
    expect(within(root).getByText('MRN-00042')).toBeInTheDocument()
    expect(within(root).getByText('12 Apr 1990')).toBeInTheDocument()
    expect(within(root).getByText('(36 y)')).toBeInTheDocument()
    expect(root).toHaveAttribute('data-slot', 'patient-card')
    expect(root).not.toHaveAttribute('role')
  })

  it('shows the raw date and no age when the date of birth is invalid', () => {
    render(<PatientCard patient={{ ...maria, dateOfBirth: 'unknown' }} now={now} />)
    expect(screen.getByText('unknown')).toBeInTheDocument()
    expect(screen.queryByText(/\(.* y\)/)).not.toBeInTheDocument()
  })

  it('says "Sex unknown" only when the sex is explicitly unknown', () => {
    const { rerender } = render(<PatientCard patient={{ ...maria, sex: undefined }} now={now} />)
    expect(screen.queryByText(/sex/i)).not.toBeInTheDocument()
    rerender(<PatientCard patient={{ ...maria, sex: 'unknown' }} now={now} />)
    expect(screen.getByText('Sex unknown')).toBeInTheDocument()
  })

  it('names every flag kind in words with its tone', () => {
    render(<PatientCard patient={maria} now={now} />)
    const root = card()
    const code = within(root).getByText('DNR').closest('[data-slot="badge"]')
    expect(code).toHaveAttribute('data-tone', 'critical')
    expect(code).toHaveTextContent('Code status: DNR')

    const allergies = within(root)
      .getByText('Penicillin, Latex, Peanuts +1')
      .closest('[data-slot="badge"]')
    expect(allergies).toHaveAttribute('data-tone', 'abnormal')
    expect(allergies).toHaveTextContent('Allergies: Penicillin, Latex, Peanuts +1')
    expect(allergies).toHaveAttribute('title', 'Penicillin, Latex, Peanuts, Shellfish')

    const precaution = within(root).getByText('Airborne precautions').closest('[data-slot="badge"]')
    expect(precaution).toHaveAttribute('data-tone', 'abnormal')
    expect(precaution).toHaveTextContent('Precautions: Airborne precautions')

    expect(within(root).getByText('Falls risk').closest('[data-slot="badge"]')).toHaveTextContent(
      'Alert: Falls risk',
    )
    expect(within(root).getByText('Interpreter needed')).toBeInTheDocument()
  })

  it('treats full code and no known allergies as neutral', () => {
    render(<PatientCard patient={andres} now={now} />)
    const root = card('Andres Bonifacio')
    expect(within(root).getByText('Full code').closest('[data-slot="badge"]')).toHaveAttribute(
      'data-tone',
      'neutral',
    )
    expect(
      within(root).getByText('No known allergies').closest('[data-slot="badge"]'),
    ).toHaveAttribute('data-tone', 'neutral')
  })

  it('limits the allergy names with maxAllergies and lists all when they fit', () => {
    const { rerender } = render(<PatientCard patient={maria} now={now} maxAllergies={1} />)
    expect(screen.getByText('Penicillin +3')).toBeInTheDocument()
    rerender(<PatientCard patient={{ ...maria, allergies: ['Latex'] }} now={now} />)
    expect(screen.getByText('Latex')).toBeInTheDocument()
  })

  it('omits the flag row when the patient has no flags', () => {
    render(
      <PatientCard
        patient={{ name: 'Juan Dela Cruz', mrn: 'MRN-00117', dateOfBirth: '2025-03-20' }}
        now={now}
      />,
    )
    const root = card('Juan Dela Cruz')
    expect(within(root).queryByText(/allerg/i)).not.toBeInTheDocument()
    expect(root.querySelectorAll('[data-slot="badge"]')).toHaveLength(0)
  })

  it('lists the facts in normal density and drops them when dense', () => {
    const { rerender } = render(<PatientCard patient={maria} now={now} />)
    expect(screen.getByText('PCP')).toBeInTheDocument()
    expect(screen.getByText('Dr. A. Reyes')).toBeInTheDocument()
    expect(screen.getByText('Payer')).toBeInTheDocument()
    expect(screen.getByText('+63 900 000 0000')).toBeInTheDocument()
    expect(screen.getByText('maria.santos@example.org')).toBeInTheDocument()

    rerender(<PatientCard patient={maria} now={now} dense />)
    const root = card()
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(within(root).queryByText('PCP')).not.toBeInTheDocument()
    expect(within(root).queryByText('12 Apr 1990')).not.toBeInTheDocument()
    expect(within(root).getByText('36 y')).toBeInTheDocument()
    expect(within(root).getByText('MRN-00042')).toBeInTheDocument()
    expect(within(root).getByText('DNR')).toBeInTheDocument()
  })

  it('renders only the contact parts that are present', () => {
    render(
      <PatientCard patient={{ ...andres, contact: { email: 'andres@example.org' } }} now={now} />,
    )
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.queryByText('Phone')).not.toBeInTheDocument()
    expect(screen.queryByText('PCP')).not.toBeInTheDocument()
  })

  it('selects with the mouse and the keyboard when onSelect is given', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<PatientCard patient={maria} now={now} onSelect={onSelect} />)
    const button = screen.getByRole('button', { name: 'Maria Clara Santos' })
    expect(button).toHaveAttribute('tabindex', '0')

    await user.click(within(button).getByText('MRN-00042'))
    expect(onSelect).toHaveBeenLastCalledWith(maria)

    button.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
  })

  it('is static without onSelect', () => {
    render(<PatientCard patient={maria} now={now} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(card()).not.toHaveAttribute('tabindex')
    expect(card()).not.toHaveClass('cursor-pointer')
  })

  it('keeps actions from selecting the card', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onOpen = vi.fn()
    render(
      <PatientCard
        patient={maria}
        now={now}
        onSelect={onSelect}
        actions={
          <button type="button" onClick={onOpen}>
            Open
          </button>
        }
      />,
    )
    const open = screen.getByRole('button', { name: 'Open' })
    await user.click(open)
    open.focus()
    await user.keyboard('{Enter}')
    expect(onOpen).toHaveBeenCalledTimes(2)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('exposes the look as data attributes and classes, framed by default', () => {
    const { rerender } = render(<PatientCard patient={maria} now={now} />)
    expect(card()).toHaveAttribute('data-variant', 'default')
    expect(card()).not.toHaveAttribute('data-dense')
    expect(card()).toHaveClass('border', 'bg-card')

    rerender(<PatientCard patient={maria} now={now} variant="plain" />)
    expect(card()).toHaveAttribute('data-variant', 'plain')
    expect(card()).not.toHaveClass('border')
    expect(card()).not.toHaveClass('bg-card')

    rerender(<PatientCard patient={maria} now={now} variant="outline" />)
    expect(card()).toHaveAttribute('data-variant', 'outline')
    expect(card()).toHaveClass('border')
    expect(card()).not.toHaveClass('bg-card')
  })

  it('keeps the same content in every variant', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = render(<PatientCard patient={maria} now={now} variant={variant} />)
      const root = card()
      expect(within(root).getByRole('heading', { name: 'Maria Clara Santos' })).toBeInTheDocument()
      expect(within(root).getByText('MRN-00042')).toBeInTheDocument()
      expect(root.querySelectorAll('[data-slot="badge"]')).toHaveLength(6)
      expect(within(root).getByText('PCP')).toBeInTheDocument()
      unmount()
    }
  })

  it('shows placeholders while loading, busy and not interactive', () => {
    render(<PatientCard patient={maria} now={now} loading onSelect={vi.fn()} />)
    const root = screen.getByRole('region', { name: 'Loading patient' })
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(within(root).queryByText('Maria Clara Santos')).not.toBeInTheDocument()
    expect(root.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(0)
  })

  it('exports the variant classes for consumers composing their own wrapper', () => {
    expect(patientCardVariants({ variant: 'plain' })).not.toContain('border')
    expect(patientCardVariants({ variant: 'outline', dense: true })).toContain('p-3')
  })
})
