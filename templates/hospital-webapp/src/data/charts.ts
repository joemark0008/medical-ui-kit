// Fictional chart content per patient. Patients without an entry get a sparse chart so every
// page still renders. Nothing here is clinical advice; it is demo data for a UI starter.
import type { AllergyEntry } from '@/components/allergy-list'
import type { VitalReading } from '@/components/vitals-card'
import type { VitalPoint } from '@/components/vitals-chart'
import {
  soapSections,
  type CareTeamMember,
  type ClinicalNoteRecord,
  type DischargeSummaryRecord,
  type Encounter,
  type FluidEntry,
  type GrowthCurve,
  type GrowthMeasurement,
  type GrowthReference,
  type LabResult,
  type Medication,
  type Order,
  type Problem,
} from '@/lib/medkit'
import { inpatients } from './patients'

export interface Chart {
  patientId: string
  vitals: VitalReading[]
  vitalsTakenAt: string
  heartRate: VitalPoint[]
  temperature: VitalPoint[]
  allergies: AllergyEntry[]
  medications: Medication[]
  problems: Problem[]
  labs: LabResult[]
  notes: ClinicalNoteRecord[]
  encounters: Encounter[]
  careTeam: CareTeamMember[]
  fluids: FluidEntry[]
  growth?: {
    measurements: Partial<Record<'weight' | 'length' | 'headCircumference', GrowthMeasurement[]>>
    references: GrowthReference[]
  }
}

const takenAt = '2026-12-12T08:00:00Z'
const hours = [
  '2026-12-11T12:00:00Z',
  '2026-12-11T16:00:00Z',
  '2026-12-11T20:00:00Z',
  '2026-12-12T00:00:00Z',
  '2026-12-12T04:00:00Z',
  '2026-12-12T08:00:00Z',
]
const series = (values: number[]): VitalPoint[] =>
  values.map((value, i) => ({ at: hours[i]!, value }))

function team(attending: string, service: string, nurse: string): CareTeamMember[] {
  return [
    {
      id: 'c1',
      name: attending,
      role: 'Attending physician',
      service,
      contact: { pager: '4471' },
      since: '2026-12-09',
    },
    {
      id: 'c2',
      name: nurse,
      role: 'Primary nurse',
      service: 'Ward',
      primary: true,
      onCall: true,
      contact: { phone: '+63 917 555 0100' },
    },
    { id: 'c3', name: 'Dr. Paolo Reyes', role: 'Resident', service, contact: { pager: '4488' } },
    {
      id: 'c4',
      name: 'Celia Tan',
      role: 'Clinical pharmacist',
      service: 'Pharmacy',
      contact: { phone: '+63 2 8123 4570' },
    },
  ]
}

/** Illustrative demo curves: smooth shapes, not a clinical reference. MedKit ships no WHO or CDC tables. */
const source = 'Illustrative demo curves (not a clinical reference)'
const ages = Array.from({ length: 37 }, (_, i) => i)
function curves(median: (m: number) => number, spread: [number, number]): GrowthCurve[] {
  const [inner, outer] = spread
  const factor: Record<number, number> = {
    3: 1 - outer,
    15: 1 - inner,
    50: 1,
    85: 1 + inner,
    97: 1 + outer,
  }
  return [3, 15, 50, 85, 97].map((percentile) => ({
    percentile,
    points: ages.map((ageMonths) => ({
      ageMonths,
      value: Math.round(median(ageMonths) * factor[percentile]! * 100) / 100,
    })),
  }))
}
function references(sex: 'female' | 'male'): GrowthReference[] {
  const k = sex === 'male' ? 1.04 : 1
  return [
    {
      measure: 'weight',
      sex,
      source,
      curves: curves((m) => k * (3.4 + 6.8 * (1 - Math.exp(-m / 7)) + 0.12 * m), [0.11, 0.21]),
      ageRange: [0, 36],
    },
    {
      measure: 'length',
      sex,
      source,
      curves: curves((m) => k * (50 + 26 * (1 - Math.exp(-m / 9)) + 0.45 * m), [0.035, 0.065]),
      ageRange: [0, 36],
    },
    {
      measure: 'headCircumference',
      sex,
      source,
      curves: curves((m) => k * (34.5 + 10.5 * (1 - Math.exp(-m / 6)) + 0.06 * m), [0.025, 0.045]),
      ageRange: [0, 36],
    },
  ]
}

