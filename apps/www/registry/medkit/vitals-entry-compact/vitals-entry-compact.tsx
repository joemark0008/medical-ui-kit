import { useId, useRef, useState, type FormEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Input } from '@/components/ui/input'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import {
  assessVital,
  formatRange,
  statusLabel,
  vitalDefinitions,
  type VitalDefinition,
  type VitalKind,
  type VitalRange,
} from '@/components/vitals-card'
import {
  defaultVitalsEntryKinds,
  initialValues,
  parseNumber,
  readingsOf,
  validateVitalsEntry,
  vitalsEntryBloodPressureKeys,
  vitalsEntryLabel,
  type VitalsEntryErrors,
  type VitalsEntryProps,
  type VitalsEntryStatus,
  type VitalsEntryValues,
} from '@/components/vitals-entry'
import { cn } from '@/lib/utils'

/**
 * Vitals Entry, compact design: the same props, values, definitions, validation and `onSubmit`
 * as `vitals-entry`, laid out as one wrapping row for a bedside or a flowsheet. Each vital is a
 * small labelled input with its unit as a suffix and its usual range on hover (and as the
 * input's description for screen readers); a value outside the usual range is flagged inline
 * in words ("High", "Critical low") without blocking the save.
 */

export const vitalsEntryCompactLabel = {
  submit: 'Save',
  usual: 'Usual',
} as const

/**
 * Looks of the row. A variant changes the surface only: fields, words and behaviour are the
 * same in every one. The root carries `data-variant` and `data-dense`. To add a look, add a key
 * here.
 */
