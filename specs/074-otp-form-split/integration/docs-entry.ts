  {
    name: 'otp-form-split',
    exportName: 'OtpFormSplit',
    title: 'OTP Form (split)',
    type: 'component',
    category: 'account',
    designOf: 'otp-form',
    design: 'Split',
    previewHeight: 600,
    description:
      'Split design of the verification-code page: the product in a full-height brand panel with its tagline and an optional image beside the verification-code form, which keeps the same fields, states and values. The panel hides on small screens.',
    dependsOn: ['otp-form', 'login-form-split', 'medkit-utils'],
    demo: OtpFormSplitDemo,
    demoSource: otpFormSplitDemoSource,
    source: otpFormSplitSource,
    usage: `import { OtpFormSplit } from '@/components/otp-form-split'

<OtpFormSplit
  brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'One more step to keep the ward safe.' }}
  form={{ sentTo: 'maria@example.com', onResend: resend, onSubmit: verify }}
>
  The code expires after ten minutes.
</OtpFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<OtpFormProps, 'variant' | 'dense'>",
        description: 'Props of the otp-form (onSubmit at least), passed through unchanged.',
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
        description: 'Look, from otpFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
