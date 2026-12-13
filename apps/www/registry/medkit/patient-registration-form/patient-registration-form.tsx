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
import {
  contactMethodLabel,
  contactMethods,
  type Address,
  type ContactMethod,
  type PatientRegistration,
  type PatientSex,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const patientRegistrationFormLabel = {
  title: 'Register patient',
  intro: 'Create the patient record. Fields marked optional can be completed later.',
  identity: 'Identity',
  familyName: 'Family name',
  givenName: 'Given name',
  middleName: 'Middle name',
  dateOfBirth: 'Date of birth',
  sex: 'Sex',
  mrn: 'Record number',
  mrnHint: 'Leave empty to let the system assign one.',
  nationalId: 'National ID or health card number',
  contact: 'Contact',
  phone: 'Phone',
  email: 'Email',
  preferredContact: 'Preferred way to reach the patient',
  address: 'Address',
  line1: 'Street address',
  line2: 'Apartment, unit or building',
  city: 'City',
  region: 'State, province or region',
  postalCode: 'Postal code',
  country: 'Country',
  emergency: 'Emergency contact',
  emergencyContactName: 'Contact name',
  emergencyContactRelationship: 'Relationship',
  emergencyContactPhone: 'Contact phone',
  insurance: 'Insurance',
  insuranceHint: 'Leave empty for self-pay.',
  payer: 'Insurer or plan',
  memberId: 'Member number',
  groupNumber: 'Group number',
  policyHolderName: 'Policy holder',
  policyHolderHint: 'When the policy is not in the patient’s name.',
  care: 'Care',
  primaryClinician: 'Primary clinician',
  preferredLanguage: 'Preferred language',
  interpreterNeeded: 'Interpreter needed',
  consents: 'Consents',
  privacyAcknowledged: 'The patient has received the',
  privacyNotice: 'privacy notice',
  reminderConsent: 'The patient agrees to appointment reminders by the preferred method.',
  submit: 'Register patient',
  sending: 'Saving…',
  sent: 'Patient registered.',
  registerAnother: 'Register another',
  failed: 'The patient could not be saved. Please try again.',
  optional: 'Optional',
} as const

/** Sex choices offered on the form, in order. Edit the words to match the setting. */
export const registrationSexLabel: Record<PatientSex, string> = {
  female: 'Female',
  male: 'Male',
  other: 'Other',
  unknown: 'Unknown',
}

/** Validation messages. */
export const patientRegistrationFormError = {
  familyName: 'Enter the family name.',
  givenName: 'Enter the given name.',
  dateOfBirth: 'Enter the date of birth.',
  dateOfBirthFuture: 'The date of birth cannot be in the future.',
  sex: 'Choose the sex recorded for the patient.',
  phone: 'Enter a phone number for the patient.',
  email: 'Enter a valid email address, or leave it empty.',
  emergencyContactName: 'Enter the name of the emergency contact.',
  emergencyContactPhone: 'Enter a phone number for the emergency contact.',
  privacyAcknowledged: 'Confirm that the patient has received the privacy notice.',
} as const

/** The sections of the form, in order. */
export type PatientRegistrationSection =
  'identity' | 'contact' | 'address' | 'emergency' | 'insurance' | 'care' | 'consents'

export const patientRegistrationSections: PatientRegistrationSection[] = [
  'identity',
  'contact',
  'address',
  'emergency',
  'insurance',
  'care',
  'consents',
]

/**
 * Looks of the form. A variant changes the frame only: fields, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const patientRegistrationFormVariants = cva('flex min-w-0 flex-col', {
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

export type PatientRegistrationFormVariant = NonNullable<
  VariantProps<typeof patientRegistrationFormVariants>['variant']
>

export type PatientRegistrationFormStatus = 'idle' | 'submitting' | 'sent' | 'error'

export interface PatientRegistrationFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof patientRegistrationFormVariants> {
  /** Receives the validated record. Return a promise to show the saving and saved states. */
  onSubmit: (values: PatientRegistration) => void | Promise<void>
  /** Pre-filled values. */
  initial?: Partial<PatientRegistration>
  title?: ReactNode
  submitLabel?: ReactNode
  /** Link target of "privacy notice" in the consents. */
  privacyHref?: string
  /** Sections shown, in this order. Defaults to all of them. */
  sections?: PatientRegistrationSection[]
  /** Show an optional "Record number" field for registrars who assign it by hand. */
  mrnField?: boolean
  /** Reference date: a date of birth after it is refused. Defaults to no check. */
  now?: Date
}

