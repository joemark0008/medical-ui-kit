import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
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
import {
  initialPrescriptionFormDraft,
  prescriptionFormDuration,
  prescriptionFormFieldOrder,
  prescriptionFormLabel,
  prescriptionFormRecord,
  validatePrescriptionForm,
  type PrescriptionFormDraft,
  type PrescriptionFormErrors,
  type PrescriptionFormProps,
  type PrescriptionFormStatus,
} from '@/components/prescription-form'
import { prescriptionRoutes, type PrescriptionValues } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Prescription Form, sig design: the same props, `PrescriptionValues`, validation and
 * `onSubmit` as `prescription-form`, with the fields set inside one sentence the way a
 * prescriber says it: "Take [1] [tablet] [by mouth] [twice daily] for [7] days, dispense [14],
 * refills [0]". Below it the directions are read back in plain language as they are typed.
 * The dose is entered as an amount and a unit and submitted as one `dose` string ("1 tablet").
 * No drug data and no interaction checks: the prescribing system owns those.
 */

/** Words of the sentence and the preview. The shared field words come from `prescriptionFormLabel`. */
export const prescriptionFormSigLabel = {
  take: 'Take',
  for: 'for',
  days: 'days',
  dispense: 'dispense',
  refills: 'refills',
  doseAmount: 'Dose amount',
  doseUnit: 'Dose unit',
  doseAmountPlaceholder: '1',
  doseUnitPlaceholder: 'tablet',
  frequencyPlaceholder: 'twice daily',
  medicationPlaceholder: 'Medication and strength',
  route: 'Route',
  routePlaceholder: 'route',
  durationDays: 'Duration in days',
  quantity: 'Quantity to dispense',
  refillsCount: 'Refills',
  asNeeded: 'as needed',
  directions: 'Directions',
  directionsEmpty: 'The directions appear here as you fill in the sentence.',
  more: 'More',
  noRefills: 'No refills',
  refill: 'refill',
  refillsWord: 'refills',
} as const

/**
 * How each route reads in a sentence. Routes not listed read as "<route> route", lower case.
 * Edit to match the setting or language.
 */
export const prescriptionRoutePhrase: Record<string, string> = {
  Oral: 'by mouth',
  Sublingual: 'under the tongue',
  Topical: 'on the skin',
  Inhaled: 'by inhalation',
  Intranasal: 'in the nose',
  Ophthalmic: 'in the eye',
  Otic: 'in the ear',
  Rectal: 'rectally',
  Subcutaneous: 'by injection under the skin',
  Intramuscular: 'by injection into a muscle',
  Intravenous: 'into a vein',
}

function routePhrase(route: string): string {
  return prescriptionRoutePhrase[route] ?? `${route.toLowerCase()} route`
}

/**
 * The directions in plain language, from what is filled in so far:
 * "Amoxicillin 500 mg capsule. Take 1 capsule by mouth three times daily for 7 days.
 * Dispense 21. No refills." Returns '' while nothing is filled in.
 */
export function prescriptionPlainSig(
  values: Partial<
    Pick<
      PrescriptionValues,
      'medication' | 'dose' | 'route' | 'frequency' | 'durationDays' | 'quantity' | 'asNeeded'
    >
  > & { refills?: number },
): string {
  const sentences: string[] = []
  const medication = values.medication?.trim()
  if (medication) sentences.push(medication)
  const take = [
    values.dose?.trim(),
    values.route?.trim() ? routePhrase(values.route.trim()) : undefined,
    values.frequency?.trim(),
  ].filter(Boolean)
  if (take.length > 0 || values.asNeeded || values.durationDays) {
    let line = [prescriptionFormSigLabel.take, ...take].join(' ')
    if (values.asNeeded) line += `, ${prescriptionFormSigLabel.asNeeded}`
    if (values.durationDays && values.durationDays > 0) {
      line += ` ${prescriptionFormLabel.for} ${values.durationDays} ${
        values.durationDays === 1 ? prescriptionFormLabel.day : prescriptionFormLabel.days
      }`
    }
    sentences.push(line)
  }
  const quantity = values.quantity?.trim()
  if (quantity) sentences.push(`Dispense ${quantity}`)
  if (sentences.length === 0) return ''
  if (values.refills !== undefined) {
    sentences.push(
      values.refills === 0
        ? prescriptionFormSigLabel.noRefills
        : `${values.refills} ${
            values.refills === 1
              ? prescriptionFormSigLabel.refill
              : prescriptionFormSigLabel.refillsWord
          }`,
    )
  }
  return sentences.map((s) => `${s.charAt(0).toUpperCase()}${s.slice(1)}.`).join(' ')
}

