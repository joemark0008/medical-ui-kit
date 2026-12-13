import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  PatientRegistrationForm,
  addressOf,
  patientRegistrationFormVariants,
  validatePatientRegistrationForm,
} from './patient-registration-form'

// Fictional person.
const now = new Date('2026-12-14T09:00:00')

async function fillRequired(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Family name'), 'Santos')
  await user.type(screen.getByLabelText('Given name'), 'Maria Clara')
  await user.type(screen.getByLabelText('Date of birth'), '1990-04-12')
  await user.click(screen.getByRole('radio', { name: 'Female' }))
  await user.type(screen.getByLabelText('Phone'), '+63 900 000 0000')
  await user.type(screen.getByLabelText('Contact name'), 'Jose Santos')
  await user.type(screen.getByLabelText('Contact phone'), '+63 900 111 1111')
  await user.click(screen.getByRole('checkbox', { name: /privacy notice/ }))
}

describe('PatientRegistrationForm', () => {
  it('is a form labelled by its title with every section', () => {
    render(<PatientRegistrationForm onSubmit={() => {}} privacyHref="/privacy" />)
    const form = screen.getByRole('form', { name: 'Register patient' })
    expect(form).toHaveAttribute('data-slot', 'patient-registration-form')
    expect(form).toHaveAttribute('novalidate')
    for (const name of [
      'Identity',
      'Contact',
      'Address',
      'Emergency contact',
      'Insurance',
      'Care',
      'Consents',
    ]) {
      expect(within(form).getByRole('group', { name })).toBeInTheDocument()
    }
    expect(within(form).getByRole('radio', { name: 'Unknown' })).toBeInTheDocument()
    expect(within(form).getByRole('radio', { name: 'Text message' })).toBeInTheDocument()
    expect(within(form).getByRole('link', { name: 'privacy notice' })).toHaveAttribute(
      'href',
      '/privacy',
    )
    expect(within(form).queryByLabelText(/Record number/)).not.toBeInTheDocument()
    expect(within(form).getByRole('button', { name: 'Register patient' })).toBeEnabled()
  })

  it('shows only the sections asked for and the record number when asked', () => {
    render(
      <PatientRegistrationForm onSubmit={() => {}} sections={['identity', 'consents']} mrnField />,
    )
    expect(screen.queryByRole('group', { name: 'Insurance' })).not.toBeInTheDocument()
    expect(screen.queryByRole('group', { name: 'Address' })).not.toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Identity' })).toBeInTheDocument()
    expect(screen.getByLabelText(/Record number/)).toBeInTheDocument()
  })

  it('marks the missing required fields, moves focus to the first and clears on change', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<PatientRegistrationForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Register patient' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Family name')).toHaveFocus()
    expect(screen.getByLabelText('Family name')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter the family name.',
      'Enter the given name.',
      'Enter the date of birth.',
      'Choose the sex recorded for the patient.',
      'Enter a phone number for the patient.',
      'Enter the name of the emergency contact.',
      'Enter a phone number for the emergency contact.',
      'Confirm that the patient has received the privacy notice.',
    ])
    await user.type(screen.getByLabelText('Family name'), 'S')
    expect(screen.getByLabelText('Family name')).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText('Enter the family name.')).not.toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: 'Male' }))
    expect(screen.queryByText('Choose the sex recorded for the patient.')).not.toBeInTheDocument()
  }, 15000)

  it('refuses a date of birth in the future and a bad email', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<PatientRegistrationForm onSubmit={onSubmit} now={now} />)
    await fillRequired(user)
    await user.clear(screen.getByLabelText('Date of birth'))
    await user.type(screen.getByLabelText('Date of birth'), '2027-01-01')
    await user.type(screen.getByRole('textbox', { name: /^Email/ }), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Register patient' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText('The date of birth cannot be in the future.')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address, or leave it empty.')).toBeInTheDocument()
    expect(screen.getByLabelText('Date of birth')).toHaveFocus()
  }, 15000)

  it('submits a trimmed PatientRegistration with the address and reports saved', async () => {
    const user = userEvent.setup({ delay: null })
    let resolve = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    render(<PatientRegistrationForm onSubmit={onSubmit} now={now} mrnField />)
    await fillRequired(user)
    await user.type(screen.getByLabelText(/Middle name/), ' Reyes ')
    await user.type(screen.getByLabelText(/Street address/), '12 Rizal Ave')
    await user.type(screen.getByLabelText(/City/), 'Quezon City')
    await user.click(screen.getByRole('radio', { name: 'Email' }))
    await user.type(screen.getByLabelText(/Insurer or plan/), 'PhilHealth')
    await user.click(screen.getByRole('checkbox', { name: 'Interpreter needed' }))
    await user.click(screen.getByRole('checkbox', { name: /appointment reminders/ }))
    await user.click(screen.getByRole('button', { name: 'Register patient' }))
    expect(onSubmit).toHaveBeenCalledWith({
      familyName: 'Santos',
      givenName: 'Maria Clara',
      middleName: 'Reyes',
      dateOfBirth: '1990-04-12',
      sex: 'female',
      mrn: undefined,
      nationalId: undefined,
      phone: '+63 900 000 0000',
      email: undefined,
      preferredContact: 'email',
      address: {
        line1: '12 Rizal Ave',
        city: 'Quezon City',
        line2: undefined,
        region: undefined,
        postalCode: undefined,
        country: undefined,
      },
      emergencyContactName: 'Jose Santos',
      emergencyContactRelationship: undefined,
      emergencyContactPhone: '+63 900 111 1111',
      payer: 'PhilHealth',
      memberId: undefined,
      groupNumber: undefined,
      policyHolderName: undefined,
      primaryClinician: undefined,
      preferredLanguage: undefined,
      interpreterNeeded: true,
      privacyAcknowledged: true,
      reminderConsent: true,
    })
    const button = screen.getByRole('button', { name: 'Saving…' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    resolve()
    const status = await screen.findByRole('status', { name: 'Register patient' })
    expect(status).toHaveTextContent('Patient registered.')
    expect(status).toHaveAttribute('data-status', 'sent')
    await user.click(screen.getByRole('button', { name: 'Register another' }))
    expect(screen.getByRole('form', { name: 'Register patient' })).toBeInTheDocument()
    expect(screen.getByLabelText('Family name')).toHaveValue('')
  }, 15000)

  it('reports a failed save and keeps the values', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.reject(new Error('down')))
    render(<PatientRegistrationForm onSubmit={onSubmit} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Register patient' }))
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent(
        'The patient could not be saved. Please try again.',
      ),
    )
    expect(screen.getByLabelText('Family name')).toHaveValue('Santos')
    expect(screen.getByRole('form')).toHaveAttribute('data-status', 'error')
  }, 15000)

  it('pre-fills from initial, including the address', () => {
    render(
      <PatientRegistrationForm
        onSubmit={() => {}}
        initial={{
          familyName: 'Santos',
          sex: 'female',
          address: { line1: '12 Rizal Ave', city: 'Quezon City', postalCode: '1100' },
        }}
      />,
    )
    expect(screen.getByLabelText('Family name')).toHaveValue('Santos')
    expect(screen.getByRole('radio', { name: 'Female' })).toBeChecked()
    expect(screen.getByLabelText(/Postal code/)).toHaveValue('1100')
  })

  it('exposes variants and density and forwards props', () => {
    render(
      <PatientRegistrationForm
        onSubmit={() => {}}
        variant="outline"
        dense
        className="extra"
        data-testid="reg"
      />,
    )
    const form = screen.getByTestId('reg')
    expect(form).toHaveAttribute('data-variant', 'outline')
    expect(form).toHaveAttribute('data-dense', 'true')
    expect(form).toHaveClass('extra')
    expect(patientRegistrationFormVariants({ variant: 'plain', dense: true })).not.toContain(
      'bg-card',
    )
    expect(patientRegistrationFormVariants({ variant: 'default' })).toContain('bg-card')
  })

  it('validates and builds an address without rendering', () => {
    const empty = {
      line1: '',
      line2: '',
      city: '',
      region: '',
      postalCode: '',
      country: '',
    }
    expect(addressOf(empty)).toBeUndefined()
    expect(addressOf({ ...empty, country: 'PH' })).toEqual({
      line1: '',
      city: '',
      line2: undefined,
      region: undefined,
      postalCode: undefined,
      country: 'PH',
    })
    const errors = validatePatientRegistrationForm(
      {
        ...empty,
        familyName: 'S',
        givenName: 'M',
        middleName: '',
        dateOfBirth: '1990-01-01',
        sex: 'male',
        mrn: '',
        nationalId: '',
        phone: '123',
        email: '',
        preferredContact: '',
        emergencyContactName: '',
        emergencyContactRelationship: '',
        emergencyContactPhone: '',
        payer: '',
        memberId: '',
        groupNumber: '',
        policyHolderName: '',
        primaryClinician: '',
        preferredLanguage: '',
        interpreterNeeded: false,
        privacyAcknowledged: false,
        reminderConsent: false,
      },
      { sections: ['identity', 'contact'] },
    )
    expect(Object.keys(errors)).toEqual(['phone'])
  })
})
