import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { IntakeFormSteps, intakeFormStepsVariants } from './intake-form-steps'

// Fictional person.
const now = new Date('2026-12-14T09:00:00')
type User = ReturnType<typeof userEvent.setup>

const next = (user: User) => user.click(screen.getByRole('button', { name: 'Next' }))

/** Fills every required field, step by step, and stops on the review. */
async function fillToReview(user: User) {
  await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
  await user.type(screen.getByLabelText('Date of birth'), '1990-04-12')
  await next(user)
  await user.type(screen.getByLabelText('Phone'), '+63 900 000 0000')
  await next(user)
  await user.type(screen.getByLabelText('Contact name'), 'Jose Santos')
  await user.type(screen.getByLabelText('Contact phone'), '+63 900 111 1111')
  await next(user)
  await next(user) // insurance is optional
  await user.type(screen.getByLabelText('Reason for visit'), 'Annual check-up')
  await next(user)
  await user.click(screen.getByRole('checkbox', { name: /I consent to be examined/ }))
  await user.click(screen.getByRole('checkbox', { name: /I have read the/ }))
  await next(user)
}

const currentStep = () =>
  within(screen.getByRole('list', { name: 'Steps' }))
    .getAllByRole('listitem')
    .find((li) => li.querySelector('[aria-current="step"]'))