/** Split a dose like "500 mg" or "1 tablet" into its amount and unit. */
export function splitDose(dose: string): { amount: string; unit: string } {
  const match = /^\s*(\d+(?:[.,/]\d+)?)\s*(.*)$/.exec(dose)
  return match ? { amount: match[1], unit: match[2].trim() } : { amount: '', unit: dose.trim() }
}

/**
 * Looks of the sig builder. A variant changes the frame only: fields, words and behaviour are
 * the same in every one. To add a look, add a key here.
 */
export const prescriptionFormSigVariants = cva('@container/rx-sig flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
      /** No frame: for a page section or a dialog. */
      plain: '',
    },
    /** Tighter spacing and smaller text. Content is identical. */
    dense: { true: 'gap-4 text-sm', false: 'gap-6' },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type PrescriptionFormSigVariant = NonNullable<
  VariantProps<typeof prescriptionFormSigVariants>['variant']
>

export interface PrescriptionFormSigProps
  extends
    Omit<PrescriptionFormProps, 'variant' | 'dense'>,
    VariantProps<typeof prescriptionFormSigVariants> {}

type Draft = Omit<PrescriptionFormDraft, 'dose'> & { doseAmount: string; doseUnit: string }
type Key = keyof PrescriptionValues | 'doseAmount' | 'doseUnit'

function initialDraft(initial?: Partial<PrescriptionValues>): Draft {
  const { dose, ...rest } = initialPrescriptionFormDraft(initial)
  const split = splitDose(dose)
  return { ...rest, doseAmount: split.amount, doseUnit: split.unit }
}

function baseDraft({ doseAmount, doseUnit, ...rest }: Draft): PrescriptionFormDraft {
  return { ...rest, dose: [doseAmount.trim(), doseUnit.trim()].filter(Boolean).join(' ') }
}

