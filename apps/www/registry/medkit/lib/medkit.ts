/**
 * Shared helpers and record types for MedKit components. Dates are compared on their UTC
 * calendar day so an ISO date string such as "1990-04-12" gives the same age in every time zone.
 */

import type { ComponentType } from 'react'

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

/** Formats the time of day ("08:30"), the time part of `formatDateTime`. */
export function formatTime(value: DateInput, locale = 'en-GB', timeZone?: string): string {
  return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone }).format(
    toDate(value),
  )
}

/**
 * Whole minutes between two times as words: "45 min", "1 h", "1 h 15 min". Seconds are dropped
 * and a zero or negative span reads "0 min"; an invalid date throws like the other helpers.
 */
export function formatDuration(start: DateInput, end: DateInput): string {
  const minutes = Math.max(0, Math.floor((toDate(end).getTime() - toDate(start).getTime()) / 60000))
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  if (rest === 0) return `${hours} h`
  return `${hours} h ${rest} min`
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

export interface MatchPatientsOptions {
  /** Shortest trimmed query that returns matches; shorter queries return `[]`. Default 2. */
  minLength?: number
}

/**
 * Client-side lookup for small directories (the server does the real search): a
 * case-insensitive substring match of the trimmed query on `name` and `mrn`. Patients whose
 * MRN starts with the query come first, then the other matches; each bucket keeps the input
 * order. Returns a new array; an empty or too-short query returns `[]`.
 */
export function matchPatients<T extends Patient>(
  patients: T[],
  query: string,
  { minLength = 2 }: MatchPatientsOptions = {},
): T[] {
  const q = query.trim().toLowerCase()
  if (q === '' || q.length < Math.max(0, minLength)) return []
  const byMrn: T[] = []
  const byText: T[] = []
  for (const patient of patients) {
    const mrn = patient.mrn.toLowerCase()
    if (mrn.startsWith(q)) byMrn.push(patient)
    else if (mrn.includes(q) || patient.name.toLowerCase().includes(q)) byText.push(patient)
  }
  return [...byMrn, ...byText]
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

// ---------------------------------------------------------------------------------------------
// Problem record shared by the problem-list items (list and any later design). Codes are shown
// verbatim with their system name; the items never interpret them.

export type ProblemStatus = 'active' | 'chronic' | 'inactive' | 'resolved'

export type ProblemSeverity = 'mild' | 'moderate' | 'severe'

export interface ProblemCode {
  /** Coding system as the chart names it ("ICD-10", "SNOMED CT", "Local"). */
  system: string
  /** The code, verbatim ("E11.9"). */
  value: string
}

export interface Problem {
  /** Stable identifier, used for keys and selection. */
  id?: string
  /** Condition or diagnosis as the chart shows it. */
  name: string
  code?: ProblemCode
  /**
   * When it started: a `Date` or an ISO calendar date ("2024-06-20") is formatted and sorted;
   * any other string ("childhood", "2015") is free text, shown verbatim and sorted as undated.
   */
  onset?: DateInput
  /** Defaults to `active`. */
  status?: ProblemStatus
  /** Shown as a word; `severe` in the abnormal tone. */
  severity?: ProblemSeverity
  recordedBy?: string
  note?: string
}

/** Status words. Edit here to change them in every problem item. */
export const problemStatusLabel: Record<ProblemStatus, string> = {
  active: 'Active',
  chronic: 'Chronic',
  inactive: 'Inactive',
  resolved: 'Resolved',
}

/** Group order: current problems first, history last. */
export const problemStatusOrder: readonly ProblemStatus[] = [
  'active',
  'chronic',
  'inactive',
  'resolved',
]

/** Severity words. Edit here to change them in every problem item. */
export const problemSeverityLabel: Record<ProblemSeverity, string> = {
  mild: 'Mild',
  moderate: 'Moderate',
  severe: 'Severe',
}

const isoDate = /^\d{4}-\d{2}-\d{2}/

/** The onset as a date, or `null` when it is missing or free text. */
export function problemOnsetDate(problem: Pick<Problem, 'onset'>): Date | null {
  const { onset } = problem
  if (onset instanceof Date) return Number.isNaN(onset.getTime()) ? null : onset
  if (typeof onset === 'string' && isoDate.test(onset)) {
    const date = new Date(onset)
    return Number.isNaN(date.getTime()) ? null : date
  }
  return null
}

/**
 * A new array in `order` (missing status counts as `active`), then by onset newest first, then
 * undated (or free-text onset) entries in their input order. Stable.
 */
export function sortProblems(
  problems: Problem[],
  order: readonly ProblemStatus[] = problemStatusOrder,
): Problem[] {
  const rank = (status: ProblemStatus) => {
    const index = order.indexOf(status)
    return index === -1 ? order.length : index
  }
  return problems
    .map((problem, index) => ({
      problem,
      index,
      rank: rank(problem.status ?? 'active'),
      time: problemOnsetDate(problem)?.getTime() ?? null,
    }))
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank
      if (a.time !== null && b.time !== null && a.time !== b.time) return b.time - a.time
      if (a.time === null && b.time !== null) return 1
      if (a.time !== null && b.time === null) return -1
      return a.index - b.index
    })
    .map(({ problem }) => problem)
}

