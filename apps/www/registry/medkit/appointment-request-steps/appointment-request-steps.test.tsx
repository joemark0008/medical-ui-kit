import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Location, Practitioner, Service } from '@/lib/medkit'
import {
  AppointmentRequestSteps,
  appointmentRequestStepsVariants,
} from './appointment-request-steps'

// Fictional clinic data.
const services: Service[] = [{ id: 'fm', name: 'Family medicine' }]
const practitioners: Practitioner[] = [
  { id: 'd1', name: 'Dr. Ana Reyes', specialties: ['Family medicine'] },
]
const locations: Location[] = [
  {
    id: 'main',
    name: 'Rizal Avenue Clinic',
    address: { line1: '12 Rizal Ave', city: 'Quezon City' },
  },
]
const now = new Date('2026-12-14T09:00:00')
type User = ReturnType<typeof userEvent.setup>

const next = (user: User) => user.click(screen.getByRole('button', { name: 'Next' }))
const stepList = () => screen.getByRole('list', { name: 'Steps' })
const currentStep = () =>
  within(stepList())
    .getAllByRole('listitem')
    .find((li) => li.querySelector('[aria-current="step"]'))

async function fillToReview(user: User) {
  await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
  await user.type(screen.getByLabelText('Phone'), '+63 900 000 0000')
  await next(user)
  await next(user) // when: all optional
  await user.type(screen.getByLabelText('Reason for visit'), 'Annual check-up')
  await next(user)
}