export const vitalsEntryCompactVariants = cva('flex min-w-0 flex-col text-sm', {
  variants: {
    variant: {
      /** Framed strip on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-lg border p-3 shadow-xs',
      /** No frame: for a flowsheet row or a table cell. */
      plain: '',
      /** A quiet muted band, for nesting inside a card or a sheet. */
      muted: 'bg-muted/60 rounded-lg p-3',
    },
    /** Shorter inputs and tighter gaps. Fields are identical. */
    dense: { true: 'gap-2 text-xs', false: 'gap-3' },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type VitalsEntryCompactVariant = NonNullable<
  VariantProps<typeof vitalsEntryCompactVariants>['variant']
>

export type VitalsEntryCompactProps = Omit<VitalsEntryProps, 'variant'> &
  VariantProps<typeof vitalsEntryCompactVariants>

const { systolic: SYSTOLIC, diastolic: DIASTOLIC } = vitalsEntryBloodPressureKeys

/** "High", "Critical low" for a number outside the usual range; null inside it or when empty. */
export function vitalsEntryFlag(raw: string, range?: VitalRange) {
  const n = parseNumber(raw)
  if (n === undefined) return null
  const assessment = assessVital(n, range)
  if (assessment.status !== 'abnormal' && assessment.status !== 'critical') return null
  return { status: assessment.status, label: statusLabel(assessment) as string }
}

export function VitalsEntryCompact({
  onSubmit,
  kinds = defaultVitalsEntryKinds,
  definitions,
  initial,
  now,
  title = vitalsEntryLabel.title,
  submitLabel = vitalsEntryCompactLabel.submit,
  requireAll = false,
  withNote = true,
  variant,
  dense,
  className,
  ...props
}: VitalsEntryCompactProps) {
  const look: VitalsEntryCompactVariant = variant ?? 'default'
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
    setStatus('submitting')
    try {
      await onSubmit(readingsOf(values, kinds, values.takenAt), {
        takenAt: values.takenAt,
        note: values.note.trim() || undefined,
      })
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

  const rootClass = cn(vitalsEntryCompactVariants({ variant: look, dense: isDense }), className)
  const size = isDense ? 'h-7 text-xs' : 'h-8'

  if (status === 'sent') {
    return (
      <section
        data-slot="vitals-entry-compact"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={cn(rootClass, 'flex-row flex-wrap items-center')}
      >
        <p className="flex items-center gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal size-4 shrink-0" />
          <span>{vitalsEntryLabel.sent}</span>
        </p>
        <Button type="button" size="sm" variant="outline" onClick={reset}>
          {vitalsEntryLabel.recordAnother}
        </Button>
      </section>
    )
  }

  const submitting = status === 'submitting'

  /** One number input with its unit suffix, usual range on hover and inline flag. */
  const numberInput = (
    key: string,
    kind: VitalKind,
    unit: string,
    range: VitalRange | undefined,
    usual: string | null,
    widthClass: string,
  ) => {
    const flag = vitalsEntryFlag(values[key] ?? '', range)
    const usualId = `${fieldId(key)}-usual`
    const flagId = `${fieldId(key)}-flag`
    const errorId = `${fieldId(key)}-error`
    const describedBy =
      [errors[key] ? errorId : null, flag ? flagId : null, usual ? usualId : null]
        .filter(Boolean)
        .join(' ') || undefined
    const group = (
      <InputGroup className={cn(size, widthClass)}>
        <InputGroupInput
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
          aria-describedby={describedBy}
          data-kind={kind}
          className={cn('tabular-nums', isDense && 'text-xs')}
        />
        <InputGroupAddon align="inline-end" className={cn(isDense && 'text-xs')}>
          {unit}
        </InputGroupAddon>
      </InputGroup>
    )
    return (
      <>
        {usual ? (
          <Tooltip>
            <TooltipTrigger asChild>{group}</TooltipTrigger>
            <TooltipContent>
              {vitalsEntryCompactLabel.usual} {usual}
            </TooltipContent>
          </Tooltip>
        ) : (
          group
        )}
        {usual ? (
          <span id={usualId} className="sr-only">
            {vitalsEntryCompactLabel.usual} {usual}
          </span>
        ) : null}
        {flag ? (
          <span
            id={flagId}
            data-slot="vitals-entry-compact-flag"
            data-status={flag.status}
            className={cn(
              'flex items-center gap-1 text-xs font-medium',
              flag.status === 'critical' ? 'text-medkit-critical' : 'text-medkit-abnormal',
            )}
          >
            <TriangleAlert aria-hidden="true" className="size-3 shrink-0" />
            {flag.label}
          </span>
        ) : null}
        <FieldError id={errorId} className="max-w-40 text-xs">
          {errors[key]}
        </FieldError>
      </>
    )
  }

  return (
    <TooltipProvider>
      <form
        data-slot="vitals-entry-compact"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        noValidate
        aria-labelledby={`${id}-title`}
        onSubmit={submit}
        className={rootClass}
        {...props}
      >
        <h2 id={`${id}-title`} className="leading-tight font-medium">
          {title}
        </h2>

        {status === 'error' || errors.form ? (
          <p role="alert" className="text-destructive flex items-center gap-2 text-xs">
            <TriangleAlert aria-hidden="true" className="size-3.5 shrink-0" />
            {status === 'error' ? vitalsEntryLabel.failed : errors.form}
          </p>
        ) : null}

        <div className={cn('flex flex-wrap items-start', isDense ? 'gap-2' : 'gap-x-3 gap-y-2')}>
          <Field data-invalid={Boolean(errors.takenAt)} className="w-auto gap-1">
            <FieldLabel htmlFor={fieldId('takenAt')} className="text-xs">
              {vitalsEntryLabel.takenAt}
            </FieldLabel>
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
              aria-describedby={errors.takenAt ? `${fieldId('takenAt')}-error` : undefined}
              className={cn(size, 'w-48')}
            />
            <FieldError id={`${fieldId('takenAt')}-error`} className="max-w-48 text-xs">
              {errors.takenAt}
            </FieldError>
          </Field>

          {kinds.map((kind) => {
            const definition = definitionOf(kind)
            if (kind === 'bloodPressure') {
              const invalid = Boolean(errors[SYSTOLIC] || errors[DIASTOLIC])
              return (
                <FieldSet key={kind} data-invalid={invalid} className="w-auto gap-1">
                  <FieldLegend variant="label" className="mb-0 text-xs">
                    {definition.label} <span className="sr-only">{`(${definition.unit})`}</span>
                  </FieldLegend>
                  <div className="flex items-start gap-1">
                    <Field data-invalid={Boolean(errors[SYSTOLIC])} className="w-auto gap-1">
                      <FieldLabel htmlFor={fieldId(SYSTOLIC)} className="sr-only">
                        {vitalsEntryLabel.systolic}
                      </FieldLabel>
                      {numberInput(
                        SYSTOLIC,
                        kind,
                        definition.unit,
                        definition.systolic,
                        formatRange(definition.systolic),
                        'w-24',
                      )}
                    </Field>
                    <span aria-hidden="true" className="text-muted-foreground pt-1.5">
                      /
                    </span>
                    <Field data-invalid={Boolean(errors[DIASTOLIC])} className="w-auto gap-1">
                      <FieldLabel htmlFor={fieldId(DIASTOLIC)} className="sr-only">
                        {vitalsEntryLabel.diastolic}
                      </FieldLabel>
                      {numberInput(
                        DIASTOLIC,
                        kind,
                        definition.unit,
                        definition.diastolic,
                        formatRange(definition.diastolic),
                        'w-24',
                      )}
                    </Field>
                  </div>
                </FieldSet>
              )
            }
            return (
              <Field key={kind} data-invalid={Boolean(errors[kind])} className="w-auto gap-1">
                <FieldLabel htmlFor={fieldId(kind)} className="text-xs">
                  {definition.label} <span className="sr-only">{`(${definition.unit})`}</span>
                </FieldLabel>
                {numberInput(
                  kind,
                  kind,
                  definition.unit,
                  definition.range,
                  formatRange(definition.range, definition.fractionDigits),
                  'w-24',
                )}
              </Field>
            )
          })}

          {withNote ? (
            <Field className="min-w-40 flex-1 gap-1">
              <FieldLabel htmlFor={fieldId('note')} className="text-xs">
                {vitalsEntryLabel.note}
                <span className="text-muted-foreground font-normal">
                  ({vitalsEntryLabel.optional})
                </span>
              </FieldLabel>
              <Input
                id={fieldId('note')}
                name="note"
                value={values.note}
                onChange={(event) => set('note', event.target.value)}
                className={size}
              />
            </Field>
          ) : null}

          <div className="flex flex-col gap-1 self-start">
            {/* Keeps the button level with the inputs under their labels. */}
            <span aria-hidden="true" className="text-xs leading-snug">
              &nbsp;
            </span>
            <Button
              type="submit"
              size={isDense ? 'sm' : 'default'}
              disabled={submitting}
              aria-busy={submitting || undefined}
              className={size}
            >
              {submitting ? vitalsEntryLabel.saving : submitLabel}
            </Button>
          </div>
        </div>
      </form>
    </TooltipProvider>
  )
}
