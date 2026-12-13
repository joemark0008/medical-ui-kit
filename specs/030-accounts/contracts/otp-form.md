# otp-form

## registry.json entry

```json
{
  "name": "otp-form",
  "type": "registry:component",
  "title": "OTP Form",
  "description": "Verification code form on the shadcn input-otp primitive: one slot per digit (6 by default), the masked destination of the code (\"m•••@example.com\", \"••• 1234\"), auto-submit on the last digit or a Verify button, a resend button that counts down before it is enabled and restarts after each resend, \"Use another method\" link, and the incomplete, wrong-code (code cleared, focus back), resent and verified states in words; default/plain/outline looks, dense size.",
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
      "path": "registry/medkit/otp-form/otp-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["account"]
}
```

## src/docs/registry.tsx

```tsx
import { OtpFormDemo } from '@/demos/otp-form'
import otpFormDemoSource from '@/demos/otp-form.tsx?raw'
import otpFormSource from '@registry/medkit/otp-form/otp-form.tsx?raw'

  {
    name: 'otp-form',
    exportName: 'OtpForm',
    title: 'OTP Form',
    type: 'component',
    category: 'account',
    description:
      'Verification code form on the shadcn input-otp primitive: one slot per digit, the masked destination of the code, auto-submit on the last digit or a Verify button, resend behind a countdown, and the wrong-code and verified states in words.',
    dependsOn: ['button', 'field', 'input-otp', 'medkit-utils', 'medkit-theme'],
    demo: OtpFormDemo,
    demoSource: otpFormDemoSource,
    source: otpFormSource,
    usage: `import { OtpForm } from '@/components/otp-form'

<OtpForm
  sentTo="maria@example.com"
  hrefs={{ other: '/sign-in/methods' }}
  onSubmit={async (code) => {
    const res = await fetch('/api/auth/verify', { method: 'POST', body: JSON.stringify({ code }) })
    if (!res.ok) throw new Error('wrong code')
  }}
  onResend={() => fetch('/api/auth/resend', { method: 'POST' })}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(code: string) => void | Promise<void>',
        description: 'Receives the complete code; a rejected promise means it was wrong (the code is cleared and focus returns).',
        required: true,
      },
      { name: 'length', type: 'number', description: 'Digits in the code. Defaults to 6.' },
      { name: 'sentTo', type: 'string', description: 'Where the code went, shown masked through maskContact.' },
      { name: 'submitOnComplete', type: 'boolean', description: 'Submit as soon as every digit is in. Defaults to true.' },
      { name: 'onResend', type: '() => void | Promise<void>', description: 'Shows the resend button; enabled once the countdown ends.' },
      { name: 'resendAfter', type: 'number', description: 'Seconds before resend is enabled, on mount and after each resend. Defaults to 30.' },
      { name: 'hrefs', type: '{ other?: string }', description: 'Link target of "Use another method".' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Enter the verification code".' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from otpFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Smaller slots and tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/otp-form/otp-form'
```
