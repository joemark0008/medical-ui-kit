import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
  type ReactNode,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Check, CheckCircle2, ChevronLeft, ChevronRight, TriangleAlert } from 'lucide-react'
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
  initialIntakeFormDraft,
  intakeFormDay,
  intakeFormFieldOrder,
  intakeFormLabel,
  intakeFormRecord,
  intakeFormSections,
  intakeSexLabel,
  validateIntakeForm,
  type IntakeFormDraft,
  type IntakeFormErrors,
  type IntakeFormSection,
  type IntakeFormStatus,
} from '@/components/intake-form'
import type { IntakeFormValues, PatientSex } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary of the wizard. The field words come from `intakeFormLabel` (intake-form).
 */
export const intakeFormStepsLabel = {
  steps: 'Steps',
  step: 'Step',
  of: 'of',
  back: 'Back',
  next: 'Next',
  review: 'Review',
  reviewIntro: 'Check your answers, then send the form. Use Edit to change a step.',
  edit: 'Edit',
  completed: 'completed',
  current: 'current step',
  upcoming: 'not started',
  notGiven: 'Not given',
  yes: 'Yes',
  no: 'No',
  agreed: 'Agreed',
} as const

/** A step of the wizard: one section of the intake form, then the review. */
export type IntakeFormStep = IntakeFormSection | 'review'

/**
 * Looks of the wizard. A variant changes the frame only: steps, fields, words and behaviour are
 * the same in every one. To add a look, add a key here.
 */
