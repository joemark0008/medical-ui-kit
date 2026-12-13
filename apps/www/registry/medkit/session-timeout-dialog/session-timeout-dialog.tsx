import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { TimerIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the product's voice or language.
 */
export const sessionTimeoutLabel = {
  title: 'Your session is about to end',
  body: (remaining: string) => `You will be signed out in ${remaining}.`,
  expired: 'Your session has ended.',
  stay: 'Stay signed in',
  signOut: 'Sign out now',
  minute: (n: number) => (n === 1 ? '1 minute' : `${n} minutes`),
  second: (n: number) => (n === 1 ? '1 second' : `${n} seconds`),
} as const

/**
 * Looks of the dialog content. A variant changes the frame only: words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const sessionTimeoutDialogVariants = cva('', {
  variants: {
    variant: {
      /** The popover surface with its ring, the house default. */
      default: '',
      /** No ring or shadow: a flat panel. */
      plain: 'shadow-none ring-0',
      /** A border instead of the ring. */
      outline: 'border shadow-none ring-0',
    },
    /** Tighter spacing and smaller type. */
    dense: {
      true: 'gap-3 p-3 text-xs',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type SessionTimeoutDialogVariant = NonNullable<
  VariantProps<typeof sessionTimeoutDialogVariants>['variant']
>

export interface SessionTimeoutDialogProps
  extends
    Omit<ComponentProps<typeof DialogContent>, 'title' | 'children'>,
    VariantProps<typeof sessionTimeoutDialogVariants> {
  open: boolean
  /** When the session ends. */
  expiresAt: Date | string
  /** Reference time. Without it the dialog keeps its own clock, ticking every second. */
  now?: Date
  /** The person wants to continue: also called when the dialog is dismissed. */
  onStay: () => void
  onSignOut: () => void
  /** Called once when the countdown reaches zero. */
  onExpire?: () => void
  title?: ReactNode
}

/** "1 minute 30 seconds", "45 seconds", "0 seconds". */
export function formatRemaining(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  if (minutes === 0) return sessionTimeoutLabel.second(seconds)
  if (seconds === 0) return sessionTimeoutLabel.minute(minutes)
  return `${sessionTimeoutLabel.minute(minutes)} ${sessionTimeoutLabel.second(seconds)}`
}

/** The time left as announced: 5-second steps over a minute, every second under. */
export function announced(ms: number): number {
  const seconds = Math.max(0, Math.ceil(ms / 1000))
  return seconds > 60 ? Math.floor(seconds / 5) * 5 * 1000 : seconds * 1000
}

export interface SessionCountdownOptions {
  /** The countdown runs only while the warning is shown. */
  open: boolean
  expiresAt: Date | string
  /** Reference time. Without it the hook keeps its own clock, ticking every second. */
  now?: Date
  /** Called once when the countdown reaches zero (again after `expiresAt` changes). */
  onExpire?: () => void
}

/**
 * The timing logic shared by every session-timeout design: the time left in ms and, while
 * time is left, the announced words in 5-second steps over a minute and every second under
 * (`undefined` once expired). Calls `onExpire` once at zero.
 */
export function useSessionCountdown({ open, expiresAt, now, onExpire }: SessionCountdownOptions) {
  const expiry = typeof expiresAt === 'string' ? new Date(expiresAt).getTime() : expiresAt.getTime()
  const [clock, setClock] = useState(() => Date.now())
  const expired = useRef(false)

  useEffect(() => {
    expired.current = false
  }, [expiry])

  useEffect(() => {
    if (!open || now) return
    // Catch up at once on opening (the clock may be stale), then tick every second.
    const first = setTimeout(() => setClock(Date.now()), 0)
    const timer = setInterval(() => setClock(Date.now()), 1000)
    return () => {
      clearTimeout(first)
      clearInterval(timer)
    }
  }, [open, now])

  const remaining = expiry - (now ? now.getTime() : clock)

  useEffect(() => {
    if (!open || remaining > 0 || expired.current) return
    expired.current = true
    onExpire?.()
  }, [open, remaining, onExpire])

  const words = remaining > 0 ? formatRemaining(announced(remaining)) : undefined
  return { remaining, words }
}

/**
 * Auto-logout warning on the shadcn `dialog`: the time left in words, updated live, with
 * "Stay signed in" focused by default and "Sign out now". Calls `onExpire` once when the
 * countdown reaches zero; the application decides what happens then.
 */
export function SessionTimeoutDialog({
  open,
  expiresAt,
  now,
  onStay,
  onSignOut,
  onExpire,
  title = sessionTimeoutLabel.title,
  variant,
  dense,
  className,
  ...props
}: SessionTimeoutDialogProps) {
  const look: SessionTimeoutDialogVariant = variant ?? 'default'
  const isDense = dense ?? false
  const { words } = useSessionCountdown({ open, expiresAt, now, onExpire })
  const stayRef = useRef<HTMLButtonElement>(null)

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onStay()
      }}
    >
      <DialogContent
        data-slot="session-timeout-dialog"
        data-variant={look}
        data-dense={isDense || undefined}
        showCloseButton={false}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          stayRef.current?.focus()
        }}
        className={cn(sessionTimeoutDialogVariants({ variant: look, dense: isDense }), className)}
        {...props}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TimerIcon aria-hidden="true" className="text-medkit-abnormal size-4 shrink-0" />
            {title}
          </DialogTitle>
          <DialogDescription aria-live="polite" aria-atomic="true">
            {words ? sessionTimeoutLabel.body(words) : sessionTimeoutLabel.expired}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className={cn(isDense && '-mx-3 -mb-3 p-3')}>
          <Button
            type="button"
            variant="outline"
            size={isDense ? 'sm' : 'default'}
            onClick={onSignOut}
          >
            {sessionTimeoutLabel.signOut}
          </Button>
          <Button type="button" size={isDense ? 'sm' : 'default'} onClick={onStay} ref={stayRef}>
            {sessionTimeoutLabel.stay}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
