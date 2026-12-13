import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Stethoscope } from 'lucide-react'
import { vi } from 'vitest'
import { LoginForm, loginFormVariants, validateLoginForm } from './login-form'

describe('LoginForm', () => {
  it('is a form labelled by its title with the brand, the fields and the links', () => {
    render(
      <LoginForm
        onSubmit={() => {}}
        brand={{ name: 'MedKit Clinic', icon: Stethoscope }}
        remember
        hrefs={{ forgotPassword: '/forgot', register: '/register' }}
      />,
    )
    const form = screen.getByRole('form', { name: 'Sign in' })
    expect(form).toHaveAttribute('data-slot', 'login-form')
    expect(form).toHaveAttribute('data-variant', 'default')
    expect(form).toHaveAttribute('novalidate')
    expect(screen.getByText('MedKit Clinic')).toBeInTheDocument()
    expect(screen.getByLabelText('Email or username')).toHaveAttribute('autocomplete', 'username')
    expect(screen.getByLabelText('Password')).toHaveAttribute('autocomplete', 'current-password')
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password')
    expect(screen.getByRole('checkbox', { name: /Keep me signed in/ })).not.toBeChecked()
    expect(screen.getByRole('link', { name: 'Forgot your password?' })).toHaveAttribute(
      'href',
      '/forgot',
    )
    expect(screen.getByRole('link', { name: 'Create one' })).toHaveAttribute('href', '/register')
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeEnabled()
  })

  it('hides the remember choice and the links by default and takes an email identifier', () => {
    render(<LoginForm onSubmit={() => {}} identifierType="email" identifierLabel="Work email" />)
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Work email')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Work email')).toHaveAttribute('autocomplete', 'email')
  })

  it('marks the missing fields, focuses the first and clears on change', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Email or username')).toHaveFocus()
    expect(screen.getByLabelText('Email or username')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual([
      'Enter your email or username.',
      'Enter your password.',
    ])
    await user.type(screen.getByLabelText('Email or username'), 'm')
    expect(screen.queryByText('Enter your email or username.')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(screen.getByLabelText('Password')).toHaveFocus()
  }, 15000)

  it('shows and hides the password', async () => {
    const user = userEvent.setup({ delay: null })
    render(<LoginForm onSubmit={() => {}} />)
    const toggle = screen.getByRole('button', { name: 'Show password' })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await user.click(toggle)
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('submits the values, is busy while the promise is pending', async () => {
    const user = userEvent.setup({ delay: null })
    let resolve: () => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    render(<LoginForm onSubmit={onSubmit} remember initial={{ identifier: 'dr.santos' }} />)
    await user.type(screen.getByLabelText('Password'), 'correct horse 9')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(onSubmit).toHaveBeenCalledWith({
      identifier: 'dr.santos',
      password: 'correct horse 9',
      remember: true,
    })
    expect(screen.getByRole('button', { name: 'Signing in…' })).toBeDisabled()
    expect(screen.getByRole('form')).toHaveAttribute('aria-busy', 'true')
    resolve()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Sign in' })).toBeEnabled())
  }, 15000)

  it('reports a failure in neutral words, clears the password and focuses it', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.reject(new Error('No such user')))
    render(<LoginForm onSubmit={onSubmit} />)
    await user.type(screen.getByLabelText('Email or username'), 'nobody')
    await user.type(screen.getByLabelText('Password'), 'x')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We could not sign you in. Check your details and try again.',
    )
    expect(screen.queryByText('No such user')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toHaveValue('')
    expect(screen.getByLabelText('Password')).toHaveFocus()
    expect(screen.getByRole('form')).toHaveAttribute('data-status', 'error')
  }, 15000)

  it('shows the error message when asked and a server error prop', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.reject(new Error('Account locked for 10 minutes.')))
    const { rerender } = render(<LoginForm onSubmit={onSubmit} showErrorMessage />)
    await user.type(screen.getByLabelText('Email or username'), 'a')
    await user.type(screen.getByLabelText('Password'), 'b')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Account locked for 10 minutes.')
    rerender(<LoginForm onSubmit={onSubmit} error="Your session expired. Sign in again." />)
    expect(screen.getByRole('alert')).toHaveTextContent('Your session expired. Sign in again.')
  }, 15000)

  it('renders providers under a separator and a custom footer', () => {
    render(
      <LoginForm
        onSubmit={() => {}}
        providers={<button type="button">Continue with the hospital directory</button>}
        footer={<span>Need help? Call the service desk.</span>}
      />,
    )
    expect(
      screen.getByRole('button', { name: 'Continue with the hospital directory' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Need help? Call the service desk.')).toBeInTheDocument()
  })

  it('exposes the variants and the validator', () => {
    expect(loginFormVariants({ variant: 'plain', dense: true })).not.toContain('border')
    expect(loginFormVariants({ variant: 'outline' })).toContain('border')
    expect(validateLoginForm({ identifier: ' ', password: '' })).toEqual({
      identifier: 'Enter your email or username.',
      password: 'Enter your password.',
    })
    render(<LoginForm onSubmit={() => {}} variant="outline" dense className="extra" />)
    const form = screen.getByRole('form')
    expect(form).toHaveAttribute('data-variant', 'outline')
    expect(form).toHaveAttribute('data-dense', 'true')
    expect(form).toHaveClass('extra')
  })
})
