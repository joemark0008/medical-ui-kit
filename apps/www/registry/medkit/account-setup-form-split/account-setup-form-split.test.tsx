import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Stethoscope } from 'lucide-react'
import { vi } from 'vitest'
import { AccountSetupFormSplit, accountSetupFormSplitVariants } from './account-setup-form-split'

// Fictional clinic.
const brand = { name: 'San Lorenzo General', tagline: 'One record, every ward.', icon: Stethoscope }

describe('AccountSetupFormSplit', () => {
  it('shows the brand panel with tagline, children and aside beside the form', () => {
    const { container } = render(
      <AccountSetupFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, initial: { email: 'l.magsaysay@example.com' } }}
        image="/ward.jpg"
        aside={<a href="/privacy">Privacy</a>}
      >
        Fictional notice.
      </AccountSetupFormSplit>,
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
      <AccountSetupFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, initial: { email: 'l.magsaysay@example.com' } }}
      />,
    )
    const main = screen.getByRole('main')
    expect(within(main).getByText('San Lorenzo General').parentElement).toHaveClass('lg:hidden')
    const form = within(main).getByRole('form', { name: 'Set up your account' })
    expect(form).toHaveAttribute('data-slot', 'account-setup-form')
    expect(form).toHaveAttribute('data-variant', 'plain')
    expect(within(form).getByLabelText('Email')).toHaveAttribute('readonly')
    expect(within(form).getByLabelText('Password')).toHaveAttribute('autocomplete', 'new-password')
  })

  it('marks the problems in words and focuses the first, like the base form', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<AccountSetupFormSplit brand={brand} form={{ onSubmit }} />)
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Full name')).toHaveFocus()
    expect(screen.getAllByRole('alert')[0]).toHaveTextContent('Enter your full name.')
  }, 15000)

  it('submits the same values as the base form and shows the done state', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(
      <AccountSetupFormSplit
        brand={brand}
        form={{
          onSubmit,
          initial: { name: 'Liwayway Magsaysay', email: 'l.magsaysay@example.com' },
          roles: [
            { value: 'nurse', label: 'Nurse' },
            { value: 'physician', label: 'Physician' },
          ],
          hrefs: { signIn: '/sign-in' },
        }}
      />,
    )
    await user.type(screen.getByLabelText('Password'), 'correct horse 42')
    await user.type(screen.getByLabelText('Confirm password'), 'correct horse 42')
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
    const done = await within(screen.getByRole('main')).findByRole('status', {
      name: 'Set up your account',
    })
    expect(done).toHaveTextContent('Your account is ready.')
  }, 15000)

  it.each(['default', 'plain', 'outline'] as const)(
    'shows the same content in the %s look',
    (variant) => {
      render(
        <AccountSetupFormSplit
          brand={brand}
          form={{ onSubmit: () => {}, initial: { email: 'l.magsaysay@example.com' } }}
          variant={variant}
        />,
      )
      const root = screen.getByRole('form').closest('[data-slot=account-setup-form-split]')
      expect(root).toHaveAttribute('data-variant', variant)
      expect(screen.getByRole('complementary', { name: 'San Lorenzo General' })).toHaveTextContent(
        'One record, every ward.',
      )
      expect(screen.getByRole('form', { name: 'Set up your account' })).toHaveAttribute(
        'data-variant',
        'plain',
      )
      expect(accountSetupFormSplitVariants({ variant })).toContain(
        'data-slot=login-form-split-panel',
      )
    },
  )

  it('takes dense, panel side, className and other props', () => {
    render(
      <AccountSetupFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, initial: { email: 'l.magsaysay@example.com' } }}
        dense
        panel="end"
        className="extra"
        data-testid="page"
      />,
    )
    const root = screen.getByTestId('page')
    expect(root).toHaveAttribute('data-slot', 'account-setup-form-split')
    expect(root).toHaveAttribute('data-variant', 'default')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('extra', 'min-h-svh')
    expect(screen.getByRole('complementary')).toHaveClass('lg:order-last')
    expect(screen.getByRole('form')).toHaveAttribute('data-dense', 'true')
  })

  it('shows the name alone when there is no tagline, children or aside', () => {
    render(
      <AccountSetupFormSplit
        brand={{ name: 'Clinic' }}
        form={{ onSubmit: () => {}, initial: { email: 'l.magsaysay@example.com' } }}
      />,
    )
    const panel = screen.getByRole('complementary', { name: 'Clinic' })
    expect(panel).toHaveTextContent(/^Clinic$/)
    expect(panel.querySelector('img')).toBeNull()
  })
})