export const intakeFormStepsVariants = cva('@container/intake-steps flex min-w-0 flex-col', {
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
      false: 'gap-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type IntakeFormStepsVariant = NonNullable<
  VariantProps<typeof intakeFormStepsVariants>['variant']
>

export interface IntakeFormStepsProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof intakeFormStepsVariants> {
  /** Receives the validated values. Return a promise to show the sending and sent states. */
  onSubmit: (values: IntakeFormValues) => void | Promise<void>
  /** Pre-filled values. */
  initial?: Partial<IntakeFormValues>
  title?: ReactNode
  submitLabel?: ReactNode
  /** Link target of "privacy notice" in the agreements. */
  privacyHref?: string
  /** Sections asked, one per step, in this order. Defaults to all of them. */
  sections?: IntakeFormSection[]
  /** Reference date: a date of birth after it is refused. Defaults to no check. */
  now?: Date
  /** Called with the step shown after every move. */
  onStepChange?: (step: IntakeFormStep) => void
}

/** The fields each step owns, for the review and for finding the step of an error. */
const stepFields: Record<IntakeFormSection, (keyof IntakeFormDraft)[]> = {
  about: ['name', 'dateOfBirth', 'sex', 'preferredLanguage', 'interpreterNeeded'],
  contact: ['phone', 'email', 'address'],
  emergency: ['emergencyContactName', 'emergencyContactRelationship', 'emergencyContactPhone'],
  insurance: ['payer', 'memberId'],
  visit: ['reasonForVisit', 'allergies', 'noKnownAllergies', 'medications', 'conditions'],
  agreements: ['consentToTreat', 'privacyAcknowledged'],
}

const fieldLabel: Record<keyof IntakeFormDraft, string> = {
  name: intakeFormLabel.name,
  dateOfBirth: intakeFormLabel.dateOfBirth,
  sex: intakeFormLabel.sex,
  preferredLanguage: intakeFormLabel.preferredLanguage,
  interpreterNeeded: intakeFormLabel.interpreterNeeded,
  phone: intakeFormLabel.phone,
  email: intakeFormLabel.email,
  address: intakeFormLabel.address,
  emergencyContactName: intakeFormLabel.emergencyContactName,
  emergencyContactRelationship: intakeFormLabel.emergencyContactRelationship,
  emergencyContactPhone: intakeFormLabel.emergencyContactPhone,
  payer: intakeFormLabel.payer,
  memberId: intakeFormLabel.memberId,
  reasonForVisit: intakeFormLabel.reasonForVisit,
  allergies: intakeFormLabel.allergies,
  noKnownAllergies: intakeFormLabel.noKnownAllergies,
  medications: intakeFormLabel.medications,
  conditions: intakeFormLabel.conditions,
  consentToTreat: intakeFormLabel.consentToTreat,
  privacyAcknowledged: `${intakeFormLabel.privacyAcknowledged} ${intakeFormLabel.privacyNotice}`,
}

function stepTitle(step: IntakeFormStep): string {
  return step === 'review' ? intakeFormStepsLabel.review : intakeFormLabel[step]
}

/** The words shown for a value on the review step. */
function reviewValue(key: keyof IntakeFormDraft, values: IntakeFormDraft): string | undefined {
  const value = values[key]
  if (key === 'consentToTreat' || key === 'privacyAcknowledged') {
    return value ? intakeFormStepsLabel.agreed : undefined
  }
  if (key === 'allergies' && values.noKnownAllergies) return intakeFormLabel.noKnownAllergies
  if (key === 'noKnownAllergies') return undefined
  if (typeof value === 'boolean') return value ? intakeFormStepsLabel.yes : intakeFormStepsLabel.no
  if (key === 'sex') return value ? intakeSexLabel[value as PatientSex] : undefined
  return value.trim() || undefined
}

/**
 * Step-by-step design of the intake form: one section per step under a step indicator, Back
 * and Next, each step validated before moving on with focus on the first problem, and a review
 * of every answer before the form is sent. Same `IntakeFormValues`, rules and `onSubmit` as
 * `IntakeForm`.
 */
export function IntakeFormSteps({
  onSubmit,
  initial,
  title = intakeFormLabel.title,
  submitLabel = intakeFormLabel.submit,
  privacyHref,
  sections = intakeFormSections,
  now,
  onStepChange,
  variant,
  dense,
  className,
  ...props
}: IntakeFormStepsProps) {
  const look: IntakeFormStepsVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const steps: IntakeFormStep[] = [...sections, 'review']
  const [values, setValues] = useState<IntakeFormDraft>(() => initialIntakeFormDraft(initial))
  const [errors, setErrors] = useState<IntakeFormErrors>({})
  const [status, setStatus] = useState<IntakeFormStatus>('idle')
  const [current, setCurrent] = useState(0)
  const [reached, setReached] = useState(0)
  const refs = useRef<Partial<Record<keyof IntakeFormValues, HTMLElement | null>>>({})
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  /** After a move: the field to focus, or 'heading'. Nothing on first render. */
  const pendingFocus = useRef<keyof IntakeFormValues | 'heading' | null>(null)

  const step = steps[Math.min(current, steps.length - 1)]
  const fieldId = (key: keyof IntakeFormValues) => `${id}-${key}`
  const errorId = (key: keyof IntakeFormValues) => `${id}-${key}-error`
  const set = <K extends keyof IntakeFormDraft>(key: K, value: IntakeFormDraft[K]) => {
    setValues((draft) => ({ ...draft, [key]: value }))
    if (errors[key]) setErrors((found) => ({ ...found, [key]: undefined }))
  }

  useEffect(() => {
    const target = pendingFocus.current
    pendingFocus.current = null
    if (target === 'heading') headingRef.current?.focus()
    else if (target) refs.current[target]?.focus()
  }, [current, status])

  function moveTo(index: number, focus: keyof IntakeFormValues | 'heading' = 'heading') {
    pendingFocus.current = focus
    setCurrent(index)
    setReached((max) => Math.max(max, index))
    onStepChange?.(steps[index])
  }

  /** Validates the step shown; marks and focuses the first problem. True when it passes. */
  function checkStep(): boolean {
    if (step === 'review') return true
    const found = validateIntakeForm(values, { now, sections: [step] })
    setErrors(found)
    const first = intakeFormFieldOrder.find((key) => found[key])
    if (first) refs.current[first]?.focus()
    return !first
  }

  function goTo(index: number) {
    if (index === current) return
    if (index > current && !checkStep()) return
    if (index < current) setErrors({})
    moveTo(index)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step !== 'review') {
      if (checkStep()) moveTo(current + 1)
      return
    }
    const found = validateIntakeForm(values, { now, sections })
    const first = intakeFormFieldOrder.find((key) => found[key])
    if (first) {
      setErrors(found)
      const owner = sections.findIndex((section) => stepFields[section].includes(first))
      moveTo(Math.max(owner, 0), first)
      return
    }
    setStatus('submitting')
    try {
      await onSubmit(intakeFormRecord(values))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialIntakeFormDraft(initial))
    setErrors({})
    setCurrent(0)
    setReached(0)
    setStatus('idle')
  }

  const invalid = (key: keyof IntakeFormValues) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(intakeFormStepsVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="intake-form-steps"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{intakeFormLabel.sent}</span>
        </p>
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {intakeFormLabel.sendAnother}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const short = cn('grid gap-4', isDense && '@md/intake-steps:grid-cols-2')
  const optional = (
    <span className="text-muted-foreground font-normal">({intakeFormLabel.optional})</span>
  )

  const textField = (
    key:
      | 'name'
      | 'dateOfBirth'
      | 'preferredLanguage'
      | 'phone'
      | 'email'
      | 'payer'
      | 'memberId'
      | 'emergencyContactName'
      | 'emergencyContactRelationship'
      | 'emergencyContactPhone',
    options: { required?: boolean; type?: string; autoComplete?: string; max?: string } = {},
  ) => (
    <Field data-invalid={Boolean(errors[key])}>
      <FieldLabel htmlFor={fieldId(key)}>
        {fieldLabel[key]}
        {options.required ? null : optional}
      </FieldLabel>
      <Input
        id={fieldId(key)}
        name={key}
        type={options.type ?? 'text'}
        autoComplete={options.autoComplete}
        required={options.required}
        max={options.max}
        value={values[key]}
        onChange={(event) => set(key, event.target.value)}
        ref={(el) => {
          refs.current[key] = el
        }}
        {...invalid(key)}
      />
      <FieldError id={errorId(key)}>{errors[key]}</FieldError>
    </Field>
  )

  const textArea = (
    key: 'address' | 'reasonForVisit' | 'allergies' | 'medications' | 'conditions',
    options: { required?: boolean; hint?: string; rows?: number; disabled?: boolean } = {},
  ) => (
    <Field data-invalid={Boolean(errors[key])} data-disabled={options.disabled || undefined}>
      <FieldLabel htmlFor={fieldId(key)}>
        {fieldLabel[key]}
        {options.required ? null : optional}
      </FieldLabel>
      <Textarea
        id={fieldId(key)}
        name={key}
        rows={options.rows ?? 2}
        required={options.required}
        disabled={options.disabled}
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

  const tick = (
    key: 'interpreterNeeded' | 'noKnownAllergies' | 'consentToTreat' | 'privacyAcknowledged',
    label: ReactNode,
    required = false,
  ) => (
    <Field data-invalid={Boolean(errors[key])}>
      <Field orientation="horizontal" className="items-start">
        <Checkbox
          id={fieldId(key)}
          name={key}
          required={required}
          checked={values[key]}
          onCheckedChange={(checked) => set(key, checked === true)}
          ref={(el) => {
            refs.current[key] = el
          }}
          className="mt-0.5"
          {...invalid(key)}
        />
        <FieldLabel htmlFor={fieldId(key)} className="font-normal">
          {label}
        </FieldLabel>
      </Field>
      <FieldError id={errorId(key)}>{errors[key]}</FieldError>
    </Field>
  )

  const body: Record<IntakeFormStep, ReactNode> = {
    about: (
      <>
        <div className={short}>
          {textField('name', { required: true, autoComplete: 'name' })}
          {textField('dateOfBirth', {
            required: true,
            type: 'date',
            autoComplete: 'bday',
            max: now ? intakeFormDay(now) : undefined,
          })}
        </div>
        <FieldSet>
          <FieldLegend variant="label">
            {intakeFormLabel.sex} {optional}
          </FieldLegend>
          <RadioGroup
            name="sex"
            value={values.sex}
            onValueChange={(value) => set('sex', value as PatientSex)}
            className="flex flex-wrap gap-4"
          >
            {(Object.keys(intakeSexLabel) as PatientSex[]).map((sex) => (
              <Field key={sex} orientation="horizontal" className="w-auto items-center">
                <RadioGroupItem id={`${fieldId('sex')}-${sex}`} value={sex} />
                <FieldLabel htmlFor={`${fieldId('sex')}-${sex}`} className="font-normal">
                  {intakeSexLabel[sex]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>
        {textField('preferredLanguage', { autoComplete: 'language' })}
        {tick('interpreterNeeded', intakeFormLabel.interpreterNeeded)}
      </>
    ),
    contact: (
      <>
        <div className={short}>
          {textField('phone', { required: true, type: 'tel', autoComplete: 'tel' })}
          {textField('email', { type: 'email', autoComplete: 'email' })}
        </div>
        {textArea('address')}
      </>
    ),
    emergency: (
      <div className={short}>
        {textField('emergencyContactName', { required: true })}
        {textField('emergencyContactRelationship')}
        {textField('emergencyContactPhone', { required: true, type: 'tel' })}
      </div>
    ),
    insurance: (
      <>
        <FieldDescription>{intakeFormLabel.insuranceHint}</FieldDescription>
        <div className={short}>
          {textField('payer')}
          {textField('memberId')}
        </div>
      </>
    ),
    visit: (
      <>
        {textArea('reasonForVisit', { required: true, hint: intakeFormLabel.reasonHint, rows: 3 })}
        <div className="flex flex-col gap-2">
          {textArea('allergies', {
            hint: intakeFormLabel.allergiesHint,
            disabled: values.noKnownAllergies,
          })}
          {tick('noKnownAllergies', intakeFormLabel.noKnownAllergies)}
        </div>
        {textArea('medications', { hint: intakeFormLabel.medicationsHint })}
        {textArea('conditions')}
      </>
    ),
    agreements: (
      <>
        {tick('consentToTreat', intakeFormLabel.consentToTreat, true)}
        {tick(
          'privacyAcknowledged',
          <span>
            {intakeFormLabel.privacyAcknowledged}{' '}
            {privacyHref ? (
              <a href={privacyHref} className="text-primary underline underline-offset-4">
                {intakeFormLabel.privacyNotice}
              </a>
            ) : (
              intakeFormLabel.privacyNotice
            )}
            .
          </span>,
          true,
        )}
      </>
    ),
    review: (
      <>
        <p className="text-muted-foreground text-sm">{intakeFormStepsLabel.reviewIntro}</p>
        {sections.map((section, index) => (
          <ReviewBlock
            key={section}
            title={intakeFormLabel[section]}
            onEdit={() => goTo(index)}
            dense={isDense}
            rows={stepFields[section]
              .filter((key) => key !== 'noKnownAllergies')
              .map((key) => ({ key, label: fieldLabel[key], value: reviewValue(key, values) }))}
          />
        ))}
      </>
    ),
  }

  const isLast = step === 'review'

  return (
    <form
      data-slot="intake-form-steps"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      data-step={step}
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
        <p className="text-muted-foreground text-sm">{intakeFormLabel.intro}</p>
      </div>

      <StepIndicator
        labels={steps.map(stepTitle)}
        current={current}
        reached={reached}
        onSelect={goTo}
      />

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {intakeFormLabel.failed}
        </p>
      ) : null}

      <section aria-labelledby={`${id}-step`} className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {intakeFormStepsLabel.step} {current + 1} {intakeFormStepsLabel.of} {steps.length}
          </p>
          <h3
            id={`${id}-step`}
            ref={headingRef}
            tabIndex={-1}
            className={cn('font-semibold outline-none', isDense ? 'text-base' : 'text-lg')}
          >
            {stepTitle(step)}
          </h3>
        </div>
        <FieldGroup className={isDense ? 'gap-3' : 'gap-4'}>{body[step]}</FieldGroup>
      </section>

      <StepNav
        canGoBack={current > 0}
        onBack={() => goTo(current - 1)}
        nextLabel={isLast ? (submitting ? intakeFormLabel.sending : submitLabel) : null}
        submitting={submitting}
      />
    </form>
  )
}

/*
 * Wizard shell: the step indicator, the review block and Back / Next. Kept in this file so the
 * item installs on its own.
 */

function StepIndicator({
  labels,
  current,
  reached,
  onSelect,
}: {
  labels: string[]
  current: number
  reached: number
  onSelect: (index: number) => void
}) {
  return (
    <ol
      aria-label={intakeFormStepsLabel.steps}
      className="flex min-w-0 items-start gap-1"
      data-slot="intake-form-steps-indicator"
    >
      {labels.map((label, index) => {
        const state =
          index === current
            ? 'current'
            : index < reached || index < current
              ? 'complete'
              : index <= reached
                ? 'visited'
                : 'upcoming'
        const marker = (
          <span
            aria-hidden="true"
            className={cn(
              'flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium tabular-nums',
              state === 'current' && 'border-primary bg-primary text-primary-foreground',
              state === 'complete' && 'border-primary text-primary',
              (state === 'upcoming' || state === 'visited') && 'text-muted-foreground',
            )}
          >
            {state === 'complete' ? <Check className="size-3.5" /> : index + 1}
          </span>
        )
        const text = (
          <span
            className={cn(
              'text-xs leading-tight break-words',
              state === 'current'
                ? 'text-foreground font-medium'
                : 'text-muted-foreground sr-only @xl/intake-steps:not-sr-only',
            )}
          >
            {label}
            <span className="sr-only">
              {', '}
              {state === 'current'
                ? intakeFormStepsLabel.current
                : state === 'complete'
                  ? intakeFormStepsLabel.completed
                  : intakeFormStepsLabel.upcoming}
            </span>
          </span>
        )
        return (
          <li
            key={label}
            data-state={state}
            className={cn(
              'flex min-w-0 flex-col items-center gap-1 text-center',
              state === 'current' ? 'flex-[2]' : 'flex-1',
            )}
          >
            {state === 'current' ? (
              <span aria-current="step" className="flex min-w-0 flex-col items-center gap-1">
                {marker}
                {text}
              </span>
            ) : index <= reached ? (
              <Button
                type="button"
                variant="ghost"
                onClick={() => onSelect(index)}
                className="h-auto min-w-0 flex-col gap-1 px-1 py-0.5 whitespace-normal"
              >
                {marker}
                {text}
              </Button>
            ) : (
              <span className="flex min-w-0 flex-col items-center gap-1">
                {marker}
                {text}
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function ReviewBlock({
  title,
  rows,
  onEdit,
  dense,
}: {
  title: string
  rows: { key: string; label: string; value?: string }[]
  onEdit: () => void
  dense: boolean
}) {
  return (
    <div className={cn('flex flex-col rounded-lg border', dense ? 'gap-1 p-3' : 'gap-2 p-4')}>
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-semibold">{title}</h4>
        <Button
          type="button"
          variant="link"
          size="sm"
          onClick={onEdit}
          aria-label={`${intakeFormStepsLabel.edit} ${title}`}
          className="h-auto p-0"
        >
          {intakeFormStepsLabel.edit}
        </Button>
      </div>
      <dl className="grid gap-x-4 gap-y-1 text-sm @md/intake-steps:grid-cols-[minmax(0,12rem)_1fr]">
        {rows.map((row) => (
          <div key={row.key} className="contents">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd
              className={cn(
                'mb-1 break-words whitespace-pre-line @md/intake-steps:mb-0',
                !row.value && 'text-muted-foreground italic',
              )}
            >
              {row.value ?? intakeFormStepsLabel.notGiven}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function StepNav({
  canGoBack,
  onBack,
  nextLabel,
  submitting,
}: {
  canGoBack: boolean
  onBack: () => void
  /** The submit button's words on the last step; null for "Next". */
  nextLabel: ReactNode
  submitting: boolean
}) {
  return (
    <div className="flex flex-col-reverse gap-2 @sm/intake-steps:flex-row @sm/intake-steps:justify-between">
      {canGoBack ? (
        <Button type="button" variant="outline" onClick={onBack} disabled={submitting}>
          <ChevronLeft data-icon="inline-start" aria-hidden="true" />
          {intakeFormStepsLabel.back}
        </Button>
      ) : (
        <span aria-hidden="true" />
      )}
      <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
        {nextLabel ?? (
          <>
            {intakeFormStepsLabel.next}
            <ChevronRight data-icon="inline-end" aria-hidden="true" />
          </>
        )}
      </Button>
    </div>
  )
}
