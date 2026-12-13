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
import { Textarea } from '@/components/ui/textarea'
import type { IntakeFormValues, PatientSex } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const intakeFormLabel = {
  title: 'New patient intake',
  intro: 'Tell us about yourself before your first visit. Everything you enter is kept private.',
  about: 'About you',
  name: 'Full name',
  dateOfBirth: 'Date of birth',
  sex: 'Sex',
  preferredLanguage: 'Preferred language',
  interpreterNeeded: 'I would like an interpreter',
  contact: 'Contact',
  phone: 'Phone',
  email: 'Email',
  address: 'Address',
  emergency: 'Emergency contact',
  emergencyContactName: 'Contact name',
  emergencyContactRelationship: 'Relationship',
  emergencyContactPhone: 'Contact phone',
  insurance: 'Insurance',
  insuranceHint: 'Leave empty if you are paying yourself.',
  payer: 'Insurer or plan',
  memberId: 'Member number',
  visit: 'Your visit',
  reasonForVisit: 'Reason for visit',
  reasonHint: 'A few words are enough.',
  allergies: 'Allergies',
  allergiesHint: 'Medicines, foods or other things you react to.',
  noKnownAllergies: 'No known allergies',
  medications: 'Current medicines',
  medicationsHint: 'Include vitamins and supplements.',
  conditions: 'Ongoing conditions',
  agreements: 'Agreements',
  consentToTreat: 'I consent to be examined and treated by the clinic.',
  privacyAcknowledged: 'I have read the',
  privacyNotice: 'privacy notice',
  submit: 'Submit intake form',
  sending: 'Sending…',
  sent: 'Thank you. Your intake form was received.',
  sendAnother: 'Fill in another',
  failed: 'Something went wrong. Please try again or tell the front desk.',
  optional: 'Optional',
} as const

/** Sex choices offered on the form, in order. Edit the words to match the setting. */
export const intakeSexLabel: Record<PatientSex, string> = {
  female: 'Female',
  male: 'Male',
  other: 'Other',
  unknown: 'Prefer not to say',
}

/** Validation messages. */
export const intakeFormError = {
  name: 'Enter your full name.',
  dateOfBirth: 'Enter your date of birth.',
  dateOfBirthFuture: 'The date of birth cannot be in the future.',
  phone: 'Enter a phone number we can call.',
  email: 'Enter a valid email address, or leave it empty.',
  emergencyContactName: 'Enter the name of someone we can call in an emergency.',
  emergencyContactPhone: 'Enter a phone number for your emergency contact.',
  reasonForVisit: 'Tell us briefly why you are coming in.',
  consentToTreat: 'Please consent so that the clinic can treat you.',
  privacyAcknowledged: 'Please confirm that you have read the privacy notice.',
} as const

/** The sections of the form, in order. */
export type IntakeFormSection =
  'about' | 'contact' | 'emergency' | 'insurance' | 'visit' | 'agreements'

export const intakeFormSections: IntakeFormSection[] = [
  'about',
  'contact',
  'emergency',
  'insurance',
  'visit',
  'agreements',
]

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const intakeFormVariants = cva('flex min-w-0 flex-col', {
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

export type IntakeFormVariant = NonNullable<VariantProps<typeof intakeFormVariants>['variant']>

export type IntakeFormStatus = 'idle' | 'submitting' | 'sent' | 'error'

export interface IntakeFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof intakeFormVariants> {
  /** Receives the validated values. Return a promise to show the sending and sent states. */
  onSubmit: (values: IntakeFormValues) => void | Promise<void>
  /** Pre-filled values. */
  initial?: Partial<IntakeFormValues>
  title?: ReactNode
  submitLabel?: ReactNode
  /** Link target of "privacy notice" in the agreements. */
  privacyHref?: string
  /** Sections shown, in this order. Defaults to all of them. */
  sections?: IntakeFormSection[]
  /** Reference date: a date of birth after it is refused. Defaults to no check. */
  now?: Date
}

/** The form's working values: every field present, text as strings, sex possibly unset. */
export type IntakeFormDraft = {
  [K in keyof IntakeFormValues]-?: IntakeFormValues[K] extends boolean | undefined
    ? boolean
    : IntakeFormValues[K] extends PatientSex | undefined
      ? PatientSex | ''
      : string
}
type Values = IntakeFormDraft
export type IntakeFormErrors = Partial<Record<keyof IntakeFormValues, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The empty draft with `initial` filled in. */
export function initialIntakeFormDraft(initial?: Partial<IntakeFormValues>): Values {
  return {
    name: '',
    dateOfBirth: '',
    sex: '',
    phone: '',
    email: '',
    address: '',
    emergencyContactName: '',
    emergencyContactRelationship: '',
    emergencyContactPhone: '',
    payer: '',
    memberId: '',
    reasonForVisit: '',
    allergies: '',
    medications: '',
    conditions: '',
    noKnownAllergies: false,
    preferredLanguage: '',
    interpreterNeeded: false,
    consentToTreat: false,
    privacyAcknowledged: false,
    ...stripUndefined(initial),
  }
}

function stripUndefined<T extends object>(value?: T): Partial<T> {
  if (!value) return {}
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined)) as Partial<T>
}

