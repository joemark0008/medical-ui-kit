import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Stethoscope } from 'lucide-react'
import { vi } from 'vitest'
import { OtpFormSplit, otpFormSplitVariants } from './otp-form-split'

// input-otp tracks the caret with document.elementFromPoint, which jsdom lacks.
beforeAll(() => {
  document.elementFromPoint ??= () => null
})

// Fictional clinic.
const brand = { name: 'San Lorenzo General', tagline: 'One record, every ward.', icon: Stethoscope }

describe('OtpFormSplit', () => {
  it('shows the brand panel with tagline, children and aside beside the form', () => {
    const { container } = render(
      <OtpFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, sentTo: 'maria@example.com' }}
        image="/ward.jpg"
        aside={<a href="/privacy">Privacy</a>}
      >
        Fictional notice.
      </OtpFormSplit>,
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
      <OtpFormSplit brand={brand} form={{ onSubmit: () => {}, sentTo: 'maria@example.com' }} />,
    )
    const main = screen.getByRole('main')
    expect(within(main).getByText('San Lorenzo General').parentElement).toHaveClass('lg:hidden')
    const form = within(main).getByRole('form', { name: 'Enter the verification code' })
    expect(form).toHaveAttribute('data-slot', 'otp-form')
    expect(form).toHaveAttribute('data-variant', 'plain')
    expect(form).toHaveTextContent('We sent a code to m•••@example.com.')
    expect(within(form).getByLabelText('Verification code')).toHaveAttribute(
      'autocomplete',
      'one-time-code',
    )
  })

  it('refuses an incomplete code in words, like the base form', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<OtpFormSplit brand={brand} form={{ onSubmit }} />)
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter all 6 digits.')
    expect(screen.getByLabelText('Verification code')).toHaveFocus()
  }, 15000)

  it('submits on the last digit and shows the verified state', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(<OtpFormSplit brand={brand} form={{ onSubmit, length: 4 }} />)
    await user.type(screen.getByLabelText('Verification code'), '1234')
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith('1234'))
    const status = await within(screen.getByRole('main')).findByRole('status', {
      name: 'Enter the verification code',
    })
    expect(status).toHaveTextContent('Code verified.')
  }, 15000)

  it.each(['default', 'plain', 'outline'] as const)(
    'shows the same content in the %s look',
    (variant) => {
      render(
        <OtpFormSplit
          brand={brand}
          form={{ onSubmit: () => {}, sentTo: 'maria@example.com' }}
          variant={variant}
        />,
      )
      const root = screen.getByRole('form').closest('[data-slot=otp-form-split]')
      expect(root).toHaveAttribute('data-variant', variant)
      expect(screen.getByRole('complementary', { name: 'San Lorenzo General' })).toHaveTextContent(
        'One record, every ward.',
      )
      expect(screen.getByRole('form', { name: 'Enter the verification code' })).toHaveAttribute(
        'data-variant',
        'plain',
      )
      expect(otpFormSplitVariants({ variant })).toContain('data-slot=login-form-split-panel')
    },
  )

  it('takes dense, panel side, className and other props', () => {
    render(
      <OtpFormSplit
        brand={brand}
        form={{ onSubmit: () => {}, sentTo: 'maria@example.com' }}
        dense
        panel="end"
        className="extra"
        data-testid="page"
      />,
    )
    const root = screen.getByTestId('page')
    expect(root).toHaveAttribute('data-slot', 'otp-form-split')
    expect(root).toHaveAttribute('data-variant', 'default')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('extra', 'min-h-svh')
    expect(screen.getByRole('complementary')).toHaveClass('lg:order-last')
    expect(screen.getByRole('form')).toHaveAttribute('data-dense', 'true')
  })

  it('shows the name alone when there is no tagline, children or aside', () => {
    render(
      <OtpFormSplit
        brand={{ name: 'Clinic' }}
        form={{ onSubmit: () => {}, sentTo: 'maria@example.com' }}
      />,
    )
    const panel = screen.getByRole('complementary', { name: 'Clinic' })
    expect(panel).toHaveTextContent(/^Clinic$/)
    expect(panel.querySelector('img')).toBeNull()
  })
})
