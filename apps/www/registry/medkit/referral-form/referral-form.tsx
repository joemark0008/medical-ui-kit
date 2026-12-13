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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { orderPriorityLabel, type OrderPriority, type ReferralValues } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the setting or language.
 */
export const referralFormLabel = {
  title: 'Referral',
  intro: 'Who the patient is referred to and why.',
  to: 'Refer to',
  specialty: 'Specialty or service',
  specialtyPlaceholder: 'Choose a specialty',
  recipient: 'Clinician or clinic',
  recipientHint: 'Leave empty to let the receiving service assign one.',
  priority: 'Priority',
  seeBy: 'To be seen by',
  details: 'Details',
  reason: 'Reason for referral',
  clinicalSummary: 'Clinical summary',
  clinicalSummaryHint: 'Relevant history, findings and treatment so far.',
  question: 'Question for the specialist',
  patientInformed: 'The patient has been told about this referral and agrees to it.',
  submit: 'Send referral',
  sending: 'Sending…',
  sent: 'The referral was sent.',
  sendAnother: 'Write another',
  failed: 'Something went wrong. The referral was not sent. Please try again.',
  optional: 'Optional',
} as const

/** Priorities offered, in order. */
export const referralPriorities: OrderPriority[] = ['routine', 'urgent', 'stat']

