import { useId, useRef, useState, type FormEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, Printer, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import {
  consentFormLabel,
  initialConsentFormDraft,
  validateConsentForm,
  type ConsentFormDraft,
  type ConsentFormErrors,
  type ConsentFormProps,
  type ConsentFormStatus,
} from '@/components/consent-form'
import { consentDecisionLabel, type ConsentDecision, type ConsentFormValues } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Consent Form, document design: the same props, values, validation and `onSubmit` as
 * `consent-form`, laid out like a printed consent document. A title block, the procedure and
 * clinician as facts, the description as body text, each statement as a numbered paragraph
 * with its own acknowledgement box, and the signature block (typed name on a line, date,
 * witness, interpreter) at the end. Prints cleanly: buttons hide on paper.
 */

/** Words of the document design. The shared field words come from `consentFormLabel`. */
export const consentFormDocumentLabel = {
  facts: 'Consent details',
  statements: 'Statements',
  acknowledge: (n: number) => `I acknowledge paragraph ${n}`,
  optionalStatement: 'Optional',
  decision: 'Decision',
  signatureBlock: 'Signature',
  signatureName: 'Full name (typed signature)',
  print: 'Print',
} as const

/**
 * Looks of the document. A variant changes the paper only: words, fields and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const consentFormDocumentVariants = cva(
  '@container/consent-doc flex min-w-0 flex-col print:border-0 print:p-0 print:shadow-none',
  {
    variants: {
      variant: {
        /** A sheet of paper on the card surface, the house default. */
        default: 'bg-card text-card-foreground rounded-sm border px-6 py-8 shadow-md sm:px-10',
        /** Border only, no fill or shadow. */
        outline: 'rounded-sm border px-6 py-8 sm:px-10',
        /** No frame: for a page that is already the document. */
        plain: '',
      },
      /** Tighter spacing and smaller body text. Content is identical. */
      dense: { true: 'gap-5 text-sm', false: 'gap-7' },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type ConsentFormDocumentVariant = NonNullable<
  VariantProps<typeof consentFormDocumentVariants>['variant']
>

export interface ConsentFormDocumentProps
  extends
    Omit<ConsentFormProps, 'variant' | 'dense'>,
    VariantProps<typeof consentFormDocumentVariants> {
  /** Add a Print button (hidden on paper) that calls `window.print()`. */
  printable?: boolean
}

type ErrorKey = keyof ConsentFormDraft | `statement.${string}`

function trimmed(value: string): string | undefined {
  return value.trim() || undefined
}

