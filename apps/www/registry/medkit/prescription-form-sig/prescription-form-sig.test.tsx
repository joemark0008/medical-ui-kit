import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  PrescriptionFormSig,
  prescriptionFormSigVariants,
  prescriptionPlainSig,
  splitDose,
} from './prescription-form-sig'

// Radix Select needs these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

async function fillRequired(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByRole('textbox', { name: 'Medication' }), 'Amoxicillin 500 mg capsule')
  await user.type(screen.getByRole('textbox', { name: 'Dose amount' }), '1')
  await user.type(screen.getByRole('textbox', { name: 'Dose unit' }), 'capsule')
  await user.click(screen.getByRole('combobox', { name: 'Route' }))
  await user.click(await screen.findByRole('option', { name: /^Oral/ }))
  await user.type(screen.getByRole('textbox', { name: 'Frequency' }), 'three times daily')
}

const preview = () => screen.getByRole('status')

describe('PrescriptionFormSig', () => {
  it('sets the fields inside one sentence, each labelled, with the defaults of the base', () => {
    render(<PrescriptionFormSig onSubmit={() => {}} />)
    const form = screen.getByRole('form', { name: 'Prescription' })
    expect(form).toHaveAttribute('data-slot', 'prescription-form-sig')
    expect(form).toHaveAttribute('novalidate')
    const sentence = within(form).getByRole('group', { name: 'Directions' })
    expect(sentence).toHaveTextContent(/Take.*as needed.*for.*days,.*dispense.*, refills/)
    for (const name of ['Dose amount', 'Dose unit', 'Frequency', 'Quantity to dispense']) {
      expect(within(sentence).getByRole('textbox', { name })).toBeInTheDocument()
    }
    expect(within(sentence).getByRole('combobox', { name: 'Route' })).toBeInTheDocument()
    expect(within(sentence).getByRole('spinbutton', { name: 'Duration in days' })).toHaveValue(null)
    expect(within(sentence).getByRole('spinbutton', { name: 'Refills' })).toHaveValue(0)
    expect(within(sentence).getByRole('checkbox', { name: 'as needed' })).not.toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Generic substitution allowed' })).toBeChecked()
    expect(preview()).toHaveTextContent('The directions appear here as you fill in the sentence.')
  })

  it('reads the directions back in plain language as the sentence is filled in', async () => {
    const user = userEvent.setup({ delay: null })
    render(<PrescriptionFormSig onSubmit={() => {}} />)
    await fillRequired(user)
    await user.type(screen.getByRole('spinbutton', { name: 'Duration in days' }), '7')
    await user.type(screen.getByRole('textbox', { name: 'Quantity to dispense' }), '21')
    expect(preview()).toHaveAttribute('aria-live', 'polite')
    expect(preview()).toHaveTextContent(
      'Amoxicillin 500 mg capsule. Take 1 capsule by mouth three times daily for 7 days. Dispense 21. No refills.',
    )
    await user.click(screen.getByRole('checkbox', { name: 'as needed' }))
    expect(preview()).toHaveTextContent('three times daily, as needed for 7 days.')
  }, 15000)

  it('marks the missing parts with the base messages and focuses the first', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<PrescriptionFormSig onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Sign and send' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('textbox', { name: 'Medication' })).toHaveFocus()
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter the medication.',
      'Enter the dose.',
      'Choose the route.',
      'Enter how often it is taken.',
    ])
    const amount = screen.getByRole('textbox', { name: 'Dose amount' })
    expect(amount).toHaveAccessibleDescription('Enter the dose.')
    expect(screen.getByRole('textbox', { name: 'Dose unit' })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(screen.getByRole('combobox', { name: 'Route' })).toHaveAttribute('aria-invalid', 'true')
    await user.type(screen.getByRole('textbox', { name: 'Dose unit' }), 'tablet')
    expect(amount).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText('Enter the dose.')).not.toBeInTheDocument()
  }, 15000)

  it('refuses refills over the maximum', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<PrescriptionFormSig onSubmit={onSubmit} maxRefills={3} />)
    await fillRequired(user)
    const refills = screen.getByRole('spinbutton', { name: 'Refills' })
    await user.clear(refills)
    await user.type(refills, '5')
    await user.click(screen.getByRole('button', { name: 'Sign and send' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(refills).toHaveFocus()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a number of refills from 0 to 3.')
  }, 15000)

  it('submits the same record as the base form, the dose joined, then starts again', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<PrescriptionFormSig onSubmit={onSubmit} />)
    await fillRequired(user)
    await user.type(screen.getByRole('spinbutton', { name: 'Duration in days' }), '7')
    await user.type(screen.getByRole('textbox', { name: 'Quantity to dispense' }), '21 capsules')
    await user.click(screen.getByRole('checkbox', { name: 'Generic substitution allowed' }))
    await user.type(screen.getByRole('textbox', { name: /^Indication/ }), 'Sinusitis')
    await user.click(screen.getByRole('button', { name: 'Sign and send' }))
    expect(onSubmit).toHaveBeenCalledWith({
      medication: 'Amoxicillin 500 mg capsule',
      dose: '1 capsule',
      route: 'Oral',
      frequency: 'three times daily',
      durationDays: 7,
      quantity: '21 capsules',
      refills: 0,
      instructions: undefined,
      indication: 'Sinusitis',
      substitutionAllowed: false,
      asNeeded: false,
    })
    expect(await screen.findByText('The prescription was sent.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Write another' }))
    expect(screen.getByRole('textbox', { name: 'Medication' })).toHaveValue('')
  }, 15000)

  it('splits an initial dose into amount and unit and reports a failed send in words', async () => {
    const user = userEvent.setup({ delay: null })
    render(
      <PrescriptionFormSig
        onSubmit={() => Promise.reject(new Error('offline'))}
        initial={{ medication: 'Cetirizine', dose: '10 mg', route: 'Oral', frequency: 'daily' }}
      />,
    )
    expect(screen.getByRole('textbox', { name: 'Dose amount' })).toHaveValue('10')
    expect(screen.getByRole('textbox', { name: 'Dose unit' })).toHaveValue('mg')
    await user.click(screen.getByRole('button', { name: 'Sign and send' }))
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Something went wrong. The prescription was not sent.',
      ),
    )
    expect(screen.getByRole('textbox', { name: 'Medication' })).toHaveValue('Cetirizine')
  }, 15000)

  it('composes the plain-language sig and splits doses on their own', () => {
    expect(prescriptionPlainSig({})).toBe('')
    expect(
      prescriptionPlainSig({
        dose: '2 puffs',
        route: 'Inhaled',
        frequency: 'every 4 hours',
        asNeeded: true,
        refills: 1,
      }),
    ).toBe('Take 2 puffs by inhalation every 4 hours, as needed. 1 refill.')
    expect(prescriptionPlainSig({ route: 'Buccal', durationDays: 1 })).toBe(
      'Take buccal route for 1 day.',
    )
    expect(splitDose('500 mg')).toEqual({ amount: '500', unit: 'mg' })
    expect(splitDose('0.5 tablet')).toEqual({ amount: '0.5', unit: 'tablet' })
    expect(splitDose('a thin layer')).toEqual({ amount: '', unit: 'a thin layer' })
  })

  it('takes a title, submit label and forwards props', () => {
    render(
      <PrescriptionFormSig
        onSubmit={() => {}}
        title="New prescription"
        submitLabel="Send"
        id="rx"
        className="max-w-xl"
      />,
    )
    const form = screen.getByRole('form', { name: 'New prescription' })
    expect(form).toHaveAttribute('id', 'rx')
    expect(form).toHaveClass('max-w-xl')
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument()
  })

  it.each(['default', 'outline', 'plain'] as const)(
    'renders the %s look with the same content',
    (variant) => {
      render(<PrescriptionFormSig onSubmit={() => {}} variant={variant} dense />)
      const form = screen.getByRole('form', { name: 'Prescription' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveAttribute('data-dense', 'true')
      expect(form).toHaveClass(...prescriptionFormSigVariants({ variant, dense: true }).split(' '))
      expect(screen.getByRole('group', { name: 'Directions' })).toBeInTheDocument()
      expect(screen.getByRole('spinbutton', { name: 'Refills' })).toHaveValue(0)
    },
  )
})
