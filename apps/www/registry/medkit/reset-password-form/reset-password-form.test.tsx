import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  ResetPasswordForm,
  resetPasswordFormVariants,
  validateResetPasswordForm,
} from './reset-password-form'

describe('ResetPasswordForm', () => {
  it('is a form labelled by its title with both fields and the rules in words', () => {
    render(<ResetPasswordForm onSubmit={() => {}} />)
    const form = screen.getByRole('form', { name: 'Choose a new password' })
    expect(form).toHaveAttribute('data-slot', 'reset-password-form')
    expect(screen.getByLabelText('New password')).toHaveAttribute('autocomplete', 'new-password')
    expect(screen.getByLabelText('Confirm new password')).toHaveAttribute(
      'autocomplete',
      'new-password',
    )
    expect(screen.getByLabelText('New password')).toHaveAccessibleDescription(
      /Your password needs.*Not met: At least 12 characters/,
    )
    const rules = within(form).getAllByRole('listitem')
    expect(rules.map((li) => li.textContent)).toEqual([
      'Not met: At least 12 characters',
      'Not met: A letter',
      'Not met: A number',
    ])
    expect(screen.getByRole('button', { name: 'Show password' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    expect(screen.getByRole('button', { name: 'Show confirmation' })).toBeInTheDocument()
  })

  it('ticks the rules as they are met and shows both fields', async () => {
    const user = userEvent.setup({ delay: null })
    render(<ResetPasswordForm onSubmit={() => {}} />)
    await user.type(screen.getByLabelText('New password'), 'abc')
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Not met: At least 12 characters',
      'Met: A letter',
      'Not met: A number',
    ])
    await user.type(screen.getByLabelText('New password'), 'defghijkl9')
    expect(screen.getAllByRole('listitem').every((li) => li.textContent?.startsWith('Met:'))).toBe(
      true,
    )
    await user.click(screen.getByRole('button', { name: 'Show password' }))
    expect(screen.getByLabelText('New password')).toHaveAttribute('type', 'text')
    await user.click(screen.getByRole('button', { name: 'Show confirmation' }))
    expect(screen.getByLabelText('Confirm new password')).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide confirmation' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  }, 15000)

  it('refuses a weak password, then a mismatch, focusing each problem', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<ResetPasswordForm onSubmit={onSubmit} />)
    await user.type(screen.getByLabelText('New password'), 'short')
    await user.click(screen.getByRole('button', { name: 'Change password' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('New password')).toHaveFocus()
    expect(screen.getByLabelText('New password')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getAllByRole('alert')[0]).toHaveTextContent(
      'Enter a password that meets every rule.',
    )
    await user.clear(screen.getByLabelText('New password'))
    await user.type(screen.getByLabelText('New password'), 'correct horse battery 9')
    await user.type(screen.getByLabelText('Confirm new password'), 'correct horse')
    await user.click(screen.getByRole('button', { name: 'Change password' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Confirm new password')).toHaveFocus()
    expect(screen.getByRole('alert')).toHaveTextContent('The two passwords do not match.')
  }, 15000)

  it('submits the password and shows the done state with a sign-in link', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(<ResetPasswordForm onSubmit={onSubmit} hrefs={{ signIn: '/sign-in' }} />)
    await user.type(screen.getByLabelText('New password'), 'correct horse battery 9')
    await user.type(screen.getByLabelText('Confirm new password'), 'correct horse battery 9')
    await user.click(screen.getByRole('button', { name: 'Change password' }))
    expect(onSubmit).toHaveBeenCalledWith('correct horse battery 9')
    const status = await screen.findByRole('status', { name: 'Choose a new password' })
    expect(status).toHaveTextContent('Your password was changed.')
    expect(within(status).getByRole('link', { name: 'Go to sign in' })).toHaveAttribute(
      'href',
      '/sign-in',
    )
  }, 15000)

  it('reports a failure in words and takes custom rules', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.reject(new Error('expired')))
    render(
      <ResetPasswordForm
        onSubmit={onSubmit}
        rules={[{ id: 'min', label: 'At least 4 characters', test: (p) => p.length >= 4 }]}
      />,
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    await user.type(screen.getByLabelText('New password'), 'abcd')
    await user.type(screen.getByLabelText('Confirm new password'), 'abcd')
    await user.click(screen.getByRole('button', { name: 'Change password' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('The password could not be changed.')
    expect(screen.getByRole('form')).toHaveAttribute('data-status', 'error')
  }, 15000)

  it('exposes the variants and the validator', () => {
    expect(validateResetPasswordForm({ password: 'x', confirm: 'y' })).toEqual({
      password: 'Enter a password that meets every rule.',
      confirm: 'The two passwords do not match.',
    })
    expect(
      validateResetPasswordForm({ password: 'correct horse 9x', confirm: 'correct horse 9x' }),
    ).toEqual({})
    expect(resetPasswordFormVariants({ variant: 'plain' })).not.toContain('border')
    render(<ResetPasswordForm onSubmit={() => {}} variant="outline" dense className="extra" />)
    const form = screen.getByRole('form')
    expect(form).toHaveAttribute('data-variant', 'outline')
    expect(form).toHaveAttribute('data-dense', 'true')
    expect(form).toHaveClass('extra')
  })
})
