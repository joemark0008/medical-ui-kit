import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { ReferralFormCompact, referralFormCompactVariants } from './referral-form-compact'

const now = new Date('2026-12-14T09:00:00')

// Radix Select needs these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

const priority = (name: string) =>
  within(screen.getByRole('radiogroup', { name: 'Priority' })).getByRole('radio', { name })

describe('ReferralFormCompact', () => {
  it('is a compact form with every field labelled and the priority as a segmented group', () => {
    render(<ReferralFormCompact onSubmit={() => {}} />)
    const form = screen.getByRole('form', { name: 'Referral' })
    expect(form).toHaveAttribute('data-slot', 'referral-form-compact')
    expect(form).toHaveAttribute('novalidate')
    expect(within(form).getByRole('textbox', { name: 'Specialty or service' })).toBeRequired()
    expect(
      within(form).getByRole('textbox', { name: /Clinician or clinic/ }),
    ).toHaveAccessibleDescription('Leave empty to let the receiving service assign one.')
    expect(priority('Routine')).toBeChecked()
    expect(priority('Urgent')).not.toBeChecked()
    expect(priority('STAT')).toBeInTheDocument()
    expect(within(form).getByLabelText(/To be seen by/)).toHaveAttribute('type', 'date')
    expect(within(form).getByRole('textbox', { name: 'Reason for referral' })).toBeRequired()
    expect(within(form).getByRole('checkbox', { name: /has been told/ })).not.toBeChecked()
    expect(within(form).getByRole('button', { name: 'Send referral' })).toBeEnabled()
  })

  it('offers the specialties as a choice when given', async () => {
    const user = userEvent.setup({ delay: null })
    render(<ReferralFormCompact onSubmit={() => {}} specialties={['Cardiology', 'Dermatology']} />)
    const choice = screen.getByRole('combobox', { name: 'Specialty or service' })
    await user.click(choice)
    await user.click(await screen.findByRole('option', { name: 'Dermatology' }))
    expect(choice).toHaveTextContent('Dermatology')
  }, 15000)

  it('marks the missing fields with the base messages, focuses the first and clears on change', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<ReferralFormCompact onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Send referral' }))
    expect(onSubmit).not.toHaveBeenCalled()
    const specialty = screen.getByRole('textbox', { name: 'Specialty or service' })
    expect(specialty).toHaveFocus()
    expect(specialty).toHaveAccessibleDescription('Choose the specialty or service to refer to.')
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Choose the specialty or service to refer to.',
      'Give the reason for the referral.',
      'Confirm that the patient knows about the referral.',
    ])
    await user.type(specialty, 'C')
    expect(
      screen.queryByText('Choose the specialty or service to refer to.'),
    ).not.toBeInTheDocument()
  }, 15000)

  it('refuses a see-by date in the past', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(
      <ReferralFormCompact
        onSubmit={onSubmit}
        now={now}
        initial={{ specialty: 'Cardiology', reason: 'Palpitations', patientInformed: true }}
      />,
    )
    await user.type(screen.getByLabelText(/To be seen by/), '2026-12-01')
    await user.click(screen.getByRole('button', { name: 'Send referral' }))
    expect(screen.getByLabelText(/To be seen by/)).toHaveFocus()
    expect(screen.getByText('The date cannot be in the past.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  }, 15000)

  it('switches the priority with the keyboard and keeps one always chosen', async () => {
    const user = userEvent.setup({ delay: null })
    render(<ReferralFormCompact onSubmit={() => {}} />)
    await user.click(priority('Urgent'))
    expect(priority('Urgent')).toBeChecked()
    await user.click(priority('Urgent'))
    expect(priority('Urgent')).toBeChecked()
    await user.keyboard('{ArrowRight}')
    expect(priority('STAT')).toHaveFocus()
    await user.keyboard(' ')
    expect(priority('STAT')).toBeChecked()
    expect(priority('Routine')).not.toBeChecked()
  }, 15000)

  it('submits the same trimmed record as the base form, then offers to write another', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(
      <ReferralFormCompact onSubmit={onSubmit} now={now} initial={{ recipient: ' Dr Reyes ' }} />,
    )
    await user.type(screen.getByRole('textbox', { name: 'Specialty or service' }), 'Cardiology')
    await user.click(priority('Urgent'))
    await user.type(screen.getByLabelText(/To be seen by/), '2026-12-20')
    await user.type(screen.getByLabelText('Reason for referral'), 'Chest pain on exertion ')
    await user.type(screen.getByLabelText(/Question for the specialist/), 'Stress test?')
    await user.click(screen.getByRole('checkbox', { name: /has been told/ }))
    await user.click(screen.getByRole('button', { name: 'Send referral' }))
    expect(onSubmit).toHaveBeenCalledWith({
      specialty: 'Cardiology',
      recipient: 'Dr Reyes',
      priority: 'urgent',
      reason: 'Chest pain on exertion',
      clinicalSummary: undefined,
      question: 'Stress test?',
      seeBy: '2026-12-20',
      patientInformed: true,
    })
    const status = await screen.findByRole('status', { name: 'Referral' })
    expect(status).toHaveTextContent('The referral was sent.')
    await user.click(within(status).getByRole('button', { name: 'Write another' }))
    expect(screen.getByRole('textbox', { name: 'Specialty or service' })).toHaveValue('')
  }, 15000)

  it('disables the button while sending and reports a failed send in words', async () => {
    const user = userEvent.setup({ delay: null })
    let reject: (reason: unknown) => void = () => {}
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((_, r) => {
          reject = r
        }),
    )
    render(
      <ReferralFormCompact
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
  }, 15000)

  it('takes a title, submit label and forwards props', () => {
    render(
      <ReferralFormCompact
        onSubmit={() => {}}
        title="Refer to a specialist"
        submitLabel="Refer"
        id="referral"
        className="max-w-md"
      />,
    )
    const form = screen.getByRole('form', { name: 'Refer to a specialist' })
    expect(form).toHaveAttribute('id', 'referral')
    expect(form).toHaveClass('max-w-md')
    expect(screen.getByRole('button', { name: 'Refer' })).toBeInTheDocument()
  })

  it.each(['default', 'card', 'muted'] as const)(
    'renders the %s look with the same content',
    (variant) => {
      render(<ReferralFormCompact onSubmit={() => {}} variant={variant} dense />)
      const form = screen.getByRole('form', { name: 'Referral' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveAttribute('data-dense', 'true')
      expect(form).toHaveClass(...referralFormCompactVariants({ variant, dense: true }).split(' '))
      expect(priority('Routine')).toBeChecked()
      expect(screen.getAllByRole('textbox')).toHaveLength(5)
    },
  )
})
