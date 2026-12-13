import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { IntakeForm, intakeFormVariants, validateIntakeForm } from './intake-form'

// Fictional person.
const now = new Date('2026-12-14T09:00:00')

async function fillRequired(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
  await user.type(screen.getByLabelText('Date of birth'), '1990-04-12')
  await user.type(screen.getByLabelText('Phone'), '+63 900 000 0000')
  await user.type(screen.getByLabelText('Contact name'), 'Jose Santos')
  await user.type(screen.getByLabelText('Contact phone'), '+63 900 111 1111')
  await user.type(screen.getByLabelText('Reason for visit'), 'Annual check-up')
  await user.click(screen.getByRole('checkbox', { name: /I consent to be examined/ }))
  await user.click(screen.getByRole('checkbox', { name: /I have read the/ }))
}

describe('IntakeForm', () => {
  it('is a form labelled by its title with every section', () => {
    render(<IntakeForm onSubmit={() => {}} privacyHref="/privacy" />)
    const form = screen.getByRole('form', { name: 'New patient intake' })
    expect(form).toHaveAttribute('data-slot', 'intake-form')
    expect(form).toHaveAttribute('novalidate')
    for (const name of [
      'About you',
      'Contact',
      'Emergency contact',
      'Insurance',
      'Your visit',
      'Agreements',
    ]) {
      expect(within(form).getByRole('group', { name })).toBeInTheDocument()
    }
    expect(within(form).getByRole('radio', { name: 'Prefer not to say' })).toBeInTheDocument()
    expect(within(form).getByRole('link', { name: 'privacy notice' })).toHaveAttribute(
      'href',
      '/privacy',
    )
    expect(within(form).getByRole('button', { name: 'Submit intake form' })).toBeEnabled()
  })

  it('shows only the sections asked for', () => {
    render(<IntakeForm onSubmit={() => {}} sections={['about', 'contact', 'agreements']} />)
    expect(screen.queryByRole('group', { name: 'Insurance' })).not.toBeInTheDocument()
    expect(screen.queryByRole('group', { name: 'Emergency contact' })).not.toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'About you' })).toBeInTheDocument()
  })

  it('marks the missing required fields, moves focus to the first and clears on change', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<IntakeForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Full name')).toHaveFocus()
    expect(screen.getByLabelText('Full name')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter your full name.',
      'Enter your date of birth.',
      'Enter a phone number we can call.',
      'Enter the name of someone we can call in an emergency.',
      'Enter a phone number for your emergency contact.',
      'Tell us briefly why you are coming in.',
      'Please consent so that the clinic can treat you.',
      'Please confirm that you have read the privacy notice.',
    ])
    await user.type(screen.getByLabelText('Full name'), 'M')
    expect(screen.getByLabelText('Full name')).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText('Enter your full name.')).not.toBeInTheDocument()
  }, 15000)

  it('refuses a date of birth in the future and a bad email', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<IntakeForm onSubmit={onSubmit} now={now} />)
    await fillRequired(user)
    await user.clear(screen.getByLabelText('Date of birth'))
    await user.type(screen.getByLabelText('Date of birth'), '2027-01-01')
    await user.type(screen.getByLabelText(/Email/), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Date of birth')).toHaveFocus()
    expect(screen.getByLabelText('Date of birth')).toHaveAttribute('max', '2026-12-14')
    expect(screen.getByText('The date of birth cannot be in the future.')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address, or leave it empty.')).toBeInTheDocument()
  }, 15000)

  it('disables the allergies field when no known allergies is ticked and drops its text', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<IntakeForm onSubmit={onSubmit} />)
    await fillRequired(user)
    await user.type(screen.getByLabelText(/^Allergies/), 'Penicillin')
    await user.click(screen.getByRole('checkbox', { name: 'No known allergies' }))
    expect(screen.getByLabelText(/^Allergies/)).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      noKnownAllergies: true,
      allergies: undefined,
    })
    expect(onSubmit.mock.calls[0][0]).not.toHaveProperty('allergies', 'Penicillin')
  }, 15000)

  it('submits the validated values and shows the sent state with a way to start again', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(
      <IntakeForm
        onSubmit={onSubmit}
        now={now}
        initial={{ preferredLanguage: 'Filipino', payer: 'PhilHealth' }}
      />,
    )
    await fillRequired(user)
    await user.click(screen.getByRole('radio', { name: 'Female' }))
    await user.click(screen.getByRole('checkbox', { name: 'I would like an interpreter' }))
    await user.type(screen.getByLabelText(/Email/), ' maria@example.com ')
    await user.type(screen.getByLabelText(/Relationship/), 'Brother')
    await user.type(screen.getByLabelText(/Member number/), 'PH-12-3456')
    await user.type(screen.getByLabelText(/^Allergies/), 'Penicillin')
    await user.type(screen.getByLabelText(/Current medicines/), 'None')
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Maria Clara Santos',
      dateOfBirth: '1990-04-12',
      sex: 'female',
      phone: '+63 900 000 0000',
      email: 'maria@example.com',
      address: undefined,
      emergencyContactName: 'Jose Santos',
      emergencyContactRelationship: 'Brother',
      emergencyContactPhone: '+63 900 111 1111',
      payer: 'PhilHealth',
      memberId: 'PH-12-3456',
      reasonForVisit: 'Annual check-up',
      allergies: 'Penicillin',
      medications: 'None',
      conditions: undefined,
      noKnownAllergies: false,
      preferredLanguage: 'Filipino',
      interpreterNeeded: true,
      consentToTreat: true,
      privacyAcknowledged: true,
    })
    const sent = await screen.findByRole('status')
    expect(sent).toHaveTextContent('Thank you. Your intake form was received.')
    await user.click(within(sent).getByRole('button', { name: 'Fill in another' }))
    expect(screen.getByRole('form', { name: 'New patient intake' })).toBeInTheDocument()
    expect(screen.getByLabelText('Full name')).toHaveValue('')
    expect(screen.getByLabelText(/Preferred language/)).toHaveValue('Filipino')
  }, 15000)

  it('disables the button while sending', async () => {
    const user = userEvent.setup({ delay: null })
    let resolve: () => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    render(<IntakeForm onSubmit={onSubmit} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    const sending = screen.getByRole('button', { name: 'Sending…' })
    expect(sending).toBeDisabled()
    resolve()
    expect(await screen.findByRole('status')).toBeInTheDocument()
  }, 15000)

  it('reports a failed submission in words and keeps the entries', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockRejectedValue(new Error('network'))
    render(<IntakeForm onSubmit={onSubmit} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Submit intake form' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong. Please try again or tell the front desk.',
    )
    expect(screen.getByLabelText('Full name')).toHaveValue('Maria Clara Santos')
    expect(screen.getByRole('button', { name: 'Submit intake form' })).toBeEnabled()
  }, 15000)

  it('offers the looks from intakeFormVariants and a dense mode', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = render(<IntakeForm onSubmit={() => {}} variant={variant} />)
      const form = screen.getByRole('form', { name: 'New patient intake' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveClass(...intakeFormVariants({ variant }).split(' '))
      unmount()
    }
    render(<IntakeForm onSubmit={() => {}} dense />)
    expect(screen.getByRole('form', { name: 'New patient intake' })).toHaveAttribute(
      'data-dense',
      'true',
    )
  })
})