export function PrescriptionFormSig({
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
}: PrescriptionFormSigProps) {
  const look: PrescriptionFormSigVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [draft, setDraft] = useState<Draft>(() => initialDraft(initial))
  const [errors, setErrors] = useState<PrescriptionFormErrors>({})
  const [status, setStatus] = useState<PrescriptionFormStatus>('idle')
  const refs = useRef<Partial<Record<Key, HTMLElement | null>>>({})

  const fieldId = (key: Key) => `${id}-${key}`
  const errorId = (key: keyof PrescriptionValues) => `${id}-${key}-error`
  const errorKey = (key: Key): keyof PrescriptionValues =>
    key === 'doseAmount' || key === 'doseUnit' ? 'dose' : key
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }))
    const owner = errorKey(key as Key)
    if (errors[owner]) setErrors((current) => ({ ...current, [owner]: undefined }))
  }

  const values = baseDraft(draft)
  const refills = /^\d+$/.test(values.refills.trim()) ? Number(values.refills.trim()) : undefined
  const preview = prescriptionPlainSig({
    medication: values.medication,
    dose: values.dose,
    route: values.route,
    frequency: values.frequency,
    durationDays: prescriptionFormDuration(values),
    quantity: values.quantity,
    asNeeded: values.asNeeded,
    refills,
  })

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validatePrescriptionForm(values, { maxRefills })
    setErrors(found)
    const first = prescriptionFormFieldOrder.find((key) => found[key])
    if (first) {
      refs.current[first === 'dose' ? 'doseAmount' : first]?.focus()
      return
    }
    setStatus('submitting')
    try {
      await onSubmit(prescriptionFormRecord(values))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setDraft(initialDraft(initial))
    setErrors({})
    setStatus('idle')
  }

  const rootClass = cn(prescriptionFormSigVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="prescription-form-sig"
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

  /** An input inside the sentence; its label is for screen readers, the sentence is visual. */
  const blank = (
    key: Exclude<Key, 'route' | 'asNeeded' | 'substitutionAllowed' | 'instructions' | 'dose'>,
    label: string,
    options: { width: string; type?: 'number'; placeholder?: string; min?: number; max?: number },
  ) => {
    const owner = errorKey(key)
    return (
      <span className="inline-flex flex-col">
        <label htmlFor={fieldId(key)} className="sr-only">
          {label}
        </label>
        <Input
          id={fieldId(key)}
          name={key}
          type={options.type ?? 'text'}
          inputMode={options.type === 'number' ? 'numeric' : undefined}
          min={options.min}
          max={options.max}
          placeholder={options.placeholder}
          autoComplete="off"
          value={draft[key as keyof Draft] as string}
          onChange={(event) => set(key as keyof Draft, event.target.value)}
          ref={(el) => {
            refs.current[key] = el
          }}
          aria-invalid={errors[owner] ? true : undefined}
          aria-describedby={errors[owner] ? errorId(owner) : undefined}
          className={cn('h-8 px-2 text-center font-medium', options.width)}
        />
      </span>
    )
  }

  const word = (text: ReactNode) => <span className="text-muted-foreground">{text}</span>
  /** Problems inside the sentence, listed under it in focus order. */
  const sentenceErrors = prescriptionFormFieldOrder.filter(
    (key) => key !== 'medication' && errors[key],
  )

  return (
    <form
      data-slot="prescription-form-sig"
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

      <Field data-invalid={Boolean(errors.medication)} className="gap-1.5">
        <FieldLabel htmlFor={fieldId('medication')}>{prescriptionFormLabel.medication}</FieldLabel>
        <Input
          id={fieldId('medication')}
          name="medication"
          autoComplete="off"
          required
          placeholder={prescriptionFormSigLabel.medicationPlaceholder}
          value={draft.medication}
          onChange={(event) => set('medication', event.target.value)}
          ref={(el) => {
            refs.current.medication = el
          }}
          aria-invalid={errors.medication ? true : undefined}
          aria-describedby={errors.medication ? errorId('medication') : undefined}
          className="text-base font-medium"
        />
        <FieldError id={errorId('medication')}>{errors.medication}</FieldError>
      </Field>

      <fieldset
        aria-labelledby={`${id}-sentence`}
        className="flex min-w-0 flex-col gap-3 rounded-lg border border-dashed p-4"
      >
        <legend id={`${id}-sentence`} className="sr-only">
          {prescriptionFormSigLabel.directions}
        </legend>
        <p
          className={cn(
            'flex flex-wrap items-center gap-x-2 gap-y-2 leading-loose',
            isDense ? 'text-sm' : 'text-base',
          )}
        >
          {word(prescriptionFormSigLabel.take)}
          {blank('doseAmount', prescriptionFormSigLabel.doseAmount, {
            width: 'w-16',
            placeholder: prescriptionFormSigLabel.doseAmountPlaceholder,
          })}
          {blank('doseUnit', prescriptionFormSigLabel.doseUnit, {
            width: 'w-28',
            placeholder: prescriptionFormSigLabel.doseUnitPlaceholder,
          })}
          <span className="inline-flex">
            <Select value={draft.route} onValueChange={(value) => set('route', value)}>
              <SelectTrigger
                id={fieldId('route')}
                size="sm"
                aria-label={prescriptionFormSigLabel.route}
                ref={(el) => {
                  refs.current.route = el
                }}
                aria-invalid={errors.route ? true : undefined}
                aria-describedby={errors.route ? errorId('route') : undefined}
                className="font-medium"
              >
                <SelectValue placeholder={prescriptionFormSigLabel.routePlaceholder} />
              </SelectTrigger>
              <SelectContent>
                {routes.map((route) => (
                  <SelectItem key={route} value={route}>
                    {route}
                    <span className="text-muted-foreground">({routePhrase(route)})</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </span>
          {blank('frequency', prescriptionFormLabel.frequency, {
            width: 'w-36',
            placeholder: prescriptionFormSigLabel.frequencyPlaceholder,
          })}
          <span className="inline-flex items-center gap-1.5">
            <Checkbox
              id={fieldId('asNeeded')}
              name="asNeeded"
              checked={draft.asNeeded}
              onCheckedChange={(checked) => set('asNeeded', checked === true)}
            />
            <label htmlFor={fieldId('asNeeded')} className="text-muted-foreground">
              {prescriptionFormSigLabel.asNeeded}
            </label>
          </span>
          {word(prescriptionFormSigLabel.for)}
          {blank('durationDays', prescriptionFormSigLabel.durationDays, {
            width: 'w-16',
            type: 'number',
            min: 1,
            placeholder: '7',
          })}
          {word(`${prescriptionFormSigLabel.days},`)}
          {word(prescriptionFormSigLabel.dispense)}
          {blank('quantity', prescriptionFormSigLabel.quantity, {
            width: 'w-20',
            placeholder: '14',
          })}
          {word(`, ${prescriptionFormSigLabel.refills}`)}
          {blank('refills', prescriptionFormSigLabel.refillsCount, {
            width: 'w-16',
            type: 'number',
            min: 0,
            max: maxRefills,
          })}
        </p>
        {sentenceErrors.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {sentenceErrors.map((key) => (
              <li key={key}>
                <FieldError id={errorId(key)}>{errors[key]}</FieldError>
              </li>
            ))}
          </ul>
        ) : null}
      </fieldset>

      <div
        data-slot="prescription-form-sig-preview"
        className="bg-muted/50 flex flex-col gap-1 rounded-lg px-4 py-3"
      >
        <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
          {prescriptionFormSigLabel.directions}
        </span>
        <output
          aria-live="polite"
          htmlFor={[
            fieldId('medication'),
            fieldId('doseAmount'),
            fieldId('doseUnit'),
            fieldId('route'),
            fieldId('frequency'),
            fieldId('asNeeded'),
            fieldId('durationDays'),
            fieldId('quantity'),
            fieldId('refills'),
          ].join(' ')}
          className={cn(isDense ? 'text-sm' : 'text-base', !preview && 'text-muted-foreground')}
        >
          {preview || prescriptionFormSigLabel.directionsEmpty}
        </output>
      </div>

      <Separator />

      <div className="grid gap-4 @lg/rx-sig:grid-cols-2">
        <Field className="gap-1.5 @lg/rx-sig:col-span-2">
          <FieldLabel htmlFor={fieldId('instructions')}>
            {prescriptionFormLabel.instructions}
            <span className="text-muted-foreground font-normal">
              ({prescriptionFormLabel.optional})
            </span>
          </FieldLabel>
          <Textarea
            id={fieldId('instructions')}
            name="instructions"
            rows={2}
            value={draft.instructions}
            onChange={(event) => set('instructions', event.target.value)}
          />
        </Field>
        <Field className="gap-1.5">
          <FieldLabel htmlFor={fieldId('indication')}>
            {prescriptionFormLabel.indication}
            <span className="text-muted-foreground font-normal">
              ({prescriptionFormLabel.optional})
            </span>
          </FieldLabel>
          <Input
            id={fieldId('indication')}
            name="indication"
            autoComplete="off"
            value={draft.indication}
            onChange={(event) => set('indication', event.target.value)}
          />
        </Field>
        <Field orientation="horizontal" className="items-center self-end">
          <Checkbox
            id={fieldId('substitutionAllowed')}
            name="substitutionAllowed"
            checked={draft.substitutionAllowed}
            onCheckedChange={(checked) => set('substitutionAllowed', checked === true)}
          />
          <FieldLabel htmlFor={fieldId('substitutionAllowed')} className="font-normal">
            {prescriptionFormLabel.substitutionAllowed}
          </FieldLabel>
        </Field>
      </div>

      <div>
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? prescriptionFormLabel.sending : submitLabel}
        </Button>
      </div>
    </form>
  )
}
