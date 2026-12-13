# forgot-password-form

## registry.json entry

```json
{
  "name": "forgot-password-form",
  "type": "registry:component",
  "title": "Forgot Password Form",
  "description": "Forgot-password form: an email field validated on submit with focus back to it, a busy state while sending, then a neutral sent state (\"If an account exists for that address, we sent a link\") that never says whether the account exists, with a way to use a different address; failure in words and a \"Back to sign in\" link; default/plain/outline looks, dense spacing.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "field",
    "input",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/forgot-password-form/forgot-password-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["account"]
}
```

## src/docs/registry.tsx

```tsx
import { ForgotPasswordFormDemo } from '@/demos/forgot-password-form'
import forgotPasswordFormDemoSource from '@/demos/forgot-password-form.tsx?raw'
import forgotPasswordFormSource from '@registry/medkit/forgot-password-form/forgot-password-form.tsx?raw'

  {
    name: 'forgot-password-form',
    exportName: 'ForgotPasswordForm',
    title: 'Forgot Password Form',
    type: 'component',
    category: 'account',
    description:
      'Forgot-password form: email in, a neutral "if an account exists we sent a link" out that never reveals whether the account exists, a way to try another address, failure in words and a back-to-sign-in link.',
    dependsOn: ['button', 'field', 'input', 'medkit-utils', 'medkit-theme'],
    demo: ForgotPasswordFormDemo,
    demoSource: forgotPasswordFormDemoSource,
    source: forgotPasswordFormSource,
    usage: `import { ForgotPasswordForm } from '@/components/forgot-password-form'

<ForgotPasswordForm
  hrefs={{ signIn: '/sign-in' }}
  onSubmit={(email) => fetch('/api/auth/forgot', { method: 'POST', body: JSON.stringify({ email }) })}
/>`,
    props: [
      { name: 'onSubmit', type: '(email: string) => void | Promise<void>', description: 'Receives the email; a promise drives the sending and sent states, a rejection the failed one.', required: true },
      { name: 'brand', type: 'AppBrand', description: 'Icon and name at the top.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Reset your password".' },
      { name: 'intro', type: 'ReactNode | null', description: 'Line under the title; null hides it.' },
      { name: 'initial', type: '{ email?: string }', description: 'Pre-filled email.' },
      { name: 'hrefs', type: '{ signIn?: string }', description: 'Target of "Back to sign in"; hidden when absent.' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Send reset link".' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from forgotPasswordFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing.' },
      { name: '...props', type: 'ComponentProps<\'form\'>', description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/forgot-password-form/forgot-password-form'
```
