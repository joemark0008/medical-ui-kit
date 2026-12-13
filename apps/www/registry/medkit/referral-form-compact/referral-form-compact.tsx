import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  initialReferralFormDraft,
  referralFormDay,
  referralFormFieldOrder,
  referralFormLabel,
  referralFormRecord,
  referralPriorities,
  validateReferralForm,
  type ReferralFormDraft,
  type ReferralFormErrors,
  type ReferralFormProps,
  type ReferralFormStatus,
} from '@/components/referral-form'
import { orderPriorityLabel, type OrderPriority, type ReferralValues } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Referral Form, compact design: the same values, validation and `onSubmit` as
 * `referral-form`, packed for a side sheet or a narrow panel. On a wide container each label
 * sits left of its input in a two-column grid; on a narrow one the label goes on top. The
 * priority is a segmented toggle group (Routine / Urgent / STAT, in words), and the send button
 * sits in a footer row.
 */

/**
 * Looks of the compact form. A variant changes the frame only: fields, words and behaviour are
 * the same in every one. To add a look, add a key here.
 */
export const referralFormCompactVariants = cva(
  '@container/referral-compact flex min-w-0 flex-col text-sm',
  {
    variants: {
      variant: {
        /** No frame: the house default, for a sheet or a side panel that already has one. */
        default: '',
        /** Framed card on the card surface. */
        card: 'bg-card text-card-foreground rounded-xl border p-4 shadow-sm',
        /** A quiet muted panel. */
        muted: 'bg-muted/50 rounded-xl p-4',
      },
      /** Tighter rows. Content is identical. */
      dense: { true: 'gap-3', false: 'gap-5' },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type ReferralFormCompactVariant = NonNullable<
  VariantProps<typeof referralFormCompactVariants>['variant']
>

export interface ReferralFormCompactProps
  extends
    Omit<ReferralFormProps, 'variant' | 'dense'>,
    VariantProps<typeof referralFormCompactVariants> {}

type Key = keyof ReferralValues

export function ReferralFormCompact({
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
}: ReferralFormCompactProps) {
  const look: ReferralFormCompactVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<ReferralFormDraft>(() => initialReferralFormDraft(initial))
  const [errors, setErrors] = useState<ReferralFormErrors>({})
  const [status, setStatus] = useState<ReferralFormStatus>('idle')
  const refs = useRef<Partial<Record<Key, HTMLElement | null>>>({})

  const fieldId = (key: Key) => `${id}-${key}`
  const errorId = (key: Key) => `${id}-${key}-error`
  const hintId = (key: Key) => `${id}-${key}-hint`
  const set = <K extends keyof ReferralFormDraft>(key: K, value: ReferralFormDraft[K]) => {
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
    setStatus('submitting')
    try {
      await onSubmit(referralFormRecord(values))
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

  const describedBy = (key: Key, hint?: boolean) =>
    cn(hint && hintId(key), errors[key] && errorId(key)) || undefined

  const rootClass = cn(referralFormCompactVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="referral-form-compact"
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
          <Button type="button" variant="outline" size="sm" onClick={reset}>
            {referralFormLabel.sendAnother}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const optional = (
    <span className="text-muted-foreground text-xs font-normal">{referralFormLabel.optional}</span>
  )

  /** One labelled row: label in the left column on wide containers, on top on narrow ones. */
  const row = (
    key: Key,
    label: ReactNode,
    control: ReactNode,
    options: { required?: boolean; hint?: string; labelFor?: boolean; labelId?: string } = {},
  ) => (
    <Field
      data-invalid={Boolean(errors[key])}
      className="gap-1.5 @md/referral-compact:grid @md/referral-compact:grid-cols-[9rem_minmax(0,1fr)] @md/referral-compact:items-start @md/referral-compact:gap-x-4"
    >
      <FieldLabel
        id={options.labelId}
        htmlFor={options.labelFor === false ? undefined : fieldId(key)}
        className="flex-col items-start gap-0 @md/referral-compact:pt-2"
      >
        {label}
        {options.required ? null : optional}
      </FieldLabel>
      <div className="flex min-w-0 flex-col gap-1.5">
        {control}
        {options.hint ? (
          <FieldDescription id={hintId(key)} className="text-xs">
            {options.hint}
          </FieldDescription>
        ) : null}
        <FieldError id={errorId(key)}>{errors[key]}</FieldError>
      </div>
    </Field>
  )

  const input = (
    key: 'specialty' | 'recipient' | 'seeBy',
    options: { required?: boolean; type?: string; hint?: boolean; min?: string } = {},
  ) => (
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
      aria-invalid={errors[key] ? true : undefined}
      aria-describedby={describedBy(key, options.hint)}
    />
  )

  const textArea = (
    key: 'reason' | 'clinicalSummary' | 'question',
    options: { required?: boolean; hint?: boolean; rows?: number } = {},
  ) => (
    <Textarea
      id={fieldId(key)}
      name={key}
      rows={options.rows ?? (isDense ? 2 : 3)}
      required={options.required}
      value={values[key]}
      onChange={(event) => set(key, event.target.value)}
      ref={(el) => {
        refs.current[key] = el
      }}
      aria-invalid={errors[key] ? true : undefined}
      aria-describedby={describedBy(key, options.hint)}
      className="min-h-0"
    />
  )

  const specialtyControl = specialties ? (
    <Select value={values.specialty} onValueChange={(value) => set('specialty', value)}>
      <SelectTrigger
        id={fieldId('specialty')}
        className="w-full"
        ref={(el) => {
          refs.current.specialty = el
        }}
        aria-invalid={errors.specialty ? true : undefined}
        aria-describedby={describedBy('specialty')}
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
  ) : (
    input('specialty', { required: true })
  )

  const priorityLabelId = `${id}-priority-label`
  const gap = isDense ? 'gap-3' : 'gap-4'

  return (
    <form
      data-slot="referral-form-compact"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={submit}
      className={rootClass}
      {...props}
    >
      <div className="flex flex-col gap-0.5">
        <h2 id={`${id}-title`} className="text-base leading-tight font-semibold">
          {title}
        </h2>
        <p className="text-muted-foreground text-xs">{referralFormLabel.intro}</p>
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {referralFormLabel.failed}
        </p>
      ) : null}

      <div className={cn('flex flex-col', gap)}>
        {row('specialty', referralFormLabel.specialty, specialtyControl, { required: true })}
        {row('recipient', referralFormLabel.recipient, input('recipient', { hint: true }), {
          hint: referralFormLabel.recipientHint,
        })}
        {row(
          'priority',
          referralFormLabel.priority,
          <ToggleGroup
            type="single"
            variant="outline"
            spacing={0}
            size="sm"
            aria-labelledby={priorityLabelId}
            value={values.priority}
            onValueChange={(value) => {
              if (value) set('priority', value as OrderPriority)
            }}
            className="w-full"
          >
            {referralPriorities.map((priority) => (
              <ToggleGroupItem
                key={priority}
                value={priority}
                className="flex-1 data-[state=on]:font-semibold"
              >
                {orderPriorityLabel[priority]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>,
          { required: true, labelFor: false, labelId: priorityLabelId },
        )}
        {row(
          'seeBy',
          referralFormLabel.seeBy,
          input('seeBy', { type: 'date', min: now ? referralFormDay(now) : undefined }),
        )}
      </div>

      <Separator />

      <div className={cn('flex flex-col', gap)}>
        {row('reason', referralFormLabel.reason, textArea('reason', { required: true }), {
          required: true,
        })}
        {row(
          'clinicalSummary',
          referralFormLabel.clinicalSummary,
          textArea('clinicalSummary', { hint: true, rows: isDense ? 2 : 4 }),
          { hint: referralFormLabel.clinicalSummaryHint },
        )}
        {row('question', referralFormLabel.question, textArea('question', { rows: 2 }))}
      </div>

      <Field data-invalid={Boolean(errors.patientInformed)} className="gap-1.5">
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
            aria-invalid={errors.patientInformed ? true : undefined}
            aria-describedby={describedBy('patientInformed')}
            className="mt-0.5"
          />
          <FieldLabel htmlFor={fieldId('patientInformed')} className="font-normal">
            {referralFormLabel.patientInformed}
          </FieldLabel>
        </Field>
        <FieldError id={errorId('patientInformed')}>{errors.patientInformed}</FieldError>
      </Field>

      <div className="flex justify-end gap-2 border-t pt-3">
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? referralFormLabel.sending : submitLabel}
        </Button>
      </div>
    </form>
  )
}