// ---------------------------------------------------------------------------------------------
// Laboratory result record shared by the lab items (table and its designs). The flag and the
// status are the record's own words: the items show them and never derive a flag from the
// value and the range. `flagLabResult` is an opt-in helper for consumers with validated bounds.

export type LabFlag = 'normal' | 'low' | 'high' | 'critical-low' | 'critical-high' | 'abnormal'

/** Tone of a flag: which theme colour (always next to the word) the items use. */
export type LabFlagStatus = 'normal' | 'abnormal' | 'critical'

export type LabResultStatus = 'final' | 'preliminary' | 'corrected' | 'cancelled'

export interface LabRange {
  /** Lower bound, inclusive. */
  low?: number
  /** Upper bound, inclusive. */
  high?: number
  /** Range as the lab reports it ("< 200", "Negative"); shown verbatim when given. */
  text?: string
}

export interface LabResult {
  /** Stable identifier, used for keys and selection. */
  id?: string
  /** Test name as the report shows it. */
  test: string
  /** Short code ("HGB", "2345-7"), shown verbatim, never interpreted. */
  code?: string
  /** A number is formatted and aligned; a string ("Positive", "See note") is shown verbatim. */
  value: number | string
  /** Shown after a numeric value. */
  unit?: string
  range?: LabRange
  /** The record's flag. Omit it and the items show no flag word. */
  flag?: LabFlag
  /** Defaults to `final`; any other status is shown as a word. */
  status?: LabResultStatus
  collectedAt?: DateInput
  resultedAt?: DateInput
  /** The previous result; shown as a signed change when it and `value` are numbers. */
  previous?: number | string
  note?: string
  /** Panel the test belongs to ("Complete blood count"); results without one group last. */
  panel?: string
  /** Specimen type ("Venous blood"); shown in the panel heading. */
  specimen?: string
  /** Reporting laboratory; shown in the panel heading. */
  lab?: string
}

/** Flag words. Edit here to change them in every lab item. */
export const labFlagLabel: Record<LabFlag, string> = {
  normal: 'Normal',
  low: 'Low',
  high: 'High',
  'critical-low': 'Critical low',
  'critical-high': 'Critical high',
  abnormal: 'Abnormal',
}

/** Tone per flag. A presentation default, not a clinical rule. */
export const labFlagStatus: Record<LabFlag, LabFlagStatus> = {
  normal: 'normal',
  low: 'abnormal',
  high: 'abnormal',
  'critical-low': 'critical',
  'critical-high': 'critical',
  abnormal: 'abnormal',
}

/** Status words. Edit here to change them in every lab item. */
export const labResultStatusLabel: Record<LabResultStatus, string> = {
  final: 'Final',
  preliminary: 'Preliminary',
  corrected: 'Corrected',
  cancelled: 'Cancelled',
}

const labNumber = new Intl.NumberFormat('en', { maximumFractionDigits: 3 })

/** A number with up to three fraction digits, as given ("13.2", "4", "0.025"); a string verbatim. */
export function formatLabValue(value: number | string): string {
  return typeof value === 'number' ? labNumber.format(value) : value
}

/** "4–10", "≥ 4", "≤ 10", the `text` verbatim when given, or `null` without bounds. */
export function formatLabRange(range?: LabRange): string | null {
  if (!range) return null
  if (range.text) return range.text
  const { low, high } = range
  if (low !== undefined && high !== undefined)
    return `${formatLabValue(low)}–${formatLabValue(high)}`
  if (low !== undefined) return `≥ ${formatLabValue(low)}`
  if (high !== undefined) return `≤ ${formatLabValue(high)}`
  return null
}

/**
 * The flag a numeric value earns against numeric bounds (inclusive): `low`, `high` or
 * `normal`. `undefined` for a string value or a range without numeric bounds. The lab items
 * never call this: it is for consumers who have validated the bounds and want to fill
 * `LabResult.flag` before rendering. Critical limits are not part of `LabRange`.
 */
export function flagLabResult(value: number | string, range?: LabRange): LabFlag | undefined {
  if (typeof value !== 'number' || !range) return undefined
  const { low, high } = range
  if (low === undefined && high === undefined) return undefined
  if (low !== undefined && value < low) return 'low'
  if (high !== undefined && value > high) return 'high'
  return 'normal'
}

/** "+0.8", "−1.2" or "±0" from the previous value; `null` unless both are numbers. */
export function formatLabDelta(
  value: number | string,
  previous: number | string | undefined,
): string | null {
  if (typeof value !== 'number' || typeof previous !== 'number') return null
  const diff = value - previous
  const text = formatLabValue(Math.abs(diff))
  if (Number(text) === 0) return '±0'
  return `${diff > 0 ? '+' : '−'}${text}`
}

export interface LabPanel {
  /** Panel name; `null` for results without one. */
  name: string | null
  /** The first collected time, specimen and lab found among the panel's results. */
  collectedAt?: DateInput
  specimen?: string
  lab?: string
  results: LabResult[]
}

