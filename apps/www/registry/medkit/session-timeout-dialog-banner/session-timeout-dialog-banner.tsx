import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { TimerIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { sessionTimeoutLabel, useSessionCountdown } from '@/components/session-timeout-dialog'
import { cn } from '@/lib/utils'

/**
 * Session Timeout, banner design: the same props and timing as `session-timeout-dialog`, as a
 * non-modal strip pinned to the top of the page. Work stays reachable: focus is not moved and
 * nothing is blocked. The time left is in words in a polite live region (5-second steps over a
 * minute, every second under), with "Stay signed in" and "Sign out" buttons; `onExpire` fires
 * once at zero and the banner then says the session has ended.
 */

/**
 * Looks of the banner. A variant changes the surface only; words, semantics and behaviour are
 * the same in every one. The root carries `data-variant` and `data-dense`. To add a look, add a
 * key here.
 */
export const sessionTimeoutDialogBannerVariants = cva(
  '@container/banner sticky top-0 z-40 w-full text-sm',
  {
    variants: {
      variant: {
        /** A soft warning band with a bottom rule, the house default. */
        default: 'bg-medkit-abnormal-soft text-foreground border-medkit-abnormal/40 border-b',
        /** The card surface with a warning edge on the left: for a framed app shell. */
        card: 'bg-card text-card-foreground border-medkit-abnormal rounded-lg border border-l-4 shadow-sm',
        /** The page background with a bottom rule only. */
        plain: 'bg-background/95 text-foreground supports-backdrop-filter:backdrop-blur border-b',
      },
      /** Less padding and smaller buttons. Content is identical. */
      dense: { true: 'text-xs', false: '' },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type SessionTimeoutDialogBannerVariant = NonNullable<
  VariantProps<typeof sessionTimeoutDialogBannerVariants>['variant']
>

export interface SessionTimeoutDialogBannerProps
  extends
    Omit<ComponentProps<'section'>, 'title' | 'children'>,
    VariantProps<typeof sessionTimeoutDialogBannerVariants> {
  /** Whether the warning is shown. Closed, the banner renders nothing. */
  open: boolean
  /** When the session ends. */
  expiresAt: Date | string
  /** Reference time. Without it the banner keeps its own clock, ticking every second. */
  now?: Date
  /** The person wants to continue. */
  onStay: () => void
  onSignOut: () => void
  /** Called once when the countdown reaches zero. */
  onExpire?: () => void
  title?: ReactNode
}

export const sessionTimeoutBannerLabel = {
  region: 'Session timeout warning',
  signOut: 'Sign out',
} as const

export function SessionTimeoutDialogBanner({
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
}: SessionTimeoutDialogBannerProps) {
  const look: SessionTimeoutDialogBannerVariant = variant ?? 'default'
  const isDense = dense ?? false
  const { words } = useSessionCountdown({ open, expiresAt, now, onExpire })

  if (!open) return null

  return (
    <section
      aria-label={sessionTimeoutBannerLabel.region}
      data-slot="session-timeout-dialog-banner"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(
        sessionTimeoutDialogBannerVariants({ variant: look, dense: isDense }),
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          'flex flex-col gap-3 @xl/banner:flex-row @xl/banner:items-center',
          isDense ? 'gap-2 px-3 py-2' : 'px-4 py-3',
        )}
      >
        <TimerIcon
          aria-hidden="true"
          className="text-medkit-abnormal hidden size-5 shrink-0 @xl/banner:block"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="font-medium">{title}</p>
          <p role="status" aria-live="polite" aria-atomic="true" className="text-muted-foreground">
            {words ? sessionTimeoutLabel.body(words) : sessionTimeoutLabel.expired}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button type="button" size={isDense ? 'sm' : 'default'} onClick={onStay}>
            {sessionTimeoutLabel.stay}
          </Button>
          <Button
            type="button"
            variant="outline"
            size={isDense ? 'sm' : 'default'}
            onClick={onSignOut}
          >
            {sessionTimeoutBannerLabel.signOut}
          </Button>
        </div>
      </div>
    </section>
  )
}
