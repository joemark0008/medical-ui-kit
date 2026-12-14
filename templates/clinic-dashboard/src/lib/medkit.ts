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
  /** Capacity the value is out of (28 beds): draws a meter from 0 to `max`. Numeric values only. */
  max?: number
  /** Goal the value is held against (30 min): a labelled tick on the meter. Numeric values only. */
  target?: number
}

export interface StatMeterScale {
  min: 0
  max: number
  value: number
  target?: number
  /** The meter in words: "24 of 28 beds; target 26". */
  text: string
}

/**
 * The scale a stat's meter is drawn on, or null when there is nothing to draw (a string value,
 * or neither a positive `max` nor a `target`). Without `max` the scale runs to 1.25 × the
 * larger of the value and the target.
 */
export function statMeter(stat: Stat, locale = 'en-GB'): StatMeterScale | null {
  if (typeof stat.value !== 'number' || Number.isNaN(stat.value)) return null
  const hasMax = stat.max !== undefined && stat.max > 0
  if (!hasMax && stat.target === undefined) return null
  const max = hasMax
    ? (stat.max as number)
    : Math.max(stat.value, stat.target as number, 0) * 1.25 || 1
  const f = (n: number) => formatStatValue(n, locale)
  const unit = stat.unit ? ` ${stat.unit}` : ''
  const parts = [hasMax ? `${f(stat.value)} of ${f(max)}${unit}` : `${f(stat.value)}${unit}`]
  if (stat.target !== undefined) parts.push(`target ${f(stat.target)}${unit}`)
  return { min: 0, max, value: stat.value, target: stat.target, text: parts.join('; ') }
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

// ---------------------------------------------------------------------------------------------
// Website records shared by the site blocks (header, hero, services, doctors, hours, locations,
// booking form, insurance, testimonials, FAQ, articles, footer). These describe the clinic, not a
// patient: marketing and information data only.

/** The organisation a public site belongs to: `AppBrand` plus an optional logo image. */
export interface SiteBrand extends AppBrand {
  /** Logo image; when absent, blocks show `icon` or the name. */
  logoUrl?: string
  /** Alt text for the logo; defaults to the name. */
  logoAlt?: string
}

/** A postal address. Omit what the site does not publish. */
export interface Address {
  line1: string
  line2?: string
  city: string
  /** State, province or region. */
  region?: string
  postalCode?: string
  country?: string
}

/** One line ("12 Rizal Ave, Quezon City 1100") or the lines as given, blanks dropped. */
export function formatAddress(address: Address, style: 'inline' | 'lines' = 'inline'): string {
  const locality = [address.city, address.region].filter(Boolean).join(', ')
  const cityLine = [locality, address.postalCode].filter(Boolean).join(' ')
  const lines = [address.line1, address.line2, cityLine, address.country].filter(
    (line): line is string => Boolean(line && line.trim()),
  )
  return lines.join(style === 'inline' ? ', ' : '\n')
}

/** 0 = Sunday … 6 = Saturday, as `Date#getDay`. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

/** Monday first, the order a weekly table reads in. Edit for a Sunday-first locale. */
export const weekdays: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 0]

export const weekdayLabel: Record<Weekday, string> = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
}

export const weekdayShortLabel: Record<Weekday, string> = {
  0: 'Sun',
  1: 'Mon',
  2: 'Tue',
  3: 'Wed',
  4: 'Thu',
  5: 'Fri',
  6: 'Sat',
}

/** A span of local clock time, `HH:MM` 24-hour; `close` of `24:00` means midnight. */
export interface HoursRange {
  open: string
  close: string
}

/** Hours of one weekday. No ranges means closed that day. */
export interface DayHours {
  day: Weekday
  ranges: HoursRange[]
  /** Short note for the day ("Walk-in only"). */
  note?: string
}

/** A date that departs from the weekly pattern: a holiday, a half day, an extra opening. */
export interface HoursException {
  /** `YYYY-MM-DD` in the location's time zone. */
  date: string
  /** What the day is ("Christmas Day", "Staff training"). */
  label: string
  /** Empty means closed all day. */
  ranges: HoursRange[]
}

export interface OpeningHours {
  /** One entry per weekday the site publishes; missing weekdays count as closed. */
  regular: DayHours[]
  exceptions?: HoursException[]
  /** IANA zone the clock times are in ("Asia/Manila"). Defaults to the viewer's zone. */
  timeZone?: string
  /** Hours outside the schedule that always apply ("Emergency department open 24 hours"). */
  emergency?: string
  note?: string
}

/** Minutes since midnight from `HH:MM`; `NaN` for anything else. */
export function minutesOf(clock: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(clock.trim())
  if (!match) return Number.NaN
  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (hours > 24 || minutes > 59 || (hours === 24 && minutes > 0)) return Number.NaN
  return hours * 60 + minutes
}

/** `HH:MM` → "08:00"; "24:00" → "00:00"; anything else verbatim. */
export function formatClock(clock: string, locale = 'en-GB'): string {
  const minutes = minutesOf(clock)
  if (Number.isNaN(minutes)) return clock
  const date = new Date(Date.UTC(2000, 0, 1, Math.floor(minutes / 60) % 24, minutes % 60))
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(date)
}

/** True for a range that covers the whole day (`00:00`–`24:00` or `00:00`–`00:00`). */
export function isAllDay(range: HoursRange): boolean {
  const open = minutesOf(range.open)
  const close = minutesOf(range.close)
  return open === 0 && (close === 24 * 60 || close === 0)
}

/** The words for a whole-day range. Edit here to change them everywhere. */
export const allDayLabel = 'Open 24 hours'

/** "08:00–17:00", or the all-day words for a whole-day range. */
export function formatHoursRange(range: HoursRange, locale = 'en-GB'): string {
  if (isAllDay(range)) return allDayLabel
  return `${formatClock(range.open, locale)}–${formatClock(range.close, locale)}`
}

/** "08:00–12:00, 13:00–17:00", or the closed word. */
export function formatHoursRanges(
  ranges: HoursRange[],
  locale = 'en-GB',
  closedLabel = 'Closed',
): string {
  if (ranges.length === 0) return closedLabel
  return ranges.map((range) => formatHoursRange(range, locale)).join(', ')
}