/** Panels in order of first appearance, the unnamed one last; input order kept inside each. */
export function groupLabResults(results: LabResult[]): LabPanel[] {
  const panels: LabPanel[] = []
  let unnamed: LabPanel | undefined
  for (const result of results) {
    const name = result.panel?.trim() || null
    let panel = name === null ? unnamed : panels.find((p) => p.name === name)
    if (!panel) {
      panel = { name, results: [] }
      if (name === null) unnamed = panel
      else panels.push(panel)
    }
    panel.results.push(result)
    if (panel.collectedAt === undefined && result.collectedAt !== undefined)
      panel.collectedAt = result.collectedAt
    if (panel.specimen === undefined && result.specimen !== undefined)
      panel.specimen = result.specimen
    if (panel.lab === undefined && result.lab !== undefined) panel.lab = result.lab
  }
  if (unnamed) panels.push(unnamed)
  return panels
}

// ---------------------------------------------------------------------------------------------
// Appointment record shared by the workflow items (card, schedule designs). The status is the
// scheduling system's own word: items show it and never infer "late" or "overdue" from the clock.

export type AppointmentStatus =
  'scheduled' | 'confirmed' | 'checked-in' | 'in-progress' | 'completed' | 'cancelled' | 'no-show'

/** Every status in lifecycle order, for demos and tests. */
export const appointmentStatuses: readonly AppointmentStatus[] = [
  'scheduled',
  'confirmed',
  'checked-in',
  'in-progress',
  'completed',
  'cancelled',
  'no-show',
]

/** Status words. Edit here to change them in every appointment item. */
export const appointmentStatusLabel: Record<AppointmentStatus, string> = {
  scheduled: 'Scheduled',
  confirmed: 'Confirmed',
  'checked-in': 'Checked in',
  'in-progress': 'In progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  'no-show': 'No-show',
}

export type AppointmentModality = 'in-person' | 'video' | 'phone'

export const appointmentModalities: readonly AppointmentModality[] = ['in-person', 'video', 'phone']

/** Modality words. Edit here to change them in every appointment item. */
export const appointmentModalityLabel: Record<AppointmentModality, string> = {
  'in-person': 'In person',
  video: 'Video',
  phone: 'Phone',
}

export interface AppointmentProvider {
  name: string
  /** Role or specialty ("Cardiologist", "Nurse practitioner"), shown after the name. */
  role?: string
}

/** The shared patient record plus the acuity a ward may record for the visit. */
export interface AppointmentPatient extends Patient {
  triageLevel?: TriageLevel
}

export interface Appointment {
  /** Stable identifier, used for keys and selection. */
  id?: string
  /** ISO timestamp ("2026-12-12T08:30:00Z") or Date. */
  start: DateInput
  /** When given, items show the end time and the duration. */
  end?: DateInput
  /** Defaults to `scheduled`. */
  status?: AppointmentStatus
  modality?: AppointmentModality
  /** Visit type as the schedule names it ("Follow-up", "New patient"). */
  type?: string
  /** Reason for the visit, free text. */
  reason?: string
  /** Clinic, room or site, free text. */
  location?: string
  provider?: AppointmentProvider
  /** Omit on patient-facing screens where the patient is implicit. */
  patient?: AppointmentPatient
  note?: string
}

// ---------------------------------------------------------------------------------------------
// Encounter record shared by the history items (timeline and any later design). The kind, the
// status and the attention flag are the record's own: items show them and never infer them.

export type EncounterKind =
  | 'visit'
  | 'admission'
  | 'discharge'
  | 'procedure'
  | 'result'
  | 'note'
  | 'medication'
  | 'imaging'
  | 'referral'
  | 'other'

/** Every kind in a fixed order, for filters, demos and tests. */
export const encounterKinds: readonly EncounterKind[] = [
  'visit',
  'admission',
  'discharge',
  'procedure',
  'result',
  'note',
  'medication',
  'imaging',
  'referral',
  'other',
]

/** Kind words. Edit here to change them in every encounter item. */
export const encounterKindLabel: Record<EncounterKind, string> = {
  visit: 'Visit',
  admission: 'Admission',
  discharge: 'Discharge',
  procedure: 'Procedure',
  result: 'Result',
  note: 'Note',
  medication: 'Medication',
  imaging: 'Imaging',
  referral: 'Referral',
  other: 'Other',
}

export type EncounterStatus = 'planned' | 'in-progress' | 'completed' | 'cancelled'

/** Every status in lifecycle order, for demos and tests. */
export const encounterStatuses: readonly EncounterStatus[] = [
  'planned',
  'in-progress',
  'completed',
  'cancelled',
]

/** Status words. Edit here to change them in every encounter item. */
export const encounterStatusLabel: Record<EncounterStatus, string> = {
  planned: 'Planned',
  'in-progress': 'In progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export interface EncounterClinician {
  name: string
  /** Role or specialty ("Cardiologist", "Ward nurse"), shown after the name. */
  role?: string
}

