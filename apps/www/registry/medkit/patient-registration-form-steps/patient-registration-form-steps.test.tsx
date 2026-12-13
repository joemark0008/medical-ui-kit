import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  PatientRegistrationFormSteps,
  patientRegistrationFormStepsVariants,
} from './patient-registration-form-steps'

// Fictional person.
const now = new Date('2026-12-14T09:00:00')
type User = ReturnType<typeof userEvent.setup>

const next = (user: User) => user.click(screen.getByRole('button', { name: 'Next' }))

async function fillIdentity(user: User) {
  await user.type(screen.getByLabelText('Family name'), 'Santos')
  await user.type(screen.getByLabelText('Given name'), 'Maria Clara')
  await user.type(screen.getByLabelText('Date of birth'), '1990-04-12')
  await user.click(screen.getByRole('radio', { name: 'Female' }))
}

/** Fills every required field, step by step, and stops on the review. */
async function fillToReview(user: User) {
  await fillIdentity(user)
  await next(user)
  await user.type(screen.getByLabelText('Phone'), '+63 900 000 0000')
  await next(user)
  await user.type(screen.getByLabelText(/Street address/), '12 Mabini Street')
  await user.type(screen.getByLabelText(/^City/), 'Quezon City')
  await next(user)
  await user.type(screen.getByLabelText('Contact name'), 'Jose Santos')
  await user.type(screen.getByLabelText('Contact phone'), '+63 900 111 1111')
  await next(user)
  await next(user) // insurance
  await next(user) // care
  await user.click(screen.getByRole('checkbox', { name: /privacy notice/ }))
  await next(user)
}

const stepList = () => screen.getByRole('list', { name: 'Steps' })
const currentStep = () =>
  within(stepList())
    .getAllByRole('listitem')
    .find((li) => li.querySelector('[aria-current="step"]'))

