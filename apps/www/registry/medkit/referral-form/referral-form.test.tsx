import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { ReferralForm, referralFormVariants, validateReferralForm } from './referral-form'

const now = new Date('2026-12-14T09:00:00')

// Radix Select needs these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

describe('ReferralForm', () => {
  it('is a form labelled by its title with both sections, a typed specialty and the priorities', () => {
    render(<ReferralForm onSubmit={() => {}} />)
    const form = screen.getByRole('form', { name: 'Referral' })
    expect(form).toHaveAttribute('data-slot', 'referral-form')
    expect(form).toHaveAttribute('novalidate')
    expect(within(form).getByRole('group', { name: 'Refer to' })).toBeInTheDocument()
    expect(within(form).getByRole('group', { name: 'Details' })).toBeInTheDocument()
    expect(within(form).getByRole('textbox', { name: 'Specialty or service' })).toBeInTheDocument()
    expect(within(form).getByRole('radio', { name: 'Routine' })).toBeChecked()
    expect(within(form).getByRole('radio', { name: 'Urgent' })).toBeInTheDocument()
    expect(within(form).getByRole('radio', { name: 'STAT' })).toBeInTheDocument()
    expect(within(form).getByLabelText(/To be seen by/)).toHaveAttribute('type', 'date')
    expect(within(form).getByRole('checkbox', { name: /has been told/ })).not.toBeChecked()
    expect(within(form).getByRole('button', { name: 'Send referral' })).toBeEnabled()
  })

  it('offers the specialties as a choice when given', async () => {
    const user = userEvent.setup({ delay: null })
    render(<ReferralForm onSubmit={() => {}} specialties={['Cardiology', 'Dermatology']} />)
    const choice = screen.getByRole('combobox', { name: 'Specialty or service' })
    expect(screen.queryByRole('textbox', { name: 'Specialty or service' })).not.toBeInTheDocument()
    await user.click(choice)
    await user.click(await screen.findByRole('option', { name: 'Dermatology' }))
    expect(choice).toHaveTextContent('Dermatology')
  })

  it('marks the missing fields, focuses the first and clears on change', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<ReferralForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Send referral' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('textbox', { name: 'Specialty or service' })).toHaveFocus()
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Choose the specialty or service to refer to.',
      'Give the reason for the referral.',
      'Confirm that the patient knows about the referral.',
    ])
    await user.type(screen.getByRole('textbox', { name: 'Specialty or service' }), 'C')
    expect(
      screen.queryByText('Choose the specialty or service to refer to.'),
    ).not.toBeInTheDocument()
  }, 15000)

  it('refuses a see-by date in the past and focuses the choice when specialties are given', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<ReferralForm onSubmit={onSubmit} now={now} specialties={['Cardiology']} />)
    await user.type(screen.getByLabelText(/To be seen by/), '2026-12-01')
    await user.click(screen.getByRole('button', { name: 'Send referral' }))
    expect(screen.getByRole('combobox', { name: 'Specialty or service' })).toHaveFocus()
    expect(screen.getByRole('combobox', { name: 'Specialty or service' })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(screen.getByText('The date cannot be in the past.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  }, 15000)

  it('submits the trimmed record with the chosen priority, then offers to write another', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(<ReferralForm onSubmit={onSubmit} now={now} initial={{ recipient: ' Dr Reyes ' }} />)
    await user.type(screen.getByRole('textbox', { name: 'Specialty or service' }), 'Cardiology')
    await user.click(screen.getByRole('radio', { name: 'Urgent' }))
    await user.type(screen.getByLabelText(/To be seen by/), '2026-12-20')
    await user.type(screen.getByLabelText('Reason for referral'), 'Chest pain on exertion ')
    await user.type(
      screen.getByLabelText(/Question for the specialist/),
      'Is a stress test needed?',
    )
    await user.click(screen.getByRole('checkbox', { name: /has been told/ }))
    await user.click(screen.getByRole('button', { name: 'Send referral' }))
    expect(onSubmit).toHaveBeenCalledWith({
      specialty: 'Cardiology',
      recipient: 'Dr Reyes',
      priority: 'urgent',
      reason: 'Chest pain on exertion',
      clinicalSummary: undefined,
      question: 'Is a stress test needed?',
      seeBy: '2026-12-20',
      patientInformed: true,
    })
    const status = await screen.findByRole('status', { name: 'Referral' })
    expect(status).toHaveTextContent('The referral was sent.')
    await user.click(within(status).getByRole('button', { name: 'Write another' }))
    expect(screen.getByRole('textbox', { name: 'Specialty or service' })).toHaveValue('')
    expect(screen.getByRole('textbox', { name: /Clinician or clinic/ })).toHaveValue(' Dr Reyes ')
  }, 15000)

  it('disables the button while sending and reports a failed send', async () => {
    const user = userEvent.setup({ delay: null })
    let reject: (reason: unknown) => void = () => {}
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((_, r) => {
          reject = r
        }),
    )
    render(
      <ReferralForm
        onSubmit={onSubmit}
        initial={{ specialty: 'Cardiology', reason: 'Palpitations', patientInformed: true }}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Send referral' }))
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled()
    reject(new Error('no'))
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent('The referral was not sent.'),
    )
    expect(screen.getByRole('button', { name: 'Send referral' })).toBeEnabled()
  })

  it('exposes the variants and the validator', () => {
    expect(referralFormVariants({ variant: 'plain' })).not.toContain('border')
    expect(referralFormVariants({ variant: 'outline', dense: true })).toContain('gap-4')
    expect(
      validateReferralForm(
        {
          specialty: '',
          recipient: '',
          priority: 'routine',
          reason: ' ',
          clinicalSummary: '',
          question: '',
          seeBy: '2026-12-01',
          patientInformed: false,
        },
        { now },
      ),
    ).toEqual({
      specialty: 'Choose the specialty or service to refer to.',
      reason: 'Give the reason for the referral.',
      seeBy: 'The date cannot be in the past.',
      patientInformed: 'Confirm that the patient knows about the referral.',
    })
    const { container } = render(<ReferralForm onSubmit={() => {}} variant="outline" dense />)
    expect(container.querySelector('form')).toHaveAttribute('data-variant', 'outline')
    expect(container.querySelector('form')).toHaveAttribute('data-dense', 'true')
  })
})
