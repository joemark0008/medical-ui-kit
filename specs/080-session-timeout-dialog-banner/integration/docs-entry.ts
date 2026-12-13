  {
    name: 'session-timeout-dialog-banner',
    exportName: 'SessionTimeoutDialogBanner',
    title: 'Session Timeout Dialog (banner)',
    type: 'component',
    category: 'account',
    designOf: 'session-timeout-dialog',
    design: 'Banner',
    description:
      'Non-modal banner design of the auto-logout warning: a sticky strip at the top of the page with the time left in words in a polite live region, "Stay signed in" and "Sign out". Focus stays where it was and the page stays usable. Same props and timing as the dialog (5-second steps over a minute, every second under); onExpire fires once at zero.',
    dependsOn: ['button', 'session-timeout-dialog', 'medkit-utils', 'medkit-theme'],
    demo: SessionTimeoutDialogBannerDemo,
    demoSource: sessionTimeoutDialogBannerDemoSource,
    source: sessionTimeoutDialogBannerSource,
    usage: `import { SessionTimeoutDialogBanner } from '@/components/session-timeout-dialog-banner'

// first child of the scrolling page or app shell
<SessionTimeoutDialogBanner
  open={warning}
  expiresAt={session.expiresAt}
  onStay={() => refreshSession()}
  onSignOut={() => signOut()}
  onExpire={() => signOut({ reason: 'timeout' })}
/>`,
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the warning is shown. Closed, nothing renders.',
        required: true,
      },
      {
        name: 'expiresAt',
        type: 'Date | string',
        description: 'When the session ends.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference time. Without it the banner ticks its own clock every second.',
      },
      {
        name: 'onStay',
        type: '() => void',
        description: '"Stay signed in".',
        required: true,
      },
      { name: 'onSignOut', type: '() => void', description: '"Sign out".', required: true },
      {
        name: 'onExpire',
        type: '() => void',
        description: 'Called once when the countdown reaches zero.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Defaults to "Your session is about to end".',
      },
      {
        name: 'variant',
        type: "'default' | 'card' | 'plain'",
        description:
          'Look: soft warning band (default), card with a warning edge, or plain band. Classes are exported as sessionTimeoutDialogBannerVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding, smaller buttons.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section; className is merged (pass static to unpin).',
      },
    ],
  },
