import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, Siren, TriangleAlert } from 'lucide-react'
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
import {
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
 * Vocabulary. Edit the words here to match the site's voice or language.
 */
export const appointmentRequestLabel = {
  title: 'Request an appointment',
  intro: 'This is a request, not a confirmed booking.',
  emergency: 'For emergencies call',
  name: 'Full name',
  phone: 'Phone',
  email: 'Email',
  emailHint: 'Optional',
  patientType: 'Have you visited us before?',
  reason: 'Reason for visit',
  reasonHint: 'A few words are enough; no medical detail is needed.',
  service: 'Service',
  practitioner: 'Doctor',
  location: 'Location',
  preferredDate: 'Preferred date',
  preferredTime: 'Preferred time',
  note: 'Anything else we should know?',
  noPreference: 'No preference',
  consent: 'I agree to be contacted about this request and have read the',
  privacyNotice: 'privacy notice',
  submit: 'Send request',
  sending: 'Sending…',
  sent: 'Request sent. The clinic will confirm by phone or email.',
  sendAnother: 'Send another request',
  failed: 'Something went wrong. Please call us instead.',
  required: 'Required',
  optional: 'Optional',
} as const

/** Validation messages. */
export const appointmentRequestError = {
  name: 'Enter your full name.',
  phone: 'Enter a phone number we can call.',
  email: 'Enter a valid email address, or leave it empty.',
  reason: 'Tell us briefly why you would like to come in.',
  preferredDate: 'Choose today or a later date.',
  consent: 'Please agree so that we can contact you.',
} as const

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const appointmentRequestVariants = cva('flex min-w-0 flex-col', {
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

export type AppointmentRequestVariant = NonNullable<
  VariantProps<typeof appointmentRequestVariants>['variant']
>

export type AppointmentRequestStatus = 'idle' | 'submitting' | 'sent' | 'error'

export interface AppointmentRequestProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof appointmentRequestVariants> {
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
}

/** The form's working values: the request with consent possibly unticked. */
export type AppointmentRequestDraft = Omit<AppointmentRequestRecord, 'consent'> & {
  consent: boolean
}
export type AppointmentRequestErrors = Partial<Record<keyof AppointmentRequestDraft, string>>
type Values = AppointmentRequestDraft
type Errors = AppointmentRequestErrors

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The empty draft with `initial` filled in. */
export function initialAppointmentRequestDraft(
  initial?: Partial<AppointmentRequestRecord>,
): Values {
  return {
    name: '',
    phone: '',
    email: '',
    patientType: 'new',
    reason: '',
    serviceId: '',
    practitionerId: '',
    locationId: '',
    preferredDate: '',
    preferredTime: undefined,
    note: '',
    consent: false,
    ...initial,
  }
}

/** `YYYY-MM-DD` of `now` in local time, for the date check. */
export function appointmentRequestDay(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export function validateAppointmentRequest(
  values: Values,
  options: { now?: Date; maxReasonLength?: number } = {},
): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = appointmentRequestError.name
  if ((values.phone.match(/\d/g) ?? []).length < 6) errors.phone = appointmentRequestError.phone
  if (values.email && !EMAIL.test(values.email.trim())) errors.email = appointmentRequestError.email
  if (!values.reason.trim()) errors.reason = appointmentRequestError.reason
  if (options.maxReasonLength && values.reason.length > options.maxReasonLength) {
    errors.reason = appointmentRequestError.reason
  }
  if (
    values.preferredDate &&
    options.now &&
    values.preferredDate < appointmentRequestDay(options.now)
  ) {
    errors.preferredDate = appointmentRequestError.preferredDate
  }
  if (!values.consent) errors.consent = appointmentRequestError.consent
  return errors
}

/** Fields that can fail validation, in the order focus visits them. */
export const appointmentRequestFieldOrder: (keyof Values)[] = [
  'name',
  'phone',
  'email',
  'reason',
  'preferredDate',
  'consent',
]

/** The submitted request of a valid draft: text trimmed, empty optional fields left out. */
export function appointmentRequestRecord(
  values: AppointmentRequestDraft,
): AppointmentRequestRecord {
  return {
    name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email?.trim() || undefined,
    patientType: values.patientType,
    reason: values.reason.trim(),
    serviceId: values.serviceId || undefined,
    practitionerId: values.practitionerId || undefined,
    locationId: values.locationId || undefined,
    preferredDate: values.preferredDate || undefined,
    preferredTime: values.preferredTime,
    note: values.note?.trim() || undefined,
    consent: true,
  }
}

/**
 * Appointment request form for a public site: contact, new or returning, reason, optional
 * service, doctor, location, date and time, and consent. Validates on submit, moves focus to
 * the first problem and reports sent or failed in words.
 */
export function AppointmentRequestForm({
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
  variant,
  dense,
  className,
  ...props
}: AppointmentRequestProps) {
  const look: AppointmentRequestVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<Values>(() => initialAppointmentRequestDraft(initial))
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<AppointmentRequestStatus>('idle')
  const refs = useRef<Partial<Record<keyof Values, HTMLElement | null>>>({})

  const fieldId = (key: keyof Values) => `${id}-${key}`
  const errorId = (key: keyof Values) => `${id}-${key}-error`
  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateAppointmentRequest(values, { now, maxReasonLength })
    setErrors(found)
    const first = appointmentRequestFieldOrder.find((key) => found[key])
    if (first) {
      refs.current[first]?.focus()
      return
    }
    const request = appointmentRequestRecord(values)
    setStatus('submitting')
    try {
      await onSubmit(request)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialAppointmentRequestDraft(initial))
    setErrors({})
    setStatus('idle')
  }

  const invalid = (key: keyof Values) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(appointmentRequestVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="appointment-request"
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
  const short = cn('grid gap-4', isDense && 'sm:grid-cols-2')

  return (
    <form
      data-slot="appointment-request"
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

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {appointmentRequestLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-4' : 'gap-6'}>
        <div className={short}>
          <Field data-invalid={Boolean(errors.name)}>
            <FieldLabel htmlFor={fieldId('name')}>{appointmentRequestLabel.name}</FieldLabel>
            <Input
              id={fieldId('name')}
              name="name"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => set('name', event.target.value)}
              ref={(el) => {
                refs.current.name = el
              }}
              {...invalid('name')}
            />
            <FieldError id={errorId('name')}>{errors.name}</FieldError>
          </Field>
          <Field data-invalid={Boolean(errors.phone)}>
            <FieldLabel htmlFor={fieldId('phone')}>{appointmentRequestLabel.phone}</FieldLabel>
            <Input
              id={fieldId('phone')}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(event) => set('phone', event.target.value)}
              ref={(el) => {
                refs.current.phone = el
              }}
              {...invalid('phone')}
            />
            <FieldError id={errorId('phone')}>{errors.phone}</FieldError>
          </Field>
          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel htmlFor={fieldId('email')}>
              {appointmentRequestLabel.email}
              <span className="text-muted-foreground font-normal">
                ({appointmentRequestLabel.optional})
              </span>
            </FieldLabel>
            <Input
              id={fieldId('email')}
              name="email"
              type="email"
              autoComplete="email"
              value={values.email ?? ''}
              onChange={(event) => set('email', event.target.value)}
              ref={(el) => {
                refs.current.email = el
              }}
              {...invalid('email')}
            />
            <FieldError id={errorId('email')}>{errors.email}</FieldError>
          </Field>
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

        {services.length + practitioners.length + locations.length > 0 ? (
          <div className={short}>
            {services.length > 0 ? (
              <AppointmentRequestChoiceField
                id={fieldId('serviceId')}
                label={appointmentRequestLabel.service}
                value={values.serviceId ?? ''}
                onChange={(value) => set('serviceId', value)}
                options={services.map((s) => ({ value: s.id, label: s.name }))}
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
            {locations.length > 0 ? (
              <AppointmentRequestChoiceField
                id={fieldId('locationId')}
                label={appointmentRequestLabel.location}
                value={values.locationId ?? ''}
                onChange={(value) => set('locationId', value)}
                options={locations.map((l) => ({ value: l.id, label: l.name }))}
              />
            ) : null}
          </div>
        ) : null}

        <div className={short}>
          <Field data-invalid={Boolean(errors.preferredDate)}>
            <FieldLabel htmlFor={fieldId('preferredDate')}>
              {appointmentRequestLabel.preferredDate}
              <span className="text-muted-foreground font-normal">
                ({appointmentRequestLabel.optional})
              </span>
            </FieldLabel>
            <Input
              id={fieldId('preferredDate')}
              name="preferredDate"
              type="date"
              min={now ? appointmentRequestDay(now) : undefined}
              value={values.preferredDate ?? ''}
              onChange={(event) => set('preferredDate', event.target.value)}
              ref={(el) => {
                refs.current.preferredDate = el
              }}
              {...invalid('preferredDate')}
            />
            <FieldError id={errorId('preferredDate')}>{errors.preferredDate}</FieldError>
          </Field>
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

        <Field>
          <FieldLabel htmlFor={fieldId('note')}>
            {appointmentRequestLabel.note}
            <span className="text-muted-foreground font-normal">
              ({appointmentRequestLabel.optional})
            </span>
          </FieldLabel>
          <Textarea
            id={fieldId('note')}
            name="note"
            rows={2}
            value={values.note ?? ''}
            onChange={(event) => set('note', event.target.value)}
          />
        </Field>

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
      </FieldGroup>

      <div>
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? appointmentRequestLabel.sending : submitLabel}
        </Button>
      </div>
    </form>
  )
}

export interface AppointmentRequestChoiceFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}

const NONE = '__none__'

/** An optional single choice with a "No preference" entry that clears it. */
export function AppointmentRequestChoiceField({
  id,
  label,
  value,
  onChange,
  options,
}: AppointmentRequestChoiceFieldProps) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>
        {label}
        <span className="text-muted-foreground font-normal">
          ({appointmentRequestLabel.optional})
        </span>
      </FieldLabel>
      <Select value={value || NONE} onValueChange={(next) => onChange(next === NONE ? '' : next)}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue placeholder={appointmentRequestLabel.noPreference} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={NONE}>{appointmentRequestLabel.noPreference}</SelectItem>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}
