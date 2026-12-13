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
import { Check, CheckCircle2, ChevronLeft, ChevronRight, Siren, TriangleAlert } from 'lucide-react'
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
  AppointmentRequestChoiceField,
  appointmentRequestDay,
  appointmentRequestFieldOrder,
  appointmentRequestLabel,
  appointmentRequestRecord,
  initialAppointmentRequestDraft,
  validateAppointmentRequest,
  type AppointmentRequestDraft,
  type AppointmentRequestErrors,
  type AppointmentRequestStatus,
} from '@/components/appointment-request'
import {
  formatDate,
  patientTypeLabel,
  preferredTimeLabel,
  preferredTimes,
  type AppointmentRequest as AppointmentRequestRecord,
  type Location,
  type PatientType,
  type Practitioner,
  type PreferredTime,
  type Service,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary of the wizard. The field words come from `appointmentRequestLabel`.
 */
export const appointmentRequestStepsLabel = {
  steps: 'Steps',
  step: 'Step',
  of: 'of',
  back: 'Back',
  next: 'Next',
  who: 'Who',
  when: 'When',
  why: 'Why',
  review: 'Review',
  whoHeading: 'Who is the appointment for?',
  whenHeading: 'When and where would suit you?',
  whenHint: 'Everything here is optional; the clinic will offer a time.',
  whyHeading: 'Why would you like to come in?',
  reviewHeading: 'Check and send',
  edit: 'Edit',
  completed: 'completed',
  current: 'current step',
  upcoming: 'not started',
  notGiven: 'Not given',
  noPreference: 'No preference',
} as const

/** The steps of the wizard, in order. */
export type AppointmentRequestStep = 'who' | 'when' | 'why' | 'review'

export const appointmentRequestSteps: AppointmentRequestStep[] = ['who', 'when', 'why', 'review']

/**
 * Looks of the wizard. A variant changes the frame only: steps, fields, words and behaviour are
 * the same in every one. To add a look, add a key here.
 */
export const appointmentRequestStepsVariants = cva(
  '@container/appointment-steps flex min-w-0 flex-col',
  {
    variants: {
      variant: {
        /** Framed card on the card surface, the house default. */
        default: 'bg-card text-card-foreground rounded-xl border p-4 shadow-sm sm:p-6',
        /** No frame, no surface: for a page section or a dialog. */
        plain: '',
        /** Border only, no surface fill or shadow. */
        outline: 'rounded-xl border p-4 sm:p-6',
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

export type AppointmentRequestStepsVariant = NonNullable<
  VariantProps<typeof appointmentRequestStepsVariants>['variant']
>

export interface AppointmentRequestStepsProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof appointmentRequestStepsVariants> {
  /** Receives the validated request. Return a promise to show the sending and sent states. */
  onSubmit: (request: AppointmentRequestRecord) => void | Promise<void>
  /** Offered in the Service select; omitted when empty. */
  services?: Service[]
  /** Offered in the Doctor select; omitted when empty. */
  practitioners?: Practitioner[]
  /** Offered in the Location select; omitted when empty. */
  locations?: Location[]
  title?: ReactNode
  submitLabel?: ReactNode
  /** Link target of "privacy notice" in the consent line. */
  privacyHref?: string
  /** Number shown in the "For emergencies call" line. */
  emergencyPhone?: string
  /** Pre-filled values (a chosen doctor from a profile page, for instance). */
  initial?: Partial<AppointmentRequestRecord>
  /** Reference date: preferred dates before it are refused. Defaults to no check. */
  now?: Date
  /** Longest reason accepted. */
  maxReasonLength?: number
  /** Called with the step shown after every move. */
  onStepChange?: (step: AppointmentRequestStep) => void
}

type Draft = AppointmentRequestDraft

/** The fields each step owns; review owns the consent. */
const stepFields: Record<AppointmentRequestStep, (keyof Draft)[]> = {
  who: ['name', 'phone', 'email', 'patientType'],
  when: ['locationId', 'practitionerId', 'preferredDate', 'preferredTime'],
  why: ['reason', 'serviceId', 'note'],
  review: ['consent'],
}

const headingOf: Record<AppointmentRequestStep, string> = {
  who: appointmentRequestStepsLabel.whoHeading,
  when: appointmentRequestStepsLabel.whenHeading,
  why: appointmentRequestStepsLabel.whyHeading,
  review: appointmentRequestStepsLabel.reviewHeading,
}

/** Only the errors of the fields a step owns. */
function errorsOf(found: AppointmentRequestErrors, step: AppointmentRequestStep) {
  return Object.fromEntries(
    Object.entries(found).filter(([key]) => stepFields[step].includes(key as keyof Draft)),
  ) as AppointmentRequestErrors
}

/**
 * Step-by-step design of the appointment request, mobile first: who, when, why, then a review
 * with the consent before sending. Each step is validated before moving on with focus on the
 * first problem. Same `AppointmentRequest`, rules and `onSubmit` as `AppointmentRequestForm`.
 */
export function AppointmentRequestSteps({
  onSubmit,
  services = [],
  practitioners = [],
  locations = [],
  title = appointmentRequestLabel.title,
  submitLabel = appointmentRequestLabel.submit,
  privacyHref,
  emergencyPhone,
  initial,
  now,
  maxReasonLength = 500,
  onStepChange,
  variant,
  dense,
  className,
  ...props
}: AppointmentRequestStepsProps) {
  const look: AppointmentRequestStepsVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const steps = appointmentRequestSteps
  const [values, setValues] = useState<Draft>(() => initialAppointmentRequestDraft(initial))
  const [errors, setErrors] = useState<AppointmentRequestErrors>({})
  const [status, setStatus] = useState<AppointmentRequestStatus>('idle')
  const [current, setCurrent] = useState(0)
  const [reached, setReached] = useState(0)
  const refs = useRef<Partial<Record<keyof Draft, HTMLElement | null>>>({})
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  /** After a move: the field to focus, or 'heading'. Nothing on first render. */
  const pendingFocus = useRef<keyof Draft | 'heading' | null>(null)

  const step = steps[current]
  const fieldId = (key: keyof Draft) => `${id}-${key}`
  const errorId = (key: keyof Draft) => `${id}-${key}-error`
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

  function moveTo(index: number, focus: keyof Draft | 'heading' = 'heading') {
    pendingFocus.current = focus
    setCurrent(index)
    setReached((max) => Math.max(max, index))
    onStepChange?.(steps[index])
  }

  /** Validates the step shown; marks and focuses the first problem. True when it passes. */
  function checkStep(): boolean {
    const found = errorsOf(validateAppointmentRequest(values, { now, maxReasonLength }), step)
    setErrors(found)
    const first = appointmentRequestFieldOrder.find((key) => found[key])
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
    const found = validateAppointmentRequest(values, { now, maxReasonLength })
    const first = appointmentRequestFieldOrder.find((key) => found[key])
    if (first) {
      const owner = steps.findIndex((s) => stepFields[s].includes(first))
      setErrors(errorsOf(found, steps[owner]))
      if (owner === current) refs.current[first]?.focus()
      else moveTo(owner, first)
      return
    }
    setStatus('submitting')
    try {
      await onSubmit(appointmentRequestRecord(values))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialAppointmentRequestDraft(initial))
    setErrors({})
    setCurrent(0)
    setReached(0)
    setStatus('idle')
  }

  const invalid = (key: keyof Draft) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(
    appointmentRequestStepsVariants({ variant: look, dense: isDense }),
    className,
  )

  if (status === 'sent') {
    return (
      <section
        data-slot="appointment-request-steps"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{appointmentRequestLabel.sent}</span>
        </p>
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {appointmentRequestLabel.sendAnother}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const short = cn('grid gap-4', isDense && '@md/appointment-steps:grid-cols-2')
  const optional = (
    <span className="text-muted-foreground font-normal">({appointmentRequestLabel.optional})</span>
  )

  const textInput = (
    key: 'name' | 'phone' | 'email' | 'preferredDate',
    label: string,
    options: { required?: boolean; type?: string; autoComplete?: string; min?: string } = {},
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
        autoComplete={options.autoComplete}
        required={options.required}
        min={options.min}
        value={values[key] ?? ''}
        onChange={(event) => set(key, event.target.value)}
        ref={(el) => {
          refs.current[key] = el
        }}
        {...invalid(key)}
      />
      <FieldError id={errorId(key)}>{errors[key]}</FieldError>
    </Field>
  )

  const nameOf = (list: { id: string; name: string }[], value?: string) =>
    value ? list.find((item) => item.id === value)?.name : undefined

  const reviewRows: Record<Exclude<AppointmentRequestStep, 'review'>, ReviewRow[]> = {
    who: [
      { key: 'name', label: appointmentRequestLabel.name, value: values.name.trim() },
      { key: 'phone', label: appointmentRequestLabel.phone, value: values.phone.trim() },
      { key: 'email', label: appointmentRequestLabel.email, value: values.email?.trim() },
      {
        key: 'patientType',
        label: appointmentRequestLabel.patientType,
        value: patientTypeLabel[values.patientType],
      },
    ],
    when: [
      ...(locations.length > 0
        ? [
            {
              key: 'locationId',
              label: appointmentRequestLabel.location,
              value: nameOf(locations, values.locationId),
              empty: appointmentRequestStepsLabel.noPreference,
            },
          ]
        : []),
      ...(practitioners.length > 0
        ? [
            {
              key: 'practitionerId',
              label: appointmentRequestLabel.practitioner,
              value: nameOf(practitioners, values.practitionerId),
              empty: appointmentRequestStepsLabel.noPreference,
            },
          ]
        : []),
      {
        key: 'preferredDate',
        label: appointmentRequestLabel.preferredDate,
        value: values.preferredDate ? formatDate(values.preferredDate) : undefined,
        empty: appointmentRequestStepsLabel.noPreference,
      },
      {
        key: 'preferredTime',
        label: appointmentRequestLabel.preferredTime,
        value: values.preferredTime ? preferredTimeLabel[values.preferredTime] : undefined,
        empty: appointmentRequestStepsLabel.noPreference,
      },
    ],
    why: [
      { key: 'reason', label: appointmentRequestLabel.reason, value: values.reason.trim() },
      ...(services.length > 0
        ? [
            {
              key: 'serviceId',
              label: appointmentRequestLabel.service,
              value: nameOf(services, values.serviceId),
              empty: appointmentRequestStepsLabel.noPreference,
            },
          ]
        : []),
      { key: 'note', label: appointmentRequestLabel.note, value: values.note?.trim() },
    ],
  }

  const body: Record<AppointmentRequestStep, ReactNode> = {
    who: (
      <>
        <div className={short}>
          {textInput('name', appointmentRequestLabel.name, {
            required: true,
            autoComplete: 'name',
          })}
          {textInput('phone', appointmentRequestLabel.phone, {
            required: true,
            type: 'tel',
            autoComplete: 'tel',
          })}
          {textInput('email', appointmentRequestLabel.email, {
            type: 'email',
            autoComplete: 'email',
          })}
        </div>
        <FieldSet>
          <FieldLegend variant="label">{appointmentRequestLabel.patientType}</FieldLegend>
          <RadioGroup
            name="patientType"
            value={values.patientType}
            onValueChange={(value) => set('patientType', value as PatientType)}
            className="flex flex-wrap gap-4"
          >
            {(Object.keys(patientTypeLabel) as PatientType[]).map((type) => (
              <Field key={type} orientation="horizontal" className="w-auto items-center">
                <RadioGroupItem id={`${fieldId('patientType')}-${type}`} value={type} />
                <FieldLabel htmlFor={`${fieldId('patientType')}-${type}`} className="font-normal">
                  {patientTypeLabel[type]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>
      </>
    ),
    when: (
      <>
        <FieldDescription>{appointmentRequestStepsLabel.whenHint}</FieldDescription>
        <div className={short}>
          {locations.length > 0 ? (
            <AppointmentRequestChoiceField
              id={fieldId('locationId')}
              label={appointmentRequestLabel.location}
              value={values.locationId ?? ''}
              onChange={(value) => set('locationId', value)}
              options={locations.map((l) => ({ value: l.id, label: l.name }))}
            />
          ) : null}
          {practitioners.length > 0 ? (
            <AppointmentRequestChoiceField
              id={fieldId('practitionerId')}
              label={appointmentRequestLabel.practitioner}
              value={values.practitionerId ?? ''}
              onChange={(value) => set('practitionerId', value)}
              options={practitioners.map((p) => ({ value: p.id, label: p.name }))}
            />
          ) : null}
          {textInput('preferredDate', appointmentRequestLabel.preferredDate, {
            type: 'date',
            min: now ? appointmentRequestDay(now) : undefined,
          })}
          <AppointmentRequestChoiceField
            id={fieldId('preferredTime')}
            label={appointmentRequestLabel.preferredTime}
            value={values.preferredTime ?? ''}
            onChange={(value) =>
              set('preferredTime', (value || undefined) as PreferredTime | undefined)
            }
            options={preferredTimes.map((time) => ({
              value: time,
              label: preferredTimeLabel[time],
            }))}
          />
        </div>
      </>
    ),
    why: (
      <>
        <Field data-invalid={Boolean(errors.reason)}>
          <FieldLabel htmlFor={fieldId('reason')}>{appointmentRequestLabel.reason}</FieldLabel>
          <Textarea
            id={fieldId('reason')}
            name="reason"
            required
            rows={3}
            maxLength={maxReasonLength}
            value={values.reason}
            onChange={(event) => set('reason', event.target.value)}
            ref={(el) => {
              refs.current.reason = el
            }}
            {...invalid('reason')}
          />
          <FieldDescription className="flex justify-between gap-3">
            <span>{appointmentRequestLabel.reasonHint}</span>
            <span className="tabular-nums">
              {values.reason.length}/{maxReasonLength}
            </span>
          </FieldDescription>
          <FieldError id={errorId('reason')}>{errors.reason}</FieldError>
        </Field>
        {services.length > 0 ? (
          <AppointmentRequestChoiceField
            id={fieldId('serviceId')}
            label={appointmentRequestLabel.service}
            value={values.serviceId ?? ''}
            onChange={(value) => set('serviceId', value)}
            options={services.map((s) => ({ value: s.id, label: s.name }))}
          />
        ) : null}
        <Field>
          <FieldLabel htmlFor={fieldId('note')}>
            {appointmentRequestLabel.note}
            {optional}
          </FieldLabel>
          <Textarea
            id={fieldId('note')}
            name="note"
            rows={2}
            value={values.note ?? ''}
            onChange={(event) => set('note', event.target.value)}
          />
        </Field>
      </>
    ),
    review: (
      <>
        {(['who', 'when', 'why'] as const).map((section, index) => (
          <ReviewBlock
            key={section}
            title={appointmentRequestStepsLabel[section]}
            onEdit={() => goTo(index)}
            dense={isDense}
            rows={reviewRows[section]}
          />
        ))}
        <Field data-invalid={Boolean(errors.consent)}>
          <Field orientation="horizontal" className="items-start">
            <Checkbox
              id={fieldId('consent')}
              name="consent"
              required
              checked={values.consent}
              onCheckedChange={(checked) => set('consent', checked === true)}
              ref={(el) => {
                refs.current.consent = el
              }}
              className="mt-0.5"
              {...invalid('consent')}
            />
            <FieldLabel htmlFor={fieldId('consent')} className="font-normal">
              <span>
                {appointmentRequestLabel.consent}{' '}
                {privacyHref ? (
                  <a href={privacyHref} className="text-primary underline underline-offset-4">
                    {appointmentRequestLabel.privacyNotice}
                  </a>
                ) : (
                  appointmentRequestLabel.privacyNotice
                )}
                .
              </span>
            </FieldLabel>
          </Field>
          <FieldError id={errorId('consent')}>{errors.consent}</FieldError>
        </Field>
      </>
    ),
  }

  const isLast = step === 'review'

  return (
    <form
      data-slot="appointment-request-steps"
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
        <p className="text-muted-foreground text-sm">
          {appointmentRequestLabel.intro}
          {emergencyPhone ? (
            <>
              {' '}
              <Siren
                aria-hidden="true"
                className="text-medkit-critical inline size-4 align-text-bottom"
              />{' '}
              {appointmentRequestLabel.emergency}{' '}
              <a
                href={`tel:${emergencyPhone.replace(/\s+/g, '')}`}
                className="text-foreground font-medium underline-offset-4 hover:underline"
              >
                {emergencyPhone}
              </a>
              .
            </>
          ) : null}
        </p>
      </div>

      <StepIndicator
        labels={steps.map((s) => appointmentRequestStepsLabel[s])}
        current={current}
        reached={reached}
        onSelect={goTo}
      />

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {appointmentRequestLabel.failed}
        </p>
      ) : null}

      <section aria-labelledby={`${id}-step`} className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {appointmentRequestStepsLabel.step} {current + 1} {appointmentRequestStepsLabel.of}{' '}
            {steps.length}
          </p>
          <h3
            id={`${id}-step`}
            ref={headingRef}
            tabIndex={-1}
            className={cn('font-semibold outline-none', isDense ? 'text-base' : 'text-lg')}
          >
            {headingOf[step]}
          </h3>
        </div>
        <FieldGroup className={isDense ? 'gap-3' : 'gap-4'}>{body[step]}</FieldGroup>
      </section>

      <StepNav
        canGoBack={current > 0}
        onBack={() => goTo(current - 1)}
        nextLabel={isLast ? (submitting ? appointmentRequestLabel.sending : submitLabel) : null}
        submitting={submitting}
      />
    </form>
  )
}

/*
 * Wizard shell: the step indicator, the review block and Back / Next. Kept in this file so the
 * item installs on its own.
 */

interface ReviewRow {
  key: string
  label: string
  value?: string
  /** Words for an empty value; defaults to "Not given". */
  empty?: string
}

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
      aria-label={appointmentRequestStepsLabel.steps}
      className="grid min-w-0 auto-cols-fr grid-flow-col gap-1"
      data-slot="appointment-request-steps-indicator"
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
        const content = (
          <>
            <span
              aria-hidden="true"
              className={cn(
                'h-1 w-full rounded-full',
                state === 'current' || state === 'complete' ? 'bg-primary' : 'bg-muted',
              )}
            />
            <span
              className={cn(
                'flex items-center gap-1 text-xs leading-tight',
                state === 'current' ? 'text-foreground font-semibold' : 'text-muted-foreground',
              )}
            >
              {state === 'complete' ? (
                <Check aria-hidden="true" className="text-primary size-3.5 shrink-0" />
              ) : null}
              <span>
                {label}
                <span className="sr-only">
                  {', '}
                  {state === 'current'
                    ? appointmentRequestStepsLabel.current
                    : state === 'complete'
                      ? appointmentRequestStepsLabel.completed
                      : appointmentRequestStepsLabel.upcoming}
                </span>
              </span>
            </span>
          </>
        )
        return (
          <li key={label} data-state={state} className="flex min-w-0">
            {state === 'current' ? (
              <span aria-current="step" className="flex w-full flex-col items-start gap-1.5">
                {content}
              </span>
            ) : index <= reached ? (
              <Button
                type="button"
                variant="ghost"
                onClick={() => onSelect(index)}
                className="h-auto w-full min-w-0 flex-col items-start gap-1.5 rounded-sm p-0 whitespace-normal hover:bg-transparent"
              >
                {content}
              </Button>
            ) : (
              <span className="flex w-full flex-col items-start gap-1.5">{content}</span>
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
  rows: ReviewRow[]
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
          aria-label={`${appointmentRequestStepsLabel.edit} ${title}`}
          className="h-auto p-0"
        >
          {appointmentRequestStepsLabel.edit}
        </Button>
      </div>
      <dl className="grid gap-x-4 gap-y-1 text-sm @md/appointment-steps:grid-cols-[minmax(0,10rem)_1fr]">
        {rows.map((row) => (
          <div key={row.key} className="contents">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd
              className={cn(
                'mb-1 break-words whitespace-pre-line @md/appointment-steps:mb-0',
                !row.value && 'text-muted-foreground italic',
              )}
            >
              {row.value || (row.empty ?? appointmentRequestStepsLabel.notGiven)}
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
    <div className="grid grid-cols-2 gap-2 @md/appointment-steps:flex @md/appointment-steps:justify-between">
      {canGoBack ? (
        <Button type="button" variant="outline" size="lg" onClick={onBack} disabled={submitting}>
          <ChevronLeft data-icon="inline-start" aria-hidden="true" />
          {appointmentRequestStepsLabel.back}
        </Button>
      ) : null}
      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        aria-busy={submitting || undefined}
        className={cn('@md/appointment-steps:ml-auto', !canGoBack && 'col-span-2')}
      >
        {nextLabel ?? (
          <>
            {appointmentRequestStepsLabel.next}
            <ChevronRight data-icon="inline-end" aria-hidden="true" />
          </>
        )}
      </Button>
    </div>
  )
}