/** Weekday, `YYYY-MM-DD` and minutes since midnight of `now` in the hours' zone. */
export function localClock(
  now: DateInput,
  timeZone?: string,
): { day: Weekday; date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(toDate(now))
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? ''
  const dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const hour = Number(get('hour')) % 24
  return {
    day: (dayIndex < 0 ? 0 : dayIndex) as Weekday,
    date: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: hour * 60 + Number(get('minute')),
  }
}

/** The ranges in force on a date: the exception for that date when there is one, else the weekday's. */
export function hoursOn(
  hours: OpeningHours,
  date: string,
  day: Weekday,
): { ranges: HoursRange[]; exception?: HoursException; note?: string } {
  const exception = hours.exceptions?.find((entry) => entry.date === date)
  if (exception) return { ranges: exception.ranges, exception }
  const regular = hours.regular.find((entry) => entry.day === day)
  return { ranges: regular?.ranges ?? [], note: regular?.note }
}

export interface OpenState {
  open: boolean
  /** When open: the `HH:MM` the current range closes. */
  closes?: string
  /** When open: the current range covers the whole day, so nothing closes today. */
  allDay?: boolean
  /** When closed: the next `HH:MM` the site opens, and on which weekday. */
  opens?: string
  opensDay?: Weekday
  /** True when `opens` is later today. */
  opensToday?: boolean
  /** The exception in force today, if any. */
  exception?: HoursException
}

/**
 * Open or closed at `now`, with the closing time or the next opening within the coming week.
 * Exceptions are looked up by date for today only; later days use the weekly pattern.
 */
export function openState(hours: OpeningHours, now: DateInput = new Date()): OpenState {
  const clock = localClock(now, hours.timeZone)
  const today = hoursOn(hours, clock.date, clock.day)
  for (const range of today.ranges) {
    const open = minutesOf(range.open)
    const close = minutesOf(range.close)
    if (Number.isNaN(open) || Number.isNaN(close)) continue
    if (clock.minutes >= open && clock.minutes < close) {
      return {
        open: true,
        closes: range.close,
        allDay: isAllDay(range) || undefined,
        exception: today.exception,
      }
    }
  }
  const later = today.ranges
    .filter((range) => minutesOf(range.open) > clock.minutes)
    .sort((a, b) => minutesOf(a.open) - minutesOf(b.open))[0]
  if (later) {
    return {
      open: false,
      opens: later.open,
      opensDay: clock.day,
      opensToday: true,
      exception: today.exception,
    }
  }
  for (let offset = 1; offset <= 7; offset++) {
    const day = ((clock.day + offset) % 7) as Weekday
    const first = (hours.regular.find((entry) => entry.day === day)?.ranges ?? [])
      .slice()
      .sort((a, b) => minutesOf(a.open) - minutesOf(b.open))[0]
    if (first) return { open: false, opens: first.open, opensDay: day, exception: today.exception }
  }
  return { open: false, exception: today.exception }
}

/** A site the organisation receives patients at. */
export interface Location {
  id: string
  name: string
  address: Address
  phone?: string
  fax?: string
  email?: string
  /** Link to a map service for directions. */
  mapUrl?: string
  /** Embeddable map URL (an iframe source). */
  mapEmbedUrl?: string
  hours?: OpeningHours
  parking?: string
  /** Public transport notes. */
  transit?: string
  /** Access notes ("Step-free entrance on Mabini St"). */
  accessibility?: string
  /** Names of services offered here. */
  services?: string[]
  /** The main site; listed first. */
  primary?: boolean
}

/** Primary first, input order kept otherwise. */
export function sortLocations<T extends Pick<Location, 'primary'>>(locations: T[]): T[] {
  return locations
    .map((location, index) => ({ location, index }))
    .sort(
      (a, b) =>
        Number(Boolean(b.location.primary)) - Number(Boolean(a.location.primary)) ||
        a.index - b.index,
    )
    .map((entry) => entry.location)
}

/** A service or specialty the organisation offers. */
export interface Service {
  id: string
  name: string
  /** One or two sentences, no clinical claims. */
  summary?: string
  /** Grouping ("Diagnostics", "Women's health"). */
  department?: string
  icon?: ComponentType<{ className?: string }>
  href?: string
  featured?: boolean
}

export interface ServiceGroup {
  department: string
  services: Service[]
}

export const ungroupedDepartment = 'Other services'

/** Services by department in first-seen order; those without one last under `ungroupedDepartment`. */
export function groupServices(services: Service[]): ServiceGroup[] {
  const groups = new Map<string, Service[]>()
  for (const service of services) {
    const key = service.department ?? ungroupedDepartment
    const list = groups.get(key)
    if (list) list.push(service)
    else groups.set(key, [service])
  }
  const other = groups.get(ungroupedDepartment)
  groups.delete(ungroupedDepartment)
  const out = Array.from(groups, ([department, items]) => ({ department, services: items }))
  if (other) out.push({ department: ungroupedDepartment, services: other })
  return out
}

export type PractitionerGender = 'female' | 'male' | 'other'

export const practitionerGenderLabel: Record<PractitionerGender, string> = {
  female: 'Female',
  male: 'Male',
  other: 'Other',
}

/** A clinician on the public site. */
export interface Practitioner {
  id: string
  name: string
  /** Post-nominals ("MD, FPCP"). */
  credentials?: string
  /** Role as the site names it ("Consultant cardiologist"). */
  title?: string
  specialties: string[]
  languages?: string[]
  gender?: PractitionerGender
  /** Ids of the `Location`s the practitioner sees patients at. */
  locationIds?: string[]
  /** Shown as words; omit to say nothing. */
  acceptingNewPatients?: boolean
  telehealth?: boolean
  photoUrl?: string
  bio?: string
  profileHref?: string
  bookHref?: string
}

export interface MatchPractitionersOptions {
  /** Free text against name, title, credentials, specialties and languages. */
  query?: string
  specialty?: string
  locationId?: string
  language?: string
  gender?: PractitionerGender
  acceptingNewPatients?: boolean
}

