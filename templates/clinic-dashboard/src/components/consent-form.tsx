import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import {
  consentDecisionLabel,
  type ConsentDecision,
  type ConsentFormValues,
  type ConsentStatement,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the setting or language.
 */
export const consentFormLabel = {
  procedure: 'Procedure',
  clinician: 'Clinician',
  statements: 'Please read and acknowledge each statement',
  decision: 'Your decision',
  signer: 'Signature',
  signatureName: 'Full name',
  signatureHint: 'Type your full name as your signature.',
  signerRelationship: 'Signing on behalf of the patient as',
  signerRelationshipHint: 'If you are signing for the patient: "Parent", "Legal guardian".',
  witnessName: 'Witness',
  interpreterName: 'Interpreter',
  signedAt: 'Date',
  note: 'Note',
  optional: 'Optional',
  submit: 'Sign and submit',
  submitDecline: 'Record decision',
  sending: 'Saving…',
  sentConsent: 'Thank you. Your consent was recorded.',
  sentDecline: 'Your decision not to consent was recorded.',
  startAgain: 'Start again',
  failed: 'Something went wrong. The form was not saved; please tell a member of staff.',
} as const

/** Validation messages. */
export const consentFormError = {
  statement: 'Please acknowledge this statement to consent.',
  signatureName: 'Type your full name to sign.',
  signedAt: 'Enter the date.',
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const consentFormVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page section or a dialog. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Signer fields two to a row and tighter spacing. */
    dense: {
      true: 'gap-4',
      false: 'gap-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ConsentFormVariant = NonNullable<VariantProps<typeof consentFormVariants>['variant']>

export type ConsentFormStatus = 'idle' | 'submitting' | 'sent' | 'error'

export interface ConsentFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof consentFormVariants> {
  /** Heading, for instance "Consent to procedure". */
  title: ReactNode
  /** Receives the decision and signature. Return a promise to show the saving and saved states. */
  onSubmit: (values: ConsentFormValues) => void | Promise<void>
  /** Statements to acknowledge; required ones must be ticked to consent. */
  statements: ConsentStatement[]
  /** What the consent is for, shown as "Procedure: …". */
  procedure?: string
  /** Who will perform it, shown as "Clinician: …". */
  clinician?: string
  /** What the consent covers, in the application's words: a string becomes a paragraph. */
  description?: ReactNode
  /** Offer "I decline" besides "I consent". Defaults to true. */
  allowDecline?: boolean
  /** Ask for a witness name. */
  showWitness?: boolean
  /** Ask for an interpreter name. */
  showInterpreter?: boolean
  /** Pre-filled values. */
  initial?: Partial<ConsentFormValues>
  /** Reference date: the default of the date field. Defaults to the day of rendering. */
  now?: Date
  submitLabel?: ReactNode
}

/** The form's working values (strings as typed); shared with the other consent-form designs. */
export type ConsentFormDraft = {
  decision: ConsentDecision
  acknowledged: string[]
  signatureName: string
  signerRelationship: string
  interpreterName: string
  witnessName: string
  signedAt: string
  note: string
}
type Values = ConsentFormDraft
type ErrorKey = keyof Values | `statement.${string}`
export type ConsentFormErrors = Partial<Record<ErrorKey, string>>

/** `YYYY-MM-DD` of `now` in local time. */
function dayOf(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** The starting draft from `initial`, with the date defaulting to the day of `now`. */
export function initialConsentFormDraft(
  initial: Partial<ConsentFormValues> | undefined,
  now: Date,
): Values {
  return {
    decision: initial?.decision ?? 'consent',
    acknowledged: initial?.acknowledged ?? [],
    signatureName: initial?.signatureName ?? '',
    signerRelationship: initial?.signerRelationship ?? '',
    interpreterName: initial?.interpreterName ?? '',
    witnessName: initial?.witnessName ?? '',
    signedAt: initial?.signedAt ?? dayOf(now),
    note: initial?.note ?? '',
  }
}

export function validateConsentForm(
  values: Values,
  statements: ConsentStatement[],
): ConsentFormErrors {
  const errors: ConsentFormErrors = {}
  if (values.decision === 'consent') {
    for (const statement of statements) {
      if (statement.required !== false && !values.acknowledged.includes(statement.id)) {
        errors[`statement.${statement.id}`] = consentFormError.statement
      }
    }
  }
  if (!values.signatureName.trim()) errors.signatureName = consentFormError.signatureName
  if (!values.signedAt) errors.signedAt = consentFormError.signedAt
  return errors
}

function trimmed(value: string): string | undefined {
  return value.trim() || undefined
}

/**
 * Consent form: what the consent is for, the statements to acknowledge, consent or decline,
 * and a typed signature with the date. Required statements must be acknowledged to consent;
 * declining needs only the signature. Validates on submit, moves focus to the first problem
 * and reports saved or failed in words.
 */
export function ConsentForm({
  title,
  onSubmit,
  statements,
  procedure,
  clinician,
  description,
  allowDecline = true,
  showWitness = false,
  showInterpreter = false,
  initial,
  now,
  submitLabel,
  variant,
  dense,
  className,
  ...props
}: ConsentFormProps) {
  const look: ConsentFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<Values>(() =>
    initialConsentFormDraft(initial, now ?? new Date()),
  )
  const [errors, setErrors] = useState<ConsentFormErrors>({})
  const [status, setStatus] = useState<ConsentFormStatus>('idle')
  const refs = useRef<Partial<Record<ErrorKey, HTMLElement | null>>>({})

  const fieldId = (key: string) => `${id}-${key.replace('.', '-')}`
  const errorId = (key: string) => `${fieldId(key)}-error`
  const clear = (key: ErrorKey) => {
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }
  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    clear(key)
  }
  const declining = values.decision === 'decline'

  function acknowledge(statementId: string, checked: boolean) {
    setValues((current) => ({
      ...current,
      acknowledged: checked
        ? [...current.acknowledged.filter((s) => s !== statementId), statementId]
        : current.acknowledged.filter((s) => s !== statementId),
    }))
    clear(`statement.${statementId}`)
  }

  function decide(decision: ConsentDecision) {
    set('decision', decision)
    if (decision === 'decline') {
      setErrors((current) =>
        Object.fromEntries(
          Object.entries(current).filter(([key]) => !key.startsWith('statement.')),
        ),
      )
    }
  }

  const order: ErrorKey[] = [
    ...statements.map((s) => `statement.${s.id}` as const),
    'signatureName',
    'signedAt',
  ]

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateConsentForm(values, statements)
    setErrors(found)
    const first = order.find((key) => found[key])
    if (first) {
      refs.current[first]?.focus()
      return
    }
    const record: ConsentFormValues = {
      decision: values.decision,
      acknowledged: statements.map((s) => s.id).filter((s) => values.acknowledged.includes(s)),
      signatureName: values.signatureName.trim(),
      signerRelationship: trimmed(values.signerRelationship),
      interpreterName: showInterpreter ? trimmed(values.interpreterName) : undefined,
      witnessName: showWitness ? trimmed(values.witnessName) : undefined,
      signedAt: values.signedAt,
      note: trimmed(values.note),
    }
    setStatus('submitting')
    try {
      await onSubmit(record)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialConsentFormDraft(initial, now ?? new Date()))
    setErrors({})
    setStatus('idle')
  }

  const invalid = (key: ErrorKey) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(consentFormVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="consent-form"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        data-decision={values.decision}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{declining ? consentFormLabel.sentDecline : consentFormLabel.sentConsent}</span>
        </p>
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {consentFormLabel.startAgain}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const short = cn('grid gap-4', isDense && 'sm:grid-cols-2')
  const optional = (
    <span className="text-muted-foreground font-normal">({consentFormLabel.optional})</span>
  )
  const button =
    submitLabel ?? (declining ? consentFormLabel.submitDecline : consentFormLabel.submit)

  const textField = (
    key: 'signerRelationship' | 'witnessName' | 'interpreterName',
    label: string,
    hint?: string,
  ) => (
    <Field>
      <FieldLabel htmlFor={fieldId(key)}>
        {label} {optional}
      </FieldLabel>
      <Input
        id={fieldId(key)}
        name={key}
        autoComplete="off"
        value={values[key]}
        onChange={(event) => set(key, event.target.value)}
      />
      {hint ? <FieldDescription>{hint}</FieldDescription> : null}
    </Field>
  )

  return (
    <form
      data-slot="consent-form"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      data-decision={values.decision}
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={submit}
      className={rootClass}
      {...props}
    >
      <div className="flex flex-col gap-2">
        <h2
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-xl')}
        >
          {title}
        </h2>
        {procedure || clinician ? (
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            {procedure ? (
              <>
                <dt className="text-muted-foreground">{consentFormLabel.procedure}</dt>
                <dd className="font-medium">{procedure}</dd>
              </>
            ) : null}
            {clinician ? (
              <>
                <dt className="text-muted-foreground">{consentFormLabel.clinician}</dt>
                <dd className="font-medium">{clinician}</dd>
              </>
            ) : null}
          </dl>
        ) : null}
        {description ? (
          <div data-slot="consent-form-description" className="text-muted-foreground text-sm">
            {typeof description === 'string' ? <p>{description}</p> : description}
          </div>
        ) : null}
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {consentFormLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-4' : 'gap-6'}>
        {statements.length > 0 ? (
          <FieldSet>
            <FieldLegend variant="label">{consentFormLabel.statements}</FieldLegend>
            <FieldGroup className="gap-3">
              {statements.map((statement) => {
                const key = `statement.${statement.id}` as const
                const required = statement.required !== false && !declining
                return (
                  <Field key={statement.id} data-invalid={Boolean(errors[key])}>
                    <Field orientation="horizontal" className="items-start">
                      <Checkbox
                        id={fieldId(key)}
                        name={key}
                        required={required}
                        aria-required={required || undefined}
                        checked={values.acknowledged.includes(statement.id)}
                        onCheckedChange={(checked) => acknowledge(statement.id, checked === true)}
                        ref={(el) => {
                          refs.current[key] = el
                        }}
                        className="mt-0.5"
                        {...invalid(key)}
                      />
                      <FieldLabel htmlFor={fieldId(key)} className="font-normal">
                        {statement.text}
                      </FieldLabel>
                    </Field>
                    <FieldError id={errorId(key)}>{errors[key]}</FieldError>
                  </Field>
                )
              })}
            </FieldGroup>
          </FieldSet>
        ) : null}

        {allowDecline ? (
          <FieldSet>
            <FieldLegend variant="label">{consentFormLabel.decision}</FieldLegend>
            <RadioGroup
              name="decision"
              value={values.decision}
              onValueChange={(value) => decide(value as ConsentDecision)}
              className="flex flex-wrap gap-4"
            >
              {(Object.keys(consentDecisionLabel) as ConsentDecision[]).map((decision) => (
                <Field key={decision} orientation="horizontal" className="w-auto items-center">
                  <RadioGroupItem id={`${fieldId('decision')}-${decision}`} value={decision} />
                  <FieldLabel
                    htmlFor={`${fieldId('decision')}-${decision}`}
                    className="font-normal"
                  >
                    {consentDecisionLabel[decision]}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          </FieldSet>
        ) : null}

        <FieldSet>
          <FieldLegend variant="label">{consentFormLabel.signer}</FieldLegend>
          <FieldGroup className="gap-4">
            <div className={short}>
              <Field data-invalid={Boolean(errors.signatureName)}>
                <FieldLabel htmlFor={fieldId('signatureName')}>
                  {consentFormLabel.signatureName}
                </FieldLabel>
                <Input
                  id={fieldId('signatureName')}
                  name="signatureName"
                  autoComplete="name"
                  required
                  value={values.signatureName}
                  onChange={(event) => set('signatureName', event.target.value)}
                  ref={(el) => {
                    refs.current.signatureName = el
                  }}
                  aria-invalid={errors.signatureName ? true : undefined}
                  aria-describedby={cn(
                    `${fieldId('signatureName')}-hint`,
                    errors.signatureName && errorId('signatureName'),
                  )}
                />
                <FieldDescription id={`${fieldId('signatureName')}-hint`}>
                  {consentFormLabel.signatureHint}
                </FieldDescription>
                <FieldError id={errorId('signatureName')}>{errors.signatureName}</FieldError>
              </Field>
              <Field data-invalid={Boolean(errors.signedAt)}>
                <FieldLabel htmlFor={fieldId('signedAt')}>{consentFormLabel.signedAt}</FieldLabel>
                <Input
                  id={fieldId('signedAt')}
                  name="signedAt"
                  type="date"
                  required
                  value={values.signedAt}
                  onChange={(event) => set('signedAt', event.target.value)}
                  ref={(el) => {
                    refs.current.signedAt = el
                  }}
                  {...invalid('signedAt')}
                />
                <FieldError id={errorId('signedAt')}>{errors.signedAt}</FieldError>
              </Field>
              {textField(
                'signerRelationship',
                consentFormLabel.signerRelationship,
                consentFormLabel.signerRelationshipHint,
              )}
              {showWitness ? textField('witnessName', consentFormLabel.witnessName) : null}
              {showInterpreter
                ? textField('interpreterName', consentFormLabel.interpreterName)
                : null}
            </div>
            <Field>
              <FieldLabel htmlFor={fieldId('note')}>
                {consentFormLabel.note} {optional}
              </FieldLabel>
              <Textarea
                id={fieldId('note')}
                name="note"
                rows={2}
                value={values.note}
                onChange={(event) => set('note', event.target.value)}
              />
            </Field>
          </FieldGroup>
        </FieldSet>
      </FieldGroup>

      <div>
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? consentFormLabel.sending : button}
        </Button>
      </div>
    </form>
  )
}