export interface Encounter {
  /** Stable identifier, used for keys and selection. */
  id?: string
  kind: EncounterKind
  /** ISO timestamp ("2026-12-12T08:30:00Z") or Date; grouped by calendar day in the display zone. */
  at: DateInput
  /** What happened, as the chart names it ("Outpatient visit · Cardiology"). */
  title: string
  /** One or two lines of free text; items clamp it. */
  summary?: string
  /** Ward, clinic or site, free text. */
  location?: string
  clinician?: EncounterClinician
  /** Shown as a word only when given. */
  status?: EncounterStatus
  /** The consumer's attention flag; items show it as the words "Needs attention". */
  flagged?: boolean
  /** Free-text labels shown as outline badges, verbatim, in order. */
  tags?: string[]
}

export interface EncounterDayGroup {
  /** Calendar date in the display zone ("2026-12-12"), or "unknown" for undated events. */
  day: string
  /** "12 Dec 2026" in the display zone, or "Date unknown". */
  label: string
  encounters: Encounter[]
}

/** Day key for an undated group and its label. */
export const unknownDay = 'unknown'
export const unknownDayLabel = 'Date unknown'

/**
 * Encounters bucketed by calendar day in `timeZone` (the viewer's zone when omitted), days and
 * the events within them sorted by instant in `order` (`desc`: newest first); ties keep input
 * order. Events whose `at` is not a date form one trailing group keyed `unknown`.
 */
export function groupEncountersByDay(
  encounters: Encounter[],
  order: 'desc' | 'asc' = 'desc',
  timeZone?: string,
): EncounterDayGroup[] {
  const keyFormat = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone,
  })
  const labelFormat = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone,
  })
  const dated: { encounter: Encounter; time: number; index: number }[] = []
  const undated: Encounter[] = []
  encounters.forEach((encounter, index) => {
    try {
      dated.push({ encounter, time: toDate(encounter.at).getTime(), index })
    } catch {
      undated.push(encounter)
    }
  })
  dated.sort((a, b) => {
    if (a.time !== b.time) return order === 'desc' ? b.time - a.time : a.time - b.time
    return a.index - b.index
  })
  const groups: EncounterDayGroup[] = []
  for (const { encounter, time } of dated) {
    const date = new Date(time)
    const day = keyFormat.format(date)
    let group = groups[groups.length - 1]
    if (!group || group.day !== day) {
      group = { day, label: labelFormat.format(date), encounters: [] }
      groups.push(group)
    }
    group.encounters.push(encounter)
  }
  if (undated.length) groups.push({ day: unknownDay, label: unknownDayLabel, encounters: undated })
  return groups
}

// ---------------------------------------------------------------------------------------------
// Immunization record shared by the immunization items (list and any later design). The status
// is the record's own word: items show it and never decide that a dose is overdue from the
// dates, because that rule belongs to the schedule the consumer validated.

export type ImmunizationStatus =
  'given' | 'due' | 'overdue' | 'refused' | 'contraindicated' | 'not-given'

/** Every status in a fixed order: doses had, doses pending, doses declined. */
export const immunizationStatuses: readonly ImmunizationStatus[] = [
  'given',
  'due',
  'overdue',
  'refused',
  'contraindicated',
  'not-given',
]

/** Summary order ("12 given · 1 due · 1 overdue"); the same list as `immunizationStatuses`. */
export const immunizationStatusOrder: readonly ImmunizationStatus[] = immunizationStatuses

/** Status words. Edit here to change them in every immunization item. */
export const immunizationStatusLabel: Record<ImmunizationStatus, string> = {
  given: 'Given',
  due: 'Due',
  overdue: 'Overdue',
  refused: 'Refused',
  contraindicated: 'Contraindicated',
  'not-given': 'Not given',
}

export interface ImmunizationSeries {
  /** Position in the series, 1-based ("Dose 2"). */
  dose: number
  /** Series size when known ("Dose 2 of 3"). */
  of?: number
}

export interface Immunization {
  /** Stable identifier, used for keys and selection. */
  id?: string
  /** Vaccine as the chart names it ("Hepatitis B", "MMR"); doses are grouped by this name. */
  vaccine: string
  /** Date given, or the date a refusal or contraindication was recorded. */
  date?: DateInput
  /** When a pending dose is due; shown for `due` and `overdue`. */
  dueDate?: DateInput
  /** Defaults to `given`. */
  status?: ImmunizationStatus
  series?: ImmunizationSeries
  /** Free text shown instead of the series ("Booster", "2026–27 season"). */
  doseLabel?: string
  /** Anatomical site, free text ("Left deltoid"). */
  site?: string
  /** Route as written ("IM", "Oral"). */
  route?: string
  /** Lot number, shown verbatim. */
  lot?: string
  manufacturer?: string
  administeredBy?: string
  /** Reason refused or contraindicated, or any free text. */
  note?: string
}

/** The `date` as a `Date`, or `null` when it is missing or invalid (never throws). */
export function immunizationDate(entry: Pick<Immunization, 'date'>): Date | null {
  if (entry.date === undefined) return null
  const date = entry.date instanceof Date ? entry.date : new Date(entry.date)
  return Number.isNaN(date.getTime()) ? null : date
}

function immunizationDueTime(entry: Pick<Immunization, 'dueDate'>): number | null {
  if (entry.dueDate === undefined) return null
  const time = (entry.dueDate instanceof Date ? entry.dueDate : new Date(entry.dueDate)).getTime()
  return Number.isNaN(time) ? null : time
}