function fold(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

/** Client-side filter for a directory; every given option must match. */
export function matchPractitioners<T extends Practitioner>(
  practitioners: T[],
  options: MatchPractitionersOptions,
): T[] {
  const query = options.query ? fold(options.query).trim() : ''
  return practitioners.filter((p) => {
    if (options.specialty && !p.specialties.includes(options.specialty)) return false
    if (options.locationId && !(p.locationIds ?? []).includes(options.locationId)) return false
    if (options.language && !(p.languages ?? []).includes(options.language)) return false
    if (options.gender && p.gender !== options.gender) return false
    if (
      options.acceptingNewPatients !== undefined &&
      p.acceptingNewPatients !== options.acceptingNewPatients
    ) {
      return false
    }
    if (!query) return true
    const haystack = fold(
      [p.name, p.title, p.credentials, ...p.specialties, ...(p.languages ?? [])]
        .filter(Boolean)
        .join(' '),
    )
    return query.split(/\s+/).every((term) => haystack.includes(term))
  })
}

/** Distinct values of a list field across practitioners, in first-seen order. */
export function practitionerFacets(
  practitioners: readonly Practitioner[],
  field: 'specialties' | 'languages',
): string[] {
  const seen = new Set<string>()
  for (const p of practitioners) for (const value of p[field] ?? []) seen.add(value)
  return Array.from(seen)
}

/** An accredited insurer, HMO or scheme the organisation accepts. */
export interface Insurer {
  id: string
  name: string
  /** Grouping ("HMO", "Government", "International"). */
  group?: string
  /** Plans or products accepted, when not all. */
  plans?: string[]
  note?: string
  href?: string
}

export interface InsurerGroup {
  group: string
  insurers: Insurer[]
}

export const ungroupedInsurerGroup = 'Other'

/** Insurers by group in first-seen order, sorted by name within; ungrouped last. */
export function groupInsurers(insurers: Insurer[]): InsurerGroup[] {
  const groups = new Map<string, Insurer[]>()
  for (const insurer of insurers) {
    const key = insurer.group ?? ungroupedInsurerGroup
    const list = groups.get(key)
    if (list) list.push(insurer)
    else groups.set(key, [insurer])
  }
  const other = groups.get(ungroupedInsurerGroup)
  groups.delete(ungroupedInsurerGroup)
  const byName = (a: Insurer, b: Insurer) => a.name.localeCompare(b.name)
  const out = Array.from(groups, ([group, items]) => ({ group, insurers: items.sort(byName) }))
  if (other) out.push({ group: ungroupedInsurerGroup, insurers: other.sort(byName) })
  return out
}

/** Insurers whose name, group, plans or note contain every word of `query`. */
export function matchInsurers<T extends Insurer>(insurers: T[], query: string): T[] {
  const terms = fold(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return insurers
  return insurers.filter((insurer) => {
    const haystack = fold(
      [insurer.name, insurer.group, insurer.note, ...(insurer.plans ?? [])]
        .filter(Boolean)
        .join(' '),
    )
    return terms.every((term) => haystack.includes(term))
  })
}

export type Rating = 1 | 2 | 3 | 4 | 5

/** "4 out of 5 stars". */
export function ratingLabel(rating: Rating): string {
  return `${rating} out of 5 stars`
}

/** A published patient review. Consent to publish is the site's responsibility. */
export interface Testimonial {
  id: string
  quote: string
  /** How the site credits it ("M. S., Quezon City", "Verified patient"). */
  author: string
  rating?: Rating
  /** Where it came from ("Google", "Patient survey"). */
  source?: string
  date?: DateInput
  /** The service or clinician it concerns. */
  context?: string
  href?: string
}

export interface FaqEntry {
  id: string
  question: string
  answer: string
  /** Grouping ("Appointments", "Billing"). */
  topic?: string
}

export interface FaqGroup {
  topic: string
  entries: FaqEntry[]
}

export const ungroupedFaqTopic = 'General'

/** Entries by topic in first-seen order; those without one last under `ungroupedFaqTopic`. */
export function groupFaq(entries: FaqEntry[]): FaqGroup[] {
  const groups = new Map<string, FaqEntry[]>()
  for (const entry of entries) {
    const key = entry.topic ?? ungroupedFaqTopic
    const list = groups.get(key)
    if (list) list.push(entry)
    else groups.set(key, [entry])
  }
  const other = groups.get(ungroupedFaqTopic)
  groups.delete(ungroupedFaqTopic)
  const out = Array.from(groups, ([topic, items]) => ({ topic, entries: items }))
  if (other) out.push({ topic: ungroupedFaqTopic, entries: other })
  return out
}

/** A health-information article teaser. */
export interface HealthArticle {
  id: string
  title: string
  summary?: string
  href: string
  author?: string
  /** The clinician who reviewed the content, shown with `reviewedAt`. */
  reviewedBy?: string
  reviewedAt?: DateInput
  publishedAt?: DateInput
  /** Estimated reading time; see `readingMinutes`. */
  readingMinutes?: number
  imageUrl?: string
  imageAlt?: string
  topic?: string
}

/** Minutes to read `text` at `wordsPerMinute`, at least 1. */
export function readingMinutes(text: string, wordsPerMinute = 200): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

/** A credential the site shows for trust ("DOH licensed", "JCI accredited"). */
export interface Accreditation {
  label: string
  href?: string
  logoUrl?: string
}

export type PatientType = 'new' | 'returning'

export const patientTypeLabel: Record<PatientType, string> = {
  new: 'New patient',
  returning: 'Returning patient',
}

export type PreferredTime = 'morning' | 'afternoon' | 'evening' | 'any'

export const preferredTimes: readonly PreferredTime[] = ['morning', 'afternoon', 'evening', 'any']

export const preferredTimeLabel: Record<PreferredTime, string> = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
  any: 'Any time',
}

/** What the appointment request form submits. Not a booking: the clinic confirms separately. */
export interface AppointmentRequest {
  name: string
  phone: string
  email?: string
  patientType: PatientType
  /** Reason for the visit, free text, no clinical detail required. */
  reason: string
  serviceId?: string
  practitionerId?: string
  locationId?: string
  /** `YYYY-MM-DD`. */
  preferredDate?: string
  preferredTime?: PreferredTime
  note?: string
  /** The person agreed to be contacted and to the privacy notice. */
  consent: boolean
}

// ---------------------------------------------------------------------------------------------
// Phase 4 records: schedule resources, fluid balance, growth measurements against a reference
// the application supplies, discharge summaries and the intake and consent forms. Presentation
// data only: the application validates every clinical value.

/** A column of a schedule: a clinician, a room or a device appointments are booked against. */
export interface ScheduleResource {
  id: string
  name: string
  /** "Clinician", "Room", ... */
  kind?: string
  /** Hex or token-free colour hint is deliberately absent: columns are told apart by label. */
  note?: string
}

/** `YYYY-MM-DD` of a timestamp in a zone (defaults to the viewer's). */
export function dayKey(value: DateInput, timeZone?: string): string {
  return localClock(value, timeZone).date
}

/** Minutes since local midnight of a timestamp in a zone. */
export function minutesSinceMidnight(value: DateInput, timeZone?: string): number {
  return localClock(value, timeZone).minutes
}

export type FluidDirection = 'intake' | 'output'

export const fluidDirectionLabel: Record<FluidDirection, string> = {
  intake: 'Intake',
  output: 'Output',
}

export type FluidIntakeKind = 'oral' | 'iv' | 'enteral' | 'blood' | 'other-intake'
export type FluidOutputKind = 'urine' | 'stool' | 'emesis' | 'drain' | 'blood-loss' | 'other-output'
export type FluidKind = FluidIntakeKind | FluidOutputKind

export const fluidKindLabel: Record<FluidKind, string> = {
  oral: 'Oral',
  iv: 'IV fluids',
  enteral: 'Enteral',
  blood: 'Blood products',
  'other-intake': 'Other intake',
  urine: 'Urine',
  stool: 'Stool',
  emesis: 'Emesis',
  drain: 'Drain',
  'blood-loss': 'Blood loss',
  'other-output': 'Other output',
}

export const fluidKindDirection: Record<FluidKind, FluidDirection> = {
  oral: 'intake',
  iv: 'intake',
  enteral: 'intake',
  blood: 'intake',
  'other-intake': 'intake',
  urine: 'output',
  stool: 'output',
  emesis: 'output',
  drain: 'output',
  'blood-loss': 'output',
  'other-output': 'output',
}

/** One recorded volume. `kind` decides the direction unless `direction` is given (custom kinds). */
export interface FluidEntry {
  id?: string
  at: DateInput
  kind: FluidKind | (string & {})
  direction?: FluidDirection
  /** Shown instead of the kind's word, e.g. "0.9% NaCl". */
  label?: string
  volumeMl: number
  route?: string
  recordedBy?: string
  note?: string
}

export function fluidDirectionOf(entry: Pick<FluidEntry, 'kind' | 'direction'>): FluidDirection {
  if (entry.direction) return entry.direction
  return (fluidKindDirection as Record<string, FluidDirection | undefined>)[entry.kind] ?? 'intake'
}

export interface FluidSummary {
  intakeMl: number
  outputMl: number
  /** intake minus output */
  balanceMl: number
}

export function summarizeFluids(entries: readonly FluidEntry[]): FluidSummary {
  let intakeMl = 0
  let outputMl = 0
  for (const entry of entries) {
    if (fluidDirectionOf(entry) === 'intake') intakeMl += entry.volumeMl
    else outputMl += entry.volumeMl
  }
  return { intakeMl, outputMl, balanceMl: intakeMl - outputMl }
}

export interface FluidKindTotal {
  kind: string
  label: string
  direction: FluidDirection
  volumeMl: number
  count: number
}

/** Totals per kind, intake kinds first, in first-seen order. */
export function fluidsByKind(entries: readonly FluidEntry[]): FluidKindTotal[] {
  const totals = new Map<string, FluidKindTotal>()
  for (const entry of entries) {
    const key = String(entry.kind)
    const existing = totals.get(key)
    if (existing) {
      existing.volumeMl += entry.volumeMl
      existing.count += 1
    } else {
      totals.set(key, {
        kind: key,
        label: (fluidKindLabel as Record<string, string | undefined>)[key] ?? entry.label ?? key,
        direction: fluidDirectionOf(entry),
        volumeMl: entry.volumeMl,
        count: 1,
      })
    }
  }
  const list = Array.from(totals.values())
  return [
    ...list.filter((t) => t.direction === 'intake'),
    ...list.filter((t) => t.direction === 'output'),
  ]
}

/** "+350 mL", "−120 mL", "0 mL" with a real minus sign. */
export function formatMl(volumeMl: number, signed = false, locale = 'en-GB'): string {
  const abs = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Math.abs(volumeMl))
  const sign = !signed ? (volumeMl < 0 ? '−' : '') : volumeMl > 0 ? '+' : volumeMl < 0 ? '−' : ''
  return `${sign}${abs} mL`
}