describe('validateIntakeForm', () => {
  const empty = {
    name: '',
    dateOfBirth: '',
    sex: '' as const,
    phone: '',
    email: '',
    address: '',
    emergencyContactName: '',
    emergencyContactRelationship: '',
    emergencyContactPhone: '',
    payer: '',
    memberId: '',
    reasonForVisit: '',
    allergies: '',
    medications: '',
    conditions: '',
    noKnownAllergies: false,
    preferredLanguage: '',
    interpreterNeeded: false,
    consentToTreat: false,
    privacyAcknowledged: false,
  }

  it('returns one message per problem and skips hidden sections', () => {
    expect(Object.keys(validateIntakeForm(empty))).toEqual([
      'name',
      'dateOfBirth',
      'phone',
      'emergencyContactName',
      'emergencyContactPhone',
      'reasonForVisit',
      'consentToTreat',
      'privacyAcknowledged',
    ])
    expect(validateIntakeForm(empty, { sections: ['insurance'] })).toEqual({})
    expect(
      validateIntakeForm(
        {
          ...empty,
          name: 'A',
          dateOfBirth: '2030-01-01',
          phone: '0900 000 0000',
          email: 'x',
          emergencyContactName: 'B',
          emergencyContactPhone: '0900 111 1111',
          reasonForVisit: 'r',
          consentToTreat: true,
          privacyAcknowledged: true,
        },
        { now },
      ),
    ).toEqual({
      dateOfBirth: 'The date of birth cannot be in the future.',
      email: 'Enter a valid email address, or leave it empty.',
    })
  })
})