export function ConsentFormDocument({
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
  printable = false,
  variant,
  dense,
  className,
  ...props
}: ConsentFormDocumentProps) {
  const look: ConsentFormDocumentVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<ConsentFormDraft>(() =>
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
  const set = <K extends keyof ConsentFormDraft>(key: K, value: ConsentFormDraft[K]) => {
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

  const rootClass = cn(consentFormDocumentVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="consent-form-document"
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
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button type="button" variant="outline" onClick={reset}>
            {consentFormLabel.startAgain}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const button =
    submitLabel ?? (declining ? consentFormLabel.submitDecline : consentFormLabel.submit)
  /** An input drawn as a line on paper: the label sits under it, as on a printed form. */
  const line =
    'rounded-none border-0 border-b border-foreground/40 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:border-ring dark:bg-transparent'
  const optional = (
    <span className="text-muted-foreground font-normal">({consentFormLabel.optional})</span>
  )

  const lineField = (
    key: 'signerRelationship' | 'witnessName' | 'interpreterName',
    label: string,
  ) => (
    <Field className="gap-1">
      <Input
        id={fieldId(key)}
        name={key}
        autoComplete="off"
        value={values[key]}
        onChange={(event) => set(key, event.target.value)}
        className={line}
      />
      <FieldLabel htmlFor={fieldId(key)} className="text-muted-foreground text-xs font-normal">
        {label} {optional}
      </FieldLabel>
    </Field>
  )

  return (
    <form
      data-slot="consent-form-document"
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
      <header className="flex flex-col items-center gap-3 text-center">
        <h2
          id={`${id}-title`}
          className={cn(
            'font-serif leading-tight font-semibold tracking-wide uppercase',
            isDense ? 'text-lg' : 'text-xl',
          )}
        >
          {title}
        </h2>
        <Separator />
        {procedure || clinician ? (
          <dl
            aria-label={consentFormDocumentLabel.facts}
            className="grid w-full grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-left text-sm"
          >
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
      </header>

      {description ? (
        <div
          data-slot="consent-form-document-body"
          className="font-serif leading-relaxed [&_p+p]:mt-3"
        >
          {typeof description === 'string' ? <p>{description}</p> : description}
        </div>
      ) : null}

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm print:hidden">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {consentFormLabel.failed}
        </p>
      ) : null}

      {statements.length > 0 ? (
        <section aria-labelledby={`${id}-statements`} className="flex flex-col gap-3">
          <h3 id={`${id}-statements`} className="text-sm font-semibold tracking-wide uppercase">
            {consentFormDocumentLabel.statements}
          </h3>
          <ol className="flex flex-col gap-4">
            {statements.map((statement, index) => {
              const key = `statement.${statement.id}` as const
              const n = index + 1
              const required = statement.required !== false && !declining
              const textId = `${fieldId(key)}-text`
              return (
                <li key={statement.id} className="grid grid-cols-[2rem_1fr] gap-x-2">
                  <span aria-hidden="true" className="font-serif font-semibold tabular-nums">
                    {n}.
                  </span>
                  <div className="flex min-w-0 flex-col gap-2">
                    <p id={textId} className="font-serif leading-relaxed">
                      {statement.text}
                      {statement.required === false ? (
                        <span className="text-muted-foreground font-sans text-xs">
                          {' '}
                          ({consentFormDocumentLabel.optionalStatement})
                        </span>
                      ) : null}
                    </p>
                    <Field data-invalid={Boolean(errors[key])} className="gap-1">
                      <Field orientation="horizontal" className="items-center">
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
                          aria-invalid={errors[key] ? true : undefined}
                          aria-describedby={cn(textId, errors[key] && errorId(key))}
                        />
                        <FieldLabel htmlFor={fieldId(key)} className="text-sm font-normal">
                          {consentFormDocumentLabel.acknowledge(n)}
                        </FieldLabel>
                      </Field>
                      <FieldError id={errorId(key)}>{errors[key]}</FieldError>
                    </Field>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      ) : null}

      {allowDecline ? (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-semibold tracking-wide uppercase">
            {consentFormDocumentLabel.decision}
          </legend>
          <RadioGroup
            name="decision"
            value={values.decision}
            onValueChange={(value) => decide(value as ConsentDecision)}
            className="flex flex-wrap gap-6"
          >
            {(Object.keys(consentDecisionLabel) as ConsentDecision[]).map((decision) => (
              <Field key={decision} orientation="horizontal" className="w-auto items-center">
                <RadioGroupItem id={`${fieldId('decision')}-${decision}`} value={decision} />
                <FieldLabel
                  htmlFor={`${fieldId('decision')}-${decision}`}
                  className="font-serif font-normal"
                >
                  {consentDecisionLabel[decision]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </fieldset>
      ) : null}

      <section
        aria-labelledby={`${id}-signature`}
        className="flex flex-col gap-4 break-inside-avoid"
      >
        <h3 id={`${id}-signature`} className="text-sm font-semibold tracking-wide uppercase">
          {consentFormDocumentLabel.signatureBlock}
        </h3>
        <div className="grid gap-x-8 gap-y-5 @lg/consent-doc:grid-cols-[2fr_1fr]">
          <Field data-invalid={Boolean(errors.signatureName)} className="gap-1">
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
              className={cn(line, 'font-serif text-lg italic')}
            />
            <FieldLabel
              htmlFor={fieldId('signatureName')}
              className="text-muted-foreground text-xs font-normal"
            >
              {consentFormDocumentLabel.signatureName}
            </FieldLabel>
            <FieldDescription id={`${fieldId('signatureName')}-hint`} className="sr-only">
              {consentFormLabel.signatureHint}
            </FieldDescription>
            <FieldError id={errorId('signatureName')}>{errors.signatureName}</FieldError>
          </Field>
          <Field data-invalid={Boolean(errors.signedAt)} className="gap-1">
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
              aria-invalid={errors.signedAt ? true : undefined}
              aria-describedby={errors.signedAt ? errorId('signedAt') : undefined}
              className={line}
            />
            <FieldLabel
              htmlFor={fieldId('signedAt')}
              className="text-muted-foreground text-xs font-normal"
            >
              {consentFormLabel.signedAt}
            </FieldLabel>
            <FieldError id={errorId('signedAt')}>{errors.signedAt}</FieldError>
          </Field>
          {lineField('signerRelationship', consentFormLabel.signerRelationship)}
          {showWitness ? lineField('witnessName', consentFormLabel.witnessName) : null}
          {showInterpreter ? lineField('interpreterName', consentFormLabel.interpreterName) : null}
        </div>
        <Field className="gap-1">
          <FieldLabel htmlFor={fieldId('note')} className="text-muted-foreground text-xs">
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
      </section>

      <div className="flex flex-wrap gap-2 print:hidden">
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? consentFormLabel.sending : button}
        </Button>
        {printable ? (
          <Button type="button" variant="outline" onClick={() => window.print()}>
            <Printer data-icon="inline-start" aria-hidden="true" />
            {consentFormDocumentLabel.print}
          </Button>
        ) : null}
      </div>
    </form>
  )
}
