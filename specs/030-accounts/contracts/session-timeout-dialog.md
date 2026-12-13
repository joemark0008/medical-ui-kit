# session-timeout-dialog

## registry.json entry

```json
{
  "name": "session-timeout-dialog",
  "type": "registry:component",
  "title": "Session Timeout Dialog",
  "description": "Auto-logout warning on the shadcn dialog: the time left in words (\"1 minute 30 seconds\") updated live in a polite live region, in 5-second steps over a minute and every second under, with \"Stay signed in\" focused by default and \"Sign out now\"; dismissing counts as staying; onExpire fires once when the countdown reaches zero and the body says the session has ended; keeps its own clock or takes `now`; default/plain/outline looks, dense size.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["button", "dialog", "@medkit/medkit-theme"],
  "files": [
    {
      "path": "registry/medkit/session-timeout-dialog/session-timeout-dialog.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["account"]
}
```

## src/docs/registry.tsx

```tsx
import { SessionTimeoutDialogDemo } from '@/demos/session-timeout-dialog'
import sessionTimeoutDialogDemoSource from '@/demos/session-timeout-dialog.tsx?raw'
import sessionTimeoutDialogSource from '@registry/medkit/session-timeout-dialog/session-timeout-dialog.tsx?raw'

  {
    name: 'session-timeout-dialog',
    exportName: 'SessionTimeoutDialog',
    title: 'Session Timeout Dialog',
    type: 'component',
    category: 'account',
    description:
      'Auto-logout warning: the time left in words, updated live, with "Stay signed in" focused and "Sign out now". Dismissing counts as staying; onExpire fires once at zero.',
    dependsOn: ['button', 'dialog', 'medkit-theme'],
    demo: SessionTimeoutDialogDemo,
    demoSource: sessionTimeoutDialogDemoSource,
    source: sessionTimeoutDialogSource,
    usage: `import { SessionTimeoutDialog } from '@/components/session-timeout-dialog'

<SessionTimeoutDialog
  open={warning}
  expiresAt={session.expiresAt}
  onStay={() => refreshSession()}
  onSignOut={() => signOut()}
  onExpire={() => signOut({ reason: 'timeout' })}
/>`,
    props: [
      { name: 'open', type: 'boolean', description: 'Whether the warning is shown.', required: true },
      { name: 'expiresAt', type: 'Date | string', description: 'When the session ends.', required: true },
      { name: 'now', type: 'Date', description: 'Reference time. Without it the dialog ticks its own clock every second.' },
      { name: 'onStay', type: '() => void', description: 'The person wants to continue; also called when the dialog is dismissed.', required: true },
      { name: 'onSignOut', type: '() => void', description: '"Sign out now".', required: true },
      { name: 'onExpire', type: '() => void', description: 'Called once when the countdown reaches zero.' },
      { name: 'title', type: 'ReactNode', description: 'Defaults to "Your session is about to end".' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look of the content, from sessionTimeoutDialogVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing, smaller buttons.' },
      { name: '...props', type: 'ComponentProps<typeof DialogContent>', description: 'Forwarded to the dialog content.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/session-timeout-dialog/session-timeout-dialog'
```
