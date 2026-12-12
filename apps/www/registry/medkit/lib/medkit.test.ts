import {
  ageFromDateOfBirth,
  formatAge,
  formatDate,
  formatDateTime,
  groupMedications,
  initials,
  medicationStatusLabel,
  medicationStatusOrder,
  patientStatusLabel,
  triageLevelLabel,
  triageLevelStatus,
  triageLevels,
} from './medkit'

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
