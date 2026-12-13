import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, Copy, Download, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import type { TwoFactorSetup as TwoFactorSetupRecord } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the product's voice or language.
 */
export const twoFactorSetupLabel = {
  title: 'Turn on two-step sign-in',
  steps: 'Steps',
  stepScan: 'Add to your app',
  stepVerify: 'Enter a code',
  stepRecovery: 'Save recovery codes',
  current: 'current step',
  completed: 'done',
  scanIntro: 'Scan the QR code with an authenticator app, or type the key into the app by hand.',
  qrAlt: 'QR code for the authenticator app',
  account: 'Account',
  secret: 'Setup key',
  copy: 'Copy key',
  copied: 'Copied.',
  next: 'Continue',
  back: 'Back',
  verifyIntro: 'Enter the code the app shows now.',
  code: 'Code from the app',
  verify: 'Verify',
  verifying: 'Verifying…',
  incomplete: (length: number) => `Enter all ${length} digits.`,
  wrongCode: 'That code is not right. Check the time on your phone and try again.',
  recoveryIntro:
    'Keep these codes somewhere safe. Each one signs you in once if you lose your phone. They are shown only now.',
  recoveryCodes: 'Recovery codes',
  copyAll: 'Copy all',
  download: 'Download',
  fileName: 'recovery-codes.txt',
  done: 'Done',
  finished: 'Two-step sign-in is on.',
} as const

/**
 * Looks of the panel. A variant changes the frame only: steps, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const twoFactorSetupVariants = cva('flex w-full min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page section or a dialog. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Tighter spacing and a smaller QR code. */
    dense: {
      true: 'gap-4',
      false: 'gap-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type TwoFactorSetupVariant = NonNullable<
  VariantProps<typeof twoFactorSetupVariants>['variant']
>

export type TwoFactorSetupStep = 'scan' | 'verify' | 'recovery' | 'done'

const stepOrder: Exclude<TwoFactorSetupStep, 'done'>[] = ['scan', 'verify', 'recovery']
const stepLabel: Record<Exclude<TwoFactorSetupStep, 'done'>, string> = {
  scan: twoFactorSetupLabel.stepScan,
  verify: twoFactorSetupLabel.stepVerify,
  recovery: twoFactorSetupLabel.stepRecovery,
}

export interface TwoFactorSetupFormProps
  extends
    Omit<ComponentProps<'section'>, 'title' | 'onCopy'>,
    VariantProps<typeof twoFactorSetupVariants> {
  /** Secret, QR code and recovery codes, as the application generated them. */
  setup: TwoFactorSetupRecord
  /** Checks a code from the app. A rejected promise means it was wrong. */
  onVerify: (code: string) => void | Promise<void>
  /** Called when the person confirms they saved the recovery codes. */
  onDone?: () => void
  /** Called with what was copied, also when the clipboard is not available. */
  onCopy?: (text: string) => void
  /** Digits in a code. Defaults to 6. */
  codeLength?: number
  title?: ReactNode
}

async function copyText(text: string, onCopy?: (text: string) => void): Promise<boolean> {
  onCopy?.(text)
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return Boolean(onCopy)
  }
}

/**
 * Two-step sign-in setup in three steps: add the account to an authenticator app (QR code
 * and the key for manual entry, with copy), verify a code from the app, and save the
 * recovery codes, shown once, with copy and download. The application generates every value.
 */
