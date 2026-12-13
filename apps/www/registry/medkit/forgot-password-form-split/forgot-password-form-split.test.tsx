import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Stethoscope } from 'lucide-react'
import { vi } from 'vitest'
import {
  ForgotPasswordFormSplit,
  forgotPasswordFormSplitVariants,
} from './forgot-password-form-split'

// Fictional clinic.
const brand = { name: 'San Lorenzo General', tagline: 'One record, every ward.', icon: Stethoscope }

describe('ForgotPasswordFormSplit', () => {
  it('shows the brand panel with tagline, children and aside beside the form', () => {
    const { container } = render(
      <ForgotPasswordFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, hrefs: { signIn: '/sign-in' } }}
        image="/ward.jpg"
        aside={<a href="/privacy">Privacy</a>}
      >
        Fictional notice.
      </ForgotPasswordFormSplit>,
    )
    const panel = screen.getByRole('complementary', { name: 'San Lorenzo General' })
    expect(within(panel).getByText('One record, every ward.')).toBeInTheDocument()
    expect(within(panel).getByText('Fictional notice.')).toBeInTheDocument()
    expect(within(panel).getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy')
    // The image is decorative: present, but not exposed.
    expect(within(panel).queryByRole('img')).not.toBeInTheDocument()
    expect(container.querySelector('img[src="/ward.jpg"]')).toHaveAttribute('alt', '')
    expect(panel).toHaveClass('hidden', 'lg:flex')
  })

  it('renders the base form itself, plain, in the main landmark under the brand name', () => {
    render(
      <ForgotPasswordFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, hrefs: { signIn: '/sign-in' } }}
      />,
    )
    const main = screen.getByRole('main')
    expect(within(main).getByText('San Lorenzo General').parentElement).toHaveClass('lg:hidden')
    const form = within(main).getByRole('form', { name: 'Reset your password' })
    expect(form).toHaveAttribute('data-slot', 'forgot-password-form')
    expect(form).toHaveAttribute('data-variant', 'plain')
    expect(within(form).getByLabelText('Email')).toHaveAttribute('autocomplete', 'email')
    expect(within(form).getByRole('link', { name: 'Back to sign in' })).toHaveAttribute(
      'href',
      '/sign-in',
    )
  })

  it('refuses a bad email in words, like the base form', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<ForgotPasswordFormSplit brand={brand} form={{ onSubmit }} />)
    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Email')).toHaveFocus()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.')
  }, 15000)

  it('sends the trimmed email and shows the neutral sent state', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(
      <ForgotPasswordFormSplit brand={brand} form={{ onSubmit, hrefs: { signIn: '/sign-in' } }} />,
    )
    await user.type(screen.getByLabelText('Email'), '  maria@example.com ')
    await user.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(onSubmit).toHaveBeenCalledWith('maria@example.com')
    const status = await within(screen.getByRole('main')).findByRole('status', {
      name: 'Reset your password',
    })
    expect(status).toHaveTextContent('If an account exists for that address, we sent a link')
  }, 15000)

  it.each(['default', 'plain', 'outline'] as const)(
    'shows the same content in the %s look',
    (variant) => {
      render(
        <ForgotPasswordFormSplit
          brand={brand}
          form={{ onSubmit: () => {}, hrefs: { signIn: '/sign-in' } }}
          variant={variant}
        />,
      )
      const root = screen.getByRole('form').closest('[data-slot=forgot-password-form-split]')
      expect(root).toHaveAttribute('data-variant', variant)
      expect(screen.getByRole('complementary', { name: 'San Lorenzo General' })).toHaveTextContent(
        'One record, every ward.',
      )
      expect(screen.getByRole('form', { name: 'Reset your password' })).toHaveAttribute(
        'data-variant',
        'plain',
      )
      expect(forgotPasswordFormSplitVariants({ variant })).toContain(
        'data-slot=login-form-split-panel',
      )
    },
  )

  it('takes dense, panel side, className and other props', () => {
    render(
      <ForgotPasswordFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, hrefs: { signIn: '/sign-in' } }}
        dense
        panel="end"
        className="extra"
        data-testid="page"
      />,
    )
    const root = screen.getByTestId('page')
    expect(root).toHaveAttribute('data-slot', 'forgot-password-form-split')
    expect(root).toHaveAttribute('data-variant', 'default')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('extra', 'min-h-svh')
    expect(screen.getByRole('complementary')).toHaveClass('lg:order-last')
    expect(screen.getByRole('form')).toHaveAttribute('data-dense', 'true')
  })

  it('shows the name alone when there is no tagline, children or aside', () => {
    render(
      <ForgotPasswordFormSplit
        brand={{ name: 'Clinic' }}
        form={{ onSubmit: () => {}, hrefs: { signIn: '/sign-in' } }}
      />,
    )
    const panel = screen.getByRole('complementary', { name: 'Clinic' })
    expect(panel).toHaveTextContent(/^Clinic$/)
    expect(panel.querySelector('img')).toBeNull()
  })
})
