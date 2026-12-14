import {
  contactMethodLabel,
  contactMethods,
  registrationDisplayName,
  patientFromRegistration,
  passwordRuleFailures,
  maskContact,
  sortEmergencyContacts,
  sortCoverage,
  coverageStatusLabel,
  coveragePriorityLabel,
  scoreQuestionnaire,
  groupMessagesByDay,
  messageStatusLabel,
  sortQueue,
  queueStatusLabel,
  invoiceTotals,
  formatMoney,
  invoiceStatusLabel,
  auditActionLabel,
  prescriptionRoutes,
  noteKindLabel,
  noteKinds,
  noteStatusLabel,
  soapSections,
  groupOrders,
  orderKindLabel,
  orderKinds,
  orderPriorityLabel,
  orderStatusLabel,
  orderStatusOrder,
  sortCareTeam,
  groupTasks,
  taskBucketLabel,
  taskBucketOf,
  taskBucketOrder,
  taskKindLabel,
  taskPriorities,
  taskPriorityLabel,
  taskStatusLabel,
  bedStatusLabel,
  bedStatusOf,
  bedStatuses,
  formatLengthOfStay,
  groupBeds,
  summarizeBeds,
  ageFromDateOfBirth,
  appointmentModalities,
  appointmentModalityLabel,
  appointmentStatusLabel,
  appointmentStatuses,
  encounterKindLabel,
  encounterKinds,
  encounterStatusLabel,
  encounterStatuses,
  flagLabResult,
  formatAge,
  formatDate,
  formatDateTime,
  formatDuration,
  formatLabDelta,
  formatLabRange,
  formatLabValue,
  formatTime,
  groupEncountersByDay,
  groupLabResults,
  groupImmunizations,
  groupMedications,
  immunizationDate,
  immunizationStatusLabel,
  immunizationStatusOrder,
  immunizationStatuses,
  initials,
  labFlagLabel,
  labFlagStatus,
  labResultStatusLabel,
  matchPatients,
  medicationStatusLabel,
  medicationStatusOrder,
  patientStatusLabel,
  problemOnsetDate,
  problemSeverityLabel,
  problemStatusLabel,
  problemStatusOrder,
  sortImmunizations,
  sortProblems,
  summarizeImmunizations,
  triageLevelLabel,
  triageLevelStatus,
  triageLevels,
  type AppointmentModality,
  type AppointmentStatus,
  type Encounter,
  type EncounterKind,
  type EncounterStatus,
  type Immunization,
  type ImmunizationStatus,
  type LabFlag,
  type LabResult,
  type NavGroup,
  flattenNav,
  findNavItem,
  navItemContains,
  trendOf,
  formatStatDelta,
  formatStatValue,
  statMeter,
  formatAddress,
  groupFaq,
  groupInsurers,
  groupServices,
  hoursOn,
  localClock,
  matchInsurers,
  matchPractitioners,
  minutesOf,
  formatClock,
  formatHoursRange,
  formatHoursRanges,
  openState,
  practitionerFacets,
  ratingLabel,
  readingMinutes,
  sortLocations,
  ungroupedDepartment,
  ungroupedFaqTopic,
  ungroupedInsurerGroup,
  type Address,
  type Insurer,
  type OpeningHours,
  type Practitioner,
  type Service,
  dayKey,
  minutesSinceMidnight,
  summarizeFluids,
  fluidsByKind,
  fluidDirectionOf,
  formatMl,
  interpolateCurve,
  percentileOf,
  formatAgeMonths,
  groupDischargeMedications,
  dischargeDispositionLabel,
  consentDecisionLabel,
  type FluidEntry,
  type GrowthReference,
  isAllDay,
  weekdays,
  groupPermissions,
  hasPermissionGrant,
  setPermissionGrant,
  filterSystemUsers,
  systemUserStatusLabel,
  systemUserStatusTone,
  systemUserStatuses,
} from './medkit'
import type { PatientRegistration } from './medkit'

const now = new Date('2026-12-12T00:00:00Z')

describe('ageFromDateOfBirth', () => {
  it('counts whole years, months and days', () => {
    expect(ageFromDateOfBirth('1990-04-12', now)).toEqual({ years: 36, months: 8, days: 0 })
  })
  it('does not round up before the birthday', () => {
    expect(ageFromDateOfBirth('1990-12-13', now).years).toBe(35)
  })
  it('borrows days from the previous month', () => {
    expect(ageFromDateOfBirth('2026-11-30', now)).toEqual({ years: 0, months: 0, days: 12 })
  })
  it('clamps a future date of birth to zero', () => {
    expect(ageFromDateOfBirth('2027-01-01', now)).toEqual({ years: 0, months: 0, days: 0 })
  })
  it('rejects invalid dates', () => {
    expect(() => ageFromDateOfBirth('not a date', now)).toThrow(RangeError)
  })
})

describe('formatAge', () => {
  it('uses years from two years old', () => {
    expect(formatAge('2024-12-12', now)).toBe('2 y')
  })
  it('uses months under two years', () => {
    expect(formatAge('2025-05-01', now)).toBe('19 mo')
  })
  it('uses days under one month', () => {
    expect(formatAge('2026-12-01', now)).toBe('11 d')
  })
})

describe('formatDate', () => {
  it('formats in UTC regardless of local zone', () => {
    expect(formatDate('1990-04-12')).toBe('12 Apr 1990')
  })
})

describe('formatDateTime', () => {
  it('formats day and time in the given zone', () => {
    expect(formatDateTime('2026-12-12T08:30:00Z', 'en-GB', 'UTC')).toBe('12 Dec 2026, 08:30')
    expect(formatDateTime('2026-12-12T08:30:00Z', 'en-GB', 'Asia/Manila')).toBe(
      '12 Dec 2026, 16:30',
    )
  })
})

describe('initials', () => {
  it('takes first and last initials', () => {
    expect(initials('Maria Clara Santos')).toBe('MS')
  })
  it('handles a single name and blanks', () => {
    expect(initials('Cher')).toBe('C')
    expect(initials('   ')).toBe('')
  })
})

describe('patientStatusLabel', () => {
  it('has a word for every status', () => {
    expect(Object.keys(patientStatusLabel).sort()).toEqual([
      'active',
      'admitted',
      'deceased',
      'inactive',
    ])
    expect(Object.values(patientStatusLabel).every((w) => w.length > 0)).toBe(true)
  })
})

