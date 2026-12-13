import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Stethoscope } from 'lucide-react'
import { vi } from 'vitest'
import { LoginFormSplit, loginFormSplitVariants } from './login-form-split'

const brand = { name: 'San Lorenzo General', tagline: 'One record, every ward.', icon: Stethoscope }

describe('LoginFormSplit', () => {
  it('shows the brand panel with tagline, children and aside beside the sign-in form', () => {
    render(
      <LoginFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, hrefs: { forgotPassword: '/forgot' } }}
        image="/ward.jpg"
        aside={<a href="/privacy">Privacy</a>}
      >
        Fictional quote.
      </LoginFormSplit>,
    )
    const panel = screen.getByRole('complementary', { name: 'San Lorenzo General' })
    expect(within(panel).getByText('One record, every ward.')).toBeInTheDocument()
    expect(within(panel).getByText('Fictional quote.')).toBeInTheDocument()
    expect(within(panel).getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy')
    expect(within(panel).queryByRole('img')).not.toBeInTheDocument()
    const main = screen.getByRole('main')
    const form = within(main).getByRole('form', { name: 'Sign in' })
    expect(form).toHaveAttribute('data-variant', 'plain')
    expect(within(form).getByRole('link', { name: 'Forgot your password?' })).toBeInTheDocument()
    expect(screen.getByRole('form').closest('[data-slot=login-form-split]')).toHaveAttribute(
      'data-variant',
      'default',
    )
  })

  it('passes the submit through the form', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<LoginFormSplit brand={brand} form={{ onSubmit }} />)
    await user.type(screen.getByLabelText('Email or username'), 'nurse.reyes')
    await user.type(screen.getByLabelText('Password'), 'a long passphrase 1')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(onSubmit).toHaveBeenCalledWith({
      identifier: 'nurse.reyes',
      password: 'a long passphrase 1',
      remember: false,
    })
  }, 15000)

  it('takes variant, dense, panel side and className', () => {
    render(
      <LoginFormSplit
        brand={brand}
        form={{ onSubmit: () => {} }}
        variant="outline"
        dense
        panel="end"
        className="extra"
      />,
    )
    const root = screen.getByRole('form').closest('[data-slot=login-form-split]')
    expect(root).toHaveAttribute('data-variant', 'outline')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('extra')
    expect(screen.getByRole('complementary')).toHaveClass('lg:order-last')
    expect(screen.getByRole('form')).toHaveAttribute('data-dense', 'true')
    expect(loginFormSplitVariants({ variant: 'plain' })).toContain('bg-muted')
  })
})
