  {
    name: 'two-factor-setup-wizard',
    exportName: 'TwoFactorSetupWizard',
    title: 'Two-Factor Setup (wizard)',
    type: 'component',
    category: 'account',
    designOf: 'two-factor-setup',
    design: 'Wizard',
    description:
      'The two-step sign-in setup one step at a time: "Step 2 of 3" and a progress bar above the current step only, Back and Continue (Verify, Done) in a footer. Same steps, QR code and key, code check, recovery codes and callbacks as Two-Factor Setup.',
    dependsOn: ['button', 'progress', 'two-factor-setup', 'medkit-utils', 'medkit-theme'],
    demo: TwoFactorSetupWizardDemo,
    demoSource: twoFactorSetupWizardDemoSource,
    source: twoFactorSetupWizardSource,
    usage: `import { TwoFactorSetupWizard } from '@/components/two-factor-setup-wizard'

<TwoFactorSetupWizard
  setup={{
    secret: enrolment.secret,
    qrCodeUrl: enrolment.qrCodeDataUrl,
    account: 'Clinic (dr.santos)',
    recoveryCodes: enrolment.recoveryCodes,
  }}
  onVerify={async (code) => {
    const res = await fetch('/api/2fa/verify', { method: 'POST', body: JSON.stringify({ code }) })
    if (!res.ok) throw new Error('wrong code')
  }}
  onDone={() => navigate('/settings/security')}
/>`,
    props: [
      {
        name: 'setup',
        type: 'TwoFactorSetup (secret, qrCodeUrl?, account?, recoveryCodes)',
        description:
          'What the authenticator app needs and the recovery codes, as the application generated them.',
        required: true,
      },
      {
        name: 'onVerify',
        type: '(code: string) => void | Promise<void>',
        description: 'Checks a code from the app; a rejected promise means it was wrong.',
        required: true,
      },
      {
        name: 'onDone',
        type: '() => void',
        description: 'Called when the person confirms they saved the recovery codes.',
      },
      {
        name: 'onCopy',
        type: '(text: string) => void',
        description: 'Called with what was copied; a fallback when the clipboard is blocked.',
      },
      { name: 'codeLength', type: 'number', description: 'Digits in a code. Defaults to 6.' },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Turn on two-step sign-in".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from twoFactorSetupWizardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller QR code and slots, tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section (except onCopy).',
      },
    ],
  },
