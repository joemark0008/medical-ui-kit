# two-factor-setup

## registry.json entry

```json
{
  "name": "two-factor-setup",
  "type": "registry:component",
  "title": "Two-Factor Setup",
  "description": "Two-step sign-in setup in three ordered steps with the current one marked (aria-current=\"step\"): add the account to an authenticator app (the QR code image the application supplies and the key for manual entry, with copy), verify a code from the app on the shadcn input-otp primitive (incomplete and wrong-code states in words, code cleared, back), and save the recovery codes, shown once, with copy all and a .txt download, then a done state; focus moves to each step's heading; the application generates every value; default/plain/outline looks, dense size.",
  "dependencies": ["class-variance-authority", "input-otp"],
  "registryDependencies": [
    "button",
    "field",
    "input-otp",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/two-factor-setup/two-factor-setup.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["account"]
}
```

## src/docs/registry.tsx

```tsx
import { TwoFactorSetupDemo } from '@/demos/two-factor-setup'
import twoFactorSetupDemoSource from '@/demos/two-factor-setup.tsx?raw'
import twoFactorSetupSource from '@registry/medkit/two-factor-setup/two-factor-setup.tsx?raw'

  {
    name: 'two-factor-setup',
    exportName: 'TwoFactorSetupForm',
    title: 'Two-Factor Setup',
    type: 'component',
    category: 'account',
    description:
      'Authenticator setup in three steps: the QR code and the key for manual entry with copy, a code to verify on the input-otp primitive, and the recovery codes shown once with copy all and download. The application generates the secret, the QR code and the codes.',
    dependsOn: ['button', 'field', 'input-otp', 'medkit-utils', 'medkit-theme'],
    demo: TwoFactorSetupDemo,
    demoSource: twoFactorSetupDemoSource,
    source: twoFactorSetupSource,
    usage: `import { TwoFactorSetupForm } from '@/components/two-factor-setup'

<TwoFactorSetupForm
  setup={{
    secret: enrolment.secret,
    qrCodeUrl: enrolment.qrCodeDataUrl,
    account: 'Clinic (dr.santos)',
    recoveryCodes: enrolment.recoveryCodes,
  }}
  onVerify={async (code) => {
    const res = await fetch('/api/2fa/verify', { method: 'POST', body: JSON.stringify({ code }) })
    if (!res.ok) throw new Error('wrong code')
  }}
  onDone={() => navigate('/settings/security')}
/>`,
    props: [
      {
        name: 'setup',
        type: 'TwoFactorSetup (secret, qrCodeUrl?, account?, recoveryCodes)',
        description: 'What the authenticator app needs and the recovery codes, as the application generated them.',
        required: true,
      },
      {
        name: 'onVerify',
        type: '(code: string) => void | Promise<void>',
        description: 'Checks a code from the app; a rejected promise means it was wrong.',
        required: true,
      },
      { name: 'onDone', type: '() => void', description: 'Called when the person confirms they saved the recovery codes.' },
      { name: 'onCopy', type: '(text: string) => void', description: 'Called with what was copied; a fallback when the clipboard is blocked.' },
      { name: 'codeLength', type: 'number', description: 'Digits in a code. Defaults to 6.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Turn on two-step sign-in".' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from twoFactorSetupVariants.' },
      { name: 'dense', type: 'boolean', description: 'Smaller QR code and slots, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section (except onCopy).' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/two-factor-setup/two-factor-setup'
```