/** `YYYY-MM-DD` of `now` in local time, for the date check. */
export function intakeFormDay(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

function hasPhone(value: string): boolean {
  return (value.match(/\d/g) ?? []).length >= 6
}

export function validateIntakeForm(
  values: Values,
  options: { now?: Date; sections?: IntakeFormSection[] } = {},
): IntakeFormErrors {
  const sections = options.sections ?? intakeFormSections
  const errors: IntakeFormErrors = {}
  if (sections.includes('about')) {
    if (!values.name.trim()) errors.name = intakeFormError.name
    if (!values.dateOfBirth) errors.dateOfBirth = intakeFormError.dateOfBirth
    else if (options.now && values.dateOfBirth > intakeFormDay(options.now)) {
      errors.dateOfBirth = intakeFormError.dateOfBirthFuture
    }
  }
  if (sections.includes('contact')) {
    if (!hasPhone(values.phone)) errors.phone = intakeFormError.phone
    if (values.email && !EMAIL.test(values.email.trim())) errors.email = intakeFormError.email
  }
  if (sections.includes('emergency')) {
    if (!values.emergencyContactName.trim()) {
      errors.emergencyContactName = intakeFormError.emergencyContactName
    }
    if (!hasPhone(values.emergencyContactPhone)) {
      errors.emergencyContactPhone = intakeFormError.emergencyContactPhone
    }
  }
  if (sections.includes('visit') && !values.reasonForVisit.trim()) {
    errors.reasonForVisit = intakeFormError.reasonForVisit
  }
  if (sections.includes('agreements')) {
    if (!values.consentToTreat) errors.consentToTreat = intakeFormError.consentToTreat
    if (!values.privacyAcknowledged) {
      errors.privacyAcknowledged = intakeFormError.privacyAcknowledged
    }
  }
  return errors
}

/** Fields that can fail validation, in the order focus visits them. */
export const intakeFormFieldOrder: (keyof IntakeFormValues)[] = [
  'name',
  'dateOfBirth',
  'phone',
  'email',
  'emergencyContactName',
  'emergencyContactPhone',
  'reasonForVisit',
  'consentToTreat',
  'privacyAcknowledged',
]

function trimmed(value: string): string | undefined {
  return value.trim() || undefined
}

/** The submitted record of a valid draft: text trimmed, empty optional fields left out. */
export function intakeFormRecord(values: IntakeFormDraft): IntakeFormValues {
  return {
    name: values.name.trim(),
    dateOfBirth: values.dateOfBirth,
    sex: values.sex || undefined,
    phone: values.phone.trim(),
    email: trimmed(values.email),
    address: trimmed(values.address),
    emergencyContactName: values.emergencyContactName.trim(),
    emergencyContactRelationship: trimmed(values.emergencyContactRelationship),
    emergencyContactPhone: values.emergencyContactPhone.trim(),
    payer: trimmed(values.payer),
    memberId: trimmed(values.memberId),
    reasonForVisit: values.reasonForVisit.trim(),
    allergies: values.noKnownAllergies ? undefined : trimmed(values.allergies),
    medications: trimmed(values.medications),
    conditions: trimmed(values.conditions),
    noKnownAllergies: values.noKnownAllergies,
    preferredLanguage: trimmed(values.preferredLanguage),
    interpreterNeeded: values.interpreterNeeded,
    consentToTreat: true,
    privacyAcknowledged: true,
  }
}

/**
 * New patient intake form: who they are, how to reach them, an emergency contact, insurance,
 * the reason for the visit with allergies, medicines and conditions, and the agreements.
 * Validates on submit, moves focus to the first problem and reports sent or failed in words.
 */
export function IntakeForm({
  onSubmit,
  initial,
  title = intakeFormLabel.title,
  submitLabel = intakeFormLabel.submit,
  privacyHref,
  sections = intakeFormSections,
  now,
  variant,
  dense,
  className,
  ...props
}: IntakeFormProps) {
  const look: IntakeFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<Values>(() => initialIntakeFormDraft(initial))
  const [errors, setErrors] = useState<IntakeFormErrors>({})
  const [status, setStatus] = useState<IntakeFormStatus>('idle')
  const refs = useRef<Partial<Record<keyof IntakeFormValues, HTMLElement | null>>>({})

  const fieldId = (key: keyof IntakeFormValues) => `${id}-${key}`
  const errorId = (key: keyof IntakeFormValues) => `${id}-${key}-error`
  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateIntakeForm(values, { now, sections })
    setErrors(found)
    const first = intakeFormFieldOrder.find((key) => found[key])
    if (first) {
      refs.current[first]?.focus()
      return
    }
    const record = intakeFormRecord(values)
    setStatus('submitting')
    try {
      await onSubmit(record)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialIntakeFormDraft(initial))
    setErrors({})
    setStatus('idle')
  }

  const invalid = (key: keyof IntakeFormValues) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(intakeFormVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="intake-form"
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
  const short = cn('grid gap-4', isDense && 'sm:grid-cols-2')
  const optional = (
    <span className="text-muted-foreground font-normal">({intakeFormLabel.optional})</span>
  )

  const textField = (
    key: Exclude<
      keyof Values,
      'sex' | 'noKnownAllergies' | 'interpreterNeeded' | 'consentToTreat' | 'privacyAcknowledged'
    >,
    label: string,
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
        {label}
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

  const textArea = (
    key: 'address' | 'reasonForVisit' | 'allergies' | 'medications' | 'conditions',
    label: string,
    options: { required?: boolean; hint?: string; rows?: number; disabled?: boolean } = {},
  ) => (
    <Field data-invalid={Boolean(errors[key])} data-disabled={options.disabled || undefined}>
      <FieldLabel htmlFor={fieldId(key)}>
        {label}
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

  const sectionOf: Record<IntakeFormSection, ReactNode> = {
    about: (
      <FieldSet key="about">
        <FieldLegend>{intakeFormLabel.about}</FieldLegend>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('name', intakeFormLabel.name, { required: true, autoComplete: 'name' })}
            {textField('dateOfBirth', intakeFormLabel.dateOfBirth, {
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
          <div className={short}>
            {textField('preferredLanguage', intakeFormLabel.preferredLanguage, {
              autoComplete: 'language',
            })}
            <Field orientation="horizontal" className="items-center self-end">
              <Checkbox
                id={fieldId('interpreterNeeded')}
                name="interpreterNeeded"
                checked={values.interpreterNeeded}
                onCheckedChange={(checked) => set('interpreterNeeded', checked === true)}
              />
              <FieldLabel htmlFor={fieldId('interpreterNeeded')} className="font-normal">
                {intakeFormLabel.interpreterNeeded}
              </FieldLabel>
            </Field>
          </div>
        </FieldGroup>
      </FieldSet>
    ),
    contact: (
      <FieldSet key="contact">
        <FieldLegend>{intakeFormLabel.contact}</FieldLegend>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('phone', intakeFormLabel.phone, {
              required: true,
              type: 'tel',
              autoComplete: 'tel',
            })}
            {textField('email', intakeFormLabel.email, { type: 'email', autoComplete: 'email' })}
          </div>
          {textArea('address', intakeFormLabel.address)}
        </FieldGroup>
      </FieldSet>
    ),
    emergency: (
      <FieldSet key="emergency">
        <FieldLegend>{intakeFormLabel.emergency}</FieldLegend>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('emergencyContactName', intakeFormLabel.emergencyContactName, {
              required: true,
            })}
            {textField(
              'emergencyContactRelationship',
              intakeFormLabel.emergencyContactRelationship,
            )}
            {textField('emergencyContactPhone', intakeFormLabel.emergencyContactPhone, {
              required: true,
              type: 'tel',
            })}
          </div>
        </FieldGroup>
      </FieldSet>
    ),
    insurance: (
      <FieldSet key="insurance">
        <FieldLegend>{intakeFormLabel.insurance}</FieldLegend>
        <FieldDescription>{intakeFormLabel.insuranceHint}</FieldDescription>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('payer', intakeFormLabel.payer)}
            {textField('memberId', intakeFormLabel.memberId)}
          </div>
        </FieldGroup>
      </FieldSet>
    ),
    visit: (
      <FieldSet key="visit">
        <FieldLegend>{intakeFormLabel.visit}</FieldLegend>
        <FieldGroup className="gap-4">
          {textArea('reasonForVisit', intakeFormLabel.reasonForVisit, {
            required: true,
            hint: intakeFormLabel.reasonHint,
            rows: 3,
          })}
          <div className="flex flex-col gap-2">
            {textArea('allergies', intakeFormLabel.allergies, {
              hint: intakeFormLabel.allergiesHint,
              disabled: values.noKnownAllergies,
            })}
            <Field orientation="horizontal" className="items-center">
              <Checkbox
                id={fieldId('noKnownAllergies')}
                name="noKnownAllergies"
                checked={values.noKnownAllergies}
                onCheckedChange={(checked) => set('noKnownAllergies', checked === true)}
              />
              <FieldLabel htmlFor={fieldId('noKnownAllergies')} className="font-normal">
                {intakeFormLabel.noKnownAllergies}
              </FieldLabel>
            </Field>
          </div>
          {textArea('medications', intakeFormLabel.medications, {
            hint: intakeFormLabel.medicationsHint,
          })}
          {textArea('conditions', intakeFormLabel.conditions)}
        </FieldGroup>
      </FieldSet>
    ),
    agreements: (
      <FieldSet key="agreements">
        <FieldLegend>{intakeFormLabel.agreements}</FieldLegend>
        <FieldGroup className="gap-3">
          <Field data-invalid={Boolean(errors.consentToTreat)}>
            <Field orientation="horizontal" className="items-start">
              <Checkbox
                id={fieldId('consentToTreat')}
                name="consentToTreat"
                required
                checked={values.consentToTreat}
                onCheckedChange={(checked) => set('consentToTreat', checked === true)}
                ref={(el) => {
                  refs.current.consentToTreat = el
                }}
                className="mt-0.5"
                {...invalid('consentToTreat')}
              />
              <FieldLabel htmlFor={fieldId('consentToTreat')} className="font-normal">
                {intakeFormLabel.consentToTreat}
              </FieldLabel>
            </Field>
            <FieldError id={errorId('consentToTreat')}>{errors.consentToTreat}</FieldError>
          </Field>
          <Field data-invalid={Boolean(errors.privacyAcknowledged)}>
            <Field orientation="horizontal" className="items-start">
              <Checkbox
                id={fieldId('privacyAcknowledged')}
                name="privacyAcknowledged"
                required
                checked={values.privacyAcknowledged}
                onCheckedChange={(checked) => set('privacyAcknowledged', checked === true)}
                ref={(el) => {
                  refs.current.privacyAcknowledged = el
                }}
                className="mt-0.5"
                {...invalid('privacyAcknowledged')}
              />
              <FieldLabel htmlFor={fieldId('privacyAcknowledged')} className="font-normal">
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
                </span>
              </FieldLabel>
            </Field>
            <FieldError id={errorId('privacyAcknowledged')}>
              {errors.privacyAcknowledged}
            </FieldError>
          </Field>
        </FieldGroup>
      </FieldSet>
    ),
  }

  return (
    <form
      data-slot="intake-form"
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
        <p className="text-muted-foreground text-sm">{intakeFormLabel.intro}</p>
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {intakeFormLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-5' : 'gap-8'}>
        {sections.map((section) => sectionOf[section])}
      </FieldGroup>

      <div>
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? intakeFormLabel.sending : submitLabel}
        </Button>
      </div>
    </form>
  )
}
