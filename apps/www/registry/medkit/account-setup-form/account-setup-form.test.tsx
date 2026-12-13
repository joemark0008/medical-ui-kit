import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  AccountSetupForm,
  accountSetupFormVariants,
  validateAccountSetupForm,
} from './account-setup-form'

// Fictional invitee.
const initial = { name: 'Liwayway Magsaysay', email: 'l.magsaysay@example.com' }
const roles = [
  { value: 'nurse', label: 'Nurse' },
  { value: 'physician', label: 'Physician' },
]

describe('AccountSetupForm', () => {
  it('is a form labelled by its title with the invited email read-only and the rules in words', () => {
    render(<AccountSetupForm onSubmit={() => {}} initial={initial} hrefs={{ terms: '/terms' }} />)
    const form = screen.getByRole('form', { name: 'Set up your account' })
    expect(form).toHaveAttribute('data-slot', 'account-setup-form')
    expect(form).toHaveAttribute('data-variant', 'default')
    expect(screen.getByLabelText('Full name')).toHaveValue('Liwayway Magsaysay')
    const email = screen.getByLabelText('Email')
    expect(email).toHaveValue('l.magsaysay@example.com')
    expect(email).toHaveAttribute('readonly')
    expect(screen.getByLabelText('Password')).toHaveAttribute('autocomplete', 'new-password')
    expect(screen.getByLabelText('Password')).toHaveAccessibleDescription(
      /Your password needs.*Not met: At least 12 characters/,
    )
    expect(screen.getByRole('link', { name: 'terms of use' })).toHaveAttribute('href', '/terms')
    expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument()
  })

  it('ticks the rules as they are met and toggles the password visibility', async () => {
    const user = userEvent.setup({ delay: null })
    render(<AccountSetupForm onSubmit={() => {}} initial={initial} />)
    await user.type(screen.getByLabelText('Password'), 'abc')
    const items = screen.getAllByRole('listitem').map((li) => li.textContent)
    expect(items).toEqual(['Not met: At least 12 characters', 'Met: A letter', 'Not met: A number'])
    const show = screen.getByRole('button', { name: 'Show password' })
    expect(show).toHaveAttribute('aria-pressed', 'false')
    await user.click(show)
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  }, 15000)

  it('marks the problems, focuses the first and submits the values with a role', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(
      <AccountSetupForm
        onSubmit={onSubmit}
        initial={{ email: initial.email }}
        roles={roles}
        hrefs={{ signIn: '/sign-in' }}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Full name')).toHaveFocus()
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter your full name.',
      'Enter a password that meets every rule.',
      'Choose your role.',
      'Please agree to the terms of use.',
    ])
    await user.type(screen.getByLabelText('Full name'), ' Liwayway Magsaysay ')
    await user.type(screen.getByLabelText('Password'), 'correct horse 42')
    await user.type(screen.getByLabelText('Confirm password'), 'correct horse 4')
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(screen.getByLabelText('Confirm password')).toHaveFocus()
    expect(screen.getByText('The two passwords do not match.')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Confirm password'), '2')
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(screen.getByRole('radio', { name: 'Nurse' })).toHaveFocus()
    await user.click(screen.getByRole('radio', { name: 'Physician' }))
    await user.click(screen.getByRole('checkbox', { name: /I agree to the terms of use/ }))
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Liwayway Magsaysay',
      email: 'l.magsaysay@example.com',
      password: 'correct horse 42',
      role: 'physician',
      termsAccepted: true,
    })
    const done = await screen.findByRole('status', { name: 'Set up your account' })
    expect(done).toHaveTextContent('Your account is ready.')
    expect(screen.getByRole('link', { name: 'Go to sign in' })).toHaveAttribute('href', '/sign-in')
  }, 15000)

  it('reports a failure in words and keeps the form', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.reject(new Error('expired')))
    render(<AccountSetupForm onSubmit={onSubmit} initial={initial} />)
    await user.type(screen.getByLabelText('Password'), 'correct horse 42')
    await user.type(screen.getByLabelText('Confirm password'), 'correct horse 42')
    await user.click(screen.getByRole('checkbox', { name: /I agree/ }))
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('The account could not be created.')
    expect(onSubmit.mock.calls[0]).toEqual([
      expect.objectContaining({ role: undefined, name: 'Liwayway Magsaysay' }),
    ])
    expect(screen.getByRole('form', { name: 'Set up your account' })).toBeInTheDocument()
  }, 15000)

  it('validates without rendering and exposes the looks', () => {
    expect(
      validateAccountSetupForm(
        { name: 'A', password: 'x', confirm: 'x', role: '', termsAccepted: true },
        { rules: [{ id: 'any', label: 'Anything', test: () => true }] },
      ),
    ).toEqual({})
    render(<AccountSetupForm onSubmit={() => {}} variant="outline" dense />)
    const form = screen.getByRole('form')
    expect(form).toHaveAttribute('data-variant', 'outline')
    expect(form).toHaveAttribute('data-dense', 'true')
    expect(accountSetupFormVariants({ variant: 'plain' })).not.toContain('border')
  })
})
