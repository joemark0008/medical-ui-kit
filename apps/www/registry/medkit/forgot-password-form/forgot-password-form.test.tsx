import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  ForgotPasswordForm,
  forgotPasswordFormVariants,
  validateForgotPasswordForm,
} from './forgot-password-form'

describe('ForgotPasswordForm', () => {
  it('is a form labelled by its title with an email field and a way back', () => {
    render(<ForgotPasswordForm onSubmit={() => {}} hrefs={{ signIn: '/sign-in' }} />)
    const form = screen.getByRole('form', { name: 'Reset your password' })
    expect(form).toHaveAttribute('data-slot', 'forgot-password-form')
    expect(form).toHaveAttribute('novalidate')
    expect(screen.getByLabelText('Email')).toHaveAttribute('autocomplete', 'email')
    expect(screen.getByRole('link', { name: 'Back to sign in' })).toHaveAttribute(
      'href',
      '/sign-in',
    )
    expect(screen.getByRole('button', { name: 'Send reset link' })).toBeEnabled()
  })

  it('refuses an empty or bad email and clears the message on change', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<ForgotPasswordForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Email')).toHaveFocus()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.')
    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
  }, 15000)

  it('sends the trimmed email and shows the neutral sent state with a way to start again', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(<ForgotPasswordForm onSubmit={onSubmit} hrefs={{ signIn: '/sign-in' }} />)
    await user.type(screen.getByLabelText('Email'), '  maria@example.com ')
    await user.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(onSubmit).toHaveBeenCalledWith('maria@example.com')
    const status = await screen.findByRole('status', { name: 'Reset your password' })
    expect(status).toHaveTextContent(
      'If an account exists for that address, we sent a link to reset the password.',
    )
    expect(status).toHaveAttribute('data-status', 'sent')
    expect(within(status).getByRole('link', { name: 'Back to sign in' })).toBeInTheDocument()
    await user.click(within(status).getByRole('button', { name: 'Use a different address' }))
    expect(screen.getByLabelText('Email')).toHaveValue('')
  }, 15000)

  it('reports a failure in words and keeps the email', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.reject(new Error('down')))
    render(<ForgotPasswordForm onSubmit={onSubmit} initial={{ email: 'maria@example.com' }} />)
    await user.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong.')
    expect(screen.getByLabelText('Email')).toHaveValue('maria@example.com')
    expect(screen.getByRole('form')).toHaveAttribute('data-status', 'error')
  }, 15000)

  it('exposes the variants and the validator', () => {
    expect(validateForgotPasswordForm('x')).toBe('Enter a valid email address.')
    expect(validateForgotPasswordForm('a@b.co')).toBeUndefined()
    expect(forgotPasswordFormVariants({ variant: 'plain' })).not.toContain('border')
    render(<ForgotPasswordForm onSubmit={() => {}} variant="outline" dense className="extra" />)
    const form = screen.getByRole('form')
    expect(form).toHaveAttribute('data-variant', 'outline')
    expect(form).toHaveAttribute('data-dense', 'true')
    expect(form).toHaveClass('extra')
  })
})
