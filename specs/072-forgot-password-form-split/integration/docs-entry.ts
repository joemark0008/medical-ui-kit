  {
    name: 'forgot-password-form-split',
    exportName: 'ForgotPasswordFormSplit',
    title: 'Forgot Password Form (split)',
    type: 'component',
    category: 'account',
    designOf: 'forgot-password-form',
    design: 'Split',
    previewHeight: 600,
    description:
      'Split design of the forgot-password page: the product in a full-height brand panel with its tagline and an optional image beside the forgot-password form, which keeps the same fields, states and values. The panel hides on small screens.',
    dependsOn: ['forgot-password-form', 'login-form-split', 'medkit-utils'],
    demo: ForgotPasswordFormSplitDemo,
    demoSource: forgotPasswordFormSplitDemoSource,
    source: forgotPasswordFormSplitSource,
    usage: `import { ForgotPasswordFormSplit } from '@/components/forgot-password-form-split'

<ForgotPasswordFormSplit
  brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'Back to your patients in a minute.' }}
  form={{ hrefs: { signIn: '/sign-in' }, onSubmit: sendLink }}
>
  We send the link to the address your administrator registered.
</ForgotPasswordFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<ForgotPasswordFormProps, 'variant' | 'dense' | 'brand'>",
        description: 'Props of the forgot-password-form (onSubmit at least), passed through unchanged.',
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
        description: 'Look, from forgotPasswordFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