export function TwoFactorSetupForm({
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
}: TwoFactorSetupFormProps) {
  const look: TwoFactorSetupVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [step, setStep] = useState<TwoFactorSetupStep>('scan')
  const [copied, setCopied] = useState<'secret' | 'codes'>()
  const [code, setCode] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState<string>()
  const inputRef = useRef<HTMLInputElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  function go(next: TwoFactorSetupStep) {
    setStep(next)
    setCopied(undefined)
    // Move focus to the step heading once it renders.
    setTimeout(() => headingRef.current?.focus(), 0)
  }

  async function copy(kind: 'secret' | 'codes') {
    const text = kind === 'secret' ? setup.secret : setup.recoveryCodes.join('\n')
    if (await copyText(text, onCopy)) setCopied(kind)
  }

  async function verify(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault()
    if (verifying) return
    if (code.length < codeLength) {
      setError(twoFactorSetupLabel.incomplete(codeLength))
      inputRef.current?.focus()
      return
    }
    setError(undefined)
    setVerifying(true)
    try {
      await onVerify(code)
      setVerifying(false)
      go('recovery')
    } catch {
      setVerifying(false)
      setError(twoFactorSetupLabel.wrongCode)
      setCode('')
      inputRef.current?.focus()
    }
  }

  const downloadHref = `data:text/plain;charset=utf-8,${encodeURIComponent(
    setup.recoveryCodes.join('\n') + '\n',
  )}`
  const current = stepOrder.indexOf(step as (typeof stepOrder)[number])

  return (
    <section
      data-slot="two-factor-setup"
      data-variant={look}
      data-dense={isDense || undefined}
      data-step={step}
      aria-labelledby={`${id}-title`}
      className={cn(twoFactorSetupVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-col gap-3">
        <h2
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-xl')}
        >
          {title}
        </h2>
        {step !== 'done' ? (
          <ol
            aria-label={twoFactorSetupLabel.steps}
            className="flex flex-wrap gap-x-4 gap-y-1 text-sm"
          >
            {stepOrder.map((s, index) => {
              const isCurrent = index === current
              const isDone = index < current
              return (
                <li
                  key={s}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'flex items-center gap-1.5',
                    isCurrent ? 'text-foreground font-medium' : 'text-muted-foreground',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex size-5 items-center justify-center rounded-full border text-xs',
                      isCurrent && 'border-primary bg-primary text-primary-foreground',
                    )}
                  >
                    {isDone ? <CheckCircle2 className="size-3.5" /> : index + 1}
                  </span>
                  {stepLabel[s]}
                  {isDone ? (
                    <span className="sr-only">({twoFactorSetupLabel.completed})</span>
                  ) : null}
                </li>
              )
            })}
          </ol>
        ) : null}
      </div>

      {step === 'scan' ? (
        <div className="flex flex-col gap-4">
          <h3 ref={headingRef} tabIndex={-1} className="font-medium outline-none">
            {twoFactorSetupLabel.stepScan}
          </h3>
          <p className="text-muted-foreground text-sm">{twoFactorSetupLabel.scanIntro}</p>
          <div className={cn('flex flex-wrap items-start gap-6', isDense && 'gap-4')}>
            {setup.qrCodeUrl ? (
              <img
                src={setup.qrCodeUrl}
                alt={twoFactorSetupLabel.qrAlt}
                className={cn('rounded-md border bg-white p-2', isDense ? 'size-32' : 'size-44')}
              />
            ) : null}
            <dl className="flex min-w-0 flex-1 flex-col gap-3 text-sm">
              {setup.account ? (
                <div className="flex flex-col gap-0.5">
                  <dt className="text-muted-foreground">{twoFactorSetupLabel.account}</dt>
                  <dd>{setup.account}</dd>
                </div>
              ) : null}
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">{twoFactorSetupLabel.secret}</dt>
                <dd className="flex flex-wrap items-center gap-2">
                  <code className="bg-muted rounded px-2 py-1 font-mono text-sm break-all">
                    {setup.secret}
                  </code>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void copy('secret')}
                  >
                    <Copy aria-hidden="true" />
                    {twoFactorSetupLabel.copy}
                  </Button>
                  {copied === 'secret' ? (
                    <span role="status" className="text-muted-foreground">
                      {twoFactorSetupLabel.copied}
                    </span>
                  ) : null}
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <Button type="button" onClick={() => go('verify')}>
              {twoFactorSetupLabel.next}
            </Button>
          </div>
        </div>
      ) : null}

      {step === 'verify' ? (
        <form noValidate onSubmit={(event) => void verify(event)} className="flex flex-col gap-4">
          <h3 ref={headingRef} tabIndex={-1} className="font-medium outline-none">
            {twoFactorSetupLabel.stepVerify}
          </h3>
          <p className="text-muted-foreground text-sm">{twoFactorSetupLabel.verifyIntro}</p>
          <Field data-invalid={Boolean(error)}>
            <FieldLabel htmlFor={`${id}-code`}>{twoFactorSetupLabel.code}</FieldLabel>
            <InputOTP
              id={`${id}-code`}
              ref={inputRef}
              name="code"
              maxLength={codeLength}
              value={code}
              onChange={(value) => {
                setCode(value)
                if (error) setError(undefined)
              }}
              autoComplete="one-time-code"
              inputMode="numeric"
              pattern="^\d*$"
              disabled={verifying}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-code-error` : undefined}
              containerClassName="justify-start"
            >
              <InputOTPGroup>
                {Array.from({ length: codeLength }, (_, index) => (
                  <InputOTPSlot
                    key={index}
                    index={index}
                    className={isDense ? 'size-8' : 'size-10'}
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
            <FieldError id={`${id}-code-error`}>
              {error ? (
                <span className="flex items-start gap-2">
                  <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  {error}
                </span>
              ) : null}
            </FieldError>
          </Field>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={verifying} aria-busy={verifying || undefined}>
              {verifying ? twoFactorSetupLabel.verifying : twoFactorSetupLabel.verify}
            </Button>
            <Button type="button" variant="ghost" onClick={() => go('scan')} disabled={verifying}>
              {twoFactorSetupLabel.back}
            </Button>
          </div>
        </form>
      ) : null}

      {step === 'recovery' ? (
        <div className="flex flex-col gap-4">
          <h3 ref={headingRef} tabIndex={-1} className="font-medium outline-none">
            {twoFactorSetupLabel.stepRecovery}
          </h3>
          <p className="text-muted-foreground text-sm">{twoFactorSetupLabel.recoveryIntro}</p>
          <ol
            aria-label={twoFactorSetupLabel.recoveryCodes}
            className={cn(
              'bg-muted grid grid-cols-2 gap-x-6 gap-y-1 rounded-md font-mono text-sm',
              isDense ? 'p-3' : 'p-4',
            )}
          >
            {setup.recoveryCodes.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" variant="outline" onClick={() => void copy('codes')}>
              <Copy aria-hidden="true" />
              {twoFactorSetupLabel.copyAll}
            </Button>
            <Button asChild variant="outline">
              <a href={downloadHref} download={twoFactorSetupLabel.fileName}>
                <Download aria-hidden="true" />
                {twoFactorSetupLabel.download}
              </a>
            </Button>
            {copied === 'codes' ? (
              <span role="status" className="text-muted-foreground text-sm">
                {twoFactorSetupLabel.copied}
              </span>
            ) : null}
          </div>
          <div>
            <Button
              type="button"
              onClick={() => {
                go('done')
                onDone?.()
              }}
            >
              {twoFactorSetupLabel.done}
            </Button>
          </div>
        </div>
      ) : null}

      {step === 'done' ? (
        <p role="status" className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span ref={headingRef} tabIndex={-1} className="outline-none">
            {twoFactorSetupLabel.finished}
          </span>
        </p>
      ) : null}
    </section>
  )
}