const charts: Chart[] = [
  {
    patientId: 'p1',
    vitalsTakenAt: takenAt,
    vitals: [
      {
        kind: 'bloodPressure',
        value: { systolic: 118, diastolic: 76 },
        previous: { systolic: 132, diastolic: 84 },
        takenAt,
      },
      { kind: 'heartRate', value: 72, previous: 88, history: [96, 92, 88, 84, 78, 72], takenAt },
      {
        kind: 'respiratoryRate',
        value: 16,
        previous: 20,
        history: [22, 20, 20, 18, 18, 16],
        takenAt,
      },
      {
        kind: 'temperature',
        value: 36.8,
        previous: 37.1,
        history: [37.4, 37.2, 37.1, 37.0, 36.9, 36.8],
        takenAt,
      },
      { kind: 'spo2', value: 97, previous: 94, history: [92, 93, 94, 95, 96, 97], takenAt },
      { kind: 'weight', value: 64.5, previous: 66.9, takenAt },
    ],
    heartRate: series([96, 92, 88, 84, 78, 72]),
    temperature: series([37.4, 37.2, 37.1, 37.0, 36.9, 36.8]),
    allergies: [
      {
        id: 'al1',
        allergen: 'Penicillin',
        category: 'drug',
        severity: 'life-threatening',
        reactions: ['Anaphylaxis'],
        verification: 'confirmed',
        recordedAt: '2019-03-02',
        recordedBy: 'N. Panganiban, RN',
      },
    ],
    medications: [
      {
        id: 'm1',
        name: 'Furosemide',
        dose: '40 mg',
        route: 'IV',
        frequency: 'once daily',
        indication: 'Heart failure',
        prescriber: 'Dr. Magsaysay',
        startDate: '2026-12-09',
      },
      {
        id: 'm2',
        name: 'Metformin',
        dose: '500 mg',
        route: 'PO',
        frequency: 'twice daily with meals',
        indication: 'Type 2 diabetes',
        prescriber: 'Dr. Magsaysay',
        startDate: '2025-11-03',
      },
      {
        id: 'm3',
        name: 'Amlodipine',
        dose: '5 mg',
        route: 'PO',
        frequency: 'daily',
        indication: 'Hypertension',
        prescriber: 'Dr. Magsaysay',
        startDate: '2026-12-10',
        note: 'Dose halved on admission',
      },
      {
        id: 'm4',
        name: 'Enoxaparin',
        dose: '40 mg',
        route: 'Subcut',
        frequency: 'daily',
        indication: 'VTE prophylaxis',
        prescriber: 'Dr. Reyes',
        startDate: '2026-12-09',
        highAlert: true,
      },
      {
        id: 'm5',
        name: 'Ibuprofen',
        dose: '400 mg',
        route: 'PO',
        frequency: 'as needed',
        status: 'discontinued',
        stopDate: '2026-12-09',
        note: 'Avoid while on diuretics',
      },
    ],
    problems: [
      {
        id: 'pr1',
        name: 'Decompensated heart failure',
        code: { system: 'ICD-10', value: 'I50.9' },
        onset: '2026-12-09',
        severity: 'severe',
        recordedBy: 'Dr. Magsaysay',
      },
      {
        id: 'pr2',
        name: 'Type 2 diabetes',
        code: { system: 'ICD-10', value: 'E11.9' },
        onset: '2025-11-03',
        status: 'chronic',
        severity: 'moderate',
      },
      { id: 'pr3', name: 'Hypertension', onset: '2021', status: 'chronic', severity: 'mild' },
    ],
    labs: [
      {
        id: 'l1',
        test: 'Haemoglobin',
        code: 'HGB',
        value: 13.2,
        unit: 'g/dL',
        range: { low: 12, high: 16 },
        flag: 'normal',
        previous: 12.4,
        collectedAt: '2026-12-12T06:30:00Z',
        panel: 'Complete blood count',
        specimen: 'Whole blood',
      },
      {
        id: 'l2',
        test: 'White cell count',
        code: 'WBC',
        value: 8.1,
        unit: '10⁹/L',
        range: { low: 4, high: 10 },
        flag: 'normal',
        previous: 9.8,
        collectedAt: '2026-12-12T06:30:00Z',
        panel: 'Complete blood count',
      },
      {
        id: 'l3',
        test: 'Potassium',
        code: 'K',
        value: 3.4,
        unit: 'mmol/L',
        range: { low: 3.5, high: 5.1 },
        flag: 'low',
        previous: 3.9,
        collectedAt: '2026-12-12T06:30:00Z',
        panel: 'Renal profile',
      },
      {
        id: 'l4',
        test: 'Creatinine',
        code: 'CREA',
        value: 88,
        unit: 'µmol/L',
        range: { low: 45, high: 90 },
        flag: 'normal',
        previous: 102,
        collectedAt: '2026-12-12T06:30:00Z',
        panel: 'Renal profile',
      },
      {
        id: 'l5',
        test: 'BNP',
        value: 410,
        unit: 'pg/mL',
        range: { text: '< 100' },
        flag: 'high',
        previous: 980,
        collectedAt: '2026-12-12T06:30:00Z',
        panel: 'Cardiac markers',
      },
    ],
    notes: [
      {
        id: 'n1',
        kind: 'progress',
        author: 'Dr. Liwayway Magsaysay',
        authorRole: 'Attending physician',
        authoredAt: '2026-12-12T08:30:00Z',
        status: 'signed',
        signedAt: '2026-12-12T09:05:00Z',
        tags: ['Cardiology', 'Day 3'],
        sections: soapSections({
          subjective:
            'Feels better than yesterday. Slept through the night. Mild ankle swelling, less than on admission.',
          objective:
            'Afebrile. HR 72, BP 118/76, RR 16, SpO₂ 97% on room air. Mild bilateral pitting oedema to the ankles.',
          assessment: 'Heart failure improving on diuretics.',
          plan: '1. Continue furosemide; review dose tomorrow.\n2. Daily weight and fluid balance.\n3. Discharge planning: aim for tomorrow if weight and bloods stable.',
        }),
      },
      {
        id: 'n2',
        title: 'Afternoon round',
        kind: 'nursing',
        author: 'RN Ana Cruz',
        authoredAt: '2026-12-11T14:10:00Z',
        status: 'signed',
        signedAt: '2026-12-11T14:20:00Z',
        sections: [
          {
            heading: 'Observations',
            body: 'Comfortable, mobilised to the day room with one assist. Fluid chart kept.',
          },
        ],
      },
    ],
    encounters: [
      {
        id: 'en1',
        kind: 'admission',
        at: '2026-12-09T14:20:00Z',
        title: 'Admitted via the emergency department',
        location: 'Ward 3 West',
        clinician: { name: 'Dr. Liwayway Magsaysay', role: 'Cardiology' },
        status: 'completed',
      },
      {
        id: 'en2',
        kind: 'imaging',
        at: '2026-12-10T10:00:00Z',
        title: 'Transthoracic echocardiogram',
        summary: 'Reported; reviewed by the cardiology team.',
        status: 'completed',
      },
      {
        id: 'en3',
        kind: 'medication',
        at: '2026-12-10T11:30:00Z',
        title: 'Medication reconciliation',
        clinician: { name: 'Celia Tan', role: 'Clinical pharmacist' },
        status: 'completed',
      },
      {
        id: 'en4',
        kind: 'result',
        at: '2026-12-12T07:10:00Z',
        title: 'Morning bloods resulted',
        summary: 'Potassium slightly low; BNP falling.',
        flagged: true,
        status: 'completed',
      },
      {
        id: 'en5',
        kind: 'discharge',
        at: '2026-12-13T10:00:00Z',
        title: 'Planned discharge home with services',
        status: 'planned',
      },
    ],
    careTeam: team('Dr. Liwayway Magsaysay', 'Cardiology', 'RN Ana Cruz'),
    fluids: [
      { id: 'f1', at: '2026-12-12T07:30:00Z', kind: 'oral', volumeMl: 200, recordedBy: 'RN Cruz' },
      {
        id: 'f2',
        at: '2026-12-12T08:00:00Z',
        kind: 'iv',
        label: '0.9% NaCl',
        volumeMl: 250,
        route: 'peripheral line',
        recordedBy: 'RN Cruz',
      },
      { id: 'f3', at: '2026-12-12T09:15:00Z', kind: 'urine', volumeMl: 450, recordedBy: 'RN Cruz' },
      { id: 'f4', at: '2026-12-12T10:00:00Z', kind: 'oral', volumeMl: 150, recordedBy: 'RN Cruz' },
    ],
  },
  {
    patientId: 'p14',
    vitalsTakenAt: takenAt,
    vitals: [
      {
        kind: 'heartRate',
        value: 132,
        previous: 148,
        history: [160, 156, 150, 148, 140, 132],
        takenAt,
        range: { low: 100, high: 160, criticalLow: 80, criticalHigh: 190 },
      },
      {
        kind: 'respiratoryRate',
        value: 36,
        previous: 44,
        history: [48, 46, 44, 42, 40, 36],
        takenAt,
        range: { low: 24, high: 40, criticalHigh: 60 },
      },
      {
        kind: 'temperature',
        value: 37.9,
        previous: 38.6,
        history: [39.2, 38.9, 38.6, 38.4, 38.1, 37.9],
        takenAt,
      },
      { kind: 'spo2', value: 94, previous: 91, history: [89, 90, 91, 92, 93, 94], takenAt },
      { kind: 'weight', value: 11.2, takenAt },
    ],
    heartRate: series([160, 156, 150, 148, 140, 132]),
    temperature: series([39.2, 38.9, 38.6, 38.4, 38.1, 37.9]),
    allergies: [],
    medications: [
      {
        id: 'm1',
        name: 'Paracetamol',
        dose: '15 mg/kg',
        route: 'PO',
        frequency: 'q6h as needed',
        status: 'prn',
        indication: 'Fever',
        prescriber: 'Dr. Ramos',
        startDate: '2026-12-12',
      },
      {
        id: 'm2',
        name: 'Maintenance fluids',
        dose: '42 mL/h',
        route: 'IV',
        frequency: 'continuous',
        prescriber: 'Dr. Ramos',
        startDate: '2026-12-12',
        highAlert: true,
      },
      {
        id: 'm3',
        name: 'Salbutamol',
        dose: '2.5 mg',
        route: 'Nebulised',
        frequency: 'q4h',
        indication: 'Wheeze',
        prescriber: 'Dr. Ramos',
        startDate: '2026-12-12',
      },
    ],
    problems: [
      {
        id: 'pr1',
        name: 'Bronchiolitis',
        code: { system: 'ICD-10', value: 'J21.9' },
        onset: '2026-12-10',
        severity: 'moderate',
        recordedBy: 'Dr. Ramos',
      },
      { id: 'pr2', name: 'Poor oral intake', onset: '2026-12-11', severity: 'moderate' },
    ],
    labs: [
      {
        id: 'l1',
        test: 'Sodium',
        code: 'NA',
        value: 137,
        unit: 'mmol/L',
        range: { low: 135, high: 145 },
        flag: 'normal',
        collectedAt: '2026-12-12T04:00:00Z',
        panel: 'Renal profile',
      },
      {
        id: 'l2',
        test: 'C-reactive protein',
        code: 'CRP',
        value: 24,
        unit: 'mg/L',
        range: { text: '< 5' },
        flag: 'high',
        collectedAt: '2026-12-12T04:00:00Z',
        panel: 'Inflammatory markers',
      },
    ],
    notes: [
      {
        id: 'n1',
        kind: 'admission',
        author: 'Dr. Benigno Ramos',
        authorRole: 'Paediatrician',
        authoredAt: '2026-12-12T03:30:00Z',
        status: 'signed',
        signedAt: '2026-12-12T04:00:00Z',
        sections: soapSections({
          subjective:
            'Three days of cough and coryza, feeding half the usual volume since yesterday.',
          objective:
            'Work of breathing increased, wheeze and crackles throughout. SpO₂ 89% in air.',
          assessment: 'Bronchiolitis with reduced intake.',
          plan: 'Oxygen to keep saturations above 92%, IV maintenance fluids, observations hourly.',
        }),
      },
    ],
    encounters: [
      {
        id: 'en1',
        kind: 'visit',
        at: '2026-12-12T01:40:00Z',
        title: 'Emergency department attendance',
        location: 'ED Paediatrics',
        status: 'completed',
      },
      {
        id: 'en2',
        kind: 'admission',
        at: '2026-12-12T03:05:00Z',
        title: 'Admitted to Ward 5',
        clinician: { name: 'Dr. Benigno Ramos', role: 'Paediatrician' },
        status: 'completed',
      },
    ],
    careTeam: team('Dr. Benigno Ramos', 'Paediatrics', 'RN Lea Santos'),
    fluids: [
      {
        id: 'f1',
        at: '2026-12-12T04:00:00Z',
        kind: 'iv',
        label: 'Maintenance fluids',
        volumeMl: 170,
        recordedBy: 'RN Santos',
      },
      {
        id: 'f2',
        at: '2026-12-12T06:00:00Z',
        kind: 'oral',
        label: 'Formula',
        volumeMl: 60,
        recordedBy: 'RN Santos',
      },
      {
        id: 'f3',
        at: '2026-12-12T07:30:00Z',
        kind: 'urine',
        label: 'Wet nappy',
        volumeMl: 90,
        recordedBy: 'RN Santos',
      },
      {
        id: 'f4',
        at: '2026-12-12T09:00:00Z',
        kind: 'oral',
        label: 'Formula',
        volumeMl: 90,
        recordedBy: 'RN Santos',
      },
    ],
    growth: {
      measurements: {
        weight: [
          { ageMonths: 0, value: 3.5, takenAt: '2024-06-18' },
          { ageMonths: 2, value: 5.6, takenAt: '2024-08-18' },
          { ageMonths: 6, value: 7.9, takenAt: '2024-12-18' },
          { ageMonths: 12, value: 10.1, takenAt: '2025-06-18' },
          { ageMonths: 18, value: 11.2, takenAt: '2026-12-12', note: 'On admission' },
        ],
        length: [
          { ageMonths: 0, value: 51, takenAt: '2024-06-18' },
          { ageMonths: 6, value: 68, takenAt: '2024-12-18' },
          { ageMonths: 12, value: 77, takenAt: '2025-06-18' },
          { ageMonths: 18, value: 83, takenAt: '2026-12-12' },
        ],
      },
      references: references('male'),
    },
  },
  {
    patientId: 'p13',
    vitalsTakenAt: takenAt,
    vitals: [
      {
        kind: 'heartRate',
        value: 128,
        history: [136, 134, 130, 130, 128, 128],
        takenAt,
        range: { low: 100, high: 160 },
      },
      { kind: 'respiratoryRate', value: 38, takenAt, range: { low: 30, high: 50 } },
      { kind: 'temperature', value: 37.2, takenAt },
      { kind: 'spo2', value: 98, takenAt },
      { kind: 'weight', value: 3.3, takenAt },
    ],
    heartRate: series([136, 134, 130, 130, 128, 128]),
    temperature: series([37.6, 37.5, 37.4, 37.3, 37.2, 37.2]),
    allergies: [],
    medications: [],
    problems: [
      {
        id: 'pr1',
        name: 'Neonatal jaundice',
        onset: '2026-12-11',
        severity: 'mild',
        recordedBy: 'Dr. Ramos',
      },
    ],
    labs: [
      {
        id: 'l1',
        test: 'Total bilirubin',
        value: 180,
        unit: 'µmol/L',
        flag: 'high',
        previous: 210,
        collectedAt: '2026-12-12T06:00:00Z',
        panel: 'Liver profile',
      },
    ],
    notes: [],
    encounters: [
      {
        id: 'en1',
        kind: 'admission',
        at: '2026-12-11T19:20:00Z',
        title: 'Admitted for phototherapy',
        clinician: { name: 'Dr. Benigno Ramos', role: 'Paediatrician' },
        status: 'completed',
      },
    ],
    careTeam: team('Dr. Benigno Ramos', 'Paediatrics', 'RN Lea Santos'),
    fluids: [],
    growth: {
      measurements: {
        weight: [
          { ageMonths: 0, value: 3.1, takenAt: '2026-12-01' },
          { ageMonths: 0.37, value: 3.3, takenAt: '2026-12-12' },
        ],
        headCircumference: [{ ageMonths: 0, value: 34, takenAt: '2026-12-01' }],
      },
      references: references('female'),
    },
  },
]

