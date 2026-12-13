import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Check, CheckCircle2, Eye, EyeOff, TriangleAlert, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import {
  defaultPasswordRules,
  passwordRuleFailures,
  type AppBrand,
  type PasswordRule,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the product's voice or language.
 */
export const resetPasswordFormLabel = {
  title: 'Choose a new password',
  intro: 'Pick something you do not use anywhere else.',
  password: 'New password',
  confirm: 'Confirm new password',
  rules: 'Your password needs',
  met: 'Met:',
  notMet: 'Not met:',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  showConfirm: 'Show confirmation',
  hideConfirm: 'Hide confirmation',
  submit: 'Change password',
  saving: 'Changing…',
  done: 'Your password was changed.',
  doneHint: 'Sign in with the new password on every device.',
  signIn: 'Go to sign in',
  failed: 'The password could not be changed. The link may have expired; request a new one.',
} as const

/** Validation messages. */
export const resetPasswordFormError = {
  password: 'Enter a password that meets every rule.',
  confirm: 'The two passwords do not match.',
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const resetPasswordFormVariants = cva('flex w-full min-w-0 flex-col', {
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

export type ResetPasswordFormVariant = NonNullable<
  VariantProps<typeof resetPasswordFormVariants>['variant']
>

export type ResetPasswordFormStatus = 'idle' | 'submitting' | 'done' | 'error'

export interface ResetPasswordFormHrefs {
  /** "Go to sign in" link in the done state; hidden when absent. */
  signIn?: string
}

export interface ResetPasswordFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof resetPasswordFormVariants> {
  /** Receives the new password. Return a promise to show the busy and done states. */
  onSubmit: (password: string) => void | Promise<void>
  /** Rules the password must meet, shown and checked as the person types. */
  rules?: PasswordRule[]
  brand?: AppBrand
  title?: ReactNode
  /** Line under the title; `null` hides it. */
  intro?: ReactNode | null
  hrefs?: ResetPasswordFormHrefs
  submitLabel?: ReactNode
}

export type ResetPasswordFormErrors = Partial<Record<'password' | 'confirm', string>>

export function validateResetPasswordForm(
  values: { password: string; confirm: string },
  rules: PasswordRule[] = defaultPasswordRules,
): ResetPasswordFormErrors {
  const errors: ResetPasswordFormErrors = {}
  if (!values.password || passwordRuleFailures(values.password, rules).length > 0) {
    errors.password = resetPasswordFormError.password
  }
  if (values.confirm !== values.password) errors.confirm = resetPasswordFormError.confirm
  return errors
}

/**
 * Reset-password form: a new password and its confirmation, the rules listed in words and
 * ticked as they are met, show and hide on both fields. Validates on submit, moves focus to
 * the first problem and reports changed or failed in words.
 */
export function ResetPasswordForm({
  onSubmit,
  rules = defaultPasswordRules,
  brand,
  title = resetPasswordFormLabel.title,
  intro = resetPasswordFormLabel.intro,
  hrefs,
  submitLabel = resetPasswordFormLabel.submit,
  variant,
  dense,
  className,
  ...props
}: ResetPasswordFormProps) {
  const look: ResetPasswordFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [shown, setShown] = useState({ password: false, confirm: false })
  const [errors, setErrors] = useState<ResetPasswordFormErrors>({})
  const [status, setStatus] = useState<ResetPasswordFormStatus>('idle')
  const passwordRef = useRef<HTMLInputElement>(null)
  const confirmRef = useRef<HTMLInputElement>(null)

  const failures = new Set(passwordRuleFailures(password, rules).map((rule) => rule.id))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateResetPasswordForm({ password, confirm }, rules)
    setErrors(found)
    if (found.password) {
      passwordRef.current?.focus()
      return
    }
    if (found.confirm) {
      confirmRef.current?.focus()
      return
    }
    setStatus('submitting')
    try {
      await onSubmit(password)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  const rootClass = cn(resetPasswordFormVariants({ variant: look, dense: isDense }), className)
  const Icon = brand?.icon

  if (status === 'done') {
    return (
      <section
        data-slot="reset-password-form"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <div className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <div className="flex flex-col gap-1">
            <p className="font-medium">{resetPasswordFormLabel.done}</p>
            <p className="text-muted-foreground text-sm">{resetPasswordFormLabel.doneHint}</p>
          </div>
        </div>
        {hrefs?.signIn ? (
          <div>
            <Button asChild>
              <a href={hrefs.signIn}>{resetPasswordFormLabel.signIn}</a>
            </Button>
          </div>
        ) : null}
      </section>
    )
  }

  const submitting = status === 'submitting'

  const passwordField = (
    key: 'password' | 'confirm',
    label: string,
    value: string,
    onChange: (value: string) => void,
    ref: React.RefObject<HTMLInputElement | null>,
    describedBy?: string,
  ) => {
    const show =
      key === 'password' ? resetPasswordFormLabel.showPassword : resetPasswordFormLabel.showConfirm
    const hide =
      key === 'password' ? resetPasswordFormLabel.hidePassword : resetPasswordFormLabel.hideConfirm
    return (
      <Field data-invalid={Boolean(errors[key])}>
        <FieldLabel htmlFor={`${id}-${key}`}>{label}</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id={`${id}-${key}`}
            name={key}
            type={shown[key] ? 'text' : 'password'}
            autoComplete="new-password"
            required
            value={value}
            onChange={(event) => {
              onChange(event.target.value)
              if (errors[key]) setErrors((c) => ({ ...c, [key]: undefined }))
            }}
            ref={ref}
            aria-invalid={errors[key] ? true : undefined}
            aria-describedby={
              [describedBy, errors[key] ? `${id}-${key}-error` : undefined]
                .filter(Boolean)
                .join(' ') || undefined
            }
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              aria-label={shown[key] ? hide : show}
              aria-pressed={shown[key]}
              onClick={() => setShown((s) => ({ ...s, [key]: !s[key] }))}
            >
              {shown[key] ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <FieldError id={`${id}-${key}-error`}>{errors[key]}</FieldError>
      </Field>
    )
  }

  return (
    <form
      data-slot="reset-password-form"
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
          {resetPasswordFormLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-3' : 'gap-4'}>
        {passwordField(
          'password',
          resetPasswordFormLabel.password,
          password,
          setPassword,
          passwordRef,
          `${id}-rules`,
        )}
        {rules.length > 0 ? (
          <div id={`${id}-rules`} className="text-muted-foreground flex flex-col gap-1 text-sm">
            <p>{resetPasswordFormLabel.rules}</p>
            <ul className="flex flex-col gap-0.5">
              {rules.map((rule) => {
                const met = password.length > 0 && !failures.has(rule.id)
                return (
                  <li
                    key={rule.id}
                    data-met={met || undefined}
                    className={cn(
                      'flex items-center gap-1.5',
                      met ? 'text-medkit-normal' : 'text-muted-foreground',
                    )}
                  >
                    {met ? (
                      <Check aria-hidden="true" className="size-3.5 shrink-0" />
                    ) : (
                      <X aria-hidden="true" className="size-3.5 shrink-0" />
                    )}
                    <span className="sr-only">
                      {met ? resetPasswordFormLabel.met : resetPasswordFormLabel.notMet}
                    </span>{' '}
                    {rule.label}
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
        {passwordField('confirm', resetPasswordFormLabel.confirm, confirm, setConfirm, confirmRef)}
      </FieldGroup>

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? resetPasswordFormLabel.saving : submitLabel}
      </Button>
    </form>
  )
}
