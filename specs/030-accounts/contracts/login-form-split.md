# login-form-split

## registry.json entry

```json
{
  "name": "login-form-split",
  "type": "registry:component",
  "title": "Login Form Split",
  "description": "Split design of the sign-in page: a full-height brand panel (name, tagline, optional decorative image, free content and a bottom line) beside the login-form, which keeps its fields, states and values; the panel sits at the start or the end and hides on small screens, where the brand moves above the form; default (primary panel)/plain (muted panel)/outline (bordered panel) looks, dense padding.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["@medkit/login-form", "@medkit/medkit-utils"],
  "files": [
    {
      "path": "registry/medkit/login-form-split/login-form-split.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["account"]
}
```

## src/docs/registry.tsx

```tsx
import { LoginFormSplitDemo } from '@/demos/login-form-split'
import loginFormSplitDemoSource from '@/demos/login-form-split.tsx?raw'
import loginFormSplitSource from '@registry/medkit/login-form-split/login-form-split.tsx?raw'

  {
    name: 'login-form-split',
    exportName: 'LoginFormSplit',
    title: 'Login Form Split',
    type: 'component',
    category: 'account',
    designOf: 'login-form',
    design: 'Split',
    previewHeight: 560,
    description:
      'Split design of the sign-in page: the product in a full-height brand panel with its tagline and an optional image beside the login form, which keeps the same fields, states and LoginValues. The panel hides on small screens.',
    dependsOn: ['login-form', 'medkit-utils'],
    demo: LoginFormSplitDemo,
    demoSource: loginFormSplitDemoSource,
    source: loginFormSplitSource,
    usage: `import { LoginFormSplit } from '@/components/login-form-split'

<LoginFormSplit
  brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'Your patients in one place.' }}
  form={{ remember: true, hrefs: { forgotPassword: '/forgot-password' }, onSubmit: signIn }}
>
  Sign in with the account your administrator gave you.
</LoginFormSplit>`,
    props: [
      { name: 'brand', type: 'AppBrand', description: 'The product, large in the panel (with its tagline) and small above the form.', required: true },
      { name: 'form', type: 'Omit<LoginFormProps, \'variant\' | \'dense\' | \'brand\'>', description: 'Props of the login form (onSubmit at least).', required: true },
      { name: 'image', type: 'string', description: 'Decorative image behind the panel.' },
      { name: 'children', type: 'ReactNode', description: 'Content under the tagline.' },
      { name: 'aside', type: 'ReactNode', description: 'Bottom line of the panel (legal links, a version).' },
      { name: 'panel', type: '\'start\' | \'end\'', description: 'Side of the panel on wide screens. Defaults to start.' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from loginFormSplitVariants.' },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: 'ComponentProps<\'div\'>', description: 'Forwarded to the root.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/login-form-split/login-form-split'
```