type TextKey =
  | 'familyName'
  | 'givenName'
  | 'middleName'
  | 'dateOfBirth'
  | 'mrn'
  | 'nationalId'
  | 'phone'
  | 'email'
  | 'line1'
  | 'line2'
  | 'city'
  | 'region'
  | 'postalCode'
  | 'country'
  | 'emergencyContactName'
  | 'emergencyContactRelationship'
  | 'emergencyContactPhone'
  | 'payer'
  | 'memberId'
  | 'groupNumber'
  | 'policyHolderName'
  | 'primaryClinician'
  | 'preferredLanguage'

/** The form's working values: every field present, text as strings, choices possibly unset. */
export type PatientRegistrationFormDraft = Record<TextKey, string> & {
  sex: PatientSex | ''
  preferredContact: ContactMethod | ''
  interpreterNeeded: boolean
  privacyAcknowledged: boolean
  reminderConsent: boolean
}

type Values = PatientRegistrationFormDraft

export type PatientRegistrationFormField = keyof Values
export type PatientRegistrationFormErrors = Partial<Record<PatientRegistrationFormField, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The empty draft with `initial` filled in. */
export function initialPatientRegistrationFormDraft(
  initial?: Partial<PatientRegistration>,
): Values {
  const { address, ...rest } = initial ?? {}
  const given = Object.fromEntries(
    Object.entries(rest).filter(([, v]) => v !== undefined),
  ) as Partial<PatientRegistration>
  return {
    familyName: '',
    givenName: '',
    middleName: '',
    dateOfBirth: '',
    sex: '',
    mrn: '',
    nationalId: '',
    phone: '',
    email: '',
    preferredContact: '',
    line1: address?.line1 ?? '',
    line2: address?.line2 ?? '',
    city: address?.city ?? '',
    region: address?.region ?? '',
    postalCode: address?.postalCode ?? '',
    country: address?.country ?? '',
    emergencyContactName: '',
    emergencyContactRelationship: '',
    emergencyContactPhone: '',
    payer: '',
    memberId: '',
    groupNumber: '',
    policyHolderName: '',
    primaryClinician: '',
    preferredLanguage: '',
    interpreterNeeded: false,
    privacyAcknowledged: false,
    reminderConsent: false,
    ...given,
  }
}

