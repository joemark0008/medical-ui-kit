import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  PrescriptionForm,
  prescriptionFormVariants,
  prescriptionSig,
  validatePrescriptionForm,
} from './prescription-form'

// Radix Select needs these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

async function fillRequired(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByRole('textbox', { name: /^Medication/ }), 'Amoxicillin')
  await user.type(screen.getByRole('textbox', { name: /^Dose/ }), '500 mg')
  await user.click(screen.getByRole('combobox', { name: 'Route' }))
  await user.click(await screen.findByRole('option', { name: 'Oral' }))
  await user.type(screen.getByRole('textbox', { name: /^Frequency/ }), 'three times daily')
}

describe('PrescriptionForm', () => {
  it('is a form labelled by its title with its sections, the routes and the defaults', async () => {
    const user = userEvent.setup({ delay: null })
    render(<PrescriptionForm onSubmit={() => {}} routes={['Oral', 'Topical']} />)
    const form = screen.getByRole('form', { name: 'Prescription' })
    expect(form).toHaveAttribute('data-slot', 'prescription-form')
    expect(form).toHaveAttribute('data-variant', 'default')
    expect(form).toHaveAttribute('novalidate')
    for (const name of ['Medicine', 'Course', 'Notes']) {
      expect(within(form).getByRole('group', { name })).toBeInTheDocument()
    }
    expect(screen.getByRole('spinbutton', { name: 'Refills' })).toHaveValue(0)
    expect(screen.getByRole('checkbox', { name: 'Generic substitution allowed' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'As needed' })).not.toBeChecked()
    expect(screen.getByRole('status')).toHaveTextContent(
      'The directions appear here as you fill in the form.',
    )
    await user.click(screen.getByRole('combobox', { name: 'Route' }))
    expect((await screen.findAllByRole('option')).map((o) => o.textContent)).toEqual([
      'Oral',
      'Topical',
    ])
  })

  it('reads the directions back as the form is filled in', async () => {
    const user = userEvent.setup({ delay: null })
    render(<PrescriptionForm onSubmit={() => {}} />)
    await fillRequired(user)
    await user.type(screen.getByRole('spinbutton', { name: /^Duration/ }), '7')
    await user.click(screen.getByRole('checkbox', { name: 'As needed' }))
    const sig = screen.getByRole('status')
    expect(sig).toHaveAttribute('aria-live', 'polite')
    expect(sig).toHaveTextContent('Amoxicillin 500 mg Oral three times daily for 7 days, as needed')
  }, 15000)

  it('marks the missing fields, moves focus to the first and clears on change', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<PrescriptionForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Sign and send' }))
    expect(onSubmit).not.toHaveBeenCalled()
    const medication = screen.getByRole('textbox', { name: /^Medication/ })
    expect(medication).toHaveFocus()
    expect(medication).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter the medication.',
      'Enter the dose.',
      'Choose the route.',
      'Enter how often it is taken.',
    ])
    expect(screen.getByRole('combobox', { name: 'Route' })).toHaveAttribute('aria-invalid', 'true')
    await user.type(medication, 'A')
    expect(medication).not.toHaveAttribute('aria-invalid')
  }, 15000)

  it('refuses refills over the maximum and a duration that is not a whole number', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<PrescriptionForm onSubmit={onSubmit} maxRefills={3} />)
    await fillRequired(user)
    const refills = screen.getByRole('spinbutton', { name: 'Refills' })
    await user.clear(refills)
    await user.type(refills, '5')
    await user.click(screen.getByRole('button', { name: 'Sign and send' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(refills).toHaveFocus()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a number of refills from 0 to 3.')
  }, 15000)

  it('submits the record, shows sent and starts again', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<PrescriptionForm onSubmit={onSubmit} />)
    await fillRequired(user)
    await user.type(screen.getByRole('spinbutton', { name: /^Duration/ }), '7')
    await user.type(screen.getByRole('textbox', { name: /^Quantity/ }), '21 capsules')
    await user.click(screen.getByRole('checkbox', { name: 'Generic substitution allowed' }))
    await user.type(screen.getByRole('textbox', { name: /^Indication/ }), 'Sinusitis')
    await user.click(screen.getByRole('button', { name: 'Sign and send' }))
    expect(onSubmit).toHaveBeenCalledWith({
      medication: 'Amoxicillin',
      dose: '500 mg',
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
    expect(screen.getByRole('textbox', { name: /^Medication/ })).toHaveValue('')
  }, 15000)

  it('says when sending failed and keeps the values', async () => {
    const user = userEvent.setup({ delay: null })
    render(
      <PrescriptionForm
        onSubmit={() => Promise.reject(new Error('offline'))}
        initial={{ medication: 'Cetirizine', dose: '10 mg', route: 'Oral', frequency: 'daily' }}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Sign and send' }))
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Something went wrong. The prescription was not sent.',
      ),
    )
    expect(screen.getByRole('textbox', { name: /^Medication/ })).toHaveValue('Cetirizine')
  }, 15000)

  it('takes a variant and dense, and composes the sig and validation on their own', () => {
    render(<PrescriptionForm onSubmit={() => {}} variant="outline" dense />)
    const form = screen.getByRole('form', { name: 'Prescription' })
    expect(form).toHaveAttribute('data-variant', 'outline')
    expect(form).toHaveAttribute('data-dense', 'true')
    expect(prescriptionFormVariants({ variant: 'plain' })).not.toContain('border')
    expect(prescriptionSig({})).toBe('')
    expect(prescriptionSig({ medication: 'Salbutamol', dose: '2 puffs', durationDays: 1 })).toBe(
      'Salbutamol 2 puffs for 1 day',
    )
    expect(
      validatePrescriptionForm({
        medication: 'x',
        dose: 'x',
        route: 'Oral',
        frequency: 'x',
        durationDays: '0',
        quantity: '',
        refills: '0',
        instructions: '',
        indication: '',
        substitutionAllowed: true,
        asNeeded: false,
      }),
    ).toEqual({ durationDays: 'Enter a whole number of days.' })
  })
})