describe('IntakeFormSteps', () => {
  it('is a form labelled by its title that shows one step at a time', () => {
    render(<IntakeFormSteps onSubmit={() => {}} />)
    const form = screen.getByRole('form', { name: 'New patient intake' })
    expect(form).toHaveAttribute('data-slot', 'intake-form-steps')
    expect(form).toHaveAttribute('novalidate')
    const steps = within(screen.getByRole('list', { name: 'Steps' })).getAllByRole('listitem')
    expect(steps.map((li) => li.textContent)).toEqual([
      '1About you, current step',
      '2Contact, not started',
      '3Emergency contact, not started',
      '4Insurance, not started',
      '5Your visit, not started',
      '6Agreements, not started',
      '7Review, not started',
    ])
    expect(currentStep()).toHaveTextContent('About you')
    expect(screen.getByText('Step 1 of 7')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'About you' })).toBeInTheDocument()
    expect(screen.queryByLabelText('Phone')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
  })

  it('validates the step before moving on and focuses the first problem', async () => {
    const user = userEvent.setup({ delay: null })
    render(<IntakeFormSteps onSubmit={() => {}} now={now} />)
    await next(user)
    expect(screen.getByLabelText('Full name')).toHaveFocus()
    expect(screen.getByLabelText('Full name')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter your full name.',
      'Enter your date of birth.',
    ])
    expect(currentStep()).toHaveTextContent('About you')
    await user.type(screen.getByLabelText('Full name'), 'M')
    expect(screen.queryByText('Enter your full name.')).not.toBeInTheDocument()
    await user.type(screen.getByLabelText('Date of birth'), '2027-01-01')
    await next(user)
    expect(screen.getByLabelText('Date of birth')).toHaveFocus()
    expect(screen.getByText('The date of birth cannot be in the future.')).toBeInTheDocument()
  }, 15000)

  it('moves on with Next, focuses the step heading and goes back with Back keeping values', async () => {
    const user = userEvent.setup({ delay: null })
    const onStepChange = vi.fn()
    render(<IntakeFormSteps onSubmit={() => {}} onStepChange={onStepChange} />)
    await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
    await user.type(screen.getByLabelText('Date of birth'), '1990-04-12')
    await next(user)
    expect(screen.getByRole('heading', { level: 3, name: 'Contact' })).toHaveFocus()
    expect(screen.getByText('Step 2 of 7')).toBeInTheDocument()
    expect(onStepChange).toHaveBeenLastCalledWith('contact')
    const steps = within(screen.getByRole('list', { name: 'Steps' })).getAllByRole('listitem')
    expect(steps[0]).toHaveTextContent('About you, completed')
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.getByRole('heading', { level: 3, name: 'About you' })).toHaveFocus()
    expect(screen.getByLabelText('Full name')).toHaveValue('Maria Clara Santos')
  }, 15000)

  it('submits from a field with Enter like Next', async () => {
    const user = userEvent.setup({ delay: null })
    render(<IntakeFormSteps onSubmit={() => {}} sections={['contact', 'agreements']} />)
    await user.type(screen.getByLabelText('Phone'), '0917 000 0000{Enter}')
    expect(screen.getByRole('heading', { level: 3, name: 'Agreements' })).toHaveFocus()
  }, 15000)

  it('lets a reached step be opened from the indicator', async () => {
    const user = userEvent.setup({ delay: null })
    render(<IntakeFormSteps onSubmit={() => {}} />)
    await user.type(screen.getByLabelText('Full name'), 'Maria')
    await user.type(screen.getByLabelText('Date of birth'), '1990-04-12')
    await next(user)
    const list = screen.getByRole('list', { name: 'Steps' })
    expect(within(list).queryByRole('button', { name: /Insurance/ })).not.toBeInTheDocument()
    await user.click(within(list).getByRole('button', { name: /About you/ }))
    expect(currentStep()).toHaveTextContent('About you')
    await user.click(within(list).getByRole('button', { name: /Contact/ }))
    expect(currentStep()).toHaveTextContent('Contact')
  }, 15000)

  it('reviews every answer with Edit links before sending the same record as IntakeForm', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<IntakeFormSteps onSubmit={onSubmit} initial={{ payer: 'PhilHealth' }} />)
    await fillToReview(user)
    expect(screen.getByRole('heading', { level: 3, name: 'Review' })).toHaveFocus()
    expect(screen.getByRole('heading', { level: 4, name: 'Insurance' })).toBeInTheDocument()
    expect(screen.getByText('PhilHealth')).toBeInTheDocument()
    expect(screen.getAllByText('Agreed')).toHaveLength(2)
    expect(screen.getAllByText('Not given').length).toBeGreaterThan(0)
    await user.click(screen.getByRole('button', { name: 'Edit Contact' }))
    expect(screen.getByLabelText('Phone')).toHaveValue('+63 900 000 0000')
    await user.type(screen.getByLabelText(/Email/), 'maria@example.com')
    await user.click(
      within(screen.getByRole('list', { name: 'Steps' })).getByRole('button', { name: /Review/ }),
    )
    expect(screen.getByText('maria@example.com')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Maria Clara Santos',
      dateOfBirth: '1990-04-12',
      sex: undefined,
      phone: '+63 900 000 0000',
      email: 'maria@example.com',
      address: undefined,
      emergencyContactName: 'Jose Santos',
      emergencyContactRelationship: undefined,
      emergencyContactPhone: '+63 900 111 1111',
      payer: 'PhilHealth',
      memberId: undefined,
      reasonForVisit: 'Annual check-up',
      allergies: undefined,
      medications: undefined,
      conditions: undefined,
      noKnownAllergies: false,
      preferredLanguage: undefined,
      interpreterNeeded: false,
      consentToTreat: true,
      privacyAcknowledged: true,
    })
    const sent = await screen.findByRole('status')
    expect(sent).toHaveTextContent('Thank you. Your intake form was received.')
    await user.click(within(sent).getByRole('button', { name: 'Fill in another' }))
    expect(screen.getByLabelText('Full name')).toHaveValue('')
    expect(currentStep()).toHaveTextContent('About you')
  }, 15000)

  it('shows no known allergies on the review and drops the allergy text', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<IntakeFormSteps onSubmit={onSubmit} sections={['visit']} />)
    await user.type(screen.getByLabelText('Reason for visit'), 'Cough')
    await user.type(screen.getByLabelText(/^Allergies/), 'Penicillin')
    await user.click(screen.getByRole('checkbox', { name: 'No known allergies' }))
    expect(screen.getByLabelText(/^Allergies/)).toBeDisabled()
    await next(user)
    expect(screen.getByText('No known allergies')).toBeInTheDocument()
    expect(screen.queryByText('Penicillin')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      noKnownAllergies: true,
      allergies: undefined,
    })
  }, 15000)

  it('disables the buttons while sending and reports a failure in words', async () => {
    const user = userEvent.setup({ delay: null })
    let reject: (error: Error) => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((_, r) => (reject = r)))
    render(<IntakeFormSteps onSubmit={onSubmit} sections={['agreements']} />)
    await user.click(screen.getByRole('checkbox', { name: /I consent to be examined/ }))
    await user.click(screen.getByRole('checkbox', { name: /I have read the/ }))
    await next(user)
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()
    reject(new Error('network'))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong. Please try again or tell the front desk.',
    )
    expect(screen.getByRole('button', { name: 'Submit intake form' })).toBeEnabled()
  }, 15000)

  it.each(['default', 'plain', 'outline'] as const)(
    'renders the same steps in the %s look',
    (variant) => {
      render(<IntakeFormSteps onSubmit={() => {}} variant={variant} dense />)
      const form = screen.getByRole('form', { name: 'New patient intake' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveAttribute('data-dense', 'true')
      expect(form).toHaveClass(...intakeFormStepsVariants({ variant, dense: true }).split(' '))
      expect(currentStep()).toHaveTextContent('About you')
      expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled()
    },
  )

  it('forwards props and merges className', () => {
    render(<IntakeFormSteps onSubmit={() => {}} className="max-w-xl" id="intake" />)
    const form = screen.getByRole('form', { name: 'New patient intake' })
    expect(form).toHaveClass('max-w-xl')
    expect(form).toHaveAttribute('id', 'intake')
  })
})