/** `YYYY-MM-DD` of `now` in local time, for the date check. */
export function patientRegistrationFormDay(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

function hasPhone(value: string): boolean {
  return (value.match(/\d/g) ?? []).length >= 6
}

export function validatePatientRegistrationForm(
  values: Values,
  options: { now?: Date; sections?: PatientRegistrationSection[] } = {},
): PatientRegistrationFormErrors {
  const sections = options.sections ?? patientRegistrationSections
  const errors: PatientRegistrationFormErrors = {}
  if (sections.includes('identity')) {
    if (!values.familyName.trim()) errors.familyName = patientRegistrationFormError.familyName
    if (!values.givenName.trim()) errors.givenName = patientRegistrationFormError.givenName
    if (!values.dateOfBirth) errors.dateOfBirth = patientRegistrationFormError.dateOfBirth
    else if (options.now && values.dateOfBirth > patientRegistrationFormDay(options.now)) {
      errors.dateOfBirth = patientRegistrationFormError.dateOfBirthFuture
    }
    if (!values.sex) errors.sex = patientRegistrationFormError.sex
  }
  if (sections.includes('contact')) {
    if (!hasPhone(values.phone)) errors.phone = patientRegistrationFormError.phone
    if (values.email && !EMAIL.test(values.email.trim())) {
      errors.email = patientRegistrationFormError.email
    }
  }
  if (sections.includes('emergency')) {
    if (!values.emergencyContactName.trim()) {
      errors.emergencyContactName = patientRegistrationFormError.emergencyContactName
    }
    if (!hasPhone(values.emergencyContactPhone)) {
      errors.emergencyContactPhone = patientRegistrationFormError.emergencyContactPhone
    }
  }
  if (sections.includes('consents') && !values.privacyAcknowledged) {
    errors.privacyAcknowledged = patientRegistrationFormError.privacyAcknowledged
  }
  return errors
}

/** Fields that can fail validation, in the order focus visits them. */
export const patientRegistrationFormFieldOrder: PatientRegistrationFormField[] = [
  'familyName',
  'givenName',
  'dateOfBirth',
  'sex',
  'phone',
  'email',
  'emergencyContactName',
  'emergencyContactPhone',
  'privacyAcknowledged',
]

function trimmed(value: string): string | undefined {
  return value.trim() || undefined
}

/** The `Address` of the form values, or undefined when every address field is empty. */
export function addressOf(
  values: Pick<Values, 'line1' | 'line2' | 'city' | 'region' | 'postalCode' | 'country'>,
): Address | undefined {
  const line1 = values.line1.trim()
  const city = values.city.trim()
  const rest = {
    line2: trimmed(values.line2),
    region: trimmed(values.region),
    postalCode: trimmed(values.postalCode),
    country: trimmed(values.country),
  }
  if (!line1 && !city && !Object.values(rest).some(Boolean)) return undefined
  return { line1, city, ...rest }
}

/** The submitted record of a valid draft: text trimmed, empty optional fields left out. */
export function patientRegistrationFormRecord(
  values: PatientRegistrationFormDraft,
  options: { mrnField?: boolean; sections?: PatientRegistrationSection[] } = {},
): PatientRegistration {
  const { mrnField = false, sections = patientRegistrationSections } = options
  return {
    familyName: values.familyName.trim(),
    givenName: values.givenName.trim(),
    middleName: trimmed(values.middleName),
    dateOfBirth: values.dateOfBirth,
    sex: values.sex || 'unknown',
    mrn: mrnField ? trimmed(values.mrn) : undefined,
    nationalId: trimmed(values.nationalId),
    phone: values.phone.trim(),
    email: trimmed(values.email),
    preferredContact: values.preferredContact || undefined,
    address: sections.includes('address') ? addressOf(values) : undefined,
    emergencyContactName: values.emergencyContactName.trim(),
    emergencyContactRelationship: trimmed(values.emergencyContactRelationship),
    emergencyContactPhone: values.emergencyContactPhone.trim(),
    payer: trimmed(values.payer),
    memberId: trimmed(values.memberId),
    groupNumber: trimmed(values.groupNumber),
    policyHolderName: trimmed(values.policyHolderName),
    primaryClinician: trimmed(values.primaryClinician),
    preferredLanguage: trimmed(values.preferredLanguage),
    interpreterNeeded: values.interpreterNeeded,
    privacyAcknowledged: values.privacyAcknowledged,
    reminderConsent: values.reminderConsent,
  }
}

/**
 * Front-desk patient registration: identity, contact and address, emergency contact,
 * insurance, care preferences and consents. Validates on submit, moves focus to the first
 * problem and reports saved or failed in words. Submits a `PatientRegistration`.
 */
export function PatientRegistrationForm({
  onSubmit,
  initial,
  title = patientRegistrationFormLabel.title,
  submitLabel = patientRegistrationFormLabel.submit,
  privacyHref,
  sections = patientRegistrationSections,
  mrnField = false,
  now,
  variant,
  dense,
  className,
  ...props
}: PatientRegistrationFormProps) {
  const look: PatientRegistrationFormVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [values, setValues] = useState<Values>(() => initialPatientRegistrationFormDraft(initial))
  const [errors, setErrors] = useState<PatientRegistrationFormErrors>({})
  const [status, setStatus] = useState<PatientRegistrationFormStatus>('idle')
  const refs = useRef<Partial<Record<PatientRegistrationFormField, HTMLElement | null>>>({})

  const fieldId = (key: PatientRegistrationFormField) => `${id}-${key}`
  const errorId = (key: PatientRegistrationFormField) => `${id}-${key}-error`
  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validatePatientRegistrationForm(values, { now, sections })
    setErrors(found)
    const first = patientRegistrationFormFieldOrder.find((key) => found[key])
    if (first) {
      refs.current[first]?.focus()
      return
    }
    const record = patientRegistrationFormRecord(values, { mrnField, sections })
    setStatus('submitting')
    try {
      await onSubmit(record)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setValues(initialPatientRegistrationFormDraft(initial))
    setErrors({})
    setStatus('idle')
  }

  const invalid = (key: PatientRegistrationFormField) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId(key) : undefined,
  })

  const rootClass = cn(
    patientRegistrationFormVariants({ variant: look, dense: isDense }),
    className,
  )

  if (status === 'sent') {
    return (
      <section
        data-slot="patient-registration-form"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={typeof title === 'string' ? title : undefined}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{patientRegistrationFormLabel.sent}</span>
        </p>
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {patientRegistrationFormLabel.registerAnother}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'
  const short = cn('grid gap-4', isDense && 'sm:grid-cols-2')
  const optional = (
    <span className="text-muted-foreground font-normal">
      ({patientRegistrationFormLabel.optional})
    </span>
  )

  const textField = (
    key: TextKey,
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

  const checkbox = (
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

  const sectionOf: Record<PatientRegistrationSection, ReactNode> = {
    identity: (
      <FieldSet key="identity">
        <FieldLegend>{patientRegistrationFormLabel.identity}</FieldLegend>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('familyName', patientRegistrationFormLabel.familyName, {
              required: true,
              autoComplete: 'family-name',
            })}
            {textField('givenName', patientRegistrationFormLabel.givenName, {
              required: true,
              autoComplete: 'given-name',
            })}
            {textField('middleName', patientRegistrationFormLabel.middleName, {
              autoComplete: 'additional-name',
            })}
            {textField('dateOfBirth', patientRegistrationFormLabel.dateOfBirth, {
              required: true,
              type: 'date',
              autoComplete: 'bday',
              max: now ? patientRegistrationFormDay(now) : undefined,
            })}
          </div>
          <FieldSet data-invalid={Boolean(errors.sex)}>
            <FieldLegend variant="label">{patientRegistrationFormLabel.sex}</FieldLegend>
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
            {mrnField
              ? textField('mrn', patientRegistrationFormLabel.mrn, {
                  hint: patientRegistrationFormLabel.mrnHint,
                })
              : null}
            {textField('nationalId', patientRegistrationFormLabel.nationalId)}
          </div>
        </FieldGroup>
      </FieldSet>
    ),
    contact: (
      <FieldSet key="contact">
        <FieldLegend>{patientRegistrationFormLabel.contact}</FieldLegend>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('phone', patientRegistrationFormLabel.phone, {
              required: true,
              type: 'tel',
              autoComplete: 'tel',
            })}
            {textField('email', patientRegistrationFormLabel.email, {
              type: 'email',
              autoComplete: 'email',
            })}
          </div>
          <FieldSet>
            <FieldLegend variant="label">
              {patientRegistrationFormLabel.preferredContact} {optional}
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
        </FieldGroup>
      </FieldSet>
    ),
    address: (
      <FieldSet key="address">
        <FieldLegend>{patientRegistrationFormLabel.address}</FieldLegend>
        <FieldGroup className="gap-4">
          {textField('line1', patientRegistrationFormLabel.line1, {
            autoComplete: 'address-line1',
          })}
          {textField('line2', patientRegistrationFormLabel.line2, {
            autoComplete: 'address-line2',
          })}
          <div className={short}>
            {textField('city', patientRegistrationFormLabel.city, {
              autoComplete: 'address-level2',
            })}
            {textField('region', patientRegistrationFormLabel.region, {
              autoComplete: 'address-level1',
            })}
            {textField('postalCode', patientRegistrationFormLabel.postalCode, {
              autoComplete: 'postal-code',
            })}
            {textField('country', patientRegistrationFormLabel.country, {
              autoComplete: 'country-name',
            })}
          </div>
        </FieldGroup>
      </FieldSet>
    ),
    emergency: (
      <FieldSet key="emergency">
        <FieldLegend>{patientRegistrationFormLabel.emergency}</FieldLegend>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('emergencyContactName', patientRegistrationFormLabel.emergencyContactName, {
              required: true,
            })}
            {textField(
              'emergencyContactRelationship',
              patientRegistrationFormLabel.emergencyContactRelationship,
            )}
            {textField(
              'emergencyContactPhone',
              patientRegistrationFormLabel.emergencyContactPhone,
              { required: true, type: 'tel' },
            )}
          </div>
        </FieldGroup>
      </FieldSet>
    ),
    insurance: (
      <FieldSet key="insurance">
        <FieldLegend>{patientRegistrationFormLabel.insurance}</FieldLegend>
        <FieldDescription>{patientRegistrationFormLabel.insuranceHint}</FieldDescription>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('payer', patientRegistrationFormLabel.payer)}
            {textField('memberId', patientRegistrationFormLabel.memberId)}
            {textField('groupNumber', patientRegistrationFormLabel.groupNumber)}
            {textField('policyHolderName', patientRegistrationFormLabel.policyHolderName, {
              hint: patientRegistrationFormLabel.policyHolderHint,
            })}
          </div>
        </FieldGroup>
      </FieldSet>
    ),
    care: (
      <FieldSet key="care">
        <FieldLegend>{patientRegistrationFormLabel.care}</FieldLegend>
        <FieldGroup className="gap-4">
          <div className={short}>
            {textField('primaryClinician', patientRegistrationFormLabel.primaryClinician)}
            {textField('preferredLanguage', patientRegistrationFormLabel.preferredLanguage, {
              autoComplete: 'language',
            })}
          </div>
          {checkbox('interpreterNeeded', patientRegistrationFormLabel.interpreterNeeded)}
        </FieldGroup>
      </FieldSet>
    ),
    consents: (
      <FieldSet key="consents">
        <FieldLegend>{patientRegistrationFormLabel.consents}</FieldLegend>
        <FieldGroup className="gap-3">
          {checkbox(
            'privacyAcknowledged',
            <span>
              {patientRegistrationFormLabel.privacyAcknowledged}{' '}
              {privacyHref ? (
                <a href={privacyHref} className="text-primary underline underline-offset-4">
                  {patientRegistrationFormLabel.privacyNotice}
                </a>
              ) : (
                patientRegistrationFormLabel.privacyNotice
              )}
              .
            </span>,
            true,
          )}
          {checkbox('reminderConsent', patientRegistrationFormLabel.reminderConsent)}
        </FieldGroup>
      </FieldSet>
    ),
  }

  return (
    <form
      data-slot="patient-registration-form"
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
        <p className="text-muted-foreground text-sm">{patientRegistrationFormLabel.intro}</p>
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {patientRegistrationFormLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-5' : 'gap-8'}>
        {sections.map((section) => sectionOf[section])}
      </FieldGroup>

      <div>
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? patientRegistrationFormLabel.sending : submitLabel}
        </Button>
      </div>
    </form>
  )
}