/**
 * Stable sort by `date` (ascending by default), then entries without a date by `dueDate`
 * ascending, then the rest in input order.
 */
export function sortImmunizations(
  entries: Immunization[],
  order: 'asc' | 'desc' = 'asc',
): Immunization[] {
  return entries
    .map((entry, index) => ({
      entry,
      index,
      time: immunizationDate(entry)?.getTime() ?? null,
      due: immunizationDueTime(entry),
    }))
    .sort((a, b) => {
      if (a.time !== null && b.time !== null && a.time !== b.time)
        return order === 'asc' ? a.time - b.time : b.time - a.time
      if (a.time !== null && b.time === null) return -1
      if (a.time === null && b.time !== null) return 1
      if (a.time === null && b.time === null) {
        if (a.due !== null && b.due !== null && a.due !== b.due) return a.due - b.due
        if (a.due !== null && b.due === null) return -1
        if (a.due === null && b.due !== null) return 1
      }
      return a.index - b.index
    })
    .map(({ entry }) => entry)
}

export interface ImmunizationGroup {
  /** The vaccine name, trimmed. */
  vaccine: string
  /** The doses, oldest first, pending ones last. */
  entries: Immunization[]
  /** Entries whose status is `given` (the default). */
  given: number
  /** The largest series size among the entries, when any. */
  of?: number
}

/**
 * One group per vaccine in order of first appearance (names compared after trimming), the
 * doses within it sorted by `sortImmunizations` (oldest first, pending last), with the count
 * of given doses and the series size.
 */
export function groupImmunizations(entries: Immunization[]): ImmunizationGroup[] {
  const groups: ImmunizationGroup[] = []
  for (const entry of entries) {
    const vaccine = entry.vaccine.trim()
    let group = groups.find((g) => g.vaccine === vaccine)
    if (!group) {
      group = { vaccine, entries: [], given: 0 }
      groups.push(group)
    }
    group.entries.push(entry)
    if ((entry.status ?? 'given') === 'given') group.given += 1
    const of = entry.series?.of
    if (of !== undefined && (group.of === undefined || of > group.of)) group.of = of
  }
  for (const group of groups) group.entries = sortImmunizations(group.entries)
  return groups
}

export type ImmunizationSummary = Record<ImmunizationStatus, number>

/** A count per status, every status present (zero when absent); no status counts as `given`. */
export function summarizeImmunizations(entries: Immunization[]): ImmunizationSummary {
  const summary = Object.fromEntries(
    immunizationStatuses.map((status) => [status, 0]),
  ) as ImmunizationSummary
  for (const entry of entries) summary[entry.status ?? 'given'] += 1
  return summary
}

// ---------------------------------------------------------------------------------------------
// Bed record shared by the workflow items (bed board, unit lists). The status is the record's:
// the items never infer it from the clock or from the presence of a patient beyond the default.

export type BedStatus = 'occupied' | 'empty' | 'cleaning' | 'blocked' | 'reserved'

export const bedStatuses: readonly BedStatus[] = [
  'occupied',
  'empty',
  'cleaning',
  'blocked',
  'reserved',
]

/** Status words. Edit here to change them in every bed item. */
export const bedStatusLabel: Record<BedStatus, string> = {
  occupied: 'Occupied',
  empty: 'Empty',
  cleaning: 'Cleaning',
  blocked: 'Blocked',
  reserved: 'Reserved',
}

export interface Bed {
  /** Stable identifier, used for keys and selection. */
  id?: string
  /** Bed label as the ward calls it ("A4", "12-1"). */
  label: string
  /** Bay, room or zone the bed belongs to; boards group by it. */
  bay?: string
  /** Defaults to `occupied` when a patient is given, otherwise `empty`. */
  status?: BedStatus
  patient?: Patient
  triageLevel?: TriageLevel
  admittedAt?: DateInput
  /** Short flags shown as words ("Isolation", "Falls risk"). */
  flags?: string[]
  /** Free text: who the bed is reserved for, why it is blocked, the expected discharge. */
  note?: string
}

/** The record's status, or `occupied`/`empty` from the presence of a patient. */
export function bedStatusOf(bed: Pick<Bed, 'status' | 'patient'>): BedStatus {
  return bed.status ?? (bed.patient ? 'occupied' : 'empty')
}

export interface BedGroup {
  /** `null` for beds without a bay. */
  bay: string | null
  beds: Bed[]
}

/** Beds grouped by bay in first-seen order (or `order`), input order kept inside a group. */
export function groupBeds(beds: Bed[], order?: readonly string[]): BedGroup[] {
  const groups = new Map<string | null, Bed[]>()
  for (const bay of order ?? []) groups.set(bay, [])
  for (const bed of beds) {
    const key = bed.bay ?? null
    const list = groups.get(key)
    if (list) list.push(bed)
    else groups.set(key, [bed])
  }
  return [...groups.entries()]
    .filter(([, list]) => list.length > 0)
    .map(([bay, list]) => ({ bay, beds: list }))
}

export type BedSummary = Record<BedStatus, number> & { total: number }

