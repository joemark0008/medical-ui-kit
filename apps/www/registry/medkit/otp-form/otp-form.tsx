import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
  type ReactNode,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { maskContact } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the product's voice or language.
 */
export const otpFormLabel = {
  title: 'Enter the verification code',
  sentTo: 'We sent a code to',
  sentUnknown: 'We sent you a code.',
  code: 'Verification code',
  verify: 'Verify',
  verifying: 'Verifying…',
  verified: 'Code verified.',
  resend: 'Resend code',
  resendIn: (seconds: number) => `Resend code in ${seconds} s`,
  resending: 'Sending…',
  resent: 'A new code was sent.',
  resendFailed: 'The code could not be sent. Try again.',
  wrongCode: 'That code is not right. Try again.',
  incomplete: (length: number) => `Enter all ${length} digits.`,
  other: 'Use another method',
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const otpFormVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page section or a dialog. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Tighter spacing and smaller type. */
    dense: {
      true: 'gap-3',
      false: 'gap-5',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type OtpFormVariant = NonNullable<VariantProps<typeof otpFormVariants>['variant']>

export type OtpFormStatus = 'idle' | 'verifying' | 'verified' | 'error'

export interface OtpFormProps
  extends Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>, VariantProps<typeof otpFormVariants> {
  /** Receives the complete code. A rejected promise means the code was wrong. */
  onSubmit: (code: string) => void | Promise<void>
  /** Digits in the code. Defaults to 6. */
  length?: number
  /** Where the code went; shown masked ("m•••@example.com", "••• 1234"). */
  sentTo?: string
  /** Submit as soon as every digit is in. Defaults to true. */
  submitOnComplete?: boolean
  /** Asks for a new code; enabled once the countdown ends. */
  onResend?: () => void | Promise<void>
  /** Seconds before "Resend code" is enabled, on mount and after each resend. Defaults to 30. */
  resendAfter?: number
  /** Link targets: `other` is "Use another method". */
  hrefs?: { other?: string }
  title?: ReactNode
}

/** Seconds until `at`, never negative. */
function secondsUntil(at: number): number {
  return Math.max(0, Math.ceil((at - Date.now()) / 1000))
}

/**
 * Verification code form on the shadcn `input-otp` primitive: one slot per digit, the masked
 * destination of the code, a Verify button (and auto-submit on the last digit), a resend
 * link behind a countdown, and the wrong-code and verified states in words.
 */
export function OtpForm({
  onSubmit,
  length = 6,
  sentTo,
  submitOnComplete = true,
  onResend,
  resendAfter = 30,
  hrefs,
  title = otpFormLabel.title,
  variant,
  dense,
  className,
  ...props
}: OtpFormProps) {
  const look: OtpFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<OtpFormStatus>('idle')
  const [error, setError] = useState<string>()
  const [resendAt, setResendAt] = useState(() => Date.now() + resendAfter * 1000)
  const [wait, setWait] = useState(() => secondsUntil(resendAt))
  const [resend, setResend] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  useEffect(() => {
    if (secondsUntil(resendAt) === 0) return
    const timer = setInterval(() => {
      const left = secondsUntil(resendAt)
      setWait(left)
      if (left === 0) clearInterval(timer)
    }, 1000)
    return () => clearInterval(timer)
  }, [resendAt])

  async function verify(value: string) {
    if (status === 'verifying') return
    if (value.length < length) {
      setError(otpFormLabel.incomplete(length))
      inputRef.current?.focus()
      return
    }
    setError(undefined)
    setStatus('verifying')
    try {
      await onSubmit(value)
      setStatus('verified')
    } catch {
      setStatus('error')
      setError(otpFormLabel.wrongCode)
      setCode('')
      inputRef.current?.focus()
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void verify(code)
  }

  async function requestResend() {
    if (!onResend || wait > 0 || resend === 'sending') return
    setResend('sending')
    try {
      await onResend()
      setResend('sent')
      setCode('')
      setError(undefined)
      if (status === 'error') setStatus('idle')
    } catch {
      setResend('failed')
    }
    const next = Date.now() + resendAfter * 1000
    setResendAt(next)
    setWait(secondsUntil(next))
    inputRef.current?.focus()
  }

  const rootClass = cn(otpFormVariants({ variant: look, dense: isDense }), className)

  if (status === 'verified') {
    return (
      <section
        data-slot="otp-form"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{otpFormLabel.verified}</span>
        </p>
      </section>
    )
  }

  const verifying = status === 'verifying'
  const errorId = `${id}-error`

  return (
    <form
      data-slot="otp-form"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={submit}
      className={rootClass}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h2
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-xl')}
        >
          {title}
        </h2>
        <p className="text-muted-foreground text-sm">
          {sentTo ? (
            <>
              {otpFormLabel.sentTo} <span className="text-foreground">{maskContact(sentTo)}</span>.
            </>
          ) : (
            otpFormLabel.sentUnknown
          )}
        </p>
      </div>

      <Field data-invalid={Boolean(error)}>
        <FieldLabel htmlFor={`${id}-code`}>{otpFormLabel.code}</FieldLabel>
        <InputOTP
          id={`${id}-code`}
          ref={inputRef}
          name="code"
          maxLength={length}
          value={code}
          onChange={(value) => {
            setCode(value)
            if (error) setError(undefined)
          }}
          onComplete={(value: string) => {
            if (submitOnComplete) void verify(value)
          }}
          autoComplete="one-time-code"
          inputMode="numeric"
          pattern="^\d*$"
          disabled={verifying}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          containerClassName="justify-start"
        >
          <InputOTPGroup>
            {Array.from({ length }, (_, index) => (
              <InputOTPSlot key={index} index={index} className={isDense ? 'size-8' : 'size-10'} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <FieldError id={errorId}>
          {error ? (
            <span className="flex items-start gap-2">
              <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {error}
            </span>
          ) : null}
        </FieldError>
        {resend === 'sent' ? (
          <FieldDescription role="status">{otpFormLabel.resent}</FieldDescription>
        ) : resend === 'failed' ? (
          <FieldDescription role="status" className="text-destructive">
            {otpFormLabel.resendFailed}
          </FieldDescription>
        ) : null}
      </Field>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={verifying} aria-busy={verifying || undefined}>
          {verifying ? otpFormLabel.verifying : otpFormLabel.verify}
        </Button>
        {onResend ? (
          <Button
            type="button"
            variant="ghost"
            disabled={wait > 0 || resend === 'sending'}
            aria-busy={resend === 'sending' || undefined}
            onClick={() => void requestResend()}
          >
            {resend === 'sending'
              ? otpFormLabel.resending
              : wait > 0
                ? otpFormLabel.resendIn(wait)
                : otpFormLabel.resend}
          </Button>
        ) : null}
        {hrefs?.other ? (
          <a
            href={hrefs.other}
            className="text-muted-foreground hover:text-foreground ml-auto text-sm underline underline-offset-4"
          >
            {otpFormLabel.other}
          </a>
        ) : null}
      </div>
    </form>
  )
}
