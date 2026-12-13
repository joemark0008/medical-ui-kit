# login-form

## registry.json entry

```json
{
  "name": "login-form",
  "type": "registry:component",
  "title": "Login Form",
  "description": "Sign-in form: the product (icon and name) at the top, an email or username field and a password field with a show/hide button (aria-pressed), an optional \"keep me signed in\" checkbox, a \"Forgot your password?\" link, validation on submit with field errors and focus to the first problem, a busy state while signing in, server errors and failures in words that never say whether the account exists, single sign-on buttons under an \"or continue with\" line and a footer slot; default/plain/outline looks, dense spacing.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "checkbox",
    "field",
    "input",
    "input-group",
    "separator",
    "@medkit/medkit-utils"
  ],
  "files": [
    {
      "path": "registry/medkit/login-form/login-form.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["account"]
}
```

## src/docs/registry.tsx

```tsx
import { LoginFormDemo } from '@/demos/login-form'
import loginFormDemoSource from '@/demos/login-form.tsx?raw'
import loginFormSource from '@registry/medkit/login-form/login-form.tsx?raw'

  {
    name: 'login-form',
    exportName: 'LoginForm',
    title: 'Login Form',
    type: 'component',
    category: 'account',
    description:
      'Sign-in form: brand, email or username, password with show and hide, keep me signed in, forgot-password link, validation with focus to the first problem, busy state, failure in words that never says whether the account exists, and a slot for single sign-on buttons. Submits a LoginValues record.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'input-group', 'separator', 'medkit-utils'],
    demo: LoginFormDemo,
    demoSource: loginFormDemoSource,
    source: loginFormSource,
    usage: `import { LoginForm } from '@/components/login-form'

<LoginForm
  brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope }}
  remember
  hrefs={{ forgotPassword: '/forgot-password' }}
  onSubmit={async (values) => {
    const res = await fetch('/api/auth/sign-in', { method: 'POST', body: JSON.stringify(values) })
    if (!res.ok) throw new Error('sign-in failed')
  }}
/>`,
    props: [
      { name: 'onSubmit', type: '(values: LoginValues) => void | Promise<void>', description: 'Receives identifier, password and remember; a promise drives the busy state, a rejection the failure message.', required: true },
      { name: 'brand', type: 'AppBrand', description: 'Icon and name at the top.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Sign in".' },
      { name: 'intro', type: 'ReactNode | null', description: 'Line under the title; null hides it.' },
      { name: 'error', type: 'ReactNode', description: 'A server error shown above the fields.' },
      { name: 'showErrorMessage', type: 'boolean', description: 'Show the rejected error\'s own message instead of the generic copy.' },
      { name: 'identifierLabel', type: 'ReactNode', description: 'Label of the first field; defaults to "Email or username".' },
      { name: 'identifierType', type: '\'email\' | \'text\'', description: 'Makes the identifier an email field. Defaults to text.' },
      { name: 'initial', type: 'Partial<Pick<LoginValues, \'identifier\' | \'remember\'>>', description: 'Pre-filled identifier and remember choice.' },
      { name: 'remember', type: 'boolean', description: 'Show the "keep me signed in" checkbox.' },
      { name: 'hrefs', type: '{ forgotPassword?: string; register?: string }', description: 'Targets of the forgot-password and create-account links; each hidden when absent.' },
      { name: 'providers', type: 'ReactNode', description: 'Single sign-on buttons under an "or continue with" line.' },
      { name: 'footer', type: 'ReactNode', description: 'Anything under the form.' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Sign in".' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from loginFormVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing.' },
      { name: '...props', type: 'ComponentProps<\'form\'>', description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/login-form/login-form'
```
