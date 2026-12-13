import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
import { Textarea } from '@/components/ui/textarea'
import {
  assessVital,
  formatRange,
  vitalDefinitions,
  type BloodPressureValue,
  type VitalDefinition,
  type VitalKind,
  type VitalRange,
  type VitalReading,
} from '@/components/vitals-card'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the setting or language.
 */
export const vitalsEntryLabel = {
  title: 'Record vital signs',
  takenAt: 'Taken at',
  systolic: 'Systolic',
  diastolic: 'Diastolic',
  usual: 'Usual',
  outsideRange: 'Outside the usual range; check and confirm.',
  note: 'Note',
  optional: 'Optional',
  submit: 'Record vitals',
  saving: 'Saving…',
  sent: 'Vitals recorded.',
  recordAnother: 'Record another',
  failed: 'Something went wrong. The vitals were not saved.',
} as const

/** Validation messages. `{min}` and `{max}` are filled from `vitalInputBounds`. */
export const vitalsEntryError = {
  takenAt: 'Enter when the vitals were taken.',
  number: 'Enter a number.',
  bounds: 'Enter a value between {min} and {max}.',
  required: 'Enter a value.',
  bloodPressurePair: 'Enter both systolic and diastolic.',
  bloodPressureOrder: 'Diastolic must be lower than systolic.',
  none: 'Enter at least one value.',
} as const

/**
 * Hard limits of what the inputs accept, per kind. They catch typing slips (a heart rate of
 * 720), not clinical concern: the usual range comes from the vital's definition.
 */
export const vitalInputBounds: Record<VitalKind, { min: number; max: number }> = {
  bloodPressure: { min: 0, max: 300 },
  heartRate: { min: 0, max: 300 },
  respiratoryRate: { min: 0, max: 100 },
  temperature: { min: 25, max: 45 },
  spo2: { min: 0, max: 100 },
  glucose: { min: 0, max: 1000 },
  painScore: { min: 0, max: 10 },
  weight: { min: 0, max: 500 },
  height: { min: 0, max: 300 },
  bmi: { min: 0, max: 100 },
}

