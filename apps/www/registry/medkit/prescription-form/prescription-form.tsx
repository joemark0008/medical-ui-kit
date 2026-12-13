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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { prescriptionRoutes, type PrescriptionValues } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the setting or language. The form carries no
 * drug data and checks no interactions: the application's prescribing system does.
 */
export const prescriptionFormLabel = {
  title: 'Prescription',
  intro: 'What to take, how much, how and how often.',
  medicine: 'Medicine',
  medication: 'Medication',
  medicationHint: 'Name and strength as it is to be dispensed.',
  dose: 'Dose',
  doseHint: 'For example "500 mg" or "2 puffs".',
  route: 'Route',
  routePlaceholder: 'Choose a route',
  frequency: 'Frequency',
  frequencyHint: 'For example "three times daily" or "at bedtime".',
  asNeeded: 'As needed',
  course: 'Course',
  durationDays: 'Duration (days)',
  quantity: 'Quantity to dispense',
  refills: 'Refills',
  substitutionAllowed: 'Generic substitution allowed',
  notes: 'Notes',
  instructions: 'Instructions for the patient',
  indication: 'Indication',
  sig: 'Sig',
  sigEmpty: 'The directions appear here as you fill in the form.',
  for: 'for',
  days: 'days',
  day: 'day',
  submit: 'Sign and send',
  sending: 'Sending…',
  sent: 'The prescription was sent.',
  writeAnother: 'Write another',
  failed: 'Something went wrong. The prescription was not sent. Please try again.',
  optional: 'Optional',
} as const