describe('PatientRegistrationFormSteps', () => {
  it('is a form labelled by its title that shows one section per step', () => {
    render(<PatientRegistrationFormSteps onSubmit={() => {}} />)
    const form = screen.getByRole('form', { name: 'Register patient' })
    expect(form).toHaveAttribute('data-slot', 'patient-registration-form-steps')
    expect(form).toHaveAttribute('novalidate')
    expect(
      within(stepList())
        .getAllByRole('listitem')
        .map((li) => li.textContent?.replace(/^\d+/, '').split(',')[0]),
    ).toEqual([
      'Identity',
      'Contact',
      'Address',
      'Emergency contact',
      'Insurance',
      'Care',
      'Consents',
      'Review',
    ])
    expect(currentStep()).toHaveTextContent('Identity, current step')
    expect(screen.getByText('Step 1 of 8')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Identity' })).toBeInTheDocument()
    expect(screen.queryByLabelText('Phone')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
  })

  it('validates the step before moving on and focuses the first problem', async () => {
    const user = userEvent.setup({ delay: null })
    render(<PatientRegistrationFormSteps onSubmit={() => {}} now={now} />)
    await user.type(screen.getByLabelText('Family name'), 'Santos')
    await next(user)
    expect(screen.getByLabelText('Given name')).toHaveFocus()
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter the given name.',
      'Enter the date of birth.',
      'Choose the sex recorded for the patient.',
    ])
    expect(currentStep()).toHaveTextContent('Identity')
    await user.type(screen.getByLabelText('Given name'), 'Maria')
    await user.type(screen.getByLabelText('Date of birth'), '2027-01-01')
    await next(user)
    expect(screen.getByLabelText('Date of birth')).toHaveFocus()
    expect(screen.getByText('The date of birth cannot be in the future.')).toBeInTheDocument()
  }, 15000)

  it('moves with Next and Back, focuses the step heading and keeps the values', async () => {
    const user = userEvent.setup({ delay: null })
    const onStepChange = vi.fn()
    render(<PatientRegistrationFormSteps onSubmit={() => {}} onStepChange={onStepChange} />)
    await fillIdentity(user)
    await next(user)
    expect(screen.getByRole('heading', { level: 3, name: 'Contact' })).toHaveFocus()
    expect(onStepChange).toHaveBeenLastCalledWith('contact')
    expect(within(stepList()).getAllByRole('listitem')[0]).toHaveTextContent('Identity, completed')
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.getByRole('heading', { level: 3, name: 'Identity' })).toHaveFocus()
    expect(screen.getByLabelText('Family name')).toHaveValue('Santos')
    expect(screen.getByRole('radio', { name: 'Female' })).toBeChecked()
  }, 15000)

  it('opens a reached step from the indicator but not one ahead of it', async () => {
    const user = userEvent.setup({ delay: null })
    render(<PatientRegistrationFormSteps onSubmit={() => {}} />)
    await fillIdentity(user)
    await next(user)
    expect(within(stepList()).queryByRole('button', { name: /Address/ })).not.toBeInTheDocument()
    await user.click(within(stepList()).getByRole('button', { name: /Identity/ }))
    expect(currentStep()).toHaveTextContent('Identity')
    await user.click(within(stepList()).getByRole('button', { name: /Contact/ }))
    expect(currentStep()).toHaveTextContent('Contact')
  }, 15000)

  it('reviews the record with Edit per section and saves the same record as the base form', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<PatientRegistrationFormSteps onSubmit={onSubmit} initial={{ payer: 'PhilHealth' }} />)
    await fillToReview(user)
    expect(screen.getByRole('heading', { level: 3, name: 'Review' })).toHaveFocus()
    expect(screen.getByText('Female')).toBeInTheDocument()
    expect(screen.getByText('PhilHealth')).toBeInTheDocument()
    expect(screen.getByText(/12 Mabini Street/)).toBeInTheDocument()
    expect(screen.getAllByText('Not given').length).toBeGreaterThan(0)
    await user.click(screen.getByRole('button', { name: 'Edit Contact' }))
    await user.click(screen.getByRole('radio', { name: 'Text message' }))
    await user.click(within(stepList()).getByRole('button', { name: /Review/ }))
    expect(screen.getByText('Text message')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Register patient' }))
    expect(onSubmit).toHaveBeenCalledWith({
      familyName: 'Santos',
      givenName: 'Maria Clara',
      middleName: undefined,
      dateOfBirth: '1990-04-12',
      sex: 'female',
      mrn: undefined,
      nationalId: undefined,
      phone: '+63 900 000 0000',
      email: undefined,
      preferredContact: 'sms',
      address: { line1: '12 Mabini Street', city: 'Quezon City' },
      emergencyContactName: 'Jose Santos',
      emergencyContactRelationship: undefined,
      emergencyContactPhone: '+63 900 111 1111',
      payer: 'PhilHealth',
      memberId: undefined,
      groupNumber: undefined,
      policyHolderName: undefined,
      primaryClinician: undefined,
      preferredLanguage: undefined,
      interpreterNeeded: false,
      privacyAcknowledged: true,
      reminderConsent: false,
    })
    const saved = await screen.findByRole('status')
    expect(saved).toHaveTextContent('Patient registered.')
    await user.click(within(saved).getByRole('button', { name: 'Register another' }))
    expect(screen.getByLabelText('Family name')).toHaveValue('')
    expect(currentStep()).toHaveTextContent('Identity')
  }, 15000)

  it('shows the record number only when asked and in the review', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(
      <PatientRegistrationFormSteps
        onSubmit={onSubmit}
        mrnField
        sections={['identity', 'consents']}
      />,
    )
    await fillIdentity(user)
    await user.type(screen.getByLabelText(/Record number/), 'MRN-00042')
    await next(user)
    await user.click(screen.getByRole('checkbox', { name: /privacy notice/ }))
    await next(user)
    expect(screen.getByText('MRN-00042')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Register patient' }))
    expect(onSubmit.mock.calls[0][0]).toMatchObject({ mrn: 'MRN-00042', address: undefined })
  }, 15000)

  it('disables the buttons while saving and reports a failure in words', async () => {
    const user = userEvent.setup({ delay: null })
    let reject: (error: Error) => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((_, r) => (reject = r)))
    render(<PatientRegistrationFormSteps onSubmit={onSubmit} sections={['consents']} />)
    await user.click(screen.getByRole('checkbox', { name: /privacy notice/ }))
    await next(user)
    await user.click(screen.getByRole('button', { name: 'Register patient' }))
    expect(screen.getByRole('button', { name: 'Saving…' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()
    reject(new Error('network'))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The patient could not be saved. Please try again.',
    )
    expect(screen.getByRole('button', { name: 'Register patient' })).toBeEnabled()
  }, 15000)

  it.each(['default', 'plain', 'outline'] as const)(
    'renders the same steps in the %s look',
    (variant) => {
      render(<PatientRegistrationFormSteps onSubmit={() => {}} variant={variant} dense />)
      const form = screen.getByRole('form', { name: 'Register patient' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveAttribute('data-dense', 'true')
      expect(form).toHaveClass(
        ...patientRegistrationFormStepsVariants({ variant, dense: true }).split(' '),
      )
      expect(currentStep()).toHaveTextContent('Identity')
      expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled()
    },
  )

  it('forwards props and merges className', () => {
    render(<PatientRegistrationFormSteps onSubmit={() => {}} className="max-w-xl" id="reg" />)
    const form = screen.getByRole('form', { name: 'Register patient' })
    expect(form).toHaveClass('max-w-xl')
    expect(form).toHaveAttribute('id', 'reg')
  })
})