export type GrowthMeasure = 'weight' | 'length' | 'headCircumference' | 'bmi'

export const growthMeasureLabel: Record<GrowthMeasure, string> = {
  weight: 'Weight',
  length: 'Length / height',
  headCircumference: 'Head circumference',
  bmi: 'BMI',
}

export const growthMeasureUnit: Record<GrowthMeasure, string> = {
  weight: 'kg',
  length: 'cm',
  headCircumference: 'cm',
  bmi: 'kg/m²',
}

/** One measurement of a child, by age in months (fractions allowed). */
export interface GrowthMeasurement {
  ageMonths: number
  value: number
  takenAt?: DateInput
  note?: string
}

export interface GrowthCurvePoint {
  ageMonths: number
  value: number
}

/** One percentile line of a reference, points by increasing age. */
export interface GrowthCurve {
  /** 3, 15, 50, 85, 97 ... */
  percentile: number
  points: GrowthCurvePoint[]
}

/**
 * A reference chart the application supplies (WHO, CDC or local tables). MedKit ships none:
 * demo references are illustrative shapes, never clinical data.
 */
export interface GrowthReference {
  measure: GrowthMeasure
  sex: PatientSex
  /** Shown on the chart ("WHO 2006", "Illustrative demo curves"). */
  source: string
  curves: GrowthCurve[]
  /** Age span the reference covers, in months. */
  ageRange?: [number, number]
}

/** Linear interpolation of a curve at an age; undefined outside the curve's span. */
export function interpolateCurve(curve: GrowthCurve, ageMonths: number): number | undefined {
  const points = curve.points
  if (points.length === 0) return undefined
  if (ageMonths < points[0]!.ageMonths || ageMonths > points[points.length - 1]!.ageMonths) {
    return undefined
  }
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!
    const b = points[i]!
    if (ageMonths <= b.ageMonths) {
      if (b.ageMonths === a.ageMonths) return b.value
      const t = (ageMonths - a.ageMonths) / (b.ageMonths - a.ageMonths)
      return a.value + (b.value - a.value) * t
    }
  }
  return points[points.length - 1]!.value
}

