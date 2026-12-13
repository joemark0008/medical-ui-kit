  {
    name: 'account-setup-form-split',
    exportName: 'AccountSetupFormSplit',
    title: 'Account Setup Form (split)',
    type: 'component',
    category: 'account',
    designOf: 'account-setup-form',
    design: 'Split',
    previewHeight: 600,
    description:
      'Split design of the invitation (account setup) page: the product in a full-height brand panel with its tagline and an optional image beside the account-setup form, which keeps the same fields, states and values. The panel hides on small screens.',
    dependsOn: ['account-setup-form', 'login-form-split', 'medkit-utils'],
    demo: AccountSetupFormSplitDemo,
    demoSource: accountSetupFormSplitDemoSource,
    source: accountSetupFormSplitSource,
    usage: `import { AccountSetupFormSplit } from '@/components/account-setup-form-split'

<AccountSetupFormSplit
  brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'Welcome to the team.' }}
  form={{ initial: { email: 'l.magsaysay@example.com' }, roles, hrefs: { terms: '/terms' }, onSubmit: createAccount }}
>
  Your administrator invited you. It takes a minute.
</AccountSetupFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<AccountSetupFormProps, 'variant' | 'dense' | 'brand'>",
        description: 'Props of the account-setup-form (onSubmit at least), passed through unchanged.',
        required: true,
      },
      { name: 'image', type: 'string', description: 'Decorative image behind the panel.' },
      { name: 'children', type: 'ReactNode', description: 'Content under the tagline.' },
      {
        name: 'aside',
        type: 'ReactNode',
        description: 'Bottom line of the panel (legal links, a version).',
      },
      {
        name: 'panel',
        type: "'start' | 'end'",
        description: 'Side of the panel on wide screens. Defaults to start.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from accountSetupFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