/** Counts per status for a board header. */
export function summarizeBeds(beds: Bed[]): BedSummary {
  const summary: BedSummary = {
    occupied: 0,
    empty: 0,
    cleaning: 0,
    blocked: 0,
    reserved: 0,
    total: beds.length,
  }
  for (const bed of beds) summary[bedStatusOf(bed)] += 1
  return summary
}

/** Length of stay as words: "<1 h", "6 h", "3 d". Negative spans read "<1 h". */
export function formatLengthOfStay(admittedAt: DateInput, now: DateInput = new Date()): string {
  const hours = Math.floor((toDate(now).getTime() - toDate(admittedAt).getTime()) / 3600000)
  if (hours < 1) return '<1 h'
  if (hours < 24) return `${hours} h`
  return `${Math.floor(hours / 24)} d`
}

// ---------------------------------------------------------------------------------------------
// Task record shared by the workflow items (task list, worklists). Status and priority are the
// record's; "overdue" and "due now" are a presentation grouping from `due` and the clock.

export type TaskPriority = 'routine' | 'urgent' | 'stat'

export const taskPriorities: readonly TaskPriority[] = ['routine', 'urgent', 'stat']

/** Priority words. Edit here to change them in every task item. */
export const taskPriorityLabel: Record<TaskPriority, string> = {
  routine: 'Routine',
  urgent: 'Urgent',
  stat: 'STAT',
}

export type TaskStatus = 'pending' | 'done' | 'cancelled'

export const taskStatusLabel: Record<TaskStatus, string> = {
  pending: 'Pending',
  done: 'Done',
  cancelled: 'Cancelled',
}

export type TaskKind =
  'medication' | 'vitals' | 'assessment' | 'procedure' | 'lab' | 'communication' | 'other'

export const taskKindLabel: Record<TaskKind, string> = {
  medication: 'Medication',
  vitals: 'Vitals',
  assessment: 'Assessment',
  procedure: 'Procedure',
  lab: 'Lab',
  communication: 'Communication',
  other: 'Other',
}

export interface Task {
  /** Stable identifier, used for keys, toggling and selection. */
  id?: string
  title: string
  kind?: TaskKind
  patient?: Patient
  /** Bed or location label shown next to the patient. */
  bed?: string
  due?: DateInput
  /** Defaults to `routine`. */
  priority?: TaskPriority
  /** Defaults to `pending`. */
  status?: TaskStatus
  assignee?: string
  note?: string
  completedAt?: DateInput
  completedBy?: string
}

/** Grouping of a task list: pending tasks by time, then done and cancelled. */
export type TaskBucket = 'overdue' | 'due' | 'later' | 'done' | 'cancelled'

export const taskBucketOrder: readonly TaskBucket[] = [
  'overdue',
  'due',
  'later',
  'done',
  'cancelled',
]

export const taskBucketLabel: Record<TaskBucket, string> = {
  overdue: 'Overdue',
  due: 'Due now',
  later: 'Later',
  done: 'Done',
  cancelled: 'Cancelled',
}

/**
 * Where a task sits at `now`: done and cancelled by status; a pending task is overdue when its
 * due time has passed, due now within `dueWindowMinutes` (default 60), later otherwise or when
 * it has no due time. A presentation default, not a clinical rule.
 */
export function taskBucketOf(
  task: Pick<Task, 'status' | 'due'>,
  now: DateInput = new Date(),
  dueWindowMinutes = 60,
): TaskBucket {
  const status = task.status ?? 'pending'
  if (status === 'done') return 'done'
  if (status === 'cancelled') return 'cancelled'
  if (!task.due) return 'later'
  const minutes = (toDate(task.due).getTime() - toDate(now).getTime()) / 60000
  if (minutes < 0) return 'overdue'
  if (minutes <= dueWindowMinutes) return 'due'
  return 'later'
}

export interface TaskGroup {
  bucket: TaskBucket
  tasks: Task[]
}

/**
 * Non-empty buckets in `taskBucketOrder`. Pending buckets are sorted by due time (earliest
 * first, tasks without one last, stable); done and cancelled keep the input order.
 */
export function groupTasks(
  tasks: Task[],
  now: DateInput = new Date(),
  dueWindowMinutes = 60,
): TaskGroup[] {
  const dueTime = (task: Task) => (task.due ? toDate(task.due).getTime() : Number.POSITIVE_INFINITY)
  return taskBucketOrder
    .map((bucket) => {
      const list = tasks
        .map((task, index) => ({ task, index }))
        .filter(({ task }) => taskBucketOf(task, now, dueWindowMinutes) === bucket)
      if (bucket === 'overdue' || bucket === 'due' || bucket === 'later')
        list.sort((a, b) => dueTime(a.task) - dueTime(b.task) || a.index - b.index)
      return { bucket, tasks: list.map(({ task }) => task) }
    })
    .filter((group) => group.tasks.length > 0)
}

// ---------------------------------------------------------------------------------------------
// Care team member shared by the workflow items (care team card, directories).

export interface CareTeamContact {
  phone?: string
  pager?: string
  email?: string
}