/**
 * Approximate percentile of a value at an age, interpolated between the reference's curves;
 * clamped to the lowest and highest curve. A display aid, not a clinical calculation.
 */
export function percentileOf(
  reference: Pick<GrowthReference, 'curves'>,
  ageMonths: number,
  value: number,
): number | undefined {
  const curves = reference.curves
    .map((curve) => ({ percentile: curve.percentile, value: interpolateCurve(curve, ageMonths) }))
    .filter((entry): entry is { percentile: number; value: number } => entry.value !== undefined)
    .sort((a, b) => a.percentile - b.percentile)
  if (curves.length === 0) return undefined
  if (value <= curves[0]!.value) return curves[0]!.percentile
  const last = curves[curves.length - 1]!
  if (value >= last.value) return last.percentile
  for (let i = 1; i < curves.length; i++) {
    const a = curves[i - 1]!
    const b = curves[i]!
    if (value <= b.value) {
      const t = (value - a.value) / (b.value - a.value)
      return Math.round(a.percentile + (b.percentile - a.percentile) * t)
    }
  }
  return last.percentile
}

/** "2 y 3 m", "7 m", "3 w" for infants under two months. */
export function formatAgeMonths(ageMonths: number): string {
  if (ageMonths < 2) return `${Math.round((ageMonths * 52) / 12)} w`
  const years = Math.floor(ageMonths / 12)
  const months = Math.round(ageMonths - years * 12)
  if (years === 0) return `${months} m`
  return months === 0 ? `${years} y` : `${years} y ${months} m`
}

export type DischargeDisposition =
  | 'home'
  | 'home-with-services'
  | 'rehabilitation'
  | 'nursing-facility'
  | 'transfer'
  | 'against-advice'
  | 'deceased'

export const dischargeDispositions: readonly DischargeDisposition[] = [
  'home',
  'home-with-services',
  'rehabilitation',
  'nursing-facility',
  'transfer',
  'against-advice',
  'deceased',
]

export const dischargeDispositionLabel: Record<DischargeDisposition, string> = {
  home: 'Home',
  'home-with-services': 'Home with services',
  rehabilitation: 'Rehabilitation facility',
  'nursing-facility': 'Nursing facility',
  transfer: 'Transferred to another hospital',
  'against-advice': 'Left against medical advice',
  deceased: 'Deceased',
}

export type DischargeMedicationChange = 'new' | 'continued' | 'changed' | 'stopped'

export const dischargeMedicationChangeLabel: Record<DischargeMedicationChange, string> = {
  new: 'New',
  continued: 'Continue',
  changed: 'Changed',
  stopped: 'Stop',
}

export interface DischargeMedication {
  name: string
  /** "500 mg twice daily for 5 days" */
  instructions?: string
  change: DischargeMedicationChange
  reason?: string
}

export interface FollowUp {
  /** "Dr. A. Reyes, Cardiology" or "Family doctor" */
  with: string
  /** "In 2 weeks", or a date. */
  when: string | DateInput
  note?: string
}

export interface DischargeSummaryRecord {
  id?: string
  patient?: Patient
  admittedAt: DateInput
  dischargedAt: DateInput
  attending: string
  service?: string
  disposition: DischargeDisposition
  primaryDiagnosis: string
  secondaryDiagnoses?: string[]
  procedures?: string[]
  /** Plain text; blank lines separate paragraphs. */
  hospitalCourse: string
  conditionAtDischarge?: string
  medications?: DischargeMedication[]
  followUp?: FollowUp[]
  /** Patient instructions, one per line item. */
  instructions?: string[]
  /** Results still outstanding at discharge. */
  pendingResults?: string[]
  /** Reasons to seek care, in words. */
  returnPrecautions?: string[]
  status?: NoteStatus
  signedAt?: DateInput
  cosigner?: string
}

/** Medications grouped by change, new first, stopped last. */
export function groupDischargeMedications(
  medications: readonly DischargeMedication[],
): { change: DischargeMedicationChange; label: string; medications: DischargeMedication[] }[] {
  const order: DischargeMedicationChange[] = ['new', 'changed', 'continued', 'stopped']
  return order
    .map((change) => ({
      change,
      label: dischargeMedicationChangeLabel[change],
      medications: medications.filter((m) => m.change === change),
    }))
    .filter((group) => group.medications.length > 0)
}

/** What the intake form collects. Free text for history: no coded clinical data is required. */
export interface IntakeFormValues {
  name: string
  dateOfBirth: string
  sex?: PatientSex
  phone: string
  email?: string
  address?: string
  emergencyContactName: string
  emergencyContactRelationship?: string
  emergencyContactPhone: string
  payer?: string
  memberId?: string
  reasonForVisit: string
  allergies?: string
  medications?: string
  conditions?: string
  /** True when the person states they have no known allergies. */
  noKnownAllergies?: boolean
  preferredLanguage?: string
  interpreterNeeded?: boolean
  consentToTreat: boolean
  privacyAcknowledged: boolean
}

/** One statement the person must acknowledge on a consent form. */
export interface ConsentStatement {
  id: string
  text: string
  /** Defaults to true. */
  required?: boolean
}

export type ConsentDecision = 'consent' | 'decline'

export const consentDecisionLabel: Record<ConsentDecision, string> = {
  consent: 'I consent',
  decline: 'I decline',
}

/** What the consent form submits. */
export interface ConsentFormValues {
  decision: ConsentDecision
  /** Ids of the statements acknowledged. */
  acknowledged: string[]
  signatureName: string
  /** The person signing when not the patient ("Parent", "Legal guardian"). */
  signerRelationship?: string
  interpreterName?: string
  witnessName?: string
  signedAt: string
  note?: string
}

// ---------------------------------------------------------------------------------------------
// Phase 6 records: patient registration and the sign-in pages. Presentation data only: the
// application owns identity, sessions and password policy; these shapes are what the forms
// submit and the rules they can show.

