import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  SessionTimeoutDialog,
  formatRemaining,
  sessionTimeoutDialogVariants,
} from './session-timeout-dialog'

const now = new Date('2026-12-14T09:00:00')
const at = (seconds: number) => new Date(now.getTime() + seconds * 1000)

describe('SessionTimeoutDialog', () => {
  it('is a dialog with the time left in words and the stay button focused', () => {
    render(
      <SessionTimeoutDialog
        open
        expiresAt={at(90)}
        now={now}
        onStay={() => {}}
        onSignOut={() => {}}
      />,
    )
    const dialog = screen.getByRole('dialog', { name: 'Your session is about to end' })
    expect(dialog).toHaveAttribute('data-slot', 'session-timeout-dialog')
    expect(dialog).toHaveAccessibleDescription('You will be signed out in 1 minute 30 seconds.')
    expect(screen.getByRole('button', { name: 'Stay signed in' })).toHaveFocus()
    expect(screen.getByRole('button', { name: 'Sign out now' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument()
  })

  it('renders nothing when closed', () => {
    render(
      <SessionTimeoutDialog
        open={false}
        expiresAt={at(90)}
        now={now}
        onStay={() => {}}
        onSignOut={() => {}}
      />,
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('calls onStay, onSignOut, and onStay again when dismissed with Escape', async () => {
    const user = userEvent.setup({ delay: null })
    const onStay = vi.fn()
    const onSignOut = vi.fn()
    render(
      <SessionTimeoutDialog
        open
        expiresAt={at(90)}
        now={now}
        onStay={onStay}
        onSignOut={onSignOut}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Stay signed in' }))
    expect(onStay).toHaveBeenCalledTimes(1)
    await user.click(screen.getByRole('button', { name: 'Sign out now' }))
    expect(onSignOut).toHaveBeenCalledTimes(1)
    await user.keyboard('{Escape}')
    expect(onStay).toHaveBeenCalledTimes(2)
  })

  it('announces in 5-second steps over a minute and every second under', () => {
    const { rerender } = render(
      <SessionTimeoutDialog
        open
        expiresAt={at(123)}
        now={now}
        onStay={() => {}}
        onSignOut={() => {}}
      />,
    )
    const dialog = () => screen.getByRole('dialog')
    expect(dialog()).toHaveAccessibleDescription('You will be signed out in 2 minutes.')
    rerender(
      <SessionTimeoutDialog
        open
        expiresAt={at(59)}
        now={now}
        onStay={() => {}}
        onSignOut={() => {}}
      />,
    )
    expect(dialog()).toHaveAccessibleDescription('You will be signed out in 59 seconds.')
    rerender(
      <SessionTimeoutDialog
        open
        expiresAt={at(1)}
        now={now}
        onStay={() => {}}
        onSignOut={() => {}}
      />,
    )
    expect(dialog()).toHaveAccessibleDescription('You will be signed out in 1 second.')
  })

  it('ticks on its own clock and calls onExpire once at zero', () => {
    vi.useFakeTimers()
    vi.setSystemTime(now)
    try {
      const onExpire = vi.fn()
      render(
        <SessionTimeoutDialog
          open
          expiresAt={at(3)}
          onStay={() => {}}
          onSignOut={() => {}}
          onExpire={onExpire}
        />,
      )
      const dialog = () => screen.getByRole('dialog')
      expect(dialog()).toHaveAccessibleDescription('You will be signed out in 3 seconds.')
      act(() => {
        vi.advanceTimersByTime(2000)
      })
      expect(dialog()).toHaveAccessibleDescription('You will be signed out in 1 second.')
      expect(onExpire).not.toHaveBeenCalled()
      act(() => {
        vi.advanceTimersByTime(3000)
      })
      expect(dialog()).toHaveAccessibleDescription('Your session has ended.')
      expect(onExpire).toHaveBeenCalledTimes(1)
    } finally {
      vi.useRealTimers()
    }
  })

  it('formats the time left and exposes the variant and density', () => {
    expect(formatRemaining(90_000)).toBe('1 minute 30 seconds')
    expect(formatRemaining(60_000)).toBe('1 minute')
    expect(formatRemaining(1_000)).toBe('1 second')
    expect(formatRemaining(-5)).toBe('0 seconds')
    render(
      <SessionTimeoutDialog
        open
        expiresAt={at(90)}
        now={now}
        onStay={() => {}}
        onSignOut={() => {}}
        variant="outline"
        dense
      />,
    )
    expect(screen.getByRole('dialog')).toHaveAttribute('data-variant', 'outline')
    expect(screen.getByRole('dialog')).toHaveAttribute('data-dense', 'true')
    expect(sessionTimeoutDialogVariants({ variant: 'outline' })).toContain('border')
    expect(sessionTimeoutDialogVariants({ variant: 'plain' })).toContain('ring-0')
  })
})