export interface CareTeamMember {
  /** Stable identifier, used for keys and selection. */
  id?: string
  name: string
  /** Role as the record names it ("Attending physician", "Primary nurse"). */
  role: string
  specialty?: string
  /** Service, team or ward ("Cardiology", "Ward 3 West"). */
  service?: string
  /** The lead contact for the patient; listed first and shown as the word "Primary". */
  primary?: boolean
  /** Shown as the word "On call". */
  onCall?: boolean
  contact?: CareTeamContact
  /** When the member joined the patient's team. */
  since?: DateInput
  photoUrl?: string
}

/** Primary members first, input order kept otherwise. */
export function sortCareTeam<T extends Pick<CareTeamMember, 'primary'>>(members: T[]): T[] {
  return members
    .map((member, index) => ({ member, index }))
    .sort(
      (a, b) =>
        Number(Boolean(b.member.primary)) - Number(Boolean(a.member.primary)) || a.index - b.index,
    )
    .map(({ member }) => member)
}

// ---------------------------------------------------------------------------------------------
// Order record shared by the clinical items (order list, order entry summaries). Priority words
// are the task words; status is the record's.

export type OrderKind =
  'medication' | 'lab' | 'imaging' | 'procedure' | 'diet' | 'nursing' | 'consult' | 'other'

export const orderKinds: readonly OrderKind[] = [
  'medication',
  'lab',
  'imaging',
  'procedure',
  'diet',
  'nursing',
  'consult',
  'other',
]

export const orderKindLabel: Record<OrderKind, string> = {
  medication: 'Medication',
  lab: 'Lab',
  imaging: 'Imaging',
  procedure: 'Procedure',
  diet: 'Diet',
  nursing: 'Nursing',
  consult: 'Consult',
  other: 'Other',
}

export type OrderPriority = TaskPriority

export const orderPriorityLabel: Record<OrderPriority, string> = taskPriorityLabel

/** Sort rank, highest first. */
export const orderPriorityRank: Record<OrderPriority, number> = { stat: 2, urgent: 1, routine: 0 }

export type OrderStatus = 'active' | 'pending' | 'held' | 'completed' | 'cancelled'

/** Group order when grouping by status: current orders first, finished ones last. */
export const orderStatusOrder: readonly OrderStatus[] = [
  'active',
  'pending',
  'held',
  'completed',
  'cancelled',
]