/** How a person prefers to be reached. */
export type ContactMethod = 'phone' | 'sms' | 'email' | 'mail'

export const contactMethods: ContactMethod[] = ['phone', 'sms', 'email', 'mail']

export const contactMethodLabel: Record<ContactMethod, string> = {
  phone: 'Phone call',
  sms: 'Text message',
  email: 'Email',
  mail: 'Post',
}

/**
 * What the patient registration form submits: the administrative record the front desk
 * creates. Clinical history is the intake form's job (`IntakeFormValues`).
 */
export interface PatientRegistration {
  familyName: string
  givenName: string
  middleName?: string
  /** `YYYY-MM-DD`. */
  dateOfBirth: string
  sex: PatientSex
  /** Record number when the registrar assigns it; left out when the system does. */
  mrn?: string
  /** Any other identifier shown verbatim (national ID, health card number). */
  nationalId?: string
  phone: string
  email?: string
  preferredContact?: ContactMethod
  address?: Address
  emergencyContactName: string
  emergencyContactRelationship?: string
  emergencyContactPhone: string
  payer?: string
  memberId?: string
  groupNumber?: string
  /** The person the policy is in the name of, when not the patient. */
  policyHolderName?: string
  primaryClinician?: string
  preferredLanguage?: string
  interpreterNeeded?: boolean
  privacyAcknowledged: boolean
  /** Consent to appointment reminders by the preferred method. */
  reminderConsent?: boolean
}

/** "Given Middle Family" with blanks dropped. */
export function registrationDisplayName(
  registration: Pick<PatientRegistration, 'givenName' | 'middleName' | 'familyName'>,
): string {
  return [registration.givenName, registration.middleName, registration.familyName]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(' ')
}

/** The `Patient` record the list items show, from a registration and the record number. */
export function patientFromRegistration(registration: PatientRegistration, mrn?: string): Patient {
  return {
    name: registrationDisplayName(registration),
    mrn: mrn ?? registration.mrn ?? '',
    dateOfBirth: registration.dateOfBirth,
    sex: registration.sex,
  }
}

/** What the sign-in form submits. */
export interface LoginValues {
  /** Email or username, as typed. */
  identifier: string
  password: string
  remember: boolean
}

/** One rule a new password must meet; `test` says whether it does. */
export interface PasswordRule {
  id: string
  /** The rule in words ("At least 12 characters"). */
  label: string
  test: (password: string) => boolean
}

/** Presentation defaults: the application's policy decides. */
export const defaultPasswordRules: PasswordRule[] = [
  { id: 'length', label: 'At least 12 characters', test: (p) => p.length >= 12 },
  { id: 'letter', label: 'A letter', test: (p) => /\p{L}/u.test(p) },
  { id: 'number', label: 'A number', test: (p) => /\d/.test(p) },
]

/** The rules a password does not meet, in the order given. */
export function passwordRuleFailures(
  password: string,
  rules: PasswordRule[] = defaultPasswordRules,
): PasswordRule[] {
  return rules.filter((rule) => !rule.test(password))
}

/**
 * A contact to show without giving it away: an email keeps its first letter and domain
 * ("m•••@example.com"), anything else keeps its last four characters ("••• 1234").
 */
export function maskContact(value: string): string {
  const trimmed = value.trim()
  const at = trimmed.indexOf('@')
  if (at > 0) return `${trimmed[0]}•••${trimmed.slice(at)}`
  const digits = trimmed.replace(/\s+/g, '')
  return digits.length > 4 ? `••• ${digits.slice(-4)}` : trimmed
}

// ---------------------------------------------------------------------------------------------
// Phase 7 records: account setup and two-factor, emergency contacts and coverage, scored
// questionnaires, referrals and prescriptions, messaging, the waiting room queue, invoices
// and the audit log. Scores and totals are arithmetic on what the application supplies.

/** What the account setup form (invite acceptance) submits. */
export interface AccountSetupValues {
  name: string
  email: string
  password: string
  /** Chosen from the roles offered, when any are. */
  role?: string
  termsAccepted: boolean
}

/** What an authenticator app needs, as the application generates it. */
export interface TwoFactorSetup {
  /** The shared secret, shown for manual entry. */
  secret: string
  /** `otpauth://` URI or any image URL the QR code renders. */
  qrCodeUrl?: string
  /** Account label shown next to the QR code ("MedKit (dr.santos)"). */
  account?: string
  /** One-time recovery codes, shown once. */
  recoveryCodes: string[]
}

/** Someone to call about the patient. */
export interface EmergencyContact {
  id?: string
  name: string
  relationship?: string
  phone: string
  alternatePhone?: string
  email?: string
  address?: Address
  /** Call this one first. */
  primary?: boolean
  /** Preferred language, when it differs from the patient's. */
  language?: string
  note?: string
}

/** Primary first, then the order given. */
export function sortEmergencyContacts(contacts: EmergencyContact[]): EmergencyContact[] {
  return [...contacts].sort((a, b) => Number(Boolean(b.primary)) - Number(Boolean(a.primary)))
}

export type CoverageStatus = 'active' | 'pending' | 'inactive' | 'expired'

export const coverageStatusLabel: Record<CoverageStatus, string> = {
  active: 'Active',
  pending: 'Pending verification',
  inactive: 'Inactive',
  expired: 'Expired',
}

export type CoveragePriority = 'primary' | 'secondary' | 'tertiary'

export const coveragePriorityLabel: Record<CoveragePriority, string> = {
  primary: 'Primary',
  secondary: 'Secondary',
  tertiary: 'Tertiary',
}

/** One insurance plan the patient is covered by. */
export interface InsuranceCoverage {
  id?: string
  payer: string
  planName?: string
  memberId: string
  groupNumber?: string
  policyHolderName?: string
  /** "Self", "Spouse", "Parent". */
  policyHolderRelationship?: string
  /** Defaults to `active`. */
  status?: CoverageStatus
  /** Defaults to `primary`. */
  priority?: CoveragePriority
  effectiveFrom?: DateInput
  effectiveTo?: DateInput
  /** Copay text as the card states it ("$25 office visit"). */
  copay?: string
  payerPhone?: string
  note?: string
}

const coveragePriorityOrder: CoveragePriority[] = ['primary', 'secondary', 'tertiary']

