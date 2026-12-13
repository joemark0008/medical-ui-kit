import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Location, Practitioner, Service } from '@/lib/medkit'
import {
  AppointmentRequestForm,
  appointmentRequestVariants,
  validateAppointmentRequest,
} from './appointment-request'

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

async function fillRequired(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
  await user.type(screen.getByLabelText('Phone'), '+63 900 000 0000')
  await user.type(screen.getByLabelText('Reason for visit'), 'Annual check-up')
  await user.click(screen.getByRole('checkbox', { name: /I agree to be contacted/ }))
}

describe('AppointmentRequestForm', () => {
  it('is a form labelled by its title with the request note and emergency line', () => {
    render(
      <AppointmentRequestForm
        onSubmit={() => {}}
        emergencyPhone="+63 900 911 0000"
        privacyHref="/privacy"
      />,
    )
    const form = screen.getByRole('form', { name: 'Request an appointment' })
    expect(form).toHaveAttribute('data-slot', 'appointment-request')
    expect(form).toHaveAttribute('novalidate')
    expect(within(form).getByText(/This is a request, not a confirmed booking/)).toBeInTheDocument()
    expect(within(form).getByRole('link', { name: '+63 900 911 0000' })).toHaveAttribute(
      'href',
      'tel:+639009110000',
    )
    expect(within(form).getByRole('link', { name: 'privacy notice' })).toHaveAttribute(
      'href',
      '/privacy',
    )
    expect(within(form).getByRole('radio', { name: 'New patient' })).toBeChecked()
    expect(within(form).getByRole('button', { name: 'Send request' })).toBeEnabled()
  })

  it('offers service, doctor and location choices only when given', () => {
    const { rerender } = render(<AppointmentRequestForm onSubmit={() => {}} />)
    expect(screen.queryByRole('combobox', { name: /Service/ })).not.toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /Preferred time/ })).toBeInTheDocument()
    rerender(
      <AppointmentRequestForm
        onSubmit={() => {}}
        services={services}
        practitioners={practitioners}
        locations={locations}
      />,
    )
    expect(screen.getByRole('combobox', { name: /Service/ })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /Doctor/ })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /Location/ })).toBeInTheDocument()
  })

  it('marks the required fields invalid on an empty submit and focuses the first one', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<AppointmentRequestForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    expect(onSubmit).not.toHaveBeenCalled()
    const name = screen.getByLabelText('Full name')
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(name).toHaveFocus()
    expect(name).toHaveAccessibleDescription('Enter your full name.')
    expect(screen.getByLabelText('Phone')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Reason for visit')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('checkbox', { name: /I agree/ })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(screen.getAllByRole('alert').map((alert) => alert.textContent)).toEqual([
      'Enter your full name.',
      'Enter a phone number we can call.',
      'Tell us briefly why you would like to come in.',
      'Please agree so that we can contact you.',
    ])
  })

  it('clears an error as soon as the field changes', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AppointmentRequestForm onSubmit={() => {}} />)
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    await user.type(screen.getByLabelText('Full name'), 'M')
    expect(screen.getByLabelText('Full name')).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText('Enter your full name.')).not.toBeInTheDocument()
  })

  it('blocks submission without consent and with a bad email or a past date', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<AppointmentRequestForm onSubmit={onSubmit} now={now} />)
    await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
    await user.type(screen.getByLabelText('Phone'), '+63 900 000 0000')
    await user.type(screen.getByLabelText('Reason for visit'), 'Annual check-up')
    await user.type(screen.getByLabelText(/Email/), 'not-an-email')
    await user.type(screen.getByLabelText(/Preferred date/), '2026-12-01')
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText(/Email/)).toHaveFocus()
    expect(screen.getByText('Enter a valid email address, or leave it empty.')).toBeInTheDocument()
    expect(screen.getByText('Choose today or a later date.')).toBeInTheDocument()
    expect(screen.getByText('Please agree so that we can contact you.')).toBeInTheDocument()
  })

  it('submits the validated request and shows the sent state with a way to start again', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(
      <AppointmentRequestForm
        onSubmit={onSubmit}
        now={now}
        initial={{ practitionerId: 'd1' }}
        practitioners={practitioners}
      />,
    )
    await fillRequired(user)
    await user.click(screen.getByRole('radio', { name: 'Returning patient' }))
    await user.type(screen.getByLabelText(/Preferred date/), '2026-12-20')
    await user.type(screen.getByLabelText(/Anything else/), 'Morning if possible')
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Maria Clara Santos',
      phone: '+63 900 000 0000',
      email: undefined,
      patientType: 'returning',
      reason: 'Annual check-up',
      serviceId: undefined,
      practitionerId: 'd1',
      locationId: undefined,
      preferredDate: '2026-12-20',
      preferredTime: undefined,
      note: 'Morning if possible',
      consent: true,
    })
    const sent = await screen.findByRole('status')
    expect(sent).toHaveTextContent('Request sent. The clinic will confirm by phone or email.')
    await user.click(within(sent).getByRole('button', { name: 'Send another request' }))
    expect(screen.getByRole('form', { name: 'Request an appointment' })).toBeInTheDocument()
    expect(screen.getByLabelText('Full name')).toHaveValue('')
  })

  it('disables the button while sending', async () => {
    const user = userEvent.setup({ delay: null })
    let resolve: () => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    render(<AppointmentRequestForm onSubmit={onSubmit} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    const sending = screen.getByRole('button', { name: 'Sending…' })
    expect(sending).toBeDisabled()
    resolve()
    expect(await screen.findByRole('status')).toBeInTheDocument()
  })

  it('reports a failed submission in words and keeps the entries', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockRejectedValue(new Error('network'))
    render(<AppointmentRequestForm onSubmit={onSubmit} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Send request' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong. Please call us instead.',
    )
    expect(screen.getByLabelText('Full name')).toHaveValue('Maria Clara Santos')
    expect(screen.getByRole('button', { name: 'Send request' })).toBeEnabled()
  })

  it('counts the reason length against the limit', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AppointmentRequestForm onSubmit={() => {}} maxReasonLength={20} />)
    await user.type(screen.getByLabelText('Reason for visit'), 'Check-up')
    expect(screen.getByText('8/20')).toBeInTheDocument()
    expect(screen.getByLabelText('Reason for visit')).toHaveAttribute('maxlength', '20')
  })

  it('offers the looks from appointmentRequestVariants and a dense mode', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = render(<AppointmentRequestForm onSubmit={() => {}} variant={variant} />)
      const form = screen.getByRole('form', { name: 'Request an appointment' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveClass(...appointmentRequestVariants({ variant }).split(' '))
      unmount()
    }
    render(<AppointmentRequestForm onSubmit={() => {}} dense />)
    expect(screen.getByRole('form', { name: 'Request an appointment' })).toHaveAttribute(
      'data-dense',
      'true',
    )
  })
})

describe('validateAppointmentRequest', () => {
  it('returns one message per problem', () => {
    expect(
      validateAppointmentRequest(
        {
          name: ' ',
          phone: '12',
          email: 'x',
          patientType: 'new',
          reason: '',
          preferredDate: '2026-01-01',
          consent: false,
        },
        { now },
      ),
    ).toEqual({
      name: 'Enter your full name.',
      phone: 'Enter a phone number we can call.',
      email: 'Enter a valid email address, or leave it empty.',
      reason: 'Tell us briefly why you would like to come in.',
      preferredDate: 'Choose today or a later date.',
      consent: 'Please agree so that we can contact you.',
    })
    expect(
      validateAppointmentRequest({
        name: 'A',
        phone: '0900 000 0000',
        patientType: 'new',
        reason: 'r',
        consent: true,
      }),
    ).toEqual({})
  })
})
