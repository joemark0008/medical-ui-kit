import { useId, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  TwoFactorSetupCodeField,
  TwoFactorSetupFinished,
  TwoFactorSetupRecovery,
  TwoFactorSetupScan,
  twoFactorSetupLabel,
  twoFactorSetupStepLabel,
  twoFactorSetupSteps,
  useTwoFactorSetup,
  type TwoFactorSetupFormProps,
} from '@/components/two-factor-setup'
import { cn } from '@/lib/utils'

/*
 * Vocabulary of the wizard; the step words come from `twoFactorSetupLabel`.
 */
export const twoFactorSetupWizardLabel = {
  stepOf: (step: number, total: number) => `Step ${step} of ${total}`,
} as const

/**
 * Looks of the wizard. A variant changes the frame only: steps, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const twoFactorSetupWizardVariants = cva('flex w-full min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page section or a dialog. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Tighter spacing, a smaller QR code and smaller slots. */
    dense: {
      true: 'gap-4',
      false: 'gap-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type TwoFactorSetupWizardVariant = NonNullable<
  VariantProps<typeof twoFactorSetupWizardVariants>['variant']
>

export type TwoFactorSetupWizardProps = Omit<TwoFactorSetupFormProps, 'variant'> &
  VariantProps<typeof twoFactorSetupWizardVariants>

/**
 * Wizard design of the two-step sign-in setup: one step at a time under "Step 2 of 3" and a
 * progress bar, with Back and the step's forward action in a footer. Same steps, QR code and
 * key, code check, recovery codes and callbacks as `TwoFactorSetupForm`.
 */
export function TwoFactorSetupWizard({
  setup,
  onVerify,
  onDone,
  onCopy,
  codeLength = 6,
  title = twoFactorSetupLabel.title,
  variant,
  dense,
  className,
  ...props
}: TwoFactorSetupWizardProps) {
  const look: TwoFactorSetupWizardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const flow = useTwoFactorSetup({ setup, onVerify, onDone, onCopy, codeLength })
  const { step, current, headingRef } = flow
  const total = twoFactorSetupSteps.length
  const stepOf = twoFactorSetupWizardLabel.stepOf(current + 1, total)

  function footer(back: (() => void) | undefined, forward: ReactNode) {
    return (
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-3 border-t',
          isDense ? 'pt-3' : 'pt-4',
        )}
      >
        {back ? (
          <Button type="button" variant="ghost" onClick={back} disabled={flow.verifying}>
            <ArrowLeft aria-hidden="true" />
            {twoFactorSetupLabel.back}
          </Button>
        ) : (
          <span />
        )}
        {forward}
      </div>
    )
  }

  const heading =
    step !== 'done' ? (
      <h3
        ref={headingRef}
        tabIndex={-1}
        className={cn('font-medium outline-none', isDense ? 'text-base' : 'text-lg')}
      >
        {twoFactorSetupStepLabel[step]}
      </h3>
    ) : null

  return (
    <section
      data-slot="two-factor-setup-wizard"
      data-variant={look}
      data-dense={isDense || undefined}
      data-step={step}
      aria-labelledby={`${id}-title`}
      className={cn(twoFactorSetupWizardVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-col gap-2">
        {step !== 'done' ? (
          <p
            id={`${id}-progress`}
            className="text-muted-foreground text-xs font-medium tracking-wide uppercase"
          >
            {stepOf}
          </p>
        ) : null}
        <h2
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-xl')}
        >
          {title}
        </h2>
        {step !== 'done' ? (
          <Progress
            value={((current + 1) / total) * 100}
            aria-labelledby={`${id}-progress`}
            className="mt-1"
          />
        ) : null}
      </div>

      {step === 'scan' ? (
        <div className="flex flex-col gap-4">
          {heading}
          <p className="text-muted-foreground text-sm">{twoFactorSetupLabel.scanIntro}</p>
          <TwoFactorSetupScan
            setup={setup}
            copied={flow.copied === 'secret'}
            onCopy={() => void flow.copy('secret')}
            dense={isDense}
          />
          {footer(
            undefined,
            <Button type="button" onClick={() => flow.go('verify')}>
              {twoFactorSetupLabel.next}
            </Button>,
          )}
        </div>
      ) : null}

      {step === 'verify' ? (
        <form
          noValidate
          onSubmit={(event) => void flow.verify(event)}
          className="flex flex-col gap-4"
        >
          {heading}
          <p className="text-muted-foreground text-sm">{twoFactorSetupLabel.verifyIntro}</p>
          <TwoFactorSetupCodeField
            id={`${id}-code`}
            inputRef={flow.inputRef}
            code={flow.code}
            onCodeChange={flow.changeCode}
            codeLength={codeLength}
            verifying={flow.verifying}
            error={flow.error}
            dense={isDense}
          />
          {footer(
            () => flow.go('scan'),
            <Button type="submit" disabled={flow.verifying} aria-busy={flow.verifying || undefined}>
              {flow.verifying ? twoFactorSetupLabel.verifying : twoFactorSetupLabel.verify}
            </Button>,
          )}
        </form>
      ) : null}

      {step === 'recovery' ? (
        <div className="flex flex-col gap-4">
          {heading}
          <p className="text-muted-foreground text-sm">{twoFactorSetupLabel.recoveryIntro}</p>
          <TwoFactorSetupRecovery
            setup={setup}
            downloadHref={flow.downloadHref}
            copied={flow.copied === 'codes'}
            onCopy={() => void flow.copy('codes')}
            dense={isDense}
          />
          {footer(
            undefined,
            <Button type="button" onClick={flow.finish}>
              {twoFactorSetupLabel.done}
            </Button>,
          )}
        </div>
      ) : null}

      {step === 'done' ? <TwoFactorSetupFinished headingRef={headingRef} /> : null}
    </section>
  )
}