/** A sparse chart for patients without hand-written content. */
function sparse(patientId: string): Chart {
  const p = inpatients.find((x) => x.id === patientId)
  return {
    patientId,
    vitalsTakenAt: takenAt,
    vitals: [
      { kind: 'bloodPressure', value: { systolic: 124, diastolic: 78 }, takenAt },
      { kind: 'heartRate', value: 76, history: [80, 78, 76, 78, 76, 76], takenAt },
      { kind: 'respiratoryRate', value: 16, takenAt },
      { kind: 'temperature', value: 36.9, takenAt },
      { kind: 'spo2', value: 97, takenAt },
    ],
    heartRate: series([80, 78, 76, 78, 76, 76]),
    temperature: series([37.0, 36.9, 36.9, 37.0, 36.9, 36.9]),
    allergies: (p?.allergies ?? []).map((allergen, i) => ({
      id: `al${i}`,
      allergen,
      severity: 'moderate',
      verification: 'confirmed',
    })),
    medications: [
      {
        id: 'm1',
        name: 'Paracetamol',
        dose: '1 g',
        route: 'PO',
        frequency: 'q6h as needed',
        status: 'prn',
        prescriber: p?.attending,
        startDate: p?.admittedAt.slice(0, 10),
      },
    ],
    problems: [
      {
        id: 'pr1',
        name: `Admitted under ${p?.service ?? 'the ward'}`,
        onset: p?.admittedAt.slice(0, 10),
      },
    ],
    labs: [],
    notes: [],
    encounters: [
      {
        id: 'en1',
        kind: 'admission',
        at: p?.admittedAt ?? takenAt,
        title: 'Admitted',
        clinician: p ? { name: p.attending, role: p.service } : undefined,
        status: 'completed',
      },
    ],
    careTeam: team(p?.attending ?? 'Attending physician', p?.service ?? 'Ward', 'RN on duty'),
    fluids: [],
  }
}