export const orderStatusLabel: Record<OrderStatus, string> = {
  active: 'Active',
  pending: 'Pending',
  held: 'Held',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export interface Order {
  /** Stable identifier, used for keys and selection. */
  id?: string
  kind: OrderKind
  /** What was ordered, verbatim ("CBC with differential", "Chest X-ray PA"). */
  name: string
  /** The sig, the indication, or any detail shown under the name. */
  detail?: string
  /** Defaults to `routine`. */
  priority?: OrderPriority
  /** Defaults to `pending`. */
  status?: OrderStatus
  orderedBy?: string
  orderedAt?: DateInput
  dueAt?: DateInput
  note?: string
}

export interface OrderGroup<K extends OrderKind | OrderStatus = OrderKind | OrderStatus> {
  key: K
  orders: Order[]
}

/**
 * Non-empty groups by kind (in `orderKinds`) or by status (in `orderStatusOrder`); inside a
 * group STAT first, then urgent, then routine, stable.
 */
export function groupOrders(orders: Order[], by: 'kind'): OrderGroup<OrderKind>[]
export function groupOrders(orders: Order[], by: 'status'): OrderGroup<OrderStatus>[]
export function groupOrders(orders: Order[], by: 'kind' | 'status' = 'kind'): OrderGroup[] {
  const keys: readonly (OrderKind | OrderStatus)[] = by === 'kind' ? orderKinds : orderStatusOrder
  const keyOf = (order: Order) => (by === 'kind' ? order.kind : (order.status ?? 'pending'))
  return keys
    .map((key) => ({
      key,
      orders: orders
        .map((order, index) => ({ order, index }))
        .filter(({ order }) => keyOf(order) === key)
        .sort(
          (a, b) =>
            orderPriorityRank[b.order.priority ?? 'routine'] -
              orderPriorityRank[a.order.priority ?? 'routine'] || a.index - b.index,
        )
        .map(({ order }) => order),
    }))
    .filter((group) => group.orders.length > 0)
}

// ---------------------------------------------------------------------------------------------
// Clinical note shared by the document items (note view, note lists). Sections are free text
// with the record's headings; `soapSections` builds the common four.

export type NoteKind =
  'progress' | 'admission' | 'discharge' | 'consult' | 'procedure' | 'nursing' | 'other'

export const noteKinds: readonly NoteKind[] = [
  'progress',
  'admission',
  'discharge',
  'consult',
  'procedure',
  'nursing',
  'other',
]

export const noteKindLabel: Record<NoteKind, string> = {
  progress: 'Progress note',
  admission: 'Admission note',
  discharge: 'Discharge summary',
  consult: 'Consult note',
  procedure: 'Procedure note',
  nursing: 'Nursing note',
  other: 'Note',
}

export type NoteStatus = 'draft' | 'signed' | 'amended'

export const noteStatusLabel: Record<NoteStatus, string> = {
  draft: 'Draft',
  signed: 'Signed',
  amended: 'Amended',
}

export interface NoteSection {
  id?: string
  heading: string
  /** Plain text; blank lines separate paragraphs, single line breaks are kept. */
  body: string
}

export interface ClinicalNoteRecord {
  id?: string
  /** Shown as the title; defaults to the kind's word ("Progress note"). */
  title?: string
  kind?: NoteKind
  author: string
  authorRole?: string
  authoredAt: DateInput
  /** The record's status; nothing is shown when omitted. */
  status?: NoteStatus
  signedAt?: DateInput
  cosigner?: string
  cosignedAt?: DateInput
  amendedAt?: DateInput
  sections: NoteSection[]
  tags?: string[]
}

export interface SoapInput {
  subjective?: string
  objective?: string
  assessment?: string
  plan?: string
}

/** The four SOAP sections, in order, leaving out the ones that are empty. */
export function soapSections(soap: SoapInput): NoteSection[] {
  const entries: [keyof SoapInput, string][] = [
    ['subjective', 'Subjective'],
    ['objective', 'Objective'],
    ['assessment', 'Assessment'],
    ['plan', 'Plan'],
  ]
  return entries
    .filter(([key]) => (soap[key] ?? '').trim().length > 0)
    .map(([key, heading]) => ({ id: key, heading, body: (soap[key] ?? '').trim() }))
}

// ---------------------------------------------------------------------------------------------
// App shell: navigation, brand, user, breadcrumbs and KPI stats shared by the sidebars, the
// dashboard shells and the stat card, so a consumer can swap one design for another.

/** A navigation item. With `href` it renders as a link, otherwise as a button. */
export interface NavItem {
  id: string
  label: string
  href?: string
  /** An icon component (lucide or any component taking `className`); hidden from assistive technology. */
  icon?: ComponentType<{ className?: string }>
  /** Count or short text shown after the label; `0` is not shown. */
  badge?: string | number
  /** One level of sub-items, rendered as a collapsible section. */
  items?: NavItem[]
  disabled?: boolean
}

export interface NavGroup {
  id?: string
  label?: string
  items: NavItem[]
}

/** The product shown at the top of a sidebar or a top nav. */
export interface AppBrand {
  name: string
  tagline?: string
  icon?: ComponentType<{ className?: string }>
  href?: string
}

/** The signed-in person. */
export interface AppUser {
  name: string
  role?: string
  email?: string
  avatarUrl?: string
}

/** One breadcrumb step; the last one is the current page and needs no `href`. */
export interface Crumb {
  label: string
  href?: string
}

/** Every item in every group, sub-items included, in reading order. */
export function flattenNav(groups: readonly NavGroup[]): NavItem[] {
  const out: NavItem[] = []
  const walk = (items: readonly NavItem[]) => {
    for (const item of items) {
      out.push(item)
      if (item.items) walk(item.items)
    }
  }
  for (const group of groups) walk(group.items)
  return out
}

export function findNavItem(
  groups: readonly NavGroup[],
  id: string | undefined,
): NavItem | undefined {
  if (!id) return undefined
  return flattenNav(groups).find((item) => item.id === id)
}

/** True when `item` or one of its sub-items has the id (used to open the active section). */
export function navItemContains(item: NavItem, id: string | undefined): boolean {
  if (!id) return false
  if (item.id === id) return true
  return item.items?.some((child) => navItemContains(child, id)) ?? false
}

export type StatTone = 'neutral' | 'normal' | 'abnormal' | 'critical'
export type StatTrend = 'up' | 'down' | 'flat'

/** Tone words; `neutral` shows no badge. Edit here to change them everywhere. */
export const statToneLabel: Record<StatTone, string> = {
  neutral: '',
  normal: 'Normal',
  abnormal: 'Attention',
  critical: 'Critical',
}

export const statTrendLabel: Record<StatTrend, string> = {
  up: 'up',
  down: 'down',
  flat: 'no change',
}

/** One KPI figure for a dashboard tile. */
export interface Stat {
  id?: string
  label: string
  /** A number is formatted with thousands separators; a string is shown verbatim ("12 min"). */
  value: number | string
  unit?: string
  /** Change since the reference described by `deltaLabel` ("since yesterday"). */
  delta?: number
  deltaLabel?: string
  /** Defaults to the sign of `delta`. Set it when "down" is the good direction and the colour must say so. */
  trend?: StatTrend
  tone?: StatTone
  /** One short line under the figure ("Target under 30 min"). */
  hint?: string
}

export function trendOf(delta: number | undefined): StatTrend | undefined {
  if (delta === undefined || Number.isNaN(delta)) return undefined
  if (delta > 0) return 'up'
  if (delta < 0) return 'down'
  return 'flat'
}

/** Signed delta with a real minus sign: "+4", "−2.5", "0". */
export function formatStatDelta(delta: number, unit?: string, locale = 'en-GB'): string {
  const abs = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(Math.abs(delta))
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : ''
  return unit ? `${sign}${abs} ${unit}` : `${sign}${abs}`
}

/** Thousands separators for numbers; strings verbatim. */
export function formatStatValue(value: number | string, locale = 'en-GB'): string {
  if (typeof value === 'string') return value
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value)
}
