import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  SessionTimeoutDialogBanner,
  sessionTimeoutDialogBannerVariants,
  type SessionTimeoutDialogBannerVariant,
} from './session-timeout-dialog-banner'

const now = new Date('2026-12-14T09:00:00')
const at = (seconds: number) => new Date(now.getTime() + seconds * 1000)
const noop = () => {}

describe('SessionTimeoutDialogBanner', () => {
  it('is a labelled region with the title, the time left in a polite status and both buttons', () => {
    render(
      <SessionTimeoutDialogBanner
        open
        expiresAt={at(90)}
        now={now}
        onStay={noop}
        onSignOut={noop}
      />,
    )
    const region = screen.getByRole('region', { name: 'Session timeout warning' })
    expect(region).toHaveAttribute('data-slot', 'session-timeout-dialog-banner')
    expect(region).toHaveTextContent('Your session is about to end')
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('You will be signed out in 1 minute 30 seconds.')
    expect(status).toHaveAttribute('aria-live', 'polite')
    expect(screen.getByRole('button', { name: 'Stay signed in' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
  })

  it('is not modal: it renders no dialog and does not take focus', () => {
    render(
      <>
        <button type="button">Chart</button>
        <SessionTimeoutDialogBanner
          open
          expiresAt={at(90)}
          now={now}
          onStay={noop}
          onSignOut={noop}
        />
      </>,
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Stay signed in' })).not.toHaveFocus()
  })

  it('renders nothing when closed', () => {
    const { container } = render(
      <SessionTimeoutDialogBanner
        open={false}
        expiresAt={at(90)}
        now={now}
        onStay={noop}
        onSignOut={noop}
      />,
    )
    expect(container).toBeEmptyDOMElement()
  })

  it('calls onStay and onSignOut from the mouse and the keyboard', async () => {
    const user = userEvent.setup({ delay: null })
    const onStay = vi.fn()
    const onSignOut = vi.fn()
    render(
      <SessionTimeoutDialogBanner
        open
        expiresAt={at(90)}
        now={now}
        onStay={onStay}
        onSignOut={onSignOut}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Stay signed in' }))
    expect(onStay).toHaveBeenCalledTimes(1)
    await user.tab()
    await user.keyboard('{Enter}')
    expect(onSignOut).toHaveBeenCalledTimes(1)
  }, 15_000)

  it('announces in 5-second steps over a minute and every second under', () => {
    const props = { open: true, now, onStay: noop, onSignOut: noop }
    const { rerender } = render(<SessionTimeoutDialogBanner {...props} expiresAt={at(123)} />)
    expect(screen.getByRole('status')).toHaveTextContent('You will be signed out in 2 minutes.')
    rerender(<SessionTimeoutDialogBanner {...props} expiresAt={at(59)} />)
    expect(screen.getByRole('status')).toHaveTextContent('You will be signed out in 59 seconds.')
    rerender(<SessionTimeoutDialogBanner {...props} expiresAt={at(1)} />)
    expect(screen.getByRole('status')).toHaveTextContent('You will be signed out in 1 second.')
  })

  it('ticks on its own clock and calls onExpire once at zero', () => {
    vi.useFakeTimers()
    vi.setSystemTime(now)
    try {
      const onExpire = vi.fn()
      render(
        <SessionTimeoutDialogBanner
          open
          expiresAt={at(3)}
          onStay={noop}
          onSignOut={noop}
          onExpire={onExpire}
        />,
      )
      const status = () => screen.getByRole('status')
      expect(status()).toHaveTextContent('You will be signed out in 3 seconds.')
      act(() => {
        vi.advanceTimersByTime(2000)
      })
      expect(status()).toHaveTextContent('You will be signed out in 1 second.')
      expect(onExpire).not.toHaveBeenCalled()
      act(() => {
        vi.advanceTimersByTime(3000)
      })
      expect(status()).toHaveTextContent('Your session has ended.')
      expect(onExpire).toHaveBeenCalledTimes(1)
    } finally {
      vi.useRealTimers()
    }
  })

  it('takes a custom title, forwards props and merges className', () => {
    render(
      <SessionTimeoutDialogBanner
        open
        expiresAt={at(30)}
        now={now}
        onStay={noop}
        onSignOut={noop}
        title="Still there?"
        id="timeout"
        className="custom"
      />,
    )
    const region = screen.getByRole('region')
    expect(region).toHaveTextContent('Still there?')
    expect(region).toHaveAttribute('id', 'timeout')
    expect(region).toHaveClass('custom', 'sticky')
  })

  it.each<SessionTimeoutDialogBannerVariant>(['default', 'card', 'plain'])(
    'shows the same content in the %s look, dense',
    (variant) => {
      render(
        <SessionTimeoutDialogBanner
          open
          expiresAt={at(90)}
          now={now}
          onStay={noop}
          onSignOut={noop}
          variant={variant}
          dense
        />,
      )
      const region = screen.getByRole('region', { name: 'Session timeout warning' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(region).toHaveAttribute('data-dense', 'true')
      expect(screen.getByRole('status')).toHaveTextContent(
        'You will be signed out in 1 minute 30 seconds.',
      )
      expect(screen.getAllByRole('button')).toHaveLength(2)
      expect(sessionTimeoutDialogBannerVariants({ variant })).toContain('sticky')
    },
  )
})
