/**
 * Shared helpers and record types for MedKit components. Dates are compared on their UTC
 * calendar day so an ISO date string such as "1990-04-12" gives the same age in every time zone.
 */

export type DateInput = string | Date

export function toDate(value: DateInput): Date {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) throw new RangeError(`Invalid date: ${String(value)}`)
  return date
}

export interface Age {
  years: number
  months: number
  days: number
}

/** Whole years, months and days elapsed from `dateOfBirth` to `now` (defaults to today). */
export function ageFromDateOfBirth(dateOfBirth: DateInput, now: DateInput = new Date()): Age {
  const dob = toDate(dateOfBirth)
  const ref = toDate(now)
  let years = ref.getUTCFullYear() - dob.getUTCFullYear()
  let months = ref.getUTCMonth() - dob.getUTCMonth()
  let days = ref.getUTCDate() - dob.getUTCDate()
  if (days < 0) {
    months -= 1
    // days in the month before the reference month
    days += new Date(Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), 0)).getUTCDate()
  }
  if (months < 0) {
    years -= 1
    months += 12
  }
  if (years < 0) return { years: 0, months: 0, days: 0 }
  return { years, months, days }
}

/** Clinical short age: "34 y" for adults, "7 mo" under two years, "12 d" under one month. */
export function formatAge(dateOfBirth: DateInput, now: DateInput = new Date()): string {
  const age = ageFromDateOfBirth(dateOfBirth, now)
  if (age.years >= 2) return `${age.years} y`
  const months = age.years * 12 + age.months
  if (months >= 1) return `${months} mo`
  return `${age.days} d`
}

/** Formats a date as a short, unambiguous day ("12 Apr 1990"), in UTC. */
export function formatDate(value: DateInput, locale = 'en-GB'): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(toDate(value))
}

/** Up to two initials from a full name ("Maria Clara Santos" → "MS"). */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : ''
  return (first + last).toUpperCase()
}

/** Formats a timestamp as "12 Dec 2026, 08:30". Local time zone unless `timeZone` is given. */
export function formatDateTime(value: DateInput, locale = 'en-GB', timeZone?: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  }).format(toDate(value))
}

// ---------------------------------------------------------------------------------------------
// Patient record shared by the patient items (banner, table and its designs), so a consumer can
// swap one design for another without reshaping their data.

export type PatientSex = 'female' | 'male' | 'other' | 'unknown'

export type PatientStatus = 'active' | 'inactive' | 'admitted' | 'deceased'

export interface Patient {
  /** Stable identifier, required by list items for keys and selection. */
  id?: string
  /** Full display name. */
  name: string
  /** Medical record number, shown verbatim. */
  mrn: string
  /** ISO date string ("1990-04-12") or Date. */
  dateOfBirth: DateInput
  sex?: PatientSex
  photoUrl?: string
  /** Known allergies; an empty list means "none known". Omit when unknown or not assessed. */
  allergies?: string[]
  lastVisit?: DateInput
  status?: PatientStatus
}

/** Status words. Edit here to change them in every patient item. */
export const patientStatusLabel: Record<PatientStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  admitted: 'Admitted',
  deceased: 'Deceased',
}

// ---------------------------------------------------------------------------------------------
// Triage vocabulary shared by the workflow items (triage badge, boards, worklists).

/** Five-level triage acuity, 1 being the most urgent. */
export type TriageLevel = 1 | 2 | 3 | 4 | 5

export const triageLevels: readonly TriageLevel[] = [1, 2, 3, 4, 5]

/** Default words, after the five-level Emergency Severity Index. Edit here for every item. */
export const triageLevelLabel: Record<TriageLevel, string> = {
  1: 'Resuscitation',
  2: 'Emergent',
  3: 'Urgent',
  4: 'Less urgent',
  5: 'Non-urgent',
}

export type TriageStatus = 'critical' | 'abnormal' | 'normal'

/** Status tone per level. A presentation default, not a clinical rule. */
export const triageLevelStatus: Record<TriageLevel, TriageStatus> = {
  1: 'critical',
  2: 'critical',
  3: 'abnormal',
  4: 'normal',
  5: 'normal',
}

// ---------------------------------------------------------------------------------------------
// Medication record shared by the medication items (list and its designs). Dose, route and
// frequency are free text shown verbatim: the items present the order, they do not parse it.

export type MedicationStatus = 'active' | 'prn' | 'held' | 'discontinued'

export interface Medication {
  /** Stable identifier, used for keys and selection. */
  id?: string
  /** Generic or brand name as the chart shows it. */
  name: string
  /** Dose with its unit ("500 mg", "2 puffs"). */
  dose?: string
  /** Route as written ("PO", "IV", "Subcut"). */
  route?: string
  /** Frequency as written ("twice daily", "q8h", "at bedtime"). */
  frequency?: string
  indication?: string
  prescriber?: string
  startDate?: DateInput
  stopDate?: DateInput
  /** Defaults to `active`. `prn` is an active as-needed order. */
  status?: MedicationStatus
  /** The record's high-alert flag; items show it as the words "High alert". */
  highAlert?: boolean
  /** Reason held or discontinued, the PRN reason, or any free text. */
  note?: string
}

/** Status words. Edit here to change them in every medication item. */
export const medicationStatusLabel: Record<MedicationStatus, string> = {
  active: 'Active',
  prn: 'As needed',
  held: 'Held',
  discontinued: 'Discontinued',
}

/** Group order: scheduled orders first, stopped ones last. */
export const medicationStatusOrder: readonly MedicationStatus[] = [
  'active',
  'prn',
  'held',
  'discontinued',
]

export interface MedicationGroup {
  status: MedicationStatus
  medications: Medication[]
}

/** Non-empty groups in `order`, input order kept inside each; no status counts as `active`. */
export function groupMedications(
  medications: Medication[],
  order: readonly MedicationStatus[] = medicationStatusOrder,
): MedicationGroup[] {
  return order
    .map((status) => ({
      status,
      medications: medications.filter((m) => (m.status ?? 'active') === status),
    }))
    .filter((group) => group.medications.length > 0)
}