const sparseCharts = new Map<string, Chart>()

export function chartFor(patientId: string): Chart {
  const found = charts.find((c) => c.patientId === patientId)
  if (found) return found
  let chart = sparseCharts.get(patientId)
  if (!chart) {
    chart = sparse(patientId)
    sparseCharts.set(patientId, chart)
  }
  return chart
}

/** Orders across the hospital, keyed by patient. */
export const orders: (Order & { patientId: string })[] = [
  {
    patientId: 'p1',
    id: 'o1',
    kind: 'medication',
    name: 'Potassium chloride 20 mmol',
    detail: 'PO twice daily for 2 days',
    priority: 'urgent',
    status: 'active',
    orderedBy: 'Dr. Magsaysay',
    orderedAt: '2026-12-12T08:40:00Z',
  },
  {
    patientId: 'p1',
    id: 'o2',
    kind: 'lab',
    name: 'Renal profile',
    detail: 'Tomorrow morning',
    status: 'pending',
    orderedBy: 'Dr. Magsaysay',
    orderedAt: '2026-12-12T08:41:00Z',
    dueAt: '2026-12-13T06:00:00Z',
  },
  {
    patientId: 'p2',
    id: 'o3',
    kind: 'medication',
    name: 'Insulin glargine 12 units',
    detail: 'Subcut at bedtime',
    priority: 'stat',
    status: 'active',
    orderedBy: 'Dr. Magsaysay',
    orderedAt: '2026-12-12T08:05:00Z',
  },
  {
    patientId: 'p3',
    id: 'o4',
    kind: 'procedure',
    name: 'Colonoscopy',
    detail: 'Endoscopy suite, 10:00',
    status: 'active',
    orderedBy: 'Dr. Villar',
    orderedAt: '2026-12-11T15:00:00Z',
  },
  {
    patientId: 'p6',
    id: 'o5',
    kind: 'imaging',
    name: 'Chest X-ray PA',
    priority: 'urgent',
    status: 'pending',
    orderedBy: 'Dr. Villar',
    orderedAt: '2026-12-12T09:20:00Z',
  },
  {
    patientId: 'p9',
    id: 'o6',
    kind: 'diet',
    name: 'Nil by mouth from midnight',
    status: 'active',
    orderedBy: 'Dr. Escoda',
    orderedAt: '2026-12-11T18:00:00Z',
  },
  {
    patientId: 'p9',
    id: 'o7',
    kind: 'nursing',
    name: 'Pre-operative checklist',
    priority: 'urgent',
    status: 'pending',
    orderedBy: 'Dr. Escoda',
    orderedAt: '2026-12-12T07:00:00Z',
    dueAt: '2026-12-12T12:30:00Z',
  },
  {
    patientId: 'p14',
    id: 'o8',
    kind: 'nursing',
    name: 'Hourly observations',
    status: 'active',
    orderedBy: 'Dr. Ramos',
    orderedAt: '2026-12-12T03:30:00Z',
  },
  {
    patientId: 'p14',
    id: 'o9',
    kind: 'consult',
    name: 'Dietitian review',
    detail: 'Feeding plan',
    status: 'pending',
    orderedBy: 'Dr. Ramos',
    orderedAt: '2026-12-12T08:00:00Z',
  },
  {
    patientId: 'p5',
    id: 'o10',
    kind: 'consult',
    name: 'Physiotherapy',
    detail: 'Falls prevention',
    status: 'completed',
    orderedBy: 'Dr. Magsaysay',
    orderedAt: '2026-12-09T09:00:00Z',
  },
  {
    patientId: 'p7',
    id: 'o11',
    kind: 'medication',
    name: 'Morphine 5 mg',
    detail: 'Subcut q4h as needed',
    status: 'held',
    orderedBy: 'Dr. Escoda',
    orderedAt: '2026-12-11T12:00:00Z',
    note: 'Held: drowsy this morning',
  },
]