/** The kinds asked for when `kinds` is not given. */
export const defaultVitalsEntryKinds: VitalKind[] = [
  'bloodPressure',
  'heartRate',
  'respiratoryRate',
  'temperature',
  'spo2',
  'painScore',
]

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const vitalsEntryVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page section or a dialog. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Three vitals to a row and tighter spacing. */
    dense: {
      true: 'gap-4',
      false: 'gap-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type VitalsEntryVariant = NonNullable<VariantProps<typeof vitalsEntryVariants>['variant']>

export type VitalsEntryStatus = 'idle' | 'submitting' | 'sent' | 'error'

/** What the form hands back besides the readings. */
export interface VitalsEntryMeta {
  /** Local date and time as typed (`YYYY-MM-DDTHH:MM`). */
  takenAt: string
  note?: string
}

export type VitalsEntryInitial = Partial<Record<VitalKind, number | BloodPressureValue>>

export interface VitalsEntryProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof vitalsEntryVariants> {
  /** Receives the readings entered. Return a promise to show the saving and recorded states. */
  onSubmit: (readings: VitalReading[], meta: VitalsEntryMeta) => void | Promise<void>
  /** Vitals asked for, in order. Defaults to `defaultVitalsEntryKinds`. */
  kinds?: VitalKind[]
  /** Overrides merged over `vitalDefinitions` (labels, units, usual ranges). */
  definitions?: Partial<Record<VitalKind, Partial<VitalDefinition>>>
  /** Pre-filled values. */
  initial?: VitalsEntryInitial
  /** Reference time: the default of "Taken at". Defaults to the time of rendering. */
  now?: Date
  title?: ReactNode
  submitLabel?: ReactNode
  /** Every vital must be entered. By default one value is enough. */
  requireAll?: boolean
  /** Offer a free-text note. */
  withNote?: boolean
}

/** Text of each input, keyed by kind; blood pressure splits into its two numbers. */
export type VitalsEntryValues = Record<string, string> & { takenAt: string; note: string }
export type VitalsEntryErrors = Partial<Record<string, string>>

const SYSTOLIC = 'bloodPressure.systolic'
const DIASTOLIC = 'bloodPressure.diastolic'

/** Keys of the two blood-pressure numbers in `VitalsEntryValues`. */
export const vitalsEntryBloodPressureKeys = { systolic: SYSTOLIC, diastolic: DIASTOLIC } as const

function text(value: number | undefined): string {
  return value === undefined ? '' : String(value)
}

/** `YYYY-MM-DDTHH:MM` of `now` in local time, for the datetime-local input. */
export function localDateTime(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`
}

/** The starting text of every input: `initial` filled in, "Taken at" from `now`. */
export function initialValues(
  kinds: VitalKind[],
  initial: VitalsEntryInitial | undefined,
  now: Date,
): VitalsEntryValues {
  const values: VitalsEntryValues = { takenAt: localDateTime(now), note: '' }
  for (const kind of kinds) {
    const given = initial?.[kind]
    if (kind === 'bloodPressure') {
      const bp = typeof given === 'object' ? given : undefined
      values[SYSTOLIC] = text(bp?.systolic)
      values[DIASTOLIC] = text(bp?.diastolic)
    } else {
      values[kind] = text(typeof given === 'number' ? given : undefined)
    }
  }
  return values
}

/** A finite number from the text, or undefined when empty or not a number. */
export function parseNumber(raw: string): number | undefined {
  const trimmed = raw.trim()
  if (!trimmed) return undefined
  const n = Number(trimmed.replace(',', '.'))
  return Number.isFinite(n) ? n : undefined
}

function fill(message: string, bounds: { min: number; max: number }): string {
  return message.replace('{min}', String(bounds.min)).replace('{max}', String(bounds.max))
}

function checkNumber(raw: string, kind: VitalKind): string | undefined {
  if (!raw.trim()) return undefined
  const n = parseNumber(raw)
  if (n === undefined) return vitalsEntryError.number
  const bounds = vitalInputBounds[kind]
  if (n < bounds.min || n > bounds.max) return fill(vitalsEntryError.bounds, bounds)
  return undefined
}

export function validateVitalsEntry(
  values: VitalsEntryValues,
  options: { kinds?: VitalKind[]; requireAll?: boolean } = {},
): VitalsEntryErrors {
  const kinds = options.kinds ?? defaultVitalsEntryKinds
  const errors: VitalsEntryErrors = {}
  if (!values.takenAt) errors.takenAt = vitalsEntryError.takenAt
  let entered = 0
  for (const kind of kinds) {
    if (kind === 'bloodPressure') {
      const sys = values[SYSTOLIC] ?? ''
      const dia = values[DIASTOLIC] ?? ''
      const sysError = checkNumber(sys, kind)
      const diaError = checkNumber(dia, kind)
      if (sysError) errors[SYSTOLIC] = sysError
      if (diaError) errors[DIASTOLIC] = diaError
      const hasSys = Boolean(sys.trim())
      const hasDia = Boolean(dia.trim())
      if (hasSys !== hasDia) {
        errors[hasSys ? DIASTOLIC : SYSTOLIC] = vitalsEntryError.bloodPressurePair
      } else if (hasSys && !sysError && !diaError) {
        const s = parseNumber(sys) as number
        const d = parseNumber(dia) as number
        if (d >= s) errors[DIASTOLIC] = vitalsEntryError.bloodPressureOrder
        entered += 1
      } else if (!hasSys && options.requireAll) {
        errors[SYSTOLIC] = vitalsEntryError.required
      }
      continue
    }
    const raw = values[kind] ?? ''
    const error = checkNumber(raw, kind)
    if (error) errors[kind] = error
    else if (raw.trim()) entered += 1
    else if (options.requireAll) errors[kind] = vitalsEntryError.required
  }
  if (entered === 0 && !options.requireAll && !Object.keys(errors).some((k) => k !== 'takenAt')) {
    errors.form = vitalsEntryError.none
  }
  return errors
}

/** Readings from the text entered; fields left empty are left out. */
export function readingsOf(
  values: VitalsEntryValues,
  kinds: VitalKind[],
  takenAt: string,
): VitalReading[] {
  const readings: VitalReading[] = []
  for (const kind of kinds) {
    if (kind === 'bloodPressure') {
      const systolic = parseNumber(values[SYSTOLIC] ?? '')
      const diastolic = parseNumber(values[DIASTOLIC] ?? '')
      if (systolic !== undefined && diastolic !== undefined) {
        readings.push({ kind, value: { systolic, diastolic }, takenAt })
      }
      continue
    }
    const value = parseNumber(values[kind] ?? '')
    if (value !== undefined) readings.push({ kind, value, takenAt })
  }
  return readings
}

/** True when the number is beyond the critical bounds of the range. */
function beyondRange(raw: string, range?: VitalRange): boolean {
  const n = parseNumber(raw)
  return n !== undefined && assessVital(n, range).status === 'critical'
}

/**
 * Form for recording a set of vital signs: one numeric input per vital with its unit and
 * usual range, blood pressure as a systolic and diastolic pair, when they were taken and an
 * optional note. Checks numbers and limits on submit, moves focus to the first problem, warns
 * in words about a value outside the usual range without blocking it, and reports saved or
 * failed.
 */
export function VitalsEntryForm({
  onSubmit,
  kinds = defaultVitalsEntryKinds,
  definitions,
  initial,
  now,
  title = vitalsEntryLabel.title,
  submitLabel = vitalsEntryLabel.submit,
  requireAll = false,
  withNote = true,
  variant,
  dense,
  className,
  ...props
}: VitalsEntryProps) {
  const look: VitalsEntryVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<VitalsEntryValues>(() =>
    initialValues(kinds, initial, now ?? new Date()),
  )
  const [errors, setErrors] = useState<VitalsEntryErrors>({})
  const [status, setStatus] = useState<VitalsEntryStatus>('idle')
  const refs = useRef<Record<string, HTMLElement | null>>({})

  const definitionOf = (kind: VitalKind): VitalDefinition => ({
    ...vitalDefinitions[kind],
    ...definitions?.[kind],
  })
  const fieldId = (key: string) => `${id}-${key.replace('.', '-')}`
  const errorId = (key: string) => `${fieldId(key)}-error`
  const hintId = (key: string) => `${fieldId(key)}-hint`
  const set = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key] || errors.form) {
      setErrors((current) => ({ ...current, [key]: undefined, form: undefined }))
    }
  }

  const order = [
    'takenAt',
    ...kinds.flatMap((kind) => (kind === 'bloodPressure' ? [SYSTOLIC, DIASTOLIC] : [kind])),
  ]

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateVitalsEntry(values, { kinds, requireAll })
    setErrors(found)
    const first = order.find((key) => found[key])
    if (first) {
      refs.current[first]?.focus()
      return
    }
    if (found.form) {
      refs.current[order[1]]?.focus()
      return
    }
    const readings = readingsOf(values, kinds, values.takenAt)
    setStatus('submitting')
    try {
      await onSubmit(readings, { takenAt: values.takenAt, note: values.note.trim() || undefined })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialValues(kinds, initial, now ?? new Date()))
    setErrors({})
    setStatus('idle')
  }

  const describedBy = (key: string, hint: boolean) =>
    [errors[key] ? errorId(key) : null, hint ? hintId(key) : null].filter(Boolean).join(' ') ||
    undefined

  const rootClass = cn(vitalsEntryVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="vitals-entry"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{vitalsEntryLabel.sent}</span>
        </p>
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {vitalsEntryLabel.recordAnother}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'

  const numberInput = (key: string, kind: VitalKind, range: VitalRange | undefined) => {
    const warn = beyondRange(values[key] ?? '', range)
    return (
      <>
        <Input
          id={fieldId(key)}
          name={key}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={values[key] ?? ''}
          onChange={(event) => set(key, event.target.value)}
          ref={(el) => {
            refs.current[key] = el
          }}
          aria-invalid={errors[key] ? true : undefined}
          aria-describedby={describedBy(key, warn)}
          data-kind={kind}
        />
        {warn ? (
          <FieldDescription
            id={hintId(key)}
            data-slot="vitals-entry-warning"
            className="text-medkit-abnormal flex items-start gap-1.5"
          >
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
            <span>{vitalsEntryLabel.outsideRange}</span>
          </FieldDescription>
        ) : null}
        <FieldError id={errorId(key)}>{errors[key]}</FieldError>
      </>
    )
  }

  return (
    <form
      data-slot="vitals-entry"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={submit}
      className={rootClass}
      {...props}
    >
      <h2
        id={`${id}-title`}
        className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-xl')}
      >
        {title}
      </h2>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {vitalsEntryLabel.failed}
        </p>
      ) : null}
      {errors.form ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {errors.form}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-4' : 'gap-6'}>
        <Field data-invalid={Boolean(errors.takenAt)} className="sm:max-w-xs">
          <FieldLabel htmlFor={fieldId('takenAt')}>{vitalsEntryLabel.takenAt}</FieldLabel>
          <Input
            id={fieldId('takenAt')}
            name="takenAt"
            type="datetime-local"
            required
            value={values.takenAt}
            onChange={(event) => set('takenAt', event.target.value)}
            ref={(el) => {
              refs.current.takenAt = el
            }}
            aria-invalid={errors.takenAt ? true : undefined}
            aria-describedby={describedBy('takenAt', false)}
          />
          <FieldError id={errorId('takenAt')}>{errors.takenAt}</FieldError>
        </Field>

        <div
          className={cn('grid gap-4', isDense ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2')}
        >
          {kinds.map((kind) => {
            const definition = definitionOf(kind)
            if (kind === 'bloodPressure') {
              const invalid = Boolean(errors[SYSTOLIC] || errors[DIASTOLIC])
              return (
                <FieldSet key={kind} data-invalid={invalid} className="gap-2">
                  <FieldLegend variant="label">
                    {definition.label} ({definition.unit})
                  </FieldLegend>
                  <FieldGroup className="grid grid-cols-2 gap-3">
                    <Field data-invalid={Boolean(errors[SYSTOLIC])}>
                      <FieldLabel htmlFor={fieldId(SYSTOLIC)} className="text-xs font-normal">
                        {vitalsEntryLabel.systolic}
                      </FieldLabel>
                      {numberInput(SYSTOLIC, kind, definition.systolic)}
                    </Field>
                    <Field data-invalid={Boolean(errors[DIASTOLIC])}>
                      <FieldLabel htmlFor={fieldId(DIASTOLIC)} className="text-xs font-normal">
                        {vitalsEntryLabel.diastolic}
                      </FieldLabel>
                      {numberInput(DIASTOLIC, kind, definition.diastolic)}
                    </Field>
                  </FieldGroup>
                  {definition.systolic || definition.diastolic ? (
                    <FieldDescription>
                      {vitalsEntryLabel.usual} {formatRange(definition.systolic) ?? '–'}/
                      {formatRange(definition.diastolic) ?? '–'}
                    </FieldDescription>
                  ) : null}
                </FieldSet>
              )
            }
            const usual = formatRange(definition.range, definition.fractionDigits)
            return (
              <Field key={kind} data-invalid={Boolean(errors[kind])}>
                <FieldLabel htmlFor={fieldId(kind)}>
                  {definition.label} ({definition.unit})
                </FieldLabel>
                {numberInput(kind, kind, definition.range)}
                {usual ? (
                  <FieldDescription>
                    {vitalsEntryLabel.usual} {usual}
                  </FieldDescription>
                ) : null}
              </Field>
            )
          })}
        </div>

        {withNote ? (
          <Field>
            <FieldLabel htmlFor={fieldId('note')}>
              {vitalsEntryLabel.note}
              <span className="text-muted-foreground font-normal">
                ({vitalsEntryLabel.optional})
              </span>
            </FieldLabel>
            <Textarea
              id={fieldId('note')}
              name="note"
              rows={2}
              value={values.note}
              onChange={(event) => set('note', event.target.value)}
            />
          </Field>
        ) : null}
      </FieldGroup>

      <div>
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? vitalsEntryLabel.saving : submitLabel}
        </Button>
      </div>
    </form>
  )
}