/** Validation messages. */
export const referralFormError = {
  specialty: 'Choose the specialty or service to refer to.',
  reason: 'Give the reason for the referral.',
  seeByPast: 'The date cannot be in the past.',
  patientInformed: 'Confirm that the patient knows about the referral.',
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const referralFormVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page section or a dialog. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Short fields two to a row and tighter spacing. */
    dense: {
      true: 'gap-4',
      false: 'gap-8',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ReferralFormVariant = NonNullable<VariantProps<typeof referralFormVariants>['variant']>

export type ReferralFormStatus = 'idle' | 'submitting' | 'sent' | 'error'

export interface ReferralFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof referralFormVariants> {
  /** Receives the validated values. Return a promise to show the sending and sent states. */
  onSubmit: (values: ReferralValues) => void | Promise<void>
  /** Pre-filled values. */
  initial?: Partial<ReferralValues>
  /** Specialties to choose from; without them the specialty is typed. */
  specialties?: string[]
  title?: ReactNode
  submitLabel?: ReactNode
  /** Reference date: a see-by date before it is refused. Defaults to no check. */
  now?: Date
}

/** The form's working values (strings as typed); shared with the other referral-form designs. */
export type ReferralFormDraft = {
  specialty: string
  recipient: string
  priority: OrderPriority
  reason: string
  clinicalSummary: string
  question: string
  seeBy: string
  patientInformed: boolean
}
type Values = ReferralFormDraft
export type ReferralFormErrors = Partial<Record<keyof ReferralValues, string>>

/** The starting draft from `initial`. */
export function initialReferralFormDraft(initial?: Partial<ReferralValues>): Values {
  return {
    specialty: initial?.specialty ?? '',
    recipient: initial?.recipient ?? '',
    priority: initial?.priority ?? 'routine',
    reason: initial?.reason ?? '',
    clinicalSummary: initial?.clinicalSummary ?? '',
    question: initial?.question ?? '',
    seeBy: initial?.seeBy ?? '',
    patientInformed: initial?.patientInformed ?? false,
  }
}

/** `YYYY-MM-DD` of `now` in local time, for the date check. */
export function referralFormDay(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export function validateReferralForm(
  values: Values,
  options: { now?: Date } = {},
): ReferralFormErrors {
  const errors: ReferralFormErrors = {}
  if (!values.specialty.trim()) errors.specialty = referralFormError.specialty
  if (!values.reason.trim()) errors.reason = referralFormError.reason
  if (values.seeBy && options.now && values.seeBy < referralFormDay(options.now)) {
    errors.seeBy = referralFormError.seeByPast
  }
  if (!values.patientInformed) errors.patientInformed = referralFormError.patientInformed
  return errors
}

/** The order problems are focused in. */
export const referralFormFieldOrder: (keyof ReferralValues)[] = [
  'specialty',
  'seeBy',
  'reason',
  'patientInformed',
]

function trimmed(value: string): string | undefined {
  return value.trim() || undefined
}

/** The submitted record from a valid draft: text trimmed, empty optional fields left out. */
export function referralFormRecord(values: ReferralFormDraft): ReferralValues {
  return {
    specialty: values.specialty.trim(),
    recipient: trimmed(values.recipient),
    priority: values.priority,
    reason: values.reason.trim(),
    clinicalSummary: trimmed(values.clinicalSummary),
    question: trimmed(values.question),
    seeBy: values.seeBy || undefined,
    patientInformed: true,
  }
}

/**
 * Referral form: the specialty or service, an optional recipient, the priority, a see-by
 * date, the reason, a clinical summary and the question for the specialist, with the
 * patient's agreement. Validates on submit, moves focus to the first problem and reports
 * sent or failed in words.
 */
export function ReferralForm({
  onSubmit,
  initial,
  specialties,
  title = referralFormLabel.title,
  submitLabel = referralFormLabel.submit,
  now,
  variant,
  dense,
  className,
  ...props
}: ReferralFormProps) {
  const look: ReferralFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<Values>(() => initialReferralFormDraft(initial))
  const [errors, setErrors] = useState<ReferralFormErrors>({})
  const [status, setStatus] = useState<ReferralFormStatus>('idle')
  const refs = useRef<Partial<Record<keyof ReferralValues, HTMLElement | null>>>({})

  const fieldId = (key: keyof ReferralValues) => `${id}-${key}`
  const errorId = (key: keyof ReferralValues) => `${id}-${key}-error`
  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateReferralForm(values, { now })
    setErrors(found)
    const first = referralFormFieldOrder.find((key) => found[key])
    if (first) {
      refs.current[first]?.focus()
      return
    }
    const record = referralFormRecord(values)
    setStatus('submitting')
    try {
      await onSubmit(record)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialReferralFormDraft(initial))
    setErrors({})
    setStatus('idle')
  }

  const invalid = (key: keyof ReferralValues) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(referralFormVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="referral-form"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{referralFormLabel.sent}</span>
        </p>
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {referralFormLabel.sendAnother}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const short = cn('grid gap-4', isDense && 'sm:grid-cols-2')
  const optional = (
    <span className="text-muted-foreground font-normal">({referralFormLabel.optional})</span>
  )

  const textField = (
    key: 'specialty' | 'recipient' | 'seeBy',
    label: string,
    options: { required?: boolean; type?: string; hint?: string; min?: string } = {},
  ) => (
    <Field data-invalid={Boolean(errors[key])}>
      <FieldLabel htmlFor={fieldId(key)}>
        {label}
        {options.required ? null : optional}
      </FieldLabel>
      <Input
        id={fieldId(key)}
        name={key}
        type={options.type ?? 'text'}
        required={options.required}
        min={options.min}
        value={values[key]}
        onChange={(event) => set(key, event.target.value)}
        ref={(el) => {
          refs.current[key] = el
        }}
        {...invalid(key)}
      />
      {options.hint ? <FieldDescription>{options.hint}</FieldDescription> : null}
      <FieldError id={errorId(key)}>{errors[key]}</FieldError>
    </Field>
  )

  const textArea = (
    key: 'reason' | 'clinicalSummary' | 'question',
    label: string,
    options: { required?: boolean; hint?: string; rows?: number } = {},
  ) => (
    <Field data-invalid={Boolean(errors[key])}>
      <FieldLabel htmlFor={fieldId(key)}>
        {label}
        {options.required ? null : optional}
      </FieldLabel>
      <Textarea
        id={fieldId(key)}
        name={key}
        rows={options.rows ?? 3}
        required={options.required}
        value={values[key]}
        onChange={(event) => set(key, event.target.value)}
        ref={(el) => {
          refs.current[key] = el
        }}
        {...invalid(key)}
      />
      {options.hint ? <FieldDescription>{options.hint}</FieldDescription> : null}
      <FieldError id={errorId(key)}>{errors[key]}</FieldError>
    </Field>
  )

  const specialtyField = specialties ? (
    <Field data-invalid={Boolean(errors.specialty)}>
      <FieldLabel htmlFor={fieldId('specialty')}>{referralFormLabel.specialty}</FieldLabel>
      <Select value={values.specialty} onValueChange={(value) => set('specialty', value)}>
        <SelectTrigger
          id={fieldId('specialty')}
          className="w-full"
          ref={(el) => {
            refs.current.specialty = el
          }}
          {...invalid('specialty')}
        >
          <SelectValue placeholder={referralFormLabel.specialtyPlaceholder} />
        </SelectTrigger>
        <SelectContent>
          {specialties.map((specialty) => (
            <SelectItem key={specialty} value={specialty}>
              {specialty}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError id={errorId('specialty')}>{errors.specialty}</FieldError>
    </Field>
  ) : (
    textField('specialty', referralFormLabel.specialty, { required: true })
  )

  return (
    <form
      data-slot="referral-form"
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
        <p className="text-muted-foreground text-sm">{referralFormLabel.intro}</p>
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {referralFormLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-5' : 'gap-8'}>
        <FieldSet>
          <FieldLegend>{referralFormLabel.to}</FieldLegend>
          <FieldGroup className="gap-4">
            <div className={short}>
              {specialtyField}
              {textField('recipient', referralFormLabel.recipient, {
                hint: referralFormLabel.recipientHint,
              })}
            </div>
            <div className={short}>
              <FieldSet>
                <FieldLegend variant="label">{referralFormLabel.priority}</FieldLegend>
                <RadioGroup
                  name="priority"
                  value={values.priority}
                  onValueChange={(value) => set('priority', value as OrderPriority)}
                  className="flex flex-wrap gap-4"
                >
                  {referralPriorities.map((priority) => (
                    <Field key={priority} orientation="horizontal" className="w-auto items-center">
                      <RadioGroupItem id={`${fieldId('priority')}-${priority}`} value={priority} />
                      <FieldLabel
                        htmlFor={`${fieldId('priority')}-${priority}`}
                        className="font-normal"
                      >
                        {orderPriorityLabel[priority]}
                      </FieldLabel>
                    </Field>
                  ))}
                </RadioGroup>
              </FieldSet>
              {textField('seeBy', referralFormLabel.seeBy, {
                type: 'date',
                min: now ? referralFormDay(now) : undefined,
              })}
            </div>
          </FieldGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend>{referralFormLabel.details}</FieldLegend>
          <FieldGroup className="gap-4">
            {textArea('reason', referralFormLabel.reason, { required: true })}
            {textArea('clinicalSummary', referralFormLabel.clinicalSummary, {
              hint: referralFormLabel.clinicalSummaryHint,
              rows: 4,
            })}
            {textArea('question', referralFormLabel.question, { rows: 2 })}
          </FieldGroup>
        </FieldSet>

        <Field data-invalid={Boolean(errors.patientInformed)}>
          <Field orientation="horizontal" className="items-start">
            <Checkbox
              id={fieldId('patientInformed')}
              name="patientInformed"
              required
              checked={values.patientInformed}
              onCheckedChange={(checked) => set('patientInformed', checked === true)}
              ref={(el) => {
                refs.current.patientInformed = el
              }}
              className="mt-0.5"
              {...invalid('patientInformed')}
            />
            <FieldLabel htmlFor={fieldId('patientInformed')} className="font-normal">
              {referralFormLabel.patientInformed}
            </FieldLabel>
          </Field>
          <FieldError id={errorId('patientInformed')}>{errors.patientInformed}</FieldError>
        </Field>
      </FieldGroup>

      <div>
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? referralFormLabel.sending : submitLabel}
        </Button>
      </div>
    </form>
  )
}
