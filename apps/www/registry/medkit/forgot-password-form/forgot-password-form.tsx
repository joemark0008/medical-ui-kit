import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowLeft, MailCheck, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import type { AppBrand } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the product's voice or language. The sent copy is
 * the same whether the account exists or not, so the form cannot be used to find accounts.
 */
export const forgotPasswordFormLabel = {
  title: 'Reset your password',
  intro:
    'Enter the email address of your account and we will send you a link to set a new password.',
  email: 'Email',
  submit: 'Send reset link',
  sending: 'Sending…',
  sent: 'If an account exists for that address, we sent a link to reset the password.',
  sentHint: 'Check your inbox and the junk folder. The link expires after a short time.',
  tryAgain: 'Use a different address',
  failed: 'Something went wrong. Please try again in a moment.',
  backToSignIn: 'Back to sign in',
} as const

/** Validation messages. */
export const forgotPasswordFormError = {
  email: 'Enter a valid email address.',
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const forgotPasswordFormVariants = cva('flex w-full min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page that frames it. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Tighter spacing. */
    dense: {
      true: 'gap-4',
      false: 'gap-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ForgotPasswordFormVariant = NonNullable<
  VariantProps<typeof forgotPasswordFormVariants>['variant']
>

export type ForgotPasswordFormStatus = 'idle' | 'submitting' | 'sent' | 'error'

export interface ForgotPasswordFormHrefs {
  /** "Back to sign in" link; hidden when absent. */
  signIn?: string
}

export interface ForgotPasswordFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof forgotPasswordFormVariants> {
  /** Receives the email. Return a promise to show the sending and sent states. */
  onSubmit: (email: string) => void | Promise<void>
  brand?: AppBrand
  title?: ReactNode
  /** Line under the title; `null` hides it. */
  intro?: ReactNode | null
  /** Pre-filled email. */
  initial?: { email?: string }
  hrefs?: ForgotPasswordFormHrefs
  submitLabel?: ReactNode
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateForgotPasswordForm(email: string): string | undefined {
  return EMAIL.test(email.trim()) ? undefined : forgotPasswordFormError.email
}

/**
 * Forgot-password form: an email address in, a neutral "if an account exists we sent a link"
 * out, and a way back to sign in. Validates on submit and reports failures in words.
 */
export function ForgotPasswordForm({
  onSubmit,
  brand,
  title = forgotPasswordFormLabel.title,
  intro = forgotPasswordFormLabel.intro,
  initial,
  hrefs,
  submitLabel = forgotPasswordFormLabel.submit,
  variant,
  dense,
  className,
  ...props
}: ForgotPasswordFormProps) {
  const look: ForgotPasswordFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [email, setEmail] = useState(initial?.email ?? '')
  const [error, setError] = useState<string>()
  const [status, setStatus] = useState<ForgotPasswordFormStatus>('idle')
  const emailRef = useRef<HTMLInputElement>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateForgotPasswordForm(email)
    setError(found)
    if (found) {
      emailRef.current?.focus()
      return
    }
    setStatus('submitting')
    try {
      await onSubmit(email.trim())
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const rootClass = cn(forgotPasswordFormVariants({ variant: look, dense: isDense }), className)
  const Icon = brand?.icon
  const back = hrefs?.signIn ? (
    <a
      href={hrefs.signIn}
      className="text-primary inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline"
    >
      <ArrowLeft aria-hidden="true" className="size-4" />
      {forgotPasswordFormLabel.backToSignIn}
    </a>
  ) : null

  if (status === 'sent') {
    return (
      <section
        data-slot="forgot-password-form"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <div className="flex items-start gap-2">
          <MailCheck aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <div className="flex flex-col gap-1">
            <p className="font-medium">{forgotPasswordFormLabel.sent}</p>
            <p className="text-muted-foreground text-sm">{forgotPasswordFormLabel.sentHint}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setStatus('idle')
              setEmail('')
            }}
          >
            {forgotPasswordFormLabel.tryAgain}
          </Button>
          {back}
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'

  return (
    <form
      data-slot="forgot-password-form"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      noValidate
      aria-labelledby={`${id}-title`}
      aria-busy={submitting || undefined}
      onSubmit={submit}
      className={rootClass}
      {...props}
    >
      <div className="flex flex-col gap-1">
        {brand ? (
          <div className="mb-2 flex items-center gap-2">
            {Icon ? (
              <span className="bg-primary text-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-md">
                <Icon aria-hidden="true" className="size-4" />
              </span>
            ) : null}
            <span className="font-semibold">{brand.name}</span>
          </div>
        ) : null}
        <h2
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-xl')}
        >
          {title}
        </h2>
        {intro ? <p className="text-muted-foreground text-sm">{intro}</p> : null}
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {forgotPasswordFormLabel.failed}
        </p>
      ) : null}

      <FieldGroup>
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor={`${id}-email`}>{forgotPasswordFormLabel.email}</FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (error) setError(undefined)
            }}
            ref={emailRef}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-email-error` : undefined}
          />
          <FieldError id={`${id}-email-error`}>{error}</FieldError>
        </Field>
      </FieldGroup>

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? forgotPasswordFormLabel.sending : submitLabel}
      </Button>

      {back ? <div className="text-center">{back}</div> : null}
    </form>
  )
}