/** One worked discharge summary; other patients get a draft built from their record. */
export const dischargeSummaries: DischargeSummaryRecord[] = [
  {
    id: 'd1',
    patient: inpatients.find((p) => p.id === 'p1'),
    admittedAt: '2026-12-09T14:20:00Z',
    dischargedAt: '2026-12-13T10:00:00Z',
    attending: 'Dr. Liwayway Magsaysay',
    service: 'Cardiology',
    disposition: 'home-with-services',
    primaryDiagnosis: 'Decompensated heart failure',
    secondaryDiagnoses: ['Type 2 diabetes', 'Hypertension'],
    procedures: ['Transthoracic echocardiogram (10 Dec 2026)'],
    hospitalCourse:
      'Admitted from the emergency department with three days of worsening breathlessness and ankle swelling. Treated with intravenous diuretics and daily weights; weight fell 2.4 kg over three days and breathlessness settled.\n\nThe echocardiogram was reviewed by the cardiology team and the home medication list was reconciled by the clinical pharmacist.',
    conditionAtDischarge: 'Stable. Walking the corridor without breathlessness. Oedema resolved.',
    medications: [
      { name: 'Furosemide', instructions: '40 mg by mouth once every morning', change: 'new' },
      {
        name: 'Amlodipine',
        instructions: '5 mg once daily',
        change: 'changed',
        reason: 'dose halved',
      },
      { name: 'Metformin', instructions: '500 mg twice daily with meals', change: 'continued' },
      { name: 'Ibuprofen', change: 'stopped', reason: 'avoid while on diuretics' },
    ],
    followUp: [
      {
        with: 'Dr. Liwayway Magsaysay, Cardiology clinic',
        when: '2026-12-27',
        note: 'Bring the weight diary',
      },
      {
        with: 'Family doctor',
        when: 'In 1 week',
        note: 'Blood test for kidney function and potassium',
      },
    ],
    instructions: [
      'Weigh yourself every morning after using the toilet and write it down.',
      'Keep to 1.5 litres of fluid a day.',
      'Take furosemide in the morning so it does not disturb sleep.',
    ],
    pendingResults: ['Thyroid function tests sent on 11 Dec 2026'],
    returnPrecautions: [
      'you are breathless at rest or wake up breathless',
      'your weight goes up by more than 2 kg in two days',
      'you have chest pain or faint',
    ],
    status: 'draft',
  },
]
