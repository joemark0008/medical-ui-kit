# reset-password-form

## registry.json entry

```json
{
  "name": "reset-password-form",
  "type": "registry:component",
  "title": "Reset Password Form",
  "description": "Reset-password form: new password and confirmation with show/hide buttons and autocomplete new-password, the password rules listed in words and ticked as they are met (icon plus \"Met\"/\"Not met\" for assistive technology, part of the field description), validation on submit (every rule met, both match) with focus to the first problem, busy state, failure in words, and a done state with a sign-in link; rules default to defaultPasswordRules from medkit-utils; default/plain/outline looks, dense spacing.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "field",
    "input-group",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/reset-password-form/reset-password-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["account"]
}
```

## src/docs/registry.tsx

```tsx
import { ResetPasswordFormDemo } from '@/demos/reset-password-form'
import resetPasswordFormDemoSource from '@/demos/reset-password-form.tsx?raw'
import resetPasswordFormSource from '@registry/medkit/reset-password-form/reset-password-form.tsx?raw'

  {
    name: 'reset-password-form',
    exportName: 'ResetPasswordForm',
    title: 'Reset Password Form',
    type: 'component',
    category: 'account',
    description:
      'Reset-password form: new password and confirmation with show and hide, the rules listed in words and ticked as they are met, validation with focus to the first problem, failure in words and a done state with a sign-in link. Rules are presentation defaults the application replaces.',
    dependsOn: ['button', 'field', 'input-group', 'medkit-utils', 'medkit-theme'],
    demo: ResetPasswordFormDemo,
    demoSource: resetPasswordFormDemoSource,
    source: resetPasswordFormSource,
    usage: `import { ResetPasswordForm } from '@/components/reset-password-form'

<ResetPasswordForm
  hrefs={{ signIn: '/sign-in' }}
  onSubmit={(password) =>
    fetch('/api/auth/reset', { method: 'POST', body: JSON.stringify({ token, password }) })
  }
/>`,
    props: [
      { name: 'onSubmit', type: '(password: string) => void | Promise<void>', description: 'Receives the new password; a promise drives the busy and done states, a rejection the failed one.', required: true },
      { name: 'rules', type: 'PasswordRule[]', description: 'Rules shown and checked; defaults to defaultPasswordRules.' },
      { name: 'brand', type: 'AppBrand', description: 'Icon and name at the top.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Choose a new password".' },
      { name: 'intro', type: 'ReactNode | null', description: 'Line under the title; null hides it.' },
      { name: 'hrefs', type: '{ signIn?: string }', description: 'Target of "Go to sign in" in the done state.' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Change password".' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from resetPasswordFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing.' },
      { name: '...props', type: 'ComponentProps<\'form\'>', description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/reset-password-form/reset-password-form'
```
