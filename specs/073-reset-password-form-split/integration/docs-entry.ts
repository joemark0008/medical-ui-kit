  {
    name: 'reset-password-form-split',
    exportName: 'ResetPasswordFormSplit',
    title: 'Reset Password Form (split)',
    type: 'component',
    category: 'account',
    designOf: 'reset-password-form',
    design: 'Split',
    previewHeight: 600,
    description:
      'Split design of the reset-password page: the product in a full-height brand panel with its tagline and an optional image beside the reset-password form, which keeps the same fields, states and values. The panel hides on small screens.',
    dependsOn: ['reset-password-form', 'login-form-split', 'medkit-utils'],
    demo: ResetPasswordFormSplitDemo,
    demoSource: resetPasswordFormSplitDemoSource,
    source: resetPasswordFormSplitSource,
    usage: `import { ResetPasswordFormSplit } from '@/components/reset-password-form-split'

<ResetPasswordFormSplit
  brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'A strong password keeps patient records safe.' }}
  form={{ hrefs: { signIn: '/sign-in' }, onSubmit: changePassword }}
>
  Use a password you do not use for any other service.
</ResetPasswordFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<ResetPasswordFormProps, 'variant' | 'dense' | 'brand'>",
        description: 'Props of the reset-password-form (onSubmit at least), passed through unchanged.',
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
        description: 'Look, from resetPasswordFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