/** Primary, secondary, tertiary; stable within a priority. */
export function sortCoverage(coverage: InsuranceCoverage[]): InsuranceCoverage[] {
  return [...coverage].sort(
    (a, b) =>
      coveragePriorityOrder.indexOf(a.priority ?? 'primary') -
      coveragePriorityOrder.indexOf(b.priority ?? 'primary'),
  )
}

/** One answer choice of a questionnaire question. */
export interface QuestionnaireOption {
  value: number
  label: string
}

export interface QuestionnaireQuestion {
  id: string
  text: string
  /** Defaults to the questionnaire's `options`. */
  options?: QuestionnaireOption[]
  /** Defaults to true. */
  required?: boolean
}

/** A score range in words ("10–14: moderate"). The application supplies the bands. */
export interface ScoreBand {
  min: number
  max: number
  label: string
}

/** A scored screening questionnaire as the application defines it. */
export interface Questionnaire {
  id: string
  title: string
  instructions?: string
  /** Answer choices shared by every question (a Likert scale). */
  options: QuestionnaireOption[]
  questions: QuestionnaireQuestion[]
  /** Bands the total score is described by; without them, only the number is shown. */
  bands?: ScoreBand[]
  /** Who it is attributed to, named on the form. */
  source?: string
}

export interface QuestionnaireResponse {
  questionnaireId: string
  /** Question id to the chosen option value. */
  answers: Record<string, number>
  score: number
  /** The band the score falls in, when bands were given. */
  band?: string
  answeredAt?: string
}

/** Sum of the answers given and the band it falls in. */
export function scoreQuestionnaire(
  questionnaire: Pick<Questionnaire, 'bands'>,
  answers: Record<string, number | undefined>,
): { score: number; band?: string } {
  const score = Object.values(answers).reduce<number>((sum, v) => sum + (v ?? 0), 0)
  const band = questionnaire.bands?.find((b) => score >= b.min && score <= b.max)?.label
  return { score, band }
}

/** What the referral form submits. */
export interface ReferralValues {
  /** Specialty or service referred to. */
  specialty: string
  /** A named clinician or clinic, when known. */
  recipient?: string
  priority: OrderPriority
  reason: string
  clinicalSummary?: string
  /** Questions the referrer wants answered. */
  question?: string
  /** `YYYY-MM-DD` the patient should be seen by, when one applies. */
  seeBy?: string
  /** Patient has been told and agrees. */
  patientInformed: boolean
}

/** What the prescription form submits. */
export interface PrescriptionValues {
  medication: string
  dose: string
  /** As chosen from the routes offered. */
  route: string
  frequency: string
  /** Duration in days, when the course is fixed. */
  durationDays?: number
  quantity?: string
  refills: number
  instructions?: string
  indication?: string
  substitutionAllowed: boolean
  asNeeded: boolean
}

/** Routes offered by default; the application edits the list. */
export const prescriptionRoutes: string[] = [
  'Oral',
  'Sublingual',
  'Topical',
  'Inhaled',
  'Intranasal',
  'Ophthalmic',
  'Otic',
  'Rectal',
  'Subcutaneous',
  'Intramuscular',
  'Intravenous',
]

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed'

export const messageStatusLabel: Record<MessageStatus, string> = {
  sending: 'Sending',
  sent: 'Sent',
  delivered: 'Delivered',
  read: 'Read',
  failed: 'Not sent',
}

export interface MessageAttachment {
  name: string
  href?: string
  /** "PDF, 240 KB". */
  detail?: string
}

/** One message of a secure thread. */
export interface Message {
  id: string
  author: { name: string; role?: string; avatarUrl?: string }
  sentAt: DateInput
  body: string
  /** Sent by the viewer: shown on the other side. */
  mine?: boolean
  status?: MessageStatus
  attachments?: MessageAttachment[]
}

/** Messages grouped by day in time order, for day separators. */
export function groupMessagesByDay(
  messages: Message[],
  timeZone?: string,
): { day: string; messages: Message[] }[] {
  const groups: { day: string; messages: Message[] }[] = []
  for (const message of [...messages].sort(
    (a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime(),
  )) {
    const day = dayKey(message.sentAt, timeZone)
    const last = groups[groups.length - 1]
    if (last && last.day === day) last.messages.push(message)
    else groups.push({ day, messages: [message] })
  }
  return groups
}

export type QueueStatus = 'waiting' | 'called' | 'in-progress' | 'done' | 'skipped'

export const queueStatusLabel: Record<QueueStatus, string> = {
  waiting: 'Waiting',
  called: 'Now serving',
  'in-progress': 'In progress',
  done: 'Done',
  skipped: 'Skipped',
}

/** One ticket in a waiting room queue. Tickets carry numbers, never patient names. */
export interface QueueTicket {
  id?: string
  /** "A-042". */
  number: string
  status: QueueStatus
  /** Counter, room or window the ticket is called to. */
  station?: string
  issuedAt?: DateInput
  calledAt?: DateInput
  /** Priority lane ("Senior", "PWD", "Emergency"), shown in words. */
  lane?: string
}

/** Called tickets first (latest call first), then waiting in issue order; done and skipped last. */
export function sortQueue(tickets: QueueTicket[]): QueueTicket[] {
  const rank: Record<QueueStatus, number> = {
    called: 0,
    'in-progress': 1,
    waiting: 2,
    done: 3,
    skipped: 4,
  }
  const time = (v?: DateInput) => (v ? new Date(v).getTime() : 0)
  return [...tickets].sort((a, b) => {
    const r = rank[a.status] - rank[b.status]
    if (r !== 0) return r
    if (a.status === 'called') return time(b.calledAt) - time(a.calledAt)
    return time(a.issuedAt) - time(b.issuedAt)
  })
}

export type InvoiceStatus = 'draft' | 'issued' | 'partially-paid' | 'paid' | 'overdue' | 'void'

export const invoiceStatusLabel: Record<InvoiceStatus, string> = {
  draft: 'Draft',
  issued: 'Issued',
  'partially-paid': 'Partially paid',
  paid: 'Paid',
  overdue: 'Overdue',
  void: 'Void',
}

export interface InvoiceLine {
  id?: string
  description: string
  /** Billing code shown verbatim. */
  code?: string
  quantity: number
  /** Price of one, in the invoice's currency. */
  unitAmount: number
}

/** A bill for a visit or a period. Amounts are numbers in `currency`. */
export interface InvoiceRecord {
  number: string
  status: InvoiceStatus
  /** ISO 4217 code, for formatting. */
  currency: string
  issuedAt: DateInput
  dueAt?: DateInput
  lines: InvoiceLine[]
  /** Amount the payer covers. */
  payerShare?: number
  /** Payments received so far. */
  paid?: number
  payerName?: string
  note?: string
}

export interface InvoiceTotals {
  subtotal: number
  payerShare: number
  patientShare: number
  paid: number
  balance: number
}

export function invoiceTotals(invoice: InvoiceRecord): InvoiceTotals {
  const subtotal = invoice.lines.reduce((sum, l) => sum + l.quantity * l.unitAmount, 0)
  const payerShare = Math.min(invoice.payerShare ?? 0, subtotal)
  const patientShare = subtotal - payerShare
  const paid = invoice.paid ?? 0
  return { subtotal, payerShare, patientShare, paid, balance: Math.max(patientShare - paid, 0) }
}

export function formatMoney(amount: number, currency: string, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)
}

