import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Check, CheckCircle2, Eye, EyeOff, TriangleAlert, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  defaultPasswordRules,
  passwordRuleFailures,
  type AccountSetupValues,
  type AppBrand,
  type PasswordRule,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the product's voice or language.
 */
export const accountSetupFormLabel = {
  title: 'Set up your account',
  intro: 'You were invited to join. Check your details and choose a password.',
  name: 'Full name',
  email: 'Email',
  emailHint: 'The address you were invited at. It cannot be changed here.',
  password: 'Password',
  confirm: 'Confirm password',
  rules: 'Your password needs',
  met: 'Met:',
  notMet: 'Not met:',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  showConfirm: 'Show confirmation',
  hideConfirm: 'Hide confirmation',
  role: 'Role',
  termsBefore: 'I agree to the',
  terms: 'terms of use',
  submit: 'Create account',
  sending: 'Creating…',
  done: 'Your account is ready.',
  signIn: 'Go to sign in',
  failed: 'The account could not be created. The invitation may have expired; ask for a new one.',
} as const

/** Validation messages. */
export const accountSetupFormError = {
  name: 'Enter your full name.',
  password: 'Enter a password that meets every rule.',
  confirm: 'The two passwords do not match.',
  role: 'Choose your role.',
  termsAccepted: 'Please agree to the terms of use.',
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const accountSetupFormVariants = cva('flex w-full min-w-0 flex-col', {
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

export type AccountSetupFormVariant = NonNullable<
  VariantProps<typeof accountSetupFormVariants>['variant']
>

export type AccountSetupFormStatus = 'idle' | 'submitting' | 'done' | 'error'

export interface AccountSetupRole {
  value: string
  label: string
}

export interface AccountSetupFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof accountSetupFormVariants> {
  /** Receives the validated values. Return a promise to show the busy and done states. */
  onSubmit: (values: AccountSetupValues) => void | Promise<void>
  /** Pre-filled values; `email` is the invited address, shown read-only. */
  initial?: Partial<Pick<AccountSetupValues, 'name' | 'email' | 'role'>>
  /** Roles to choose from; when given, a role is required. */
  roles?: AccountSetupRole[]
  /** Rules the password must meet, shown and checked as the person types. */
  rules?: PasswordRule[]
  brand?: AppBrand
  title?: ReactNode
  /** Line under the title; `null` hides it. */
  intro?: ReactNode | null
  /** Link targets: `terms` in the agreement, `signIn` in the done state. */
  hrefs?: { terms?: string; signIn?: string }
  submitLabel?: ReactNode
}

type Key = 'name' | 'password' | 'confirm' | 'role' | 'termsAccepted'
export type AccountSetupFormErrors = Partial<Record<Key, string>>

export function validateAccountSetupForm(
  values: { name: string; password: string; confirm: string; role: string; termsAccepted: boolean },
  options: { rules?: PasswordRule[]; roles?: AccountSetupRole[] } = {},
): AccountSetupFormErrors {
  const errors: AccountSetupFormErrors = {}
  if (!values.name.trim()) errors.name = accountSetupFormError.name
  if (
    !values.password ||
    passwordRuleFailures(values.password, options.rules ?? defaultPasswordRules).length > 0
  ) {
    errors.password = accountSetupFormError.password
  }
  if (values.confirm !== values.password) errors.confirm = accountSetupFormError.confirm
  if (options.roles?.length && !values.role) errors.role = accountSetupFormError.role
  if (!values.termsAccepted) errors.termsAccepted = accountSetupFormError.termsAccepted
  return errors
}

const order: Key[] = ['name', 'password', 'confirm', 'role', 'termsAccepted']

/**
 * Account setup form for an invited person: full name, the invited email read-only, a
 * password and its confirmation against rules listed in words, an optional role, and the
 * terms. Validates on submit, moves focus to the first problem and reports ready or failed.
 */
export function AccountSetupForm({
  onSubmit,
  initial,
  roles,
  rules = defaultPasswordRules,
  brand,
  title = accountSetupFormLabel.title,
  intro = accountSetupFormLabel.intro,
  hrefs,
  submitLabel = accountSetupFormLabel.submit,
  variant,
  dense,
  className,
  ...props
}: AccountSetupFormProps) {
  const look: AccountSetupFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [name, setName] = useState(initial?.name ?? '')
  const email = initial?.email ?? ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [role, setRole] = useState(initial?.role ?? '')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [shown, setShown] = useState({ password: false, confirm: false })
  const [errors, setErrors] = useState<AccountSetupFormErrors>({})
  const [status, setStatus] = useState<AccountSetupFormStatus>('idle')
  const refs = useRef<Partial<Record<Key, HTMLElement | null>>>({})

  const failures = new Set(passwordRuleFailures(password, rules).map((rule) => rule.id))
  const clear = (key: Key) => {
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateAccountSetupForm(
      { name, password, confirm, role, termsAccepted },
      { rules, roles },
    )
    setErrors(found)
    const first = order.find((key) => found[key])
    if (first) {
      if (first === 'role') {
        const radio =
          refs.current.role?.querySelector<HTMLElement>('[role="radio"][data-state="checked"]') ??
          refs.current.role?.querySelector<HTMLElement>('[role="radio"]')
        radio?.focus()
      } else refs.current[first]?.focus()
      return
    }
    setStatus('submitting')
    try {
      await onSubmit({
        name: name.trim(),
        email,
        password,
        role: roles?.length ? role : undefined,
        termsAccepted: true,
      })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  const rootClass = cn(accountSetupFormVariants({ variant: look, dense: isDense }), className)
  const Icon = brand?.icon

  if (status === 'done') {
    return (
      <section
        data-slot="account-setup-form"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span className="font-medium">{accountSetupFormLabel.done}</span>
        </p>
        {hrefs?.signIn ? (
          <div>
            <Button asChild>
              <a href={hrefs.signIn}>{accountSetupFormLabel.signIn}</a>
            </Button>
          </div>
        ) : null}
      </section>
    )
  }

  const submitting = status === 'submitting'
  const invalid = (key: Key) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${id}-${key}-error` : undefined,
  })

  const passwordField = (
    key: 'password' | 'confirm',
    label: string,
    value: string,
    onChange: (value: string) => void,
    describedBy?: string,
  ) => {
    const show =
      key === 'password' ? accountSetupFormLabel.showPassword : accountSetupFormLabel.showConfirm
    const hide =
      key === 'password' ? accountSetupFormLabel.hidePassword : accountSetupFormLabel.hideConfirm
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
              clear(key)
            }}
            ref={(el) => {
              refs.current[key] = el
            }}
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
      data-slot="account-setup-form"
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
          {accountSetupFormLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-3' : 'gap-4'}>
        <div className={cn('grid gap-4', isDense && 'sm:grid-cols-2')}>
          <Field data-invalid={Boolean(errors.name)}>
            <FieldLabel htmlFor={`${id}-name`}>{accountSetupFormLabel.name}</FieldLabel>
            <Input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                clear('name')
              }}
              ref={(el) => {
                refs.current.name = el
              }}
              {...invalid('name')}
            />
            <FieldError id={`${id}-name-error`}>{errors.name}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-email`}>{accountSetupFormLabel.email}</FieldLabel>
            <Input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="username"
              readOnly
              value={email}
              aria-describedby={`${id}-email-hint`}
            />
            <p id={`${id}-email-hint`} className="text-muted-foreground text-sm">
              {accountSetupFormLabel.emailHint}
            </p>
          </Field>
        </div>

        {passwordField(
          'password',
          accountSetupFormLabel.password,
          password,
          setPassword,
          rules.length > 0 ? `${id}-rules` : undefined,
        )}
        {rules.length > 0 ? (
          <div id={`${id}-rules`} className="text-muted-foreground flex flex-col gap-1 text-sm">
            <p>{accountSetupFormLabel.rules}</p>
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
                      {met ? accountSetupFormLabel.met : accountSetupFormLabel.notMet}
                    </span>{' '}
                    {rule.label}
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
        {passwordField('confirm', accountSetupFormLabel.confirm, confirm, setConfirm)}

        {roles?.length ? (
          <FieldSet data-invalid={Boolean(errors.role)}>
            <FieldLegend variant="label">{accountSetupFormLabel.role}</FieldLegend>
            <RadioGroup
              name="role"
              value={role}
              onValueChange={(value) => {
                setRole(value)
                clear('role')
              }}
              ref={(el) => {
                refs.current.role = el
              }}
              className={cn('grid gap-2', isDense && 'sm:grid-cols-2')}
              {...invalid('role')}
            >
              {roles.map((option) => (
                <Field key={option.value} orientation="horizontal" className="items-center">
                  <RadioGroupItem id={`${id}-role-${option.value}`} value={option.value} />
                  <FieldLabel htmlFor={`${id}-role-${option.value}`} className="font-normal">
                    {option.label}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
            <FieldError id={`${id}-role-error`}>{errors.role}</FieldError>
          </FieldSet>
        ) : null}

        <Field data-invalid={Boolean(errors.termsAccepted)}>
          <Field orientation="horizontal" className="items-start">
            <Checkbox
              id={`${id}-terms`}
              name="termsAccepted"
              required
              checked={termsAccepted}
              onCheckedChange={(checked) => {
                setTermsAccepted(checked === true)
                clear('termsAccepted')
              }}
              ref={(el) => {
                refs.current.termsAccepted = el
              }}
              className="mt-0.5"
              {...invalid('termsAccepted')}
            />
            <FieldLabel htmlFor={`${id}-terms`} className="font-normal">
              <span>
                {accountSetupFormLabel.termsBefore}{' '}
                {hrefs?.terms ? (
                  <a href={hrefs.terms} className="text-primary underline underline-offset-4">
                    {accountSetupFormLabel.terms}
                  </a>
                ) : (
                  accountSetupFormLabel.terms
                )}
                .
              </span>
            </FieldLabel>
          </Field>
          <FieldError id={`${id}-termsAccepted-error`}>{errors.termsAccepted}</FieldError>
        </Field>
      </FieldGroup>

      <Button
        type="submit"
        disabled={submitting}
        aria-busy={submitting || undefined}
        className="w-full"
      >
        {submitting ? accountSetupFormLabel.sending : submitLabel}
      </Button>
    </form>
  )
}
