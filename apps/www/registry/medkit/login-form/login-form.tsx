import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Eye, EyeOff, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Separator } from '@/components/ui/separator'
import type { AppBrand, LoginValues } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the product's voice or language. The failure copy
 * is deliberately the same whether the account exists or not.
 */
export const loginFormLabel = {
  title: 'Sign in',
  intro: 'Enter your details to continue.',
  identifier: 'Email or username',
  password: 'Password',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  remember: 'Keep me signed in on this device',
  forgotPassword: 'Forgot your password?',
  submit: 'Sign in',
  signingIn: 'Signing in…',
  failed: 'We could not sign you in. Check your details and try again.',
  or: 'or continue with',
  noAccount: 'No account yet?',
  register: 'Create one',
} as const

/** Validation messages. */
export const loginFormError = {
  identifier: 'Enter your email or username.',
  password: 'Enter your password.',
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const loginFormVariants = cva('flex w-full min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page or a split layout that frames it. */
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

export type LoginFormVariant = NonNullable<VariantProps<typeof loginFormVariants>['variant']>

export type LoginFormStatus = 'idle' | 'submitting' | 'error'

export interface LoginFormHrefs {
  /** "Forgot your password?" link; hidden when absent. */
  forgotPassword?: string
  /** "Create one" link under the form; hidden when absent. */
  register?: string
}

export interface LoginFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof loginFormVariants> {
  /**
   * Receives the identifier, the password and the remember choice. Return a promise to show
   * the busy state; a rejection shows the generic failure message (or the error's own message
   * when `showErrorMessage` is set).
   */
  onSubmit: (values: LoginValues) => void | Promise<void>
  /** The product at the top: icon and name. */
  brand?: AppBrand
  title?: ReactNode
  /** Line under the title; `null` hides it. */
  intro?: ReactNode | null
  /** An error from the server, shown above the fields. */
  error?: ReactNode
  /** Show a rejected promise's `message` instead of the generic failure copy. */
  showErrorMessage?: boolean
  identifierLabel?: ReactNode
  /** `email` makes the identifier an email field. Defaults to `text`. */
  identifierType?: 'email' | 'text'
  /** Pre-filled identifier and remember choice. */
  initial?: Partial<Pick<LoginValues, 'identifier' | 'remember'>>
  /** Show the "keep me signed in" checkbox. */
  remember?: boolean
  hrefs?: LoginFormHrefs
  /** Single sign-on buttons, shown under an "or continue with" line. */
  providers?: ReactNode
  /** Anything under the form (a registration line, legal text). */
  footer?: ReactNode
  submitLabel?: ReactNode
}

export type LoginFormErrors = Partial<Record<'identifier' | 'password', string>>

export function validateLoginForm(values: {
  identifier: string
  password: string
}): LoginFormErrors {
  const errors: LoginFormErrors = {}
  if (!values.identifier.trim()) errors.identifier = loginFormError.identifier
  if (!values.password) errors.password = loginFormError.password
  return errors
}

/**
 * Sign-in form: the product, an email or username, a password that can be shown, an optional
 * "keep me signed in" choice, a link to recover the password and a slot for single sign-on.
 * Validates on submit, moves focus to the first problem and reports a failure in words that
 * do not say whether the account exists.
 */
export function LoginForm({
  onSubmit,
  brand,
  title = loginFormLabel.title,
  intro = loginFormLabel.intro,
  error,
  showErrorMessage = false,
  identifierLabel = loginFormLabel.identifier,
  identifierType = 'text',
  initial,
  remember = false,
  hrefs,
  providers,
  footer,
  submitLabel = loginFormLabel.submit,
  variant,
  dense,
  className,
  ...props
}: LoginFormProps) {
  const look: LoginFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [identifier, setIdentifier] = useState(initial?.identifier ?? '')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(initial?.remember ?? false)
  const [shown, setShown] = useState(false)
  const [errors, setErrors] = useState<LoginFormErrors>({})
  const [status, setStatus] = useState<LoginFormStatus>('idle')
  const [failure, setFailure] = useState<ReactNode>(null)
  const identifierRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateLoginForm({ identifier, password })
    setErrors(found)
    if (found.identifier) {
      identifierRef.current?.focus()
      return
    }
    if (found.password) {
      passwordRef.current?.focus()
      return
    }
    setStatus('submitting')
    setFailure(null)
    try {
      await onSubmit({ identifier: identifier.trim(), password, remember: rememberMe })
      setStatus('idle')
    } catch (cause) {
      setStatus('error')
      setFailure(
        showErrorMessage && cause instanceof Error && cause.message
          ? cause.message
          : loginFormLabel.failed,
      )
      setPassword('')
      passwordRef.current?.focus()
    }
  }

  const submitting = status === 'submitting'
  const alert = error ?? failure
  const Icon = brand?.icon

  return (
    <form
      data-slot="login-form"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      noValidate
      aria-labelledby={`${id}-title`}
      aria-busy={submitting || undefined}
      onSubmit={submit}
      className={cn(loginFormVariants({ variant: look, dense: isDense }), className)}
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

      {alert ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{alert}</span>
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-3' : 'gap-4'}>
        <Field data-invalid={Boolean(errors.identifier)}>
          <FieldLabel htmlFor={`${id}-identifier`}>{identifierLabel}</FieldLabel>
          <Input
            id={`${id}-identifier`}
            name="identifier"
            type={identifierType}
            autoComplete={identifierType === 'email' ? 'email' : 'username'}
            autoCapitalize="none"
            spellCheck={false}
            required
            value={identifier}
            onChange={(event) => {
              setIdentifier(event.target.value)
              if (errors.identifier) setErrors((c) => ({ ...c, identifier: undefined }))
            }}
            ref={identifierRef}
            aria-invalid={errors.identifier ? true : undefined}
            aria-describedby={errors.identifier ? `${id}-identifier-error` : undefined}
          />
          <FieldError id={`${id}-identifier-error`}>{errors.identifier}</FieldError>
        </Field>

        <Field data-invalid={Boolean(errors.password)}>
          <div className="flex items-center justify-between gap-2">
            <FieldLabel htmlFor={`${id}-password`}>{loginFormLabel.password}</FieldLabel>
            {hrefs?.forgotPassword ? (
              <a
                href={hrefs.forgotPassword}
                className="text-primary text-sm underline-offset-4 hover:underline"
              >
                {loginFormLabel.forgotPassword}
              </a>
            ) : null}
          </div>
          <InputGroup>
            <InputGroupInput
              id={`${id}-password`}
              name="password"
              type={shown ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                if (errors.password) setErrors((c) => ({ ...c, password: undefined }))
              }}
              ref={passwordRef}
              aria-invalid={errors.password ? true : undefined}
              aria-describedby={errors.password ? `${id}-password-error` : undefined}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                aria-label={shown ? loginFormLabel.hidePassword : loginFormLabel.showPassword}
                aria-pressed={shown}
                onClick={() => setShown((value) => !value)}
              >
                {shown ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <FieldError id={`${id}-password-error`}>{errors.password}</FieldError>
        </Field>

        {remember ? (
          <Field orientation="horizontal" className="items-center">
            <Checkbox
              id={`${id}-remember`}
              name="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked === true)}
            />
            <FieldLabel htmlFor={`${id}-remember`} className="font-normal">
              {loginFormLabel.remember}
            </FieldLabel>
          </Field>
        ) : null}
      </FieldGroup>

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? loginFormLabel.signingIn : submitLabel}
      </Button>

      {providers ? (
        <>
          <div className="flex items-center gap-3" aria-hidden="true">
            <Separator className="flex-1" />
            <span className="text-muted-foreground text-xs">{loginFormLabel.or}</span>
            <Separator className="flex-1" />
          </div>
          <div className="flex flex-col gap-2">{providers}</div>
        </>
      ) : null}

      {(footer ?? hrefs?.register) ? (
        <div className="text-muted-foreground text-center text-sm">
          {footer ?? (
            <>
              {loginFormLabel.noAccount}{' '}
              <a href={hrefs?.register} className="text-primary underline underline-offset-4">
                {loginFormLabel.register}
              </a>
            </>
          )}
        </div>
      ) : null}
    </form>
  )
}