export type AuditAction =
  'view' | 'create' | 'update' | 'delete' | 'print' | 'export' | 'sign-in' | 'sign-out' | 'denied'

export const auditActionLabel: Record<AuditAction, string> = {
  view: 'Viewed',
  create: 'Created',
  update: 'Updated',
  delete: 'Deleted',
  print: 'Printed',
  export: 'Exported',
  'sign-in': 'Signed in',
  'sign-out': 'Signed out',
  denied: 'Access denied',
}

/** One entry of the access log. */
export interface AuditEvent {
  id: string
  at: DateInput
  actor: { name: string; role?: string }
  action: AuditAction
  /** What was touched ("Patient MRN-00042", "Lab result 8812"). */
  subject: string
  detail?: string
  /** Where from, as the application records it. */
  source?: string
}

// Permissions: what each role may do in the application. The application owns the catalogue
// of permissions, the roles and saving; the components only show and edit the grants.

/** One thing a role may be allowed to do ("View patient charts"). */
export interface Permission {
  /** Opaque id the application checks, e.g. "patients.read". */
  id: string
  label: string
  description?: string
  /** Module it belongs to ("Patients", "Orders"); ungrouped ones fall under "General". */
  group?: string
  /** Deleting, exporting, break-glass: shown with a "Sensitive" cue. */
  sensitive?: boolean
}

/** A role permissions are granted to ("Nurse", "Billing clerk"). */
export interface PermissionRole {
  id: string
  name: string
  description?: string
  /** Fixed by the system (e.g. Administrator): its grants are shown but cannot be changed. */
  locked?: boolean
}

/** Granted permission ids per role id. */
export type PermissionGrants = Record<string, string[]>

export interface PermissionGroup {
  name: string
  permissions: Permission[]
}

/** Groups permissions by `group` in first-seen order; ungrouped ones go under `fallback`. */
export function groupPermissions(
  permissions: Permission[],
  fallback = 'General',
): PermissionGroup[] {
  const groups = new Map<string, Permission[]>()
  for (const permission of permissions) {
    const name = permission.group?.trim() || fallback
    const list = groups.get(name)
    if (list) list.push(permission)
    else groups.set(name, [permission])
  }
  return [...groups].map(([name, list]) => ({ name, permissions: list }))
}

export function hasPermissionGrant(
  grants: PermissionGrants,
  roleId: string,
  permissionId: string,
): boolean {
  return grants[roleId]?.includes(permissionId) ?? false
}

/**
 * Returns new grants with `permissionIds` granted to (or revoked from) `roleId`. The input is
 * not changed; other roles and unknown ids in the role's list are kept as they are.
 */
export function setPermissionGrant(
  grants: PermissionGrants,
  roleId: string,
  permissionIds: string | string[],
  granted: boolean,
): PermissionGrants {
  const ids = Array.isArray(permissionIds) ? permissionIds : [permissionIds]
  const current = grants[roleId] ?? []
  const next = granted
    ? [...current, ...ids.filter((id, i) => !current.includes(id) && ids.indexOf(id) === i)]
    : current.filter((id) => !ids.includes(id))
  return { ...grants, [roleId]: next }
}

// System users: the accounts that sign in to the application. Roles are PermissionRole ids;
// the application owns inviting, saving and auditing.

export type SystemUserStatus = 'active' | 'invited' | 'suspended' | 'locked' | 'deactivated'

/** One account that can sign in to the application. */
export interface SystemUser {
  id: string
  name: string
  /** Sign-in name, e.g. "areyes". */
  username?: string
  email?: string
  avatarUrl?: string
  /** PermissionRole ids. */
  roleIds?: string[]
  /** Department or unit ("Outpatient", "Billing"). */
  department?: string
  status: SystemUserStatus
  /** Two-factor sign-in is set up. */
  mfa?: boolean
  /** Absent: never signed in. */
  lastSignInAt?: DateInput
}

export const systemUserStatusLabel: Record<SystemUserStatus, string> = {
  active: 'Active',
  invited: 'Invited',
  suspended: 'Suspended',
  locked: 'Locked',
  deactivated: 'Deactivated',
}

/** Colour tone per status; always shown next to the word. */
export const systemUserStatusTone: Record<SystemUserStatus, StatTone> = {
  active: 'normal',
  invited: 'neutral',
  suspended: 'abnormal',
  locked: 'critical',
  deactivated: 'neutral',
}

/** Statuses in the order filters list them. */
export const systemUserStatuses: SystemUserStatus[] = [
  'active',
  'invited',
  'suspended',
  'locked',
  'deactivated',
]

export interface SystemUserFilter {
  /** Matches name, username and email, case-insensitive. */
  query?: string
  status?: SystemUserStatus
  roleId?: string
}

export function filterSystemUsers(users: SystemUser[], filter: SystemUserFilter): SystemUser[] {
  const query = filter.query?.trim().toLowerCase()
  return users.filter(
    (user) =>
      (!filter.status || user.status === filter.status) &&
      (!filter.roleId || (user.roleIds ?? []).includes(filter.roleId)) &&
      (!query ||
        [user.name, user.username, user.email].some((field) =>
          field?.toLowerCase().includes(query),
        )),
  )
}
