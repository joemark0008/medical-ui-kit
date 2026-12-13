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
import {
  addressOf,
  initialPatientRegistrationFormDraft,
  patientRegistrationFormDay,
  patientRegistrationFormFieldOrder,
  patientRegistrationFormLabel,
  patientRegistrationFormRecord,
  patientRegistrationSections,
  registrationSexLabel,
  validatePatientRegistrationForm,
  type PatientRegistrationFormDraft,
  type PatientRegistrationFormErrors,
  type PatientRegistrationFormField,
  type PatientRegistrationFormStatus,
  type PatientRegistrationSection,
} from '@/components/patient-registration-form'
import {
  contactMethodLabel,
  contactMethods,
  formatAddress,
  type ContactMethod,
  type PatientRegistration,
  type PatientSex,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary of the wizard. The field words come from `patientRegistrationFormLabel`.
 */
export const patientRegistrationFormStepsLabel = {
  steps: 'Steps',
  step: 'Step',
  of: 'of',
  back: 'Back',
  next: 'Next',
  review: 'Review',
  reviewIntro: 'Check the record with the patient, then save it. Use Edit to change a step.',
  edit: 'Edit',
  completed: 'completed',
  current: 'current step',
  upcoming: 'not started',
  notGiven: 'Not given',
  yes: 'Yes',
  no: 'No',
} as const

/** A step of the wizard: one section of the registration form, then the review. */
export type PatientRegistrationFormStep = PatientRegistrationSection | 'review'

/**
 * Looks of the wizard. A variant changes the frame only: steps, fields, words and behaviour are
 * the same in every one. To add a look, add a key here.
 */
export const patientRegistrationFormStepsVariants = cva(
  '@container/registration-steps flex min-w-0 flex-col',
  {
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
  },
)

export type PatientRegistrationFormStepsVariant = NonNullable<
  VariantProps<typeof patientRegistrationFormStepsVariants>['variant']
>

export interface PatientRegistrationFormStepsProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof patientRegistrationFormStepsVariants> {
  /** Receives the validated record. Return a promise to show the saving and saved states. */
  onSubmit: (values: PatientRegistration) => void | Promise<void>
  /** Pre-filled values. */
  initial?: Partial<PatientRegistration>
  title?: ReactNode
  submitLabel?: ReactNode
  /** Link target of "privacy notice" in the consents. */
  privacyHref?: string
  /** Sections asked, one per step, in this order. Defaults to all of them. */
  sections?: PatientRegistrationSection[]
  /** Show an optional "Record number" field for registrars who assign it by hand. */
  mrnField?: boolean
  /** Reference date: a date of birth after it is refused. Defaults to no check. */
  now?: Date
  /** Called with the step shown after every move. */
  onStepChange?: (step: PatientRegistrationFormStep) => void
}

type Draft = PatientRegistrationFormDraft
type TextKey = {
  [K in keyof Draft]: Draft[K] extends string ? (string extends Draft[K] ? K : never) : never
}[keyof Draft]

/** The fields each step owns, for the review and for finding the step of an error. */
const stepFields: Record<PatientRegistrationSection, PatientRegistrationFormField[]> = {
  identity: ['familyName', 'givenName', 'middleName', 'dateOfBirth', 'sex', 'mrn', 'nationalId'],
  contact: ['phone', 'email', 'preferredContact'],
  address: ['line1', 'line2', 'city', 'region', 'postalCode', 'country'],
  emergency: ['emergencyContactName', 'emergencyContactRelationship', 'emergencyContactPhone'],
  insurance: ['payer', 'memberId', 'groupNumber', 'policyHolderName'],
  care: ['primaryClinician', 'preferredLanguage', 'interpreterNeeded'],
  consents: ['privacyAcknowledged', 'reminderConsent'],
}

const L = patientRegistrationFormLabel
const fieldLabel: Record<PatientRegistrationFormField, string> = {
  familyName: L.familyName,
  givenName: L.givenName,
  middleName: L.middleName,
  dateOfBirth: L.dateOfBirth,
  sex: L.sex,
  mrn: L.mrn,
  nationalId: L.nationalId,
  phone: L.phone,
  email: L.email,
  preferredContact: L.preferredContact,
  line1: L.line1,
  line2: L.line2,
  city: L.city,
  region: L.region,
  postalCode: L.postalCode,
  country: L.country,
  emergencyContactName: L.emergencyContactName,
  emergencyContactRelationship: L.emergencyContactRelationship,
  emergencyContactPhone: L.emergencyContactPhone,
  payer: L.payer,
  memberId: L.memberId,
  groupNumber: L.groupNumber,
  policyHolderName: L.policyHolderName,
  primaryClinician: L.primaryClinician,
  preferredLanguage: L.preferredLanguage,
  interpreterNeeded: L.interpreterNeeded,
  privacyAcknowledged: `${L.privacyAcknowledged} ${L.privacyNotice}`,
  reminderConsent: L.reminderConsent,
}

function stepTitle(step: PatientRegistrationFormStep): string {
  return step === 'review' ? patientRegistrationFormStepsLabel.review : L[step]
}

/** The words shown for a value on the review step. */
function reviewValue(key: PatientRegistrationFormField, values: Draft): string | undefined {
  const value = values[key]
  if (typeof value === 'boolean') {
    return value ? patientRegistrationFormStepsLabel.yes : patientRegistrationFormStepsLabel.no
  }
  if (key === 'sex') return value ? registrationSexLabel[value as PatientSex] : undefined
  if (key === 'preferredContact')
    return value ? contactMethodLabel[value as ContactMethod] : undefined
  return value.trim() || undefined
}

/** The review rows of a section: the address reads as one formatted block. */
function reviewRows(section: PatientRegistrationSection, values: Draft, mrnField: boolean) {
  if (section === 'address') {
    const address = addressOf(values)
    return [
      {
        key: 'address',
        label: L.address,
        value: address ? formatAddress(address, 'lines') : undefined,
      },
    ]
  }
  return stepFields[section]
    .filter((key) => key !== 'mrn' || mrnField)
    .map((key) => ({ key, label: fieldLabel[key], value: reviewValue(key, values) }))
}

/**
 * Step-by-step design of the patient registration form: one section per step under a step
 * indicator, Back and Next, each step validated before moving on with focus on the first
 * problem, and a review of the whole record before it is saved. Same `PatientRegistration`,
 * rules and `onSubmit` as `PatientRegistrationForm`.
 */
export function PatientRegistrationFormSteps({
  onSubmit,
  initial,
  title = L.title,
  submitLabel = L.submit,
  privacyHref,
  sections = patientRegistrationSections,
  mrnField = false,
  now,
  onStepChange,
  variant,
  dense,
  className,
  ...props
}: PatientRegistrationFormStepsProps) {
  const look: PatientRegistrationFormStepsVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const steps: PatientRegistrationFormStep[] = [...sections, 'review']
  const [values, setValues] = useState<Draft>(() => initialPatientRegistrationFormDraft(initial))
  const [errors, setErrors] = useState<PatientRegistrationFormErrors>({})
  const [status, setStatus] = useState<PatientRegistrationFormStatus>('idle')
  const [current, setCurrent] = useState(0)
  const [reached, setReached] = useState(0)
  const refs = useRef<Partial<Record<PatientRegistrationFormField, HTMLElement | null>>>({})
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  /** After a move: the field to focus, or 'heading'. Nothing on first render. */
  const pendingFocus = useRef<PatientRegistrationFormField | 'heading' | null>(null)

  const step = steps[Math.min(current, steps.length - 1)]
  const fieldId = (key: PatientRegistrationFormField) => `${id}-${key}`
  const errorId = (key: PatientRegistrationFormField) => `${id}-${key}-error`
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setValues((draft) => ({ ...draft, [key]: value }))
    if (errors[key]) setErrors((found) => ({ ...found, [key]: undefined }))
  }

  useEffect(() => {
    const target = pendingFocus.current
    pendingFocus.current = null
    if (target === 'heading') headingRef.current?.focus()
    else if (target) refs.current[target]?.focus()
  }, [current, status])

  function moveTo(index: number, focus: PatientRegistrationFormField | 'heading' = 'heading') {
    pendingFocus.current = focus
    setCurrent(index)
    setReached((max) => Math.max(max, index))
    onStepChange?.(steps[index])
  }

  /** Validates the step shown; marks and focuses the first problem. True when it passes. */
  function checkStep(): boolean {
    if (step === 'review') return true
    const found = validatePatientRegistrationForm(values, { now, sections: [step] })
    setErrors(found)
    const first = patientRegistrationFormFieldOrder.find((key) => found[key])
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
    const found = validatePatientRegistrationForm(values, { now, sections })
    const first = patientRegistrationFormFieldOrder.find((key) => found[key])
    if (first) {
      setErrors(found)
      const owner = sections.findIndex((section) => stepFields[section].includes(first))
      moveTo(Math.max(owner, 0), first)
      return
    }
    setStatus('submitting')
    try {
      await onSubmit(patientRegistrationFormRecord(values, { mrnField, sections }))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialPatientRegistrationFormDraft(initial))
    setErrors({})
    setCurrent(0)
    setReached(0)
    setStatus('idle')
  }

  const invalid = (key: PatientRegistrationFormField) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(
    patientRegistrationFormStepsVariants({ variant: look, dense: isDense }),
    className,
  )

  if (status === 'sent') {
    return (
      <section
        data-slot="patient-registration-form-steps"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{L.sent}</span>
        </p>
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {L.registerAnother}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const short = cn('grid gap-4', isDense && '@md/registration-steps:grid-cols-2')
  const optional = <span className="text-muted-foreground font-normal">({L.optional})</span>

  const textField = (
    key: TextKey,
    options: {
      required?: boolean
      type?: string
      autoComplete?: string
      hint?: string
      max?: string
    } = {},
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
      {options.hint ? <FieldDescription>{options.hint}</FieldDescription> : null}
      <FieldError id={errorId(key)}>{errors[key]}</FieldError>
    </Field>
  )

  const tick = (
    key: 'interpreterNeeded' | 'privacyAcknowledged' | 'reminderConsent',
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

  const body: Record<PatientRegistrationFormStep, ReactNode> = {
    identity: (
      <>
        <div className={short}>
          {textField('familyName', { required: true, autoComplete: 'family-name' })}
          {textField('givenName', { required: true, autoComplete: 'given-name' })}
          {textField('middleName', { autoComplete: 'additional-name' })}
          {textField('dateOfBirth', {
            required: true,
            type: 'date',
            autoComplete: 'bday',
            max: now ? patientRegistrationFormDay(now) : undefined,
          })}
        </div>
        <FieldSet data-invalid={Boolean(errors.sex)}>
          <FieldLegend variant="label">{L.sex}</FieldLegend>
          <RadioGroup
            name="sex"
            required
            value={values.sex}
            onValueChange={(value) => set('sex', value as PatientSex)}
            className="flex flex-wrap gap-4"
            aria-invalid={errors.sex ? true : undefined}
            aria-describedby={errors.sex ? errorId('sex') : undefined}
          >
            {(Object.keys(registrationSexLabel) as PatientSex[]).map((sex, index) => (
              <Field key={sex} orientation="horizontal" className="w-auto items-center">
                <RadioGroupItem
                  id={`${fieldId('sex')}-${sex}`}
                  value={sex}
                  ref={
                    index === 0
                      ? (el) => {
                          refs.current.sex = el
                        }
                      : undefined
                  }
                />
                <FieldLabel htmlFor={`${fieldId('sex')}-${sex}`} className="font-normal">
                  {registrationSexLabel[sex]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
          <FieldError id={errorId('sex')}>{errors.sex}</FieldError>
        </FieldSet>
        <div className={short}>
          {mrnField ? textField('mrn', { hint: L.mrnHint }) : null}
          {textField('nationalId')}
        </div>
      </>
    ),
    contact: (
      <>
        <div className={short}>
          {textField('phone', { required: true, type: 'tel', autoComplete: 'tel' })}
          {textField('email', { type: 'email', autoComplete: 'email' })}
        </div>
        <FieldSet>
          <FieldLegend variant="label">
            {L.preferredContact} {optional}
          </FieldLegend>
          <RadioGroup
            name="preferredContact"
            value={values.preferredContact}
            onValueChange={(value) => set('preferredContact', value as ContactMethod)}
            className="flex flex-wrap gap-4"
          >
            {contactMethods.map((method) => (
              <Field key={method} orientation="horizontal" className="w-auto items-center">
                <RadioGroupItem id={`${fieldId('preferredContact')}-${method}`} value={method} />
                <FieldLabel
                  htmlFor={`${fieldId('preferredContact')}-${method}`}
                  className="font-normal"
                >
                  {contactMethodLabel[method]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>
      </>
    ),
    address: (
      <>
        {textField('line1', { autoComplete: 'address-line1' })}
        {textField('line2', { autoComplete: 'address-line2' })}
        <div className={short}>
          {textField('city', { autoComplete: 'address-level2' })}
          {textField('region', { autoComplete: 'address-level1' })}
          {textField('postalCode', { autoComplete: 'postal-code' })}
          {textField('country', { autoComplete: 'country-name' })}
        </div>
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
        <FieldDescription>{L.insuranceHint}</FieldDescription>
        <div className={short}>
          {textField('payer')}
          {textField('memberId')}
          {textField('groupNumber')}
          {textField('policyHolderName', { hint: L.policyHolderHint })}
        </div>
      </>
    ),
    care: (
      <>
        <div className={short}>
          {textField('primaryClinician')}
          {textField('preferredLanguage', { autoComplete: 'language' })}
        </div>
        {tick('interpreterNeeded', L.interpreterNeeded)}
      </>
    ),
    consents: (
      <>
        {tick(
          'privacyAcknowledged',
          <span>
            {L.privacyAcknowledged}{' '}
            {privacyHref ? (
              <a href={privacyHref} className="text-primary underline underline-offset-4">
                {L.privacyNotice}
              </a>
            ) : (
              L.privacyNotice
            )}
            .
          </span>,
          true,
        )}
        {tick('reminderConsent', L.reminderConsent)}
      </>
    ),
    review: (
      <>
        <p className="text-muted-foreground text-sm">
          {patientRegistrationFormStepsLabel.reviewIntro}
        </p>
        {sections.map((section, index) => (
          <ReviewBlock
            key={section}
            title={L[section]}
            onEdit={() => goTo(index)}
            dense={isDense}
            rows={reviewRows(section, values, mrnField)}
          />
        ))}
      </>
    ),
  }

  const isLast = step === 'review'

  return (
    <form
      data-slot="patient-registration-form-steps"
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
        <p className="text-muted-foreground text-sm">{L.intro}</p>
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
          {L.failed}
        </p>
      ) : null}

      <section aria-labelledby={`${id}-step`} className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {patientRegistrationFormStepsLabel.step} {current + 1}{' '}
            {patientRegistrationFormStepsLabel.of} {steps.length}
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
        nextLabel={isLast ? (submitting ? L.sending : submitLabel) : null}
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
      aria-label={patientRegistrationFormStepsLabel.steps}
      className="flex min-w-0 items-start gap-1"
      data-slot="patient-registration-form-steps-indicator"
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
                : 'text-muted-foreground sr-only @2xl/registration-steps:not-sr-only',
            )}
          >
            {label}
            <span className="sr-only">
              {', '}
              {state === 'current'
                ? patientRegistrationFormStepsLabel.current
                : state === 'complete'
                  ? patientRegistrationFormStepsLabel.completed
                  : patientRegistrationFormStepsLabel.upcoming}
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
          aria-label={`${patientRegistrationFormStepsLabel.edit} ${title}`}
          className="h-auto p-0"
        >
          {patientRegistrationFormStepsLabel.edit}
        </Button>
      </div>
      <dl className="grid gap-x-4 gap-y-1 text-sm @md/registration-steps:grid-cols-[minmax(0,12rem)_1fr]">
        {rows.map((row) => (
          <div key={row.key} className="contents">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd
              className={cn(
                'mb-1 break-words whitespace-pre-line @md/registration-steps:mb-0',
                !row.value && 'text-muted-foreground italic',
              )}
            >
              {row.value ?? patientRegistrationFormStepsLabel.notGiven}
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
    <div className="flex flex-col-reverse gap-2 @sm/registration-steps:flex-row @sm/registration-steps:justify-between">
      {canGoBack ? (
        <Button type="button" variant="outline" onClick={onBack} disabled={submitting}>
          <ChevronLeft data-icon="inline-start" aria-hidden="true" />
          {patientRegistrationFormStepsLabel.back}
        </Button>
      ) : (
        <span aria-hidden="true" />
      )}
      <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
        {nextLabel ?? (
          <>
            {patientRegistrationFormStepsLabel.next}
            <ChevronRight data-icon="inline-end" aria-hidden="true" />
          </>
        )}
      </Button>
    </div>
  )
}