describe('matchPatients', () => {
  const directory = [
    { id: 'p1', name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' },
    { id: 'p2', name: 'Andres Bonifacio', mrn: 'MRN-00007', dateOfBirth: '1975-11-30' },
    { id: 'p3', name: 'Marcelo del Pilar', mrn: 'MRN-00420', dateOfBirth: '1988-08-30' },
    { id: 'p4', name: 'Juan Dela Cruz', mrn: '42-MRN', dateOfBirth: '2001-01-01' },
  ]
  const ids = (list: { id?: string }[]) => list.map((p) => p.id)

  it('matches name and MRN as a case-insensitive substring, input order kept', () => {
    expect(ids(matchPatients(directory, 'MAR'))).toEqual(['p1', 'p3'])
    expect(ids(matchPatients(directory, 'del'))).toEqual(['p3', 'p4'])
  })

  it('puts MRN prefix matches first, then the rest', () => {
    expect(ids(matchPatients(directory, 'mrn-004'))).toEqual(['p3'])
    expect(ids(matchPatients(directory, '42'))).toEqual(['p4', 'p1', 'p3'])
  })

  it('returns nothing for an empty or too-short query and respects minLength', () => {
    expect(matchPatients(directory, '')).toEqual([])
    expect(matchPatients(directory, '  m ')).toEqual([])
    expect(ids(matchPatients(directory, 'm', { minLength: 1 }))).toEqual(['p1', 'p2', 'p3', 'p4'])
    expect(matchPatients(directory, '   ', { minLength: 0 })).toEqual([])
  })

  it('treats pattern characters literally and returns a new array', () => {
    expect(matchPatients(directory, '.*')).toEqual([])
    const all = matchPatients(directory, 'mrn', { minLength: 3 })
    expect(all).not.toBe(directory)
    expect(all).toHaveLength(4)
  })
})

describe('triage vocabulary', () => {
  it('lists the five levels in order with a word each', () => {
    expect(triageLevels).toEqual([1, 2, 3, 4, 5])
    expect(triageLevels.map((level) => triageLevelLabel[level])).toEqual([
      'Resuscitation',
      'Emergent',
      'Urgent',
      'Less urgent',
      'Non-urgent',
    ])
  })
  it('maps 1-2 to critical, 3 to abnormal and 4-5 to normal', () => {
    expect(triageLevels.map((level) => triageLevelStatus[level])).toEqual([
      'critical',
      'critical',
      'abnormal',
      'normal',
      'normal',
    ])
  })
})

describe('medication vocabulary', () => {
  it('has a word for every status, in group order', () => {
    expect(medicationStatusOrder).toEqual(['active', 'prn', 'held', 'discontinued'])
    expect(medicationStatusOrder.map((status) => medicationStatusLabel[status])).toEqual([
      'Active',
      'As needed',
      'Held',
      'Discontinued',
    ])
  })
})

describe('groupMedications', () => {
  const meds = [
    { name: 'Amoxicillin', status: 'discontinued' as const },
    { name: 'Metformin' },
    { name: 'Paracetamol', status: 'prn' as const },
    { name: 'Lisinopril', status: 'active' as const },
    { name: 'Warfarin', status: 'held' as const },
  ]
  it('groups in status order, keeps input order inside a group and treats no status as active', () => {
    expect(groupMedications(meds).map((g) => [g.status, g.medications.map((m) => m.name)])).toEqual(
      [
        ['active', ['Metformin', 'Lisinopril']],
        ['prn', ['Paracetamol']],
        ['held', ['Warfarin']],
        ['discontinued', ['Amoxicillin']],
      ],
    )
  })
  it('leaves out empty groups and takes a custom order', () => {
    expect(groupMedications([{ name: 'Metformin' }]).map((g) => g.status)).toEqual(['active'])
    expect(groupMedications(meds, ['held', 'active']).map((g) => g.status)).toEqual([
      'held',
      'active',
    ])
    expect(groupMedications([])).toEqual([])
  })
})

describe('problem vocabulary', () => {
  it('has a word for every status, in group order, and for every severity', () => {
    expect(problemStatusOrder).toEqual(['active', 'chronic', 'inactive', 'resolved'])
    expect(problemStatusOrder.map((status) => problemStatusLabel[status])).toEqual([
      'Active',
      'Chronic',
      'Inactive',
      'Resolved',
    ])
    expect(problemSeverityLabel).toEqual({ mild: 'Mild', moderate: 'Moderate', severe: 'Severe' })
  })
})

describe('problemOnsetDate', () => {
  it('parses a Date or an ISO calendar date and treats anything else as free text', () => {
    expect(problemOnsetDate({ onset: '2024-06-20' })?.toISOString()).toBe(
      '2024-06-20T00:00:00.000Z',
    )
    expect(problemOnsetDate({ onset: new Date('2020-01-02T00:00:00Z') })?.getUTCFullYear()).toBe(
      2020,
    )
    expect(problemOnsetDate({ onset: 'childhood' })).toBeNull()
    expect(problemOnsetDate({ onset: '2015' })).toBeNull()
    expect(problemOnsetDate({ onset: '2015-13-45' })).toBeNull()
    expect(problemOnsetDate({})).toBeNull()
  })
})

describe('sortProblems', () => {
  const problems = [
    { name: 'Resolved old', status: 'resolved' as const, onset: '2010-01-01' },
    { name: 'Active undated' },
    { name: 'Active childhood', onset: 'childhood' },
    { name: 'Active new', status: 'active' as const, onset: '2026-03-01' },
    { name: 'Chronic', status: 'chronic' as const, onset: '2019-05-05' },
    { name: 'Active old', onset: new Date('2021-07-07T00:00:00Z') },
    { name: 'Inactive', status: 'inactive' as const },
  ]
  it('orders by status, then newest onset first, then undated in input order', () => {
    expect(sortProblems(problems).map((p) => p.name)).toEqual([
      'Active new',
      'Active old',
      'Active undated',
      'Active childhood',
      'Chronic',
      'Inactive',
      'Resolved old',
    ])
  })
  it('returns a new array, takes a custom order and handles empty input', () => {
    const sorted = sortProblems(problems, ['resolved', 'active'])
    expect(sorted).not.toBe(problems)
    expect(sorted.map((p) => p.name)).toEqual([
      'Resolved old',
      'Active new',
      'Active old',
      'Active undated',
      'Active childhood',
      'Chronic',
      'Inactive',
    ])
    expect(sortProblems([])).toEqual([])
  })
})

describe('lab vocabulary', () => {
  it('has a word and a tone for every flag', () => {
    const flags: LabFlag[] = ['normal', 'low', 'high', 'critical-low', 'critical-high', 'abnormal']
    expect(flags.map((flag) => labFlagLabel[flag])).toEqual([
      'Normal',
      'Low',
      'High',
      'Critical low',
      'Critical high',
      'Abnormal',
    ])
    expect(flags.map((flag) => labFlagStatus[flag])).toEqual([
      'normal',
      'abnormal',
      'abnormal',
      'critical',
      'critical',
      'abnormal',
    ])
  })
  it('has a word for every status', () => {
    expect(labResultStatusLabel).toEqual({
      final: 'Final',
      preliminary: 'Preliminary',
      corrected: 'Corrected',
      cancelled: 'Cancelled',
    })
  })
})

describe('formatLabValue', () => {
  it('formats numbers as given, up to three fraction digits, and strings verbatim', () => {
    expect(formatLabValue(13.2)).toBe('13.2')
    expect(formatLabValue(4)).toBe('4')
    expect(formatLabValue(0.0254)).toBe('0.025')
    expect(formatLabValue(1234.5)).toBe('1,234.5')
    expect(formatLabValue('Positive')).toBe('Positive')
  })
})

describe('formatLabRange', () => {
  it('prefers the text, else builds it from the bounds', () => {
    expect(formatLabRange({ low: 4, high: 10 })).toBe('4–10')
    expect(formatLabRange({ low: 4.5, high: 11 })).toBe('4.5–11')
    expect(formatLabRange({ low: 95 })).toBe('≥ 95')
    expect(formatLabRange({ high: 200 })).toBe('≤ 200')
    expect(formatLabRange({ low: 0, high: 200, text: '< 200' })).toBe('< 200')
    expect(formatLabRange({ text: 'Negative' })).toBe('Negative')
    expect(formatLabRange({})).toBeNull()
    expect(formatLabRange()).toBeNull()
  })
})

describe('flagLabResult', () => {
  const range = { low: 4, high: 10 }
  it('flags below, above and inside the inclusive bounds', () => {
    expect(flagLabResult(3.9, range)).toBe('low')
    expect(flagLabResult(4, range)).toBe('normal')
    expect(flagLabResult(7, range)).toBe('normal')
    expect(flagLabResult(10, range)).toBe('normal')
    expect(flagLabResult(10.1, range)).toBe('high')
    expect(flagLabResult(50, { high: 40 })).toBe('high')
    expect(flagLabResult(90, { low: 95 })).toBe('low')
  })
  it('declines to flag a string value or a range without numeric bounds', () => {
    expect(flagLabResult('Positive', range)).toBeUndefined()
    expect(flagLabResult(7)).toBeUndefined()
    expect(flagLabResult(7, { text: '< 200' })).toBeUndefined()
    expect(flagLabResult(7, {})).toBeUndefined()
  })
})

describe('formatLabDelta', () => {
  it('signs the change and handles equal and non-numeric values', () => {
    expect(formatLabDelta(13.2, 12.4)).toBe('+0.8')
    expect(formatLabDelta(3.1, 4.3)).toBe('−1.2')
    expect(formatLabDelta(7, 7)).toBe('±0')
    expect(formatLabDelta(7, 7.00001)).toBe('±0')
    expect(formatLabDelta(7, undefined)).toBeNull()
    expect(formatLabDelta('Positive', 7)).toBeNull()
    expect(formatLabDelta(7, 'Negative')).toBeNull()
  })
})

describe('groupLabResults', () => {
  const results: LabResult[] = [
    { test: 'Haemoglobin', value: 13.2, panel: 'CBC', collectedAt: '2026-12-12T08:30:00Z' },
    { test: 'Sodium', value: 138, panel: 'BMP', specimen: 'Serum' },
    { test: 'Lipase', value: 40 },
    { test: 'WBC', value: 9, panel: 'CBC', specimen: 'Whole blood', lab: 'Central lab' },
    { test: 'Potassium', value: 4, panel: 'BMP', collectedAt: '2026-12-12T08:35:00Z' },
    { test: 'INR', value: 1.1, panel: '  ' },
  ]
  it('keeps panels in order of first appearance, the unnamed one last, and takes the first facts', () => {
    const panels = groupLabResults(results)
    expect(panels.map((p) => [p.name, p.results.map((r) => r.test)])).toEqual([
      ['CBC', ['Haemoglobin', 'WBC']],
      ['BMP', ['Sodium', 'Potassium']],
      [null, ['Lipase', 'INR']],
    ])
    expect(panels[0]).toMatchObject({
      collectedAt: '2026-12-12T08:30:00Z',
      specimen: 'Whole blood',
      lab: 'Central lab',
    })
    expect(panels[1]).toMatchObject({ collectedAt: '2026-12-12T08:35:00Z', specimen: 'Serum' })
    expect(panels[1]!.lab).toBeUndefined()
    expect(groupLabResults([])).toEqual([])
  })
})

describe('formatTime', () => {
  it('formats the time of day in the given zone', () => {
    expect(formatTime('2026-12-12T08:30:00Z', 'en-GB', 'UTC')).toBe('08:30')
    expect(formatTime('2026-12-12T08:30:00Z', 'en-GB', 'Asia/Manila')).toBe('16:30')
    expect(formatTime(new Date('2026-12-12T23:05:00Z'), 'en-GB', 'UTC')).toBe('23:05')
  })
  it('rejects invalid dates', () => {
    expect(() => formatTime('soon', 'en-GB', 'UTC')).toThrow(RangeError)
  })
})

describe('formatDuration', () => {
  it('reads minutes, whole hours, and hours with minutes', () => {
    expect(formatDuration('2026-12-12T08:00:00Z', '2026-12-12T08:30:00Z')).toBe('30 min')
    expect(formatDuration('2026-12-12T08:00:00Z', '2026-12-12T09:00:00Z')).toBe('1 h')
    expect(formatDuration('2026-12-12T08:00:00Z', '2026-12-12T09:15:00Z')).toBe('1 h 15 min')
    expect(formatDuration('2026-12-12T08:00:00Z', '2026-12-13T10:05:00Z')).toBe('26 h 5 min')
  })
  it('drops seconds and clamps a zero or negative span to 0 min', () => {
    expect(formatDuration('2026-12-12T08:00:00Z', '2026-12-12T08:29:59Z')).toBe('29 min')
    expect(formatDuration('2026-12-12T08:00:00Z', '2026-12-12T08:00:00Z')).toBe('0 min')
    expect(formatDuration('2026-12-12T09:00:00Z', '2026-12-12T08:00:00Z')).toBe('0 min')
  })
  it('rejects invalid dates', () => {
    expect(() => formatDuration('2026-12-12T08:00:00Z', 'later')).toThrow(RangeError)
  })
})

describe('appointment vocabulary', () => {
  it('has a word for every status, in lifecycle order', () => {
    const statuses: AppointmentStatus[] = [
      'scheduled',
      'confirmed',
      'checked-in',
      'in-progress',
      'completed',
      'cancelled',
      'no-show',
    ]
    expect(appointmentStatuses).toEqual(statuses)
    for (const status of statuses) {
      expect(appointmentStatusLabel[status]).toMatch(/^[A-Z]/)
    }
    expect(appointmentStatusLabel['checked-in']).toBe('Checked in')
    expect(appointmentStatusLabel['no-show']).toBe('No-show')
  })
  it('has a word for every modality', () => {
    const modalities: AppointmentModality[] = ['in-person', 'video', 'phone']
    expect(appointmentModalities).toEqual(modalities)
    expect(appointmentModalityLabel).toEqual({
      'in-person': 'In person',
      video: 'Video',
      phone: 'Phone',
    })
  })
})

describe('encounter vocabulary', () => {
  it('has a word for every kind, in a fixed order', () => {
    const kinds: EncounterKind[] = [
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
    expect(encounterKinds).toEqual(kinds)
    for (const kind of kinds) expect(encounterKindLabel[kind]).toMatch(/^[A-Z]/)
    expect(encounterKindLabel.visit).toBe('Visit')
  })
  it('has a word for every status, in lifecycle order', () => {
    const statuses: EncounterStatus[] = ['planned', 'in-progress', 'completed', 'cancelled']
    expect(encounterStatuses).toEqual(statuses)
    expect(encounterStatusLabel['in-progress']).toBe('In progress')
  })
})

describe('groupEncountersByDay', () => {
  // Fictional history; two events straddle midnight in Manila.
  const history: Encounter[] = [
    { id: 'e1', kind: 'visit', at: '2026-12-10T02:00:00Z', title: 'Clinic visit' },
    { id: 'e2', kind: 'result', at: '2026-12-11T16:30:00Z', title: 'Late result' },
    { id: 'e3', kind: 'note', at: '2026-12-11T16:30:00Z', title: 'Same instant note' },
    { id: 'e4', kind: 'admission', at: '2026-12-11T09:00:00Z', title: 'Admitted' },
    { id: 'e5', kind: 'other', at: 'sometime', title: 'Undated' },
  ]

  it('buckets by UTC day newest first, events within a day newest first, ties in input order', () => {
    const groups = groupEncountersByDay(history, 'desc', 'UTC')
    expect(groups.map((g) => [g.day, g.label, g.encounters.map((e) => e.id)])).toEqual([
      ['2026-12-11', '11 Dec 2026', ['e2', 'e3', 'e4']],
      ['2026-12-10', '10 Dec 2026', ['e1']],
      ['unknown', 'Date unknown', ['e5']],
    ])
  })

  it('reverses days and events when ascending, keeping the undated group last', () => {
    const groups = groupEncountersByDay(history, 'asc', 'UTC')
    expect(groups.map((g) => [g.day, g.encounters.map((e) => e.id)])).toEqual([
      ['2026-12-10', ['e1']],
      ['2026-12-11', ['e4', 'e2', 'e3']],
      ['unknown', ['e5']],
    ])
  })

  it('places an event on the calendar day of the display zone', () => {
    const groups = groupEncountersByDay(history, 'desc', 'Asia/Manila')
    expect(groups.map((g) => [g.day, g.label, g.encounters.map((e) => e.id)])).toEqual([
      ['2026-12-12', '12 Dec 2026', ['e2', 'e3']],
      ['2026-12-11', '11 Dec 2026', ['e4']],
      ['2026-12-10', '10 Dec 2026', ['e1']],
      ['unknown', 'Date unknown', ['e5']],
    ])
  })

  it('defaults to newest first and returns nothing for no encounters', () => {
    expect(groupEncountersByDay([], 'desc', 'UTC')).toEqual([])
    expect(groupEncountersByDay(history.slice(0, 2), undefined, 'UTC').map((g) => g.day)).toEqual([
      '2026-12-11',
      '2026-12-10',
    ])
  })
})

describe('immunization vocabulary', () => {
  it('has a word for every status, in a fixed order shared with the summary order', () => {
    const statuses: ImmunizationStatus[] = [
      'given',
      'due',
      'overdue',
      'refused',
      'contraindicated',
      'not-given',
    ]
    expect(immunizationStatuses).toEqual(statuses)
    expect(immunizationStatusOrder).toEqual(statuses)
    expect(statuses.map((status) => immunizationStatusLabel[status])).toEqual([
      'Given',
      'Due',
      'Overdue',
      'Refused',
      'Contraindicated',
      'Not given',
    ])
  })
})

describe('immunizationDate', () => {
  it('returns the date, or null when missing or invalid', () => {
    expect(immunizationDate({ date: '2026-10-12' })?.toISOString()).toBe('2026-10-12T00:00:00.000Z')
    expect(immunizationDate({ date: new Date('2026-10-12T00:00:00Z') })?.getTime()).toBe(
      Date.UTC(2026, 9, 12),
    )
    expect(immunizationDate({})).toBeNull()
    expect(immunizationDate({ date: 'unknown' })).toBeNull()
  })
})

// Fictional record.
const record: Immunization[] = [
  { id: 'i1', vaccine: 'Hepatitis B', date: '2024-02-01', series: { dose: 2, of: 3 } },
  { id: 'i2', vaccine: 'MMR', date: '2023-05-10', series: { dose: 1, of: 2 } },
  { id: 'i3', vaccine: 'Hepatitis B', date: '2023-12-01', series: { dose: 1, of: 3 } },
  { id: 'i4', vaccine: 'Influenza', status: 'refused', date: '2026-10-05', note: 'Declined' },
  { id: 'i5', vaccine: 'MMR', status: 'overdue', dueDate: '2024-05-10', series: { dose: 2 } },
  { id: 'i6', vaccine: 'Hepatitis B ', date: '2024-08-01', series: { dose: 3, of: 3 } },
  { id: 'i7', vaccine: 'Influenza', date: '2025-10-01' },
  { id: 'i8', vaccine: 'Tdap', status: 'due', dueDate: '2027-01-15', doseLabel: 'Booster' },
  { id: 'i9', vaccine: 'Tdap', status: 'due', doseLabel: 'Undated' },
  { id: 'i10', vaccine: 'Influenza', date: '2025-10-01', doseLabel: 'Same day' },
]

describe('sortImmunizations', () => {
  it('sorts dated entries ascending, then undated by due date, then the rest, keeping ties', () => {
    expect(sortImmunizations(record).map((e) => e.id)).toEqual([
      'i2',
      'i3',
      'i1',
      'i6',
      'i7',
      'i10',
      'i4',
      'i5',
      'i8',
      'i9',
    ])
  })
  it('reverses the dated entries when descending and leaves the undated tail in place', () => {
    const sorted = sortImmunizations(record, 'desc')
    expect(sorted).not.toBe(record)
    expect(sorted.map((e) => e.id)).toEqual([
      'i4',
      'i7',
      'i10',
      'i6',
      'i1',
      'i3',
      'i2',
      'i5',
      'i8',
      'i9',
    ])
    expect(sortImmunizations([])).toEqual([])
  })
})

describe('groupImmunizations', () => {
  it('groups by trimmed vaccine in order of first appearance, doses oldest first, pending last', () => {
    const groups = groupImmunizations(record)
    expect(groups.map((g) => [g.vaccine, g.entries.map((e) => e.id)])).toEqual([
      ['Hepatitis B', ['i3', 'i1', 'i6']],
      ['MMR', ['i2', 'i5']],
      ['Influenza', ['i7', 'i10', 'i4']],
      ['Tdap', ['i8', 'i9']],
    ])
  })
  it('counts the given doses and takes the largest series size', () => {
    const groups = groupImmunizations(record)
    expect(groups.map((g) => [g.vaccine, g.given, g.of])).toEqual([
      ['Hepatitis B', 3, 3],
      ['MMR', 1, 2],
      ['Influenza', 2, undefined],
      ['Tdap', 0, undefined],
    ])
  })
  it('returns nothing for no entries and does not change the input', () => {
    expect(groupImmunizations([])).toEqual([])
    const copy = [...record]
    groupImmunizations(record)
    expect(record).toEqual(copy)
  })
})

describe('summarizeImmunizations', () => {
  it('counts every status, zero when absent, a missing status as given', () => {
    expect(summarizeImmunizations(record)).toEqual({
      given: 6,
      due: 2,
      overdue: 1,
      refused: 1,
      contraindicated: 0,
      'not-given': 0,
    })
    expect(summarizeImmunizations([])).toEqual({
      given: 0,
      due: 0,
      overdue: 0,
      refused: 0,
      contraindicated: 0,
      'not-given': 0,
    })
  })
})

describe('bed vocabulary and helpers', () => {
  const beds = [
    {
      label: 'A1',
      bay: 'Bay A',
      patient: { name: 'Maria Clara Santos', mrn: 'MRN-1', dateOfBirth: '1990-04-12' },
    },
    { label: 'A2', bay: 'Bay A' },
    { label: 'B1', bay: 'Bay B', status: 'cleaning' as const },
    { label: 'X9' },
    { label: 'B2', bay: 'Bay B', status: 'blocked' as const, note: 'Broken rail' },
  ]
  it('has a word for every status', () => {
    expect(bedStatuses.map((s) => bedStatusLabel[s])).toEqual([
      'Occupied',
      'Empty',
      'Cleaning',
      'Blocked',
      'Reserved',
    ])
  })
  it("defaults the status from the patient and keeps the record's when given", () => {
    expect(bedStatusOf(beds[0]!)).toBe('occupied')
    expect(bedStatusOf(beds[1]!)).toBe('empty')
    expect(bedStatusOf(beds[2]!)).toBe('cleaning')
    expect(bedStatusOf({ status: 'reserved', patient: beds[0]!.patient })).toBe('reserved')
  })
  it('groups by bay in first-seen order, beds without a bay in their own group', () => {
    expect(groupBeds(beds).map((g) => [g.bay, g.beds.map((b) => b.label)])).toEqual([
      ['Bay A', ['A1', 'A2']],
      ['Bay B', ['B1', 'B2']],
      [null, ['X9']],
    ])
    expect(groupBeds(beds, ['Bay B', 'Bay A']).map((g) => g.bay)).toEqual(['Bay B', 'Bay A', null])
    expect(groupBeds([])).toEqual([])
  })
  it('counts beds per status', () => {
    expect(summarizeBeds(beds)).toEqual({
      occupied: 1,
      empty: 2,
      cleaning: 1,
      blocked: 1,
      reserved: 0,
      total: 5,
    })
  })
  it('formats a length of stay in hours then days', () => {
    const now = '2026-12-12T12:00:00Z'
    expect(formatLengthOfStay('2026-12-12T11:30:00Z', now)).toBe('<1 h')
    expect(formatLengthOfStay('2026-12-12T06:00:00Z', now)).toBe('6 h')
    expect(formatLengthOfStay('2026-12-09T13:00:00Z', now)).toBe('2 d')
    expect(formatLengthOfStay('2026-12-13T00:00:00Z', now)).toBe('<1 h')
  })
})

describe('task vocabulary and grouping', () => {
  const now = '2026-12-12T12:00:00Z'
  const tasks = [
    { id: 't1', title: 'Obs', due: '2026-12-12T13:30:00Z' },
    { id: 't2', title: 'Bloods', due: '2026-12-12T11:15:00Z' },
    { id: 't3', title: 'Handover', status: 'done' as const },
    { id: 't4', title: 'Dressing' },
    { id: 't5', title: 'Insulin', due: '2026-12-12T12:30:00Z' },
    { id: 't6', title: 'ECG', due: '2026-12-12T10:00:00Z' },
    { id: 't7', title: 'Old order', status: 'cancelled' as const, due: '2026-12-12T09:00:00Z' },
  ]
  it('has words for every priority, status, kind and bucket', () => {
    expect(taskPriorities.map((p) => taskPriorityLabel[p])).toEqual(['Routine', 'Urgent', 'STAT'])
    expect(Object.values(taskStatusLabel)).toEqual(['Pending', 'Done', 'Cancelled'])
    expect(Object.keys(taskKindLabel)).toHaveLength(7)
    expect(taskBucketOrder.map((b) => taskBucketLabel[b])).toEqual([
      'Overdue',
      'Due now',
      'Later',
      'Done',
      'Cancelled',
    ])
  })
  it('buckets by status first, then by due time against now and the window', () => {
    expect(taskBucketOf({ status: 'done', due: '2026-12-12T10:00:00Z' }, now)).toBe('done')
    expect(taskBucketOf({ status: 'cancelled' }, now)).toBe('cancelled')
    expect(taskBucketOf({}, now)).toBe('later')
    expect(taskBucketOf({ due: '2026-12-12T11:59:00Z' }, now)).toBe('overdue')
    expect(taskBucketOf({ due: '2026-12-12T12:00:00Z' }, now)).toBe('due')
    expect(taskBucketOf({ due: '2026-12-12T13:00:00Z' }, now)).toBe('due')
    expect(taskBucketOf({ due: '2026-12-12T13:01:00Z' }, now)).toBe('later')
    expect(taskBucketOf({ due: '2026-12-12T13:01:00Z' }, now, 120)).toBe('due')
  })
  it('groups in bucket order, pending sorted by due time, done and cancelled in input order', () => {
    expect(groupTasks(tasks, now).map((g) => [g.bucket, g.tasks.map((t) => t.id)])).toEqual([
      ['overdue', ['t6', 't2']],
      ['due', ['t5']],
      ['later', ['t1', 't4']],
      ['done', ['t3']],
      ['cancelled', ['t7']],
    ])
    expect(groupTasks([], now)).toEqual([])
  })
})

describe('sortCareTeam', () => {
  it('puts primary members first and keeps the input order otherwise', () => {
    const team = [
      { name: 'A', primary: false },
      { name: 'B' },
      { name: 'C', primary: true },
      { name: 'D', primary: true },
    ]
    expect(sortCareTeam(team).map((m) => m.name)).toEqual(['C', 'D', 'A', 'B'])
    expect(sortCareTeam([])).toEqual([])
  })
})

describe('order vocabulary and grouping', () => {
  const orders = [
    { id: 'o1', kind: 'lab' as const, name: 'CBC' },
    {
      id: 'o2',
      kind: 'medication' as const,
      name: 'Insulin',
      priority: 'stat' as const,
      status: 'active' as const,
    },
    {
      id: 'o3',
      kind: 'lab' as const,
      name: 'Troponin',
      priority: 'urgent' as const,
      status: 'active' as const,
    },
    { id: 'o4', kind: 'imaging' as const, name: 'CXR', status: 'completed' as const },
    { id: 'o5', kind: 'lab' as const, name: 'Lactate', priority: 'stat' as const },
  ]
  it('has words for every kind, priority and status', () => {
    expect(orderKinds.map((k) => orderKindLabel[k])).toHaveLength(8)
    expect(orderPriorityLabel.stat).toBe('STAT')
    expect(orderStatusOrder.map((s) => orderStatusLabel[s])).toEqual([
      'Active',
      'Pending',
      'Held',
      'Completed',
      'Cancelled',
    ])
  })
  it('groups by kind in kind order with STAT first inside a group', () => {
    expect(groupOrders(orders, 'kind').map((g) => [g.key, g.orders.map((o) => o.id)])).toEqual([
      ['medication', ['o2']],
      ['lab', ['o5', 'o3', 'o1']],
      ['imaging', ['o4']],
    ])
  })
  it('groups by status in status order, defaulting to pending', () => {
    expect(groupOrders(orders, 'status').map((g) => [g.key, g.orders.map((o) => o.id)])).toEqual([
      ['active', ['o2', 'o3']],
      ['pending', ['o5', 'o1']],
      ['completed', ['o4']],
    ])
    expect(groupOrders([], 'kind')).toEqual([])
  })
})

describe('note vocabulary and soapSections', () => {
  it('has a word for every kind and status', () => {
    expect(noteKinds.map((k) => noteKindLabel[k])).toEqual([
      'Progress note',
      'Admission note',
      'Discharge summary',
      'Consult note',
      'Procedure note',
      'Nursing note',
      'Note',
    ])
    expect(Object.values(noteStatusLabel)).toEqual(['Draft', 'Signed', 'Amended'])
  })
  it('builds the SOAP sections in order and skips empty ones', () => {
    expect(
      soapSections({ subjective: 'Feels better', plan: ' Home tomorrow ', objective: '  ' }),
    ).toEqual([
      { id: 'subjective', heading: 'Subjective', body: 'Feels better' },
      { id: 'plan', heading: 'Plan', body: 'Home tomorrow' },
    ])
    expect(soapSections({})).toEqual([])
  })
})

describe('app shell records', () => {
  const groups: NavGroup[] = [
    {
      label: 'Clinical',
      items: [
        { id: 'patients', label: 'Patients', href: '/patients' },
        {
          id: 'results',
          label: 'Results',
          items: [
            { id: 'labs', label: 'Labs', href: '/results/labs' },
            { id: 'imaging', label: 'Imaging', href: '/results/imaging' },
          ],
        },
      ],
    },
    { label: 'Admin', items: [{ id: 'settings', label: 'Settings', href: '/settings' }] },
  ]

  it('flattens groups and sub-items in reading order', () => {
    expect(flattenNav(groups).map((i) => i.id)).toEqual([
      'patients',
      'results',
      'labs',
      'imaging',
      'settings',
    ])
  })

  it('finds an item by id, including nested ones', () => {
    expect(findNavItem(groups, 'imaging')?.label).toBe('Imaging')
    expect(findNavItem(groups, 'missing')).toBeUndefined()
    expect(findNavItem(groups, undefined)).toBeUndefined()
  })

  it('tells whether a section contains the active id', () => {
    const results = groups[0]!.items[1]!
    expect(navItemContains(results, 'labs')).toBe(true)
    expect(navItemContains(results, 'results')).toBe(true)
    expect(navItemContains(results, 'patients')).toBe(false)
    expect(navItemContains(results, undefined)).toBe(false)
  })

  it('derives the trend from the delta', () => {
    expect(trendOf(3)).toBe('up')
    expect(trendOf(-0.5)).toBe('down')
    expect(trendOf(0)).toBe('flat')
    expect(trendOf(undefined)).toBeUndefined()
  })

  it('formats deltas with a sign and a real minus', () => {
    expect(formatStatDelta(4)).toBe('+4')
    expect(formatStatDelta(-2.5)).toBe('−2.5')
    expect(formatStatDelta(0)).toBe('0')
    expect(formatStatDelta(1200, 'ml')).toBe('+1,200 ml')
  })

  it('formats stat values', () => {
    expect(formatStatValue(1234)).toBe('1,234')
    expect(formatStatValue(12.345)).toBe('12.35')
    expect(formatStatValue('12 min')).toBe('12 min')
  })

  it('scales a stat meter against capacity or target', () => {
    expect(statMeter({ label: 'Beds', value: 24, unit: 'beds', max: 28 })).toEqual({
      min: 0,
      max: 28,
      value: 24,
      target: undefined,
      text: '24 of 28 beds',
    })
    expect(statMeter({ label: 'Wait', value: 42, unit: 'min', target: 30 })).toMatchObject({
      max: 52.5,
      target: 30,
      text: '42 min; target 30 min',
    })
    expect(statMeter({ label: 'Beds', value: 24, max: 28, target: 26 })?.text).toBe(
      '24 of 28; target 26',
    )
    expect(statMeter({ label: 'Wait', value: '42 min', target: 30 })).toBeNull()
    expect(statMeter({ label: 'Beds', value: 3 })).toBeNull()
    expect(statMeter({ label: 'Beds', value: 3, max: 0 })).toBeNull()
  })
})

describe('website records', () => {
  const hours: OpeningHours = {
    timeZone: 'Asia/Manila',
    regular: [
      {
        day: 1,
        ranges: [
          { open: '08:00', close: '12:00' },
          { open: '13:00', close: '17:00' },
        ],
      },
      { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
      { day: 3, ranges: [{ open: '08:00', close: '17:00' }] },
      { day: 4, ranges: [{ open: '08:00', close: '17:00' }] },
      { day: 5, ranges: [{ open: '08:00', close: '17:00' }] },
      { day: 6, ranges: [{ open: '09:00', close: '12:00' }], note: 'Walk-in only' },
    ],
    exceptions: [{ date: '2026-12-25', label: 'Christmas Day', ranges: [] }],
  }

  it('formats addresses inline and in lines', () => {
    const address: Address = {
      line1: '12 Rizal Ave',
      city: 'Quezon City',
      region: 'Metro Manila',
      postalCode: '1100',
      country: 'Philippines',
    }
    expect(formatAddress(address)).toBe('12 Rizal Ave, Quezon City, Metro Manila 1100, Philippines')
    expect(formatAddress({ line1: '1 Main St', city: 'Cebu' }, 'lines')).toBe('1 Main St\nCebu')
  })

  it('formats clock times and ranges', () => {
    expect(minutesOf('08:30')).toBe(510)
    expect(minutesOf('24:00')).toBe(1440)
    expect(minutesOf('8am')).toBeNaN()
    expect(formatClock('8:05')).toBe('08:05')
    expect(formatHoursRange({ open: '08:00', close: '17:00' })).toBe('08:00–17:00')
    expect(formatHoursRanges(hours.regular[0]!.ranges)).toBe('08:00–12:00, 13:00–17:00')
    expect(formatHoursRanges([])).toBe('Closed')
  })

  it('reads the local clock in the hours time zone', () => {
    // 2026-12-14 is a Monday; 01:30Z is 09:30 in Manila.
    expect(localClock('2026-12-14T01:30:00Z', 'Asia/Manila')).toEqual({
      day: 1,
      date: '2026-12-14',
      minutes: 570,
    })
  })

  it('says open with the closing time inside a range', () => {
    expect(openState(hours, '2026-12-14T01:30:00Z')).toEqual({ open: true, closes: '12:00' })
  })

  it('says closed with the next opening later today, tomorrow or after a weekend', () => {
    // Monday 12:30 Manila: lunch break.
    expect(openState(hours, '2026-12-14T04:30:00Z')).toEqual({
      open: false,
      opens: '13:00',
      opensDay: 1,
      opensToday: true,
    })
    // Monday 18:00 Manila: opens Tuesday.
    expect(openState(hours, '2026-12-14T10:00:00Z')).toMatchObject({
      open: false,
      opens: '08:00',
      opensDay: 2,
    })
    // Sunday 10:00 Manila: opens Monday.
    expect(openState(hours, '2026-12-13T02:00:00Z')).toMatchObject({
      open: false,
      opens: '08:00',
      opensDay: 1,
    })
  })

  it('honours an exception for today and names it', () => {
    // Friday 25 Dec 2026, 10:00 Manila: closed for Christmas, opens Saturday.
    const state = openState(hours, '2026-12-25T02:00:00Z')
    expect(state.open).toBe(false)
    expect(state.exception?.label).toBe('Christmas Day')
    expect(state.opensDay).toBe(6)
    expect(hoursOn(hours, '2026-12-19', 6)).toEqual({
      ranges: hours.regular[5]!.ranges,
      note: 'Walk-in only',
    })
  })

  it('never opens when every day is closed', () => {
    expect(openState({ regular: [] }, '2026-12-14T01:30:00Z')).toEqual({ open: false })
  })

  it('sorts primary locations first and groups services and insurers', () => {
    expect(sortLocations([{ id: 'a' }, { id: 'b', primary: true }]).map((l) => l.id)).toEqual([
      'b',
      'a',
    ])
    const services: Service[] = [
      { id: 's1', name: 'Echocardiography', department: 'Diagnostics' },
      { id: 's2', name: 'Vaccinations' },
      { id: 's3', name: 'Ultrasound', department: 'Diagnostics' },
      { id: 's4', name: 'Dermatology', department: 'Clinics' },
    ]
    expect(groupServices(services).map((g) => [g.department, g.services.length])).toEqual([
      ['Diagnostics', 2],
      ['Clinics', 1],
      [ungroupedDepartment, 1],
    ])
    const insurers: Insurer[] = [
      { id: 'i1', name: 'Zeta Health', group: 'HMO' },
      { id: 'i2', name: 'Alpha Care', group: 'HMO', plans: ['Gold', 'Silver'] },
      { id: 'i3', name: 'National scheme' },
    ]
    expect(groupInsurers(insurers).map((g) => [g.group, g.insurers.map((i) => i.name)])).toEqual([
      ['HMO', ['Alpha Care', 'Zeta Health']],
      [ungroupedInsurerGroup, ['National scheme']],
    ])
    expect(matchInsurers(insurers, 'gold').map((i) => i.id)).toEqual(['i2'])
    expect(matchInsurers(insurers, '')).toHaveLength(3)
  })

  it('filters practitioners by every given option and lists facets', () => {
    const doctors: Practitioner[] = [
      {
        id: 'd1',
        name: 'Dr. Ana Reyes',
        specialties: ['Cardiology'],
        languages: ['English', 'Filipino'],
        gender: 'female',
        locationIds: ['main'],
        acceptingNewPatients: true,
      },
      {
        id: 'd2',
        name: 'Dr. Luis Villanueva',
        specialties: ['Dermatology', 'Cardiology'],
        languages: ['English', 'Cebuano'],
        gender: 'male',
        locationIds: ['north'],
        acceptingNewPatients: false,
      },
    ]
    expect(matchPractitioners(doctors, { specialty: 'Cardiology' })).toHaveLength(2)
    expect(
      matchPractitioners(doctors, { specialty: 'Cardiology', language: 'Cebuano' }).map(
        (d) => d.id,
      ),
    ).toEqual(['d2'])
    expect(matchPractitioners(doctors, { query: 'reyes' }).map((d) => d.id)).toEqual(['d1'])
    expect(
      matchPractitioners(doctors, { acceptingNewPatients: true, locationId: 'main' }).map(
        (d) => d.id,
      ),
    ).toEqual(['d1'])
    expect(matchPractitioners(doctors, { gender: 'other' })).toEqual([])
    expect(practitionerFacets(doctors, 'specialties')).toEqual(['Cardiology', 'Dermatology'])
    expect(practitionerFacets(doctors, 'languages')).toEqual(['English', 'Filipino', 'Cebuano'])
  })

  it('groups FAQ entries, labels ratings and estimates reading time', () => {
    expect(
      groupFaq([
        { id: 'q1', question: 'A?', answer: 'a', topic: 'Billing' },
        { id: 'q2', question: 'B?', answer: 'b' },
        { id: 'q3', question: 'C?', answer: 'c', topic: 'Billing' },
      ]).map((g) => [g.topic, g.entries.length]),
    ).toEqual([
      ['Billing', 2],
      [ungroupedFaqTopic, 1],
    ])
    expect(ratingLabel(4)).toBe('4 out of 5 stars')
    expect(readingMinutes('word '.repeat(450))).toBe(3)
    expect(readingMinutes('')).toBe(1)
  })
})

describe('phase 4 records', () => {
  it('reads day keys and minutes in a zone', () => {
    expect(dayKey('2026-12-14T01:30:00Z', 'Asia/Manila')).toBe('2026-12-14')
    expect(minutesSinceMidnight('2026-12-14T01:30:00Z', 'Asia/Manila')).toBe(570)
  })

  it('sums fluids by direction and kind and formats volumes', () => {
    const entries: FluidEntry[] = [
      { at: '2026-12-14T08:00:00Z', kind: 'oral', volumeMl: 200 },
      { at: '2026-12-14T09:00:00Z', kind: 'iv', volumeMl: 500, label: '0.9% NaCl' },
      { at: '2026-12-14T10:00:00Z', kind: 'urine', volumeMl: 350 },
      { at: '2026-12-14T11:00:00Z', kind: 'oral', volumeMl: 150 },
      { at: '2026-12-14T12:00:00Z', kind: 'chest tube', direction: 'output', volumeMl: 40 },
    ]
    expect(summarizeFluids(entries)).toEqual({ intakeMl: 850, outputMl: 390, balanceMl: 460 })
    expect(fluidsByKind(entries).map((t) => [t.kind, t.direction, t.volumeMl, t.count])).toEqual([
      ['oral', 'intake', 350, 2],
      ['iv', 'intake', 500, 1],
      ['urine', 'output', 350, 1],
      ['chest tube', 'output', 40, 1],
    ])
    expect(fluidDirectionOf({ kind: 'mystery' })).toBe('intake')
    expect(formatMl(460, true)).toBe('+460 mL')
    expect(formatMl(-120, true)).toBe('−120 mL')
    expect(formatMl(0, true)).toBe('0 mL')
    expect(formatMl(1250)).toBe('1,250 mL')
  })

  it('interpolates growth curves and estimates a percentile', () => {
    const reference: GrowthReference = {
      measure: 'weight',
      sex: 'female',
      source: 'Illustrative',
      curves: [
        {
          percentile: 3,
          points: [
            { ageMonths: 0, value: 2.5 },
            { ageMonths: 12, value: 7 },
          ],
        },
        {
          percentile: 50,
          points: [
            { ageMonths: 0, value: 3.3 },
            { ageMonths: 12, value: 9 },
          ],
        },
        {
          percentile: 97,
          points: [
            { ageMonths: 0, value: 4.2 },
            { ageMonths: 12, value: 11.5 },
          ],
        },
      ],
    }
    expect(interpolateCurve(reference.curves[1]!, 6)).toBeCloseTo(6.15, 5)
    expect(interpolateCurve(reference.curves[1]!, 13)).toBeUndefined()
    expect(percentileOf(reference, 6, 6.15)).toBe(50)
    expect(percentileOf(reference, 6, 2)).toBe(3)
    expect(percentileOf(reference, 6, 20)).toBe(97)
    expect(percentileOf(reference, 6, 7)).toBeGreaterThan(50)
    expect(percentileOf(reference, 24, 10)).toBeUndefined()
    expect(formatAgeMonths(0.5)).toBe('2 w')
    expect(formatAgeMonths(7)).toBe('7 m')
    expect(formatAgeMonths(27)).toBe('2 y 3 m')
    expect(formatAgeMonths(24)).toBe('2 y')
  })

  it('groups discharge medications by change in a fixed order', () => {
    const groups = groupDischargeMedications([
      { name: 'Amlodipine', change: 'continued' },
      { name: 'Apixaban', change: 'new' },
      { name: 'Ibuprofen', change: 'stopped' },
      { name: 'Metformin', change: 'changed' },
    ])
    expect(groups.map((g) => [g.label, g.medications.map((m) => m.name)])).toEqual([
      ['New', ['Apixaban']],
      ['Changed', ['Metformin']],
      ['Continue', ['Amlodipine']],
      ['Stop', ['Ibuprofen']],
    ])
    expect(dischargeDispositionLabel.home).toBe('Home')
    expect(consentDecisionLabel.decline).toBe('I decline')
  })
})

describe('all-day hours', () => {
  it('words a whole-day range and reports it in the open state', () => {
    expect(isAllDay({ open: '00:00', close: '24:00' })).toBe(true)
    expect(isAllDay({ open: '00:00', close: '00:00' })).toBe(true)
    expect(isAllDay({ open: '08:00', close: '17:00' })).toBe(false)
    expect(formatHoursRange({ open: '00:00', close: '24:00' })).toBe('Open 24 hours')
    expect(formatHoursRanges([{ open: '00:00', close: '24:00' }])).toBe('Open 24 hours')
    const hours: OpeningHours = {
      timeZone: 'Asia/Manila',
      regular: weekdays.map((day) => ({ day, ranges: [{ open: '00:00', close: '24:00' }] })),
    }
    const state = openState(hours, '2026-12-13T15:00:00Z')
    expect(state.open).toBe(true)
    expect(state.allDay).toBe(true)
    const office: OpeningHours = {
      timeZone: 'Asia/Manila',
      regular: [{ day: 0, ranges: [{ open: '08:00', close: '17:00' }] }],
    }
    expect(openState(office, '2026-12-13T01:00:00Z').allDay).toBeUndefined()
  })
})

describe('phase 6 and 7 records', () => {
  it('names and converts a registration', () => {
    const registration: PatientRegistration = {
      familyName: 'Santos',
      givenName: 'Maria Clara',
      middleName: ' ',
      dateOfBirth: '1990-04-12',
      sex: 'female',
      phone: '+63 900 000 0000',
      emergencyContactName: 'Jose Santos',
      emergencyContactPhone: '+63 900 111 1111',
      privacyAcknowledged: true,
    }
    expect(registrationDisplayName(registration)).toBe('Maria Clara Santos')
    expect(patientFromRegistration(registration, 'MRN-00042')).toEqual({
      name: 'Maria Clara Santos',
      mrn: 'MRN-00042',
      dateOfBirth: '1990-04-12',
      sex: 'female',
    })
    expect(patientFromRegistration({ ...registration, mrn: 'X-1' }).mrn).toBe('X-1')
    expect(contactMethodLabel.sms).toBe('Text message')
    expect(contactMethods).toHaveLength(4)
  })

  it('checks password rules and masks contacts', () => {
    expect(passwordRuleFailures('short1').map((r) => r.id)).toEqual(['length'])
    expect(passwordRuleFailures('123456789012').map((r) => r.id)).toEqual(['letter'])
    expect(passwordRuleFailures('correct horse battery 9')).toEqual([])
    expect(passwordRuleFailures('x', [{ id: 'a', label: 'a', test: () => true }])).toEqual([])
    expect(maskContact('maria@example.com')).toBe('m•••@example.com')
    expect(maskContact('+63 900 000 1234')).toBe('••• 1234')
    expect(maskContact('1234')).toBe('1234')
  })

  it('sorts emergency contacts and coverage', () => {
    expect(
      sortEmergencyContacts([
        { name: 'B', phone: '1' },
        { name: 'A', phone: '2', primary: true },
      ]).map((c) => c.name),
    ).toEqual(['A', 'B'])
    expect(
      sortCoverage([
        { payer: 'T', memberId: '1', priority: 'tertiary' },
        { payer: 'P', memberId: '2' },
        { payer: 'S', memberId: '3', priority: 'secondary' },
      ]).map((c) => c.payer),
    ).toEqual(['P', 'S', 'T'])
    expect(coverageStatusLabel.pending).toBe('Pending verification')
    expect(coveragePriorityLabel.primary).toBe('Primary')
  })

  it('scores a questionnaire into a band', () => {
    const bands = [
      { min: 0, max: 4, label: 'Minimal' },
      { min: 5, max: 9, label: 'Mild' },
    ]
    expect(scoreQuestionnaire({ bands }, { q1: 2, q2: 3, q3: undefined })).toEqual({
      score: 5,
      band: 'Mild',
    })
    expect(scoreQuestionnaire({}, { q1: 1 })).toEqual({ score: 1, band: undefined })
    expect(scoreQuestionnaire({ bands }, { q1: 20 }).band).toBeUndefined()
  })

  it('groups messages by day in time order', () => {
    const groups = groupMessagesByDay(
      [
        { id: 'b', author: { name: 'A' }, sentAt: '2026-12-14T10:00:00Z', body: 'second' },
        { id: 'a', author: { name: 'A' }, sentAt: '2026-12-13T10:00:00Z', body: 'first' },
        { id: 'c', author: { name: 'A' }, sentAt: '2026-12-14T11:00:00Z', body: 'third' },
      ],
      'UTC',
    )
    expect(groups.map((g) => [g.day, g.messages.map((m) => m.id)])).toEqual([
      ['2026-12-13', ['a']],
      ['2026-12-14', ['b', 'c']],
    ])
    expect(messageStatusLabel.failed).toBe('Not sent')
  })

  it('sorts the queue: called first, then waiting, done and skipped last', () => {
    const sorted = sortQueue([
      { number: 'A-3', status: 'done' },
      { number: 'A-5', status: 'waiting', issuedAt: '2026-12-14T09:05:00Z' },
      { number: 'A-4', status: 'waiting', issuedAt: '2026-12-14T09:04:00Z' },
      { number: 'A-1', status: 'called', calledAt: '2026-12-14T09:10:00Z' },
      { number: 'A-2', status: 'called', calledAt: '2026-12-14T09:12:00Z' },
      { number: 'A-0', status: 'skipped' },
      { number: 'B-1', status: 'in-progress' },
    ])
    expect(sorted.map((t) => t.number)).toEqual(['A-2', 'A-1', 'B-1', 'A-4', 'A-5', 'A-3', 'A-0'])
    expect(queueStatusLabel.called).toBe('Now serving')
  })

  it('totals an invoice and formats money', () => {
    const totals = invoiceTotals({
      number: 'INV-1',
      status: 'issued',
      currency: 'USD',
      issuedAt: '2026-12-14',
      lines: [
        { description: 'Consultation', quantity: 1, unitAmount: 120 },
        { description: 'Blood count', quantity: 2, unitAmount: 15.5 },
      ],
      payerShare: 100,
      paid: 20,
    })
    expect(totals).toEqual({
      subtotal: 151,
      payerShare: 100,
      patientShare: 51,
      paid: 20,
      balance: 31,
    })
    expect(
      invoiceTotals({
        number: '1',
        status: 'paid',
        currency: 'USD',
        issuedAt: '2026-12-14',
        lines: [{ description: 'x', quantity: 1, unitAmount: 10 }],
        payerShare: 50,
        paid: 10,
      }).balance,
    ).toBe(0)
    expect(formatMoney(1234.5, 'USD')).toBe('$1,234.50')
    expect(invoiceStatusLabel['partially-paid']).toBe('Partially paid')
    expect(auditActionLabel.denied).toBe('Access denied')
    expect(prescriptionRoutes).toContain('Oral')
  })
})

describe('permissions', () => {
  const permissions = [
    { id: 'patients.read', label: 'View charts', group: 'Patients' },
    { id: 'orders.sign', label: 'Sign orders', group: 'Orders' },
    { id: 'patients.write', label: 'Edit demographics', group: 'Patients' },
    { id: 'reports.view', label: 'View reports' },
  ]

  it('groups in first-seen order with a fallback group', () => {
    const groups = groupPermissions(permissions)
    expect(groups.map((g) => g.name)).toEqual(['Patients', 'Orders', 'General'])
    expect(groups[0].permissions.map((p) => p.id)).toEqual(['patients.read', 'patients.write'])
    expect(groupPermissions(permissions, 'Other')[2].name).toBe('Other')
  })

  it('reads grants', () => {
    const grants = { nurse: ['patients.read'] }
    expect(hasPermissionGrant(grants, 'nurse', 'patients.read')).toBe(true)
    expect(hasPermissionGrant(grants, 'nurse', 'orders.sign')).toBe(false)
    expect(hasPermissionGrant(grants, 'clerk', 'patients.read')).toBe(false)
  })

  it('grants and revokes without changing the input', () => {
    const grants = { nurse: ['legacy.id', 'patients.read'], doctor: ['orders.sign'] }
    const granted = setPermissionGrant(
      grants,
      'nurse',
      ['patients.read', 'orders.sign', 'orders.sign'],
      true,
    )
    expect(granted.nurse).toEqual(['legacy.id', 'patients.read', 'orders.sign'])
    expect(granted.doctor).toBe(grants.doctor)
    expect(grants.nurse).toEqual(['legacy.id', 'patients.read'])
    expect(setPermissionGrant(grants, 'nurse', 'patients.read', false).nurse).toEqual(['legacy.id'])
    expect(setPermissionGrant(grants, 'clerk', 'reports.view', true).clerk).toEqual([
      'reports.view',
    ])
  })
})

describe('system users', () => {
  const users = [
    {
      id: 'u1',
      name: 'Ana Reyes',
      username: 'areyes',
      status: 'active' as const,
      roleIds: ['nurse'],
    },
    { id: 'u2', name: 'Ben Cruz', email: 'ben@clinic.example', status: 'locked' as const },
    { id: 'u3', name: 'Carla Dizon', status: 'active' as const, roleIds: ['doctor', 'nurse'] },
  ]

  it('labels and tones every status', () => {
    for (const status of systemUserStatuses) {
      expect(systemUserStatusLabel[status]).toBeTruthy()
      expect(systemUserStatusTone[status]).toBeTruthy()
    }
    expect(systemUserStatusTone.locked).toBe('critical')
  })

  it('filters by query over name, username and email', () => {
    expect(filterSystemUsers(users, { query: 'AREY' }).map((u) => u.id)).toEqual(['u1'])
    expect(filterSystemUsers(users, { query: 'clinic.example' }).map((u) => u.id)).toEqual(['u2'])
    expect(filterSystemUsers(users, { query: '  ' })).toHaveLength(3)
  })

  it('filters by status and role together', () => {
    expect(filterSystemUsers(users, { status: 'locked' }).map((u) => u.id)).toEqual(['u2'])
    expect(filterSystemUsers(users, { roleId: 'nurse' }).map((u) => u.id)).toEqual(['u1', 'u3'])
    expect(filterSystemUsers(users, { roleId: 'nurse', status: 'active', query: 'dizon' })).toEqual(
      [users[2]],
    )
  })
})
