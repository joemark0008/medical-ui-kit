import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { OtpForm, otpFormVariants } from './otp-form'

// input-otp tracks the caret with document.elementFromPoint, which jsdom lacks.
beforeAll(() => {
  document.elementFromPoint ??= () => null
})

describe('OtpForm', () => {
  it('is a form labelled by its title with the masked destination and a numeric code field', () => {
    render(<OtpForm onSubmit={() => {}} sentTo="maria@example.com" hrefs={{ other: '/auth' }} />)
    const form = screen.getByRole('form', { name: 'Enter the verification code' })
    expect(form).toHaveAttribute('data-slot', 'otp-form')
    expect(form).toHaveTextContent('We sent a code to m•••@example.com.')
    expect(form).not.toHaveTextContent('maria@example.com')
    const input = screen.getByLabelText('Verification code')
    expect(input).toHaveAttribute('autocomplete', 'one-time-code')
    expect(input).toHaveAttribute('inputmode', 'numeric')
    expect(screen.getByRole('button', { name: 'Verify' })).toBeEnabled()
    expect(screen.getByRole('link', { name: 'Use another method' })).toHaveAttribute(
      'href',
      '/auth',
    )
    expect(screen.queryByRole('button', { name: /Resend/ })).not.toBeInTheDocument()
  })

  it('refuses an incomplete code in words and submits a complete one on the last digit', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(<OtpForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter all 6 digits.')
    expect(screen.getByLabelText('Verification code')).toHaveFocus()
    await user.type(screen.getByLabelText('Verification code'), '123456')
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith('123456'))
    expect(
      await screen.findByRole('status', { name: 'Enter the verification code' }),
    ).toHaveTextContent('Code verified.')
  }, 15000)

  it('does not auto-submit when told not to, and verifies through the button', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<OtpForm onSubmit={onSubmit} submitOnComplete={false} length={4} />)
    await user.type(screen.getByLabelText('Verification code'), '1234')
    expect(onSubmit).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    expect(onSubmit).toHaveBeenCalledWith('1234')
  }, 15000)

  it('says a wrong code is wrong, clears it and puts focus back', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.reject(new Error('wrong')))
    render(<OtpForm onSubmit={onSubmit} length={4} />)
    await user.type(screen.getByLabelText('Verification code'), '0000')
    expect(await screen.findByRole('alert')).toHaveTextContent('That code is not right. Try again.')
    const input = screen.getByLabelText('Verification code')
    expect(input).toHaveValue('')
    expect(input).toHaveFocus()
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('form')).toHaveAttribute('data-status', 'error')
  }, 15000)

  it('counts the resend button down, then resends and restarts the countdown', async () => {
    vi.useFakeTimers()
    try {
      // user-event stalls under fake timers once input-otp mounts, so the click is fired directly.
      const onResend = vi.fn(() => Promise.resolve())
      render(<OtpForm onSubmit={() => {}} onResend={onResend} resendAfter={3} />)
      const resend = () => screen.getByRole('button', { name: /Resend code/ })
      expect(resend()).toBeDisabled()
      expect(resend()).toHaveTextContent('Resend code in 3 s')
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000)
      })
      expect(resend()).toHaveTextContent('Resend code in 1 s')
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000)
      })
      expect(resend()).toBeEnabled()
      expect(resend()).toHaveTextContent('Resend code')
      fireEvent.click(resend())
      expect(onResend).toHaveBeenCalledTimes(1)
      await act(async () => {
        await vi.advanceTimersByTimeAsync(0)
      })
      expect(screen.getByRole('status')).toHaveTextContent('A new code was sent.')
      expect(resend()).toBeDisabled()
      expect(resend()).toHaveTextContent('Resend code in 3 s')
    } finally {
      vi.useRealTimers()
    }
  }, 15000)

  it('exposes the variant and density on the root and in the cva map', () => {
    const { rerender } = render(<OtpForm onSubmit={() => {}} />)
    expect(screen.getByRole('form')).toHaveAttribute('data-variant', 'default')
    rerender(<OtpForm onSubmit={() => {}} variant="outline" dense />)
    expect(screen.getByRole('form')).toHaveAttribute('data-variant', 'outline')
    expect(screen.getByRole('form')).toHaveAttribute('data-dense', 'true')
    expect(otpFormVariants({ variant: 'plain' })).not.toContain('border')
    expect(otpFormVariants({ variant: 'outline' })).toContain('border')
  })
})