/** Validation messages. */
export const prescriptionFormError = {
  medication: 'Enter the medication.',
  dose: 'Enter the dose.',
  route: 'Choose the route.',
  frequency: 'Enter how often it is taken.',
  durationDays: 'Enter a whole number of days.',
  refills: (max: number) => `Enter a number of refills from 0 to ${max}.`,
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const prescriptionFormVariants = cva('flex min-w-0 flex-col', {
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

export type PrescriptionFormVariant = NonNullable<
  VariantProps<typeof prescriptionFormVariants>['variant']
>

export type PrescriptionFormStatus = 'idle' | 'submitting' | 'sent' | 'error'

export interface PrescriptionFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof prescriptionFormVariants> {
  /** Receives the validated values. Return a promise to show the sending and sent states. */
  onSubmit: (values: PrescriptionValues) => void | Promise<void>
  /** Pre-filled values. */
  initial?: Partial<PrescriptionValues>
  /** Routes offered; defaults to `prescriptionRoutes`. */
  routes?: string[]
  /** Highest number of refills accepted; a presentation default of 11. */
  maxRefills?: number
  title?: ReactNode
  submitLabel?: ReactNode
}

/** The form's working values (strings as typed); shared with the other prescription-form designs. */
export type PrescriptionFormDraft = {
  medication: string
  dose: string
  route: string
  frequency: string
  durationDays: string
  quantity: string
  refills: string
  instructions: string
  indication: string
  substitutionAllowed: boolean
  asNeeded: boolean
}
type Values = PrescriptionFormDraft
export type PrescriptionFormErrors = Partial<Record<keyof PrescriptionValues, string>>

/** The starting draft from `initial`; refills default to 0 and substitution to allowed. */
export function initialPrescriptionFormDraft(initial?: Partial<PrescriptionValues>): Values {
  return {
    medication: initial?.medication ?? '',
    dose: initial?.dose ?? '',
    route: initial?.route ?? '',
    frequency: initial?.frequency ?? '',
    durationDays: initial?.durationDays === undefined ? '' : String(initial.durationDays),
    quantity: initial?.quantity ?? '',
    refills: initial?.refills === undefined ? '0' : String(initial.refills),
    instructions: initial?.instructions ?? '',
    indication: initial?.indication ?? '',
    substitutionAllowed: initial?.substitutionAllowed ?? true,
    asNeeded: initial?.asNeeded ?? false,
  }
}

const WHOLE = /^\d+$/

export function validatePrescriptionForm(
  values: Values,
  options: { maxRefills?: number } = {},
): PrescriptionFormErrors {
  const max = options.maxRefills ?? 11
  const errors: PrescriptionFormErrors = {}
  if (!values.medication.trim()) errors.medication = prescriptionFormError.medication
  if (!values.dose.trim()) errors.dose = prescriptionFormError.dose
  if (!values.route.trim()) errors.route = prescriptionFormError.route
  if (!values.frequency.trim()) errors.frequency = prescriptionFormError.frequency
  const duration = values.durationDays.trim()
  if (duration && (!WHOLE.test(duration) || Number(duration) < 1)) {
    errors.durationDays = prescriptionFormError.durationDays
  }
  const refills = values.refills.trim()
  if (!WHOLE.test(refills) || Number(refills) > max) {
    errors.refills = prescriptionFormError.refills(max)
  }
  return errors
}

/**
 * The directions in one line, from what is filled in so far:
 * "Amoxicillin 500 mg Oral three times daily for 7 days, as needed".
 */
export function prescriptionSig(
  values: Pick<
    Partial<PrescriptionValues>,
    'medication' | 'dose' | 'route' | 'frequency' | 'durationDays' | 'asNeeded'
  >,
): string {
  const parts = [values.medication, values.dose, values.route, values.frequency]
    .map((part) => part?.trim())
    .filter(Boolean)
  if (values.durationDays && values.durationDays > 0) {
    parts.push(
      `${prescriptionFormLabel.for} ${values.durationDays} ${
        values.durationDays === 1 ? prescriptionFormLabel.day : prescriptionFormLabel.days
      }`,
    )
  }
  const line = parts.join(' ')
  if (!line) return ''
  return values.asNeeded ? `${line}, ${prescriptionFormLabel.asNeeded.toLowerCase()}` : line
}

/** The order problems are focused in. */
export const prescriptionFormFieldOrder: (keyof PrescriptionValues)[] = [
  'medication',
  'dose',
  'route',
  'frequency',
  'durationDays',
  'refills',
]

function trimmed(value: string): string | undefined {
  return value.trim() || undefined
}

/** The duration as a whole number of days, or undefined while it is empty or not whole. */
export function prescriptionFormDuration(values: Pick<Values, 'durationDays'>): number | undefined {
  const duration = values.durationDays.trim()
  return WHOLE.test(duration) ? Number(duration) : undefined
}

/** The submitted record from a valid draft: text trimmed, empty optional fields left out. */
export function prescriptionFormRecord(values: Values): PrescriptionValues {
  return {
    medication: values.medication.trim(),
    dose: values.dose.trim(),
    route: values.route.trim(),
    frequency: values.frequency.trim(),
    durationDays: prescriptionFormDuration(values),
    quantity: trimmed(values.quantity),
    refills: Number(values.refills.trim()),
    instructions: trimmed(values.instructions),
    indication: trimmed(values.indication),
    substitutionAllowed: values.substitutionAllowed,
    asNeeded: values.asNeeded,
  }
}

/**
 * Prescription form: medication, dose, route, frequency and whether it is as needed, the
 * course (duration, quantity, refills, substitution), instructions and indication, with the
 * directions read back in one line as the form is filled in. No drug data and no
 * interaction checks: the prescribing system owns those. Validates on submit, moves focus to
 * the first problem and reports sent or failed in words.
 */
export function PrescriptionForm({
  onSubmit,
  initial,
  routes = prescriptionRoutes,
  maxRefills = 11,
  title = prescriptionFormLabel.title,
  submitLabel = prescriptionFormLabel.submit,
  variant,
  dense,
  className,
  ...props
}: PrescriptionFormProps) {
  const look: PrescriptionFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<Values>(() => initialPrescriptionFormDraft(initial))
  const [errors, setErrors] = useState<PrescriptionFormErrors>({})
  const [status, setStatus] = useState<PrescriptionFormStatus>('idle')
  const refs = useRef<Partial<Record<keyof PrescriptionValues, HTMLElement | null>>>({})

  const fieldId = (key: keyof PrescriptionValues) => `${id}-${key}`
  const errorId = (key: keyof PrescriptionValues) => `${id}-${key}-error`
  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const durationNumber = prescriptionFormDuration(values)
  const sig = prescriptionSig({
    medication: values.medication,
    dose: values.dose,
    route: values.route,
    frequency: values.frequency,
    durationDays: durationNumber,
    asNeeded: values.asNeeded,
  })

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validatePrescriptionForm(values, { maxRefills })
    setErrors(found)
    const first = prescriptionFormFieldOrder.find((key) => found[key])
    if (first) {
      refs.current[first]?.focus()
      return
    }
    const record = prescriptionFormRecord(values)
    setStatus('submitting')
    try {
      await onSubmit(record)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialPrescriptionFormDraft(initial))
    setErrors({})
    setStatus('idle')
  }

  const invalid = (key: keyof PrescriptionValues) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(prescriptionFormVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="prescription-form"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{prescriptionFormLabel.sent}</span>
        </p>
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {prescriptionFormLabel.writeAnother}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const short = cn('grid gap-4', isDense && 'sm:grid-cols-2')
  const optional = (
    <span className="text-muted-foreground font-normal">({prescriptionFormLabel.optional})</span>
  )

  const textField = (
    key:
      'medication' | 'dose' | 'frequency' | 'durationDays' | 'quantity' | 'refills' | 'indication',
    label: string,
    options: {
      required?: boolean
      type?: string
      hint?: string
      min?: number
      max?: number
      autoComplete?: string
    } = {},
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
        inputMode={options.type === 'number' ? 'numeric' : undefined}
        required={options.required}
        min={options.min}
        max={options.max}
        autoComplete={options.autoComplete ?? 'off'}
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

  const checkbox = (key: 'asNeeded' | 'substitutionAllowed', label: string) => (
    <Field orientation="horizontal" className="items-center self-end">
      <Checkbox
        id={fieldId(key)}
        name={key}
        checked={values[key]}
        onCheckedChange={(checked) => set(key, checked === true)}
      />
      <FieldLabel htmlFor={fieldId(key)} className="font-normal">
        {label}
      </FieldLabel>
    </Field>
  )

  return (
    <form
      data-slot="prescription-form"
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
        <p className="text-muted-foreground text-sm">{prescriptionFormLabel.intro}</p>
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {prescriptionFormLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-5' : 'gap-8'}>
        <FieldSet>
          <FieldLegend>{prescriptionFormLabel.medicine}</FieldLegend>
          <FieldGroup className="gap-4">
            {textField('medication', prescriptionFormLabel.medication, {
              required: true,
              hint: prescriptionFormLabel.medicationHint,
            })}
            <div className={short}>
              {textField('dose', prescriptionFormLabel.dose, {
                required: true,
                hint: prescriptionFormLabel.doseHint,
              })}
              <Field data-invalid={Boolean(errors.route)}>
                <FieldLabel htmlFor={fieldId('route')}>{prescriptionFormLabel.route}</FieldLabel>
                <Select value={values.route} onValueChange={(value) => set('route', value)}>
                  <SelectTrigger
                    id={fieldId('route')}
                    className="w-full"
                    ref={(el) => {
                      refs.current.route = el
                    }}
                    {...invalid('route')}
                  >
                    <SelectValue placeholder={prescriptionFormLabel.routePlaceholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {routes.map((route) => (
                      <SelectItem key={route} value={route}>
                        {route}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError id={errorId('route')}>{errors.route}</FieldError>
              </Field>
            </div>
            <div className={short}>
              {textField('frequency', prescriptionFormLabel.frequency, {
                required: true,
                hint: prescriptionFormLabel.frequencyHint,
              })}
              {checkbox('asNeeded', prescriptionFormLabel.asNeeded)}
            </div>
          </FieldGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend>{prescriptionFormLabel.course}</FieldLegend>
          <FieldGroup className="gap-4">
            <div className={short}>
              {textField('durationDays', prescriptionFormLabel.durationDays, {
                type: 'number',
                min: 1,
              })}
              {textField('quantity', prescriptionFormLabel.quantity)}
              {textField('refills', prescriptionFormLabel.refills, {
                required: true,
                type: 'number',
                min: 0,
                max: maxRefills,
              })}
              {checkbox('substitutionAllowed', prescriptionFormLabel.substitutionAllowed)}
            </div>
          </FieldGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend>{prescriptionFormLabel.notes}</FieldLegend>
          <FieldGroup className="gap-4">
            <Field>
              <FieldLabel htmlFor={fieldId('instructions')}>
                {prescriptionFormLabel.instructions}
                {optional}
              </FieldLabel>
              <Textarea
                id={fieldId('instructions')}
                name="instructions"
                rows={2}
                value={values.instructions}
                onChange={(event) => set('instructions', event.target.value)}
              />
            </Field>
            {textField('indication', prescriptionFormLabel.indication)}
          </FieldGroup>
        </FieldSet>

        <div className="bg-muted/50 rounded-lg border px-4 py-3 text-sm">
          <span className="font-medium">{prescriptionFormLabel.sig}: </span>
          <output
            aria-live="polite"
            htmlFor={[
              fieldId('medication'),
              fieldId('dose'),
              fieldId('route'),
              fieldId('frequency'),
              fieldId('durationDays'),
              fieldId('asNeeded'),
            ].join(' ')}
            className={cn(!sig && 'text-muted-foreground')}
          >
            {sig || prescriptionFormLabel.sigEmpty}
          </output>
        </div>
      </FieldGroup>

      <div>
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? prescriptionFormLabel.sending : submitLabel}
        </Button>
      </div>
    </form>
  )
}