describe('AppointmentRequestSteps', () => {
  it('is a form labelled by its title with who, when, why and review steps', () => {
    render(
      <AppointmentRequestSteps
        onSubmit={() => {}}
        emergencyPhone="+63 900 911 0000"
        privacyHref="/privacy"
      />,
    )
    const form = screen.getByRole('form', { name: 'Request an appointment' })
    expect(form).toHaveAttribute('data-slot', 'appointment-request-steps')
    expect(form).toHaveAttribute('novalidate')
    expect(
      within(stepList())
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(['Who, current step', 'When, not started', 'Why, not started', 'Review, not started'])
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Who is the appointment for?' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '+63 900 911 0000' })).toHaveAttribute(
      'href',
      'tel:+639009110000',
    )
    expect(screen.queryByLabelText('Reason for visit')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
  })

  it('validates the step before moving on and focuses the first problem', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AppointmentRequestSteps onSubmit={() => {}} />)
    await user.type(screen.getByLabelText(/Email/), 'not-an-email')
    await next(user)
    expect(screen.getByLabelText('Full name')).toHaveFocus()
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter your full name.',
      'Enter a phone number we can call.',
      'Enter a valid email address, or leave it empty.',
    ])
    expect(screen.queryByText('Tell us briefly why you would like to come in.')).toBeNull()
    expect(currentStep()).toHaveTextContent('Who')
  }, 15000)

  it('refuses a past preferred date on the when step', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AppointmentRequestSteps onSubmit={() => {}} now={now} />)
    await user.type(screen.getByLabelText('Full name'), 'Maria')
    await user.type(screen.getByLabelText('Phone'), '0917 000 0000')
    await next(user)
    expect(
      screen.getByRole('heading', { level: 3, name: 'When and where would suit you?' }),
    ).toHaveFocus()
    const date = screen.getByLabelText(/Preferred date/)
    expect(date).toHaveAttribute('min', '2026-12-14')
    await user.type(date, '2026-12-01')
    await next(user)
    expect(date).toHaveFocus()
    expect(screen.getByText('Choose today or a later date.')).toBeInTheDocument()
  }, 15000)

  it('goes back with Back and through reached steps from the indicator, keeping values', async () => {
    const user = userEvent.setup({ delay: null })
    const onStepChange = vi.fn()
    render(<AppointmentRequestSteps onSubmit={() => {}} onStepChange={onStepChange} />)
    await user.type(screen.getByLabelText('Full name'), 'Maria')
    await user.type(screen.getByLabelText('Phone'), '0917 000 0000')
    await next(user)
    expect(onStepChange).toHaveBeenLastCalledWith('when')
    expect(within(stepList()).getAllByRole('listitem')[0]).toHaveTextContent('Who, completed')
    expect(within(stepList()).queryByRole('button', { name: /Why/ })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(
      screen.getByRole('heading', { level: 3, name: 'Who is the appointment for?' }),
    ).toHaveFocus()
    expect(screen.getByLabelText('Full name')).toHaveValue('Maria')
    await user.click(within(stepList()).getByRole('button', { name: /When/ }))
    expect(currentStep()).toHaveTextContent('When')
  }, 15000)

  it('reviews the request, asks for consent there and sends the same record as the base form', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(
      <AppointmentRequestSteps
        onSubmit={onSubmit}
        services={services}
        practitioners={practitioners}
        locations={locations}
        initial={{ practitionerId: 'd1', preferredDate: '2026-12-20', preferredTime: 'morning' }}
        privacyHref="/privacy"
      />,
    )
    await fillToReview(user)
    expect(screen.getByRole('heading', { level: 3, name: 'Check and send' })).toHaveFocus()
    expect(screen.getByText('Dr. Ana Reyes')).toBeInTheDocument()
    expect(screen.getByText('20 Dec 2026')).toBeInTheDocument()
    expect(screen.getByText('Morning')).toBeInTheDocument()
    expect(screen.getByText('New patient')).toBeInTheDocument()
    expect(screen.getAllByText('No preference')).toHaveLength(2) // location, service
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('checkbox', { name: /I agree to be contacted/ })).toHaveFocus()
    expect(screen.getByText('Please agree so that we can contact you.')).toBeInTheDocument()
    await user.click(screen.getByRole('checkbox', { name: /I agree to be contacted/ }))
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Maria Clara Santos',
      phone: '+63 900 000 0000',
      email: undefined,
      patientType: 'new',
      reason: 'Annual check-up',
      serviceId: undefined,
      practitionerId: 'd1',
      locationId: undefined,
      preferredDate: '2026-12-20',
      preferredTime: 'morning',
      note: undefined,
      consent: true,
    })
    const sent = await screen.findByRole('status')
    expect(sent).toHaveTextContent('Request sent. The clinic will confirm by phone or email.')
    await user.click(within(sent).getByRole('button', { name: 'Send another request' }))
    expect(screen.getByLabelText('Full name')).toHaveValue('')
    expect(currentStep()).toHaveTextContent('Who')
  }, 15000)

  it('opens a step from Edit on the review', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AppointmentRequestSteps onSubmit={() => {}} />)
    await fillToReview(user)
    await user.click(screen.getByRole('button', { name: 'Edit Why' }))
    expect(screen.getByLabelText('Reason for visit')).toHaveValue('Annual check-up')
    expect(screen.getByText('15/500')).toBeInTheDocument()
  }, 15000)

  it('disables the buttons while sending and reports a failure in words', async () => {
    const user = userEvent.setup({ delay: null })
    let reject: (error: Error) => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((_, r) => (reject = r)))
    render(<AppointmentRequestSteps onSubmit={onSubmit} />)
    await fillToReview(user)
    await user.click(screen.getByRole('checkbox', { name: /I agree to be contacted/ }))
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()
    reject(new Error('network'))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong. Please call us instead.',
    )
    expect(screen.getByRole('button', { name: 'Send request' })).toBeEnabled()
  }, 15000)

  it.each(['default', 'plain', 'outline'] as const)(
    'renders the same steps in the %s look',
    (variant) => {
      render(<AppointmentRequestSteps onSubmit={() => {}} variant={variant} dense />)
      const form = screen.getByRole('form', { name: 'Request an appointment' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveAttribute('data-dense', 'true')
      expect(form).toHaveClass(
        ...appointmentRequestStepsVariants({ variant, dense: true }).split(' '),
      )
      expect(currentStep()).toHaveTextContent('Who')
      expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled()
    },
  )

  it('forwards props and merges className', () => {
    render(<AppointmentRequestSteps onSubmit={() => {}} className="max-w-sm" id="book" />)
    const form = screen.getByRole('form', { name: 'Request an appointment' })
    expect(form).toHaveClass('max-w-sm')
    expect(form).toHaveAttribute('id', 'book')
  })
})
