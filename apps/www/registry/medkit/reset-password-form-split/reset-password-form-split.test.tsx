import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Stethoscope } from 'lucide-react'
import { vi } from 'vitest'
import { ResetPasswordFormSplit, resetPasswordFormSplitVariants } from './reset-password-form-split'

// Fictional clinic.
const brand = { name: 'San Lorenzo General', tagline: 'One record, every ward.', icon: Stethoscope }

describe('ResetPasswordFormSplit', () => {
  it('shows the brand panel with tagline, children and aside beside the form', () => {
    const { container } = render(
      <ResetPasswordFormSplit
        brand={brand}
        form={{ onSubmit: () => {} }}
        image="/ward.jpg"
        aside={<a href="/privacy">Privacy</a>}
      >
        Fictional notice.
      </ResetPasswordFormSplit>,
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
    render(<ResetPasswordFormSplit brand={brand} form={{ onSubmit: () => {} }} />)
    const main = screen.getByRole('main')
    expect(within(main).getByText('San Lorenzo General').parentElement).toHaveClass('lg:hidden')
    const form = within(main).getByRole('form', { name: 'Choose a new password' })
    expect(form).toHaveAttribute('data-slot', 'reset-password-form')
    expect(form).toHaveAttribute('data-variant', 'plain')
    expect(within(form).getByLabelText('New password')).toHaveAttribute(
      'autocomplete',
      'new-password',
    )
    expect(within(form).getAllByRole('listitem')[0]).toHaveTextContent(
      'Not met: At least 12 characters',
    )
  })

  it('refuses a mismatch in words, like the base form', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<ResetPasswordFormSplit brand={brand} form={{ onSubmit }} />)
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
    render(
      <ResetPasswordFormSplit brand={brand} form={{ onSubmit, hrefs: { signIn: '/sign-in' } }} />,
    )
    await user.type(screen.getByLabelText('New password'), 'correct horse battery 9')
    await user.type(screen.getByLabelText('Confirm new password'), 'correct horse battery 9')
    await user.click(screen.getByRole('button', { name: 'Change password' }))
    expect(onSubmit).toHaveBeenCalledWith('correct horse battery 9')
    const status = await within(screen.getByRole('main')).findByRole('status', {
      name: 'Choose a new password',
    })
    expect(status).toHaveTextContent('Your password was changed.')
    expect(within(status).getByRole('link', { name: 'Go to sign in' })).toHaveAttribute(
      'href',
      '/sign-in',
    )
  }, 15000)

  it.each(['default', 'plain', 'outline'] as const)(
    'shows the same content in the %s look',
    (variant) => {
      render(
        <ResetPasswordFormSplit brand={brand} form={{ onSubmit: () => {} }} variant={variant} />,
      )
      const root = screen.getByRole('form').closest('[data-slot=reset-password-form-split]')
      expect(root).toHaveAttribute('data-variant', variant)
      expect(screen.getByRole('complementary', { name: 'San Lorenzo General' })).toHaveTextContent(
        'One record, every ward.',
      )
      expect(screen.getByRole('form', { name: 'Choose a new password' })).toHaveAttribute(
        'data-variant',
        'plain',
      )
      expect(resetPasswordFormSplitVariants({ variant })).toContain(
        'data-slot=login-form-split-panel',
      )
    },
  )

  it('takes dense, panel side, className and other props', () => {
    render(
      <ResetPasswordFormSplit
        brand={brand}
        form={{ onSubmit: () => {} }}
        dense
        panel="end"
        className="extra"
        data-testid="page"
      />,
    )
    const root = screen.getByTestId('page')
    expect(root).toHaveAttribute('data-slot', 'reset-password-form-split')
    expect(root).toHaveAttribute('data-variant', 'default')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('extra', 'min-h-svh')
    expect(screen.getByRole('complementary')).toHaveClass('lg:order-last')
    expect(screen.getByRole('form')).toHaveAttribute('data-dense', 'true')
  })

  it('shows the name alone when there is no tagline, children or aside', () => {
    render(<ResetPasswordFormSplit brand={{ name: 'Clinic' }} form={{ onSubmit: () => {} }} />)
    const panel = screen.getByRole('complementary', { name: 'Clinic' })
    expect(panel).toHaveTextContent(/^Clinic$/)
    expect(panel.querySelector('img')).toBeNull()
  })
})
