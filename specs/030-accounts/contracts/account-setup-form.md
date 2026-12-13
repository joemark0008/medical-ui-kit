# account-setup-form

## registry.json entry

```json
{
  "name": "account-setup-form",
  "type": "registry:component",
  "title": "Account Setup Form",
  "description": "Account setup form for an invited person: full name, the invited email read-only, a password and its confirmation against rules listed in words and ticked as they are met (defaultPasswordRules unless given), show and hide on both, an optional role choice and the terms with a link; validates on submit with field errors and focus to the first problem, then reports creating, ready (with a sign-in link) or failed in words; submits an AccountSetupValues record; default/plain/outline looks, dense two-column layout.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "checkbox",
    "field",
    "input",
    "input-group",
    "radio-group",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/account-setup-form/account-setup-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["account"]
}
```

## src/docs/registry.tsx

```tsx
import { AccountSetupFormDemo } from '@/demos/account-setup-form'
import accountSetupFormDemoSource from '@/demos/account-setup-form.tsx?raw'
import accountSetupFormSource from '@registry/medkit/account-setup-form/account-setup-form.tsx?raw'

  {
    name: 'account-setup-form',
    exportName: 'AccountSetupForm',
    title: 'Account Setup Form',
    type: 'component',
    category: 'account',
    description:
      'Invitation acceptance: full name, the invited email read-only, a password with its rules listed in words and ticked as they are met, confirmation, an optional role and the terms. Validates on submit, moves focus to the first problem and reports ready or failed in words. Submits an AccountSetupValues record.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'input-group', 'radio-group', 'medkit-utils', 'medkit-theme'],
    demo: AccountSetupFormDemo,
    demoSource: accountSetupFormDemoSource,
    source: accountSetupFormSource,
    usage: `import { AccountSetupForm } from '@/components/account-setup-form'

<AccountSetupForm
  initial={{ name: invite.name, email: invite.email }}
  roles={[
    { value: 'nurse', label: 'Nurse' },
    { value: 'physician', label: 'Physician' },
  ]}
  hrefs={{ terms: '/terms', signIn: '/sign-in' }}
  onSubmit={async (values) => {
    const res = await fetch(\`/api/invites/\${token}\`, { method: 'POST', body: JSON.stringify(values) })
    if (!res.ok) throw new Error('setup failed')
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: AccountSetupValues) => void | Promise<void>',
        description: 'Receives the validated values; a promise drives the creating and ready states, a rejection the failed one.',
        required: true,
      },
      { name: 'initial', type: "Partial<Pick<AccountSetupValues, 'name' | 'email' | 'role'>>", description: 'Pre-filled values; email is the invited address and is read-only.' },
      { name: 'roles', type: '{ value: string; label: string }[]', description: 'Roles to choose from; when given, one is required.' },
      { name: 'rules', type: 'PasswordRule[]', description: 'Password rules shown and checked; defaults to defaultPasswordRules.' },
      { name: 'brand', type: 'AppBrand', description: 'Icon and name above the title.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Set up your account".' },
      { name: 'intro', type: 'ReactNode | null', description: 'Line under the title; null hides it.' },
      { name: 'hrefs', type: '{ terms?: string; signIn?: string }', description: 'Link targets of "terms of use" and, in the ready state, "Go to sign in".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Create account".' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from accountSetupFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Name and email side by side, roles two to a row, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/account-setup-form/account-setup-form'
```
