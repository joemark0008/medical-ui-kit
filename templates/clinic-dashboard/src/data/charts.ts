// Fictional chart contents per patient. Values are illustrative, never clinical guidance.
import type { AllergyEntry } from '@/components/allergy-list'
import type { VitalReading } from '@/components/vitals-card'
import type { VitalPoint } from '@/components/vitals-chart'
import {
  soapSections,
  type CareTeamMember,
  type ClinicalNoteRecord,
  type Encounter,
  type Immunization,
  type LabResult,
  type Medication,
  type Order,
  type Problem,
} from '@/lib/medkit'

export interface Chart {
  vitals: VitalReading[]
  vitalsTakenAt?: string
  heartRate: VitalPoint[]
  bloodPressureSystolic: VitalPoint[]
  allergies: AllergyEntry[]
  allergyStatus?: 'known' | 'none' | 'unknown'
  medications: Medication[]
  problems: Problem[]
  labs: LabResult[]
  immunizations: Immunization[]
  notes: ClinicalNoteRecord[]
  encounters: Encounter[]
  orders: Order[]
  careTeam: CareTeamMember[]
}

const reyes = 'Dr. Ana Reyes'

const team: CareTeamMember[] = [
  {
    id: 'c1',
    name: 'Dr. Ana Reyes',
    role: 'Family physician',
    primary: true,
    contact: { phone: '+63 900 000 0001' },
  },
  { id: 'c2', name: 'RN Liza Cruz', role: 'Clinic nurse', contact: { phone: '+63 900 000 0002' } },
]

const empty: Chart = {
  vitals: [],
  heartRate: [],
  bloodPressureSystolic: [],
  allergies: [],
  allergyStatus: 'unknown',
  medications: [],
  problems: [],
  labs: [],
  immunizations: [],
  notes: [],
  encounters: [],
  orders: [],
  careTeam: team,
}

const santos: Chart = {
  vitalsTakenAt: '2026-12-12T00:05:00Z',
  vitals: [
    {
      kind: 'bloodPressure',
      value: { systolic: 138, diastolic: 88 },
      previous: { systolic: 146, diastolic: 94 },
    },
    { kind: 'heartRate', value: 76, previous: 82, history: [88, 84, 82, 80, 76] },
    { kind: 'spo2', value: 98 },
    { kind: 'temperature', value: 36.7 },
    { kind: 'weight', value: 64.2, previous: 65.0 },
    { kind: 'bmi', value: 23.5 },
  ],
  heartRate: [
    { at: '2026-09-12T00:00:00Z', value: 88 },
    { at: '2026-10-10T00:00:00Z', value: 84 },
    { at: '2026-11-07T00:00:00Z', value: 82 },
    { at: '2026-12-01T00:00:00Z', value: 80 },
    { at: '2026-12-12T00:05:00Z', value: 76 },
  ],
  bloodPressureSystolic: [
    { at: '2026-09-12T00:00:00Z', value: 152 },
    { at: '2026-10-10T00:00:00Z', value: 148 },
    { at: '2026-11-07T00:00:00Z', value: 146 },
    { at: '2026-12-01T00:00:00Z', value: 142 },
    { at: '2026-12-12T00:05:00Z', value: 138 },
  ],
  allergies: [
    {
      id: 'al1',
      allergen: 'Penicillin',
      category: 'drug',
      severity: 'severe',
      reactions: ['Rash', 'Swelling'],
      verification: 'confirmed',
      recordedAt: '2019-03-02',
      recordedBy: reyes,
    },
  ],
  medications: [
    {
      id: 'm1',
      name: 'Amlodipine',
      dose: '5 mg',
      route: 'PO',
      frequency: 'once daily',
      indication: 'Hypertension',
      prescriber: reyes,
      startDate: '2026-09-12',
    },
    {
      id: 'm2',
      name: 'Cetirizine',
      dose: '10 mg',
      route: 'PO',
      frequency: 'at night as needed',
      status: 'prn',
      note: 'For seasonal rhinitis',
    },
  ],
  problems: [
    {
      id: 'pr1',
      name: 'Essential hypertension',
      code: { system: 'ICD-10', value: 'I10' },
      onset: '2026-09-12',
      status: 'chronic',
      recordedBy: reyes,
    },
    { id: 'pr2', name: 'Allergic rhinitis', onset: '2021', status: 'active', severity: 'mild' },
  ],
  labs: [
    {
      id: 'l1',
      test: 'Creatinine',
      code: 'CREA',
      value: 0.8,
      unit: 'mg/dL',
      range: { low: 0.6, high: 1.1 },
      flag: 'normal',
      previous: 0.9,
      collectedAt: '2026-12-01T00:30:00Z',
      panel: 'Renal panel',
      specimen: 'Serum',
    },
    {
      id: 'l2',
      test: 'Potassium',
      code: 'K',
      value: 4.1,
      unit: 'mmol/L',
      range: { low: 3.5, high: 5.1 },
      flag: 'normal',
      collectedAt: '2026-12-01T00:30:00Z',
      panel: 'Renal panel',
      specimen: 'Serum',
    },
    {
      id: 'l3',
      test: 'LDL cholesterol',
      value: 142,
      unit: 'mg/dL',
      range: { text: '< 100 optimal' },
      flag: 'high',
      previous: 151,
      collectedAt: '2026-12-01T00:30:00Z',
      panel: 'Lipid panel',
      specimen: 'Serum',
    },
    {
      id: 'l4',
      test: 'HbA1c',
      value: 5.4,
      unit: '%',
      range: { low: 4, high: 5.6 },
      flag: 'normal',
      collectedAt: '2026-12-01T00:30:00Z',
      panel: 'Diabetes screen',
    },
  ],
  immunizations: [
    {
      id: 'i1',
      vaccine: 'Influenza',
      date: '2026-10-05',
      doseLabel: '2026–27 season',
      site: 'Left deltoid',
      route: 'IM',
      administeredBy: 'RN Liza Cruz',
    },
    { id: 'i2', vaccine: 'Tetanus, diphtheria', date: '2019-03-02', doseLabel: 'Booster' },
    {
      id: 'i3',
      vaccine: 'Hepatitis B',
      status: 'due',
      dueDate: '2027-01-15',
      series: { dose: 3, of: 3 },
    },
  ],
  notes: [
    {
      id: 'n1',
      kind: 'progress',
      author: reyes,
      authorRole: 'Family physician',
      authoredAt: '2026-12-01T01:00:00Z',
      status: 'signed',
      signedAt: '2026-12-01T01:20:00Z',
      sections: soapSections({
        subjective:
          'No headaches or dizziness. Taking amlodipine every morning. Walking 30 minutes most days.',
        objective: 'BP 142/90 seated, repeat 140/88. HR 80. Weight 65.0 kg.',
        assessment: 'Hypertension, improving on current dose.',
        plan: 'Continue amlodipine 5 mg. Home BP diary. Review in two weeks with lipid results.',
      }),
    },
    {
      id: 'n2',
      kind: 'progress',
      author: reyes,
      authorRole: 'Family physician',
      authoredAt: '2026-11-07T01:00:00Z',
      status: 'signed',
      signedAt: '2026-11-07T01:10:00Z',
      sections: soapSections({
        subjective: 'Feels well.',
        objective: 'BP 146/94.',
        assessment: 'Hypertension, above target.',
        plan: 'Reinforce low-salt diet; recheck in four weeks.',
      }),
    },
  ],
  encounters: [
    {
      id: 'e1',
      kind: 'visit',
      at: '2026-12-12T00:00:00Z',
      title: 'Follow-up · Blood pressure review',
      clinician: { name: reyes, role: 'Family physician' },
      status: 'completed',
    },
    {
      id: 'e2',
      kind: 'result',
      at: '2026-12-01T06:00:00Z',
      title: 'Lipid panel resulted',
      flagged: true,
    },
    {
      id: 'e3',
      kind: 'visit',
      at: '2026-12-01T01:00:00Z',
      title: 'Follow-up · Hypertension',
      clinician: { name: reyes },
      status: 'completed',
    },
    {
      id: 'e4',
      kind: 'visit',
      at: '2026-11-07T01:00:00Z',
      title: 'Follow-up · Hypertension',
      clinician: { name: reyes },
      status: 'completed',
    },
    { id: 'e5', kind: 'medication', at: '2026-09-12T01:30:00Z', title: 'Amlodipine 5 mg started' },
    {
      id: 'e6',
      kind: 'visit',
      at: '2026-09-12T01:00:00Z',
      title: 'New problem · Hypertension',
      clinician: { name: reyes },
      status: 'completed',
    },
  ],
  orders: [
    {
      id: 'o1',
      kind: 'lab',
      name: 'Lipid panel',
      detail: 'Fasting',
      priority: 'routine',
      status: 'completed',
      orderedBy: reyes,
      orderedAt: '2026-11-07T01:10:00Z',
    },
    {
      id: 'o2',
      kind: 'lab',
      name: 'Renal panel',
      priority: 'routine',
      status: 'completed',
      orderedBy: reyes,
      orderedAt: '2026-11-07T01:10:00Z',
    },
    {
      id: 'o3',
      kind: 'consult',
      name: 'Dietitian referral',
      detail: 'Low-salt diet counselling',
      priority: 'routine',
      status: 'pending',
      orderedBy: reyes,
      orderedAt: '2026-12-12T00:20:00Z',
    },
    {
      id: 'o4',
      kind: 'medication',
      name: 'Amlodipine 5 mg',
      detail: 'PO once daily, 90 days',
      status: 'active',
      orderedBy: reyes,
      orderedAt: '2026-12-12T00:20:00Z',
    },
  ],
  careTeam: team,
}

const alonso: Chart = {
  vitalsTakenAt: '2026-12-12T02:02:00Z',
  vitals: [
    { kind: 'bloodPressure', value: { systolic: 128, diastolic: 78 } },
    { kind: 'heartRate', value: 68, history: [72, 70, 74, 68] },
    { kind: 'glucose', value: 162, previous: 148 },
    { kind: 'weight', value: 58.4 },
  ],
  heartRate: [
    { at: '2026-10-14T01:00:00Z', value: 72 },
    { at: '2026-11-11T01:00:00Z', value: 70 },
    { at: '2026-12-12T02:02:00Z', value: 68 },
  ],
  bloodPressureSystolic: [
    { at: '2026-10-14T01:00:00Z', value: 132 },
    { at: '2026-11-11T01:00:00Z', value: 130 },
    { at: '2026-12-12T02:02:00Z', value: 128 },
  ],
  allergies: [
    {
      id: 'al2',
      allergen: 'Aspirin',
      category: 'drug',
      severity: 'moderate',
      reactions: ['Urticaria'],
      verification: 'confirmed',
    },
  ],
  medications: [
    {
      id: 'm3',
      name: 'Metformin',
      dose: '500 mg',
      route: 'PO',
      frequency: 'twice daily',
      indication: 'Type 2 diabetes',
      prescriber: reyes,
      startDate: '2024-06-20',
    },
    {
      id: 'm4',
      name: 'Atorvastatin',
      dose: '20 mg',
      route: 'PO',
      frequency: 'at night',
      prescriber: reyes,
      startDate: '2024-06-20',
    },
  ],
  problems: [
    {
      id: 'pr3',
      name: 'Type 2 diabetes mellitus',
      code: { system: 'ICD-10', value: 'E11.9' },
      onset: '2024-06-20',
      status: 'chronic',
      recordedBy: reyes,
    },
    {
      id: 'pr4',
      name: 'Osteoarthritis, knees',
      onset: '2020',
      status: 'chronic',
      severity: 'moderate',
    },
  ],
  labs: [
    {
      id: 'l5',
      test: 'HbA1c',
      value: 7.8,
      unit: '%',
      range: { low: 4, high: 5.6 },
      flag: 'high',
      previous: 7.2,
      collectedAt: '2026-12-10T00:30:00Z',
      panel: 'Diabetes monitoring',
    },
    {
      id: 'l6',
      test: 'Fasting glucose',
      value: 158,
      unit: 'mg/dL',
      range: { low: 70, high: 99 },
      flag: 'high',
      collectedAt: '2026-12-10T00:30:00Z',
      panel: 'Diabetes monitoring',
    },
    {
      id: 'l7',
      test: 'eGFR',
      value: 72,
      unit: 'mL/min/1.73m²',
      range: { text: '> 60' },
      flag: 'normal',
      collectedAt: '2026-12-10T00:30:00Z',
      panel: 'Renal panel',
    },
  ],
  immunizations: [
    { id: 'i4', vaccine: 'Influenza', date: '2026-10-05', doseLabel: '2026–27 season' },
    { id: 'i5', vaccine: 'Pneumococcal', status: 'overdue', dueDate: '2026-11-01' },
  ],
  notes: [
    {
      id: 'n3',
      kind: 'progress',
      author: reyes,
      authorRole: 'Family physician',
      authoredAt: '2026-11-11T01:00:00Z',
      status: 'signed',
      signedAt: '2026-11-11T01:15:00Z',
      sections: soapSections({
        subjective: 'Knee pain on stairs. Occasional thirst.',
        objective: 'BP 130/80. Weight 58.9 kg.',
        assessment: 'Diabetes, control slipping; osteoarthritis stable.',
        plan: 'Repeat HbA1c. Discuss metformin dose next visit.',
      }),
    },
  ],
  encounters: [
    {
      id: 'e7',
      kind: 'visit',
      at: '2026-12-12T02:00:00Z',
      title: 'Follow-up · Diabetes review',
      clinician: { name: reyes },
      status: 'in-progress',
    },
    {
      id: 'e8',
      kind: 'result',
      at: '2026-12-10T05:00:00Z',
      title: 'HbA1c resulted',
      flagged: true,
    },
    {
      id: 'e9',
      kind: 'visit',
      at: '2026-11-11T01:00:00Z',
      title: 'Follow-up · Diabetes',
      clinician: { name: reyes },
      status: 'completed',
    },
  ],
  orders: [
    {
      id: 'o5',
      kind: 'lab',
      name: 'HbA1c',
      priority: 'routine',
      status: 'completed',
      orderedBy: reyes,
      orderedAt: '2026-11-11T01:15:00Z',
    },
    {
      id: 'o6',
      kind: 'imaging',
      name: 'X-ray both knees',
      priority: 'routine',
      status: 'pending',
      orderedBy: reyes,
      orderedAt: '2026-12-12T02:05:00Z',
    },
  ],
  careTeam: [
    ...team,
    { id: 'c3', name: 'Marites Villanueva', role: 'Dietitian', service: 'Nutrition clinic' },
  ],
}

const child: Chart = {
  vitalsTakenAt: '2026-12-05T01:00:00Z',
  vitals: [
    {
      kind: 'heartRate',
      value: 112,
      range: { low: 80, high: 130, criticalLow: 60, criticalHigh: 160 },
    },
    { kind: 'temperature', value: 36.9 },
    { kind: 'weight', value: 15.8 },
    { kind: 'height', value: 101 },
  ],
  heartRate: [
    { at: '2026-06-05T01:00:00Z', value: 118, status: 'normal' },
    { at: '2026-09-05T01:00:00Z', value: 114, status: 'normal' },
    { at: '2026-12-05T01:00:00Z', value: 112, status: 'normal' },
  ],
  bloodPressureSystolic: [],
  allergies: [],
  allergyStatus: 'none',
  medications: [],
  problems: [],
  labs: [],
  immunizations: [
    { id: 'i6', vaccine: 'Hepatitis B', date: '2021-09-14', series: { dose: 1, of: 3 } },
    { id: 'i7', vaccine: 'Hepatitis B', date: '2021-10-19', series: { dose: 2, of: 3 } },
    { id: 'i8', vaccine: 'Hepatitis B', date: '2022-03-14', series: { dose: 3, of: 3 } },
    { id: 'i9', vaccine: 'MMR', date: '2022-09-20', series: { dose: 1, of: 2 } },
    { id: 'i10', vaccine: 'MMR', status: 'due', dueDate: '2026-12-20', series: { dose: 2, of: 2 } },
  ],
  notes: [
    {
      id: 'n4',
      kind: 'progress',
      author: 'Dr. Benjamin Lim',
      authorRole: 'Paediatrician',
      authoredAt: '2026-12-05T01:10:00Z',
      status: 'signed',
      signedAt: '2026-12-05T01:20:00Z',
      sections: [
        {
          heading: 'Well child visit',
          body: 'Growing along the same centile. Eating well, sleeping through. Developmental milestones met.\n\nMMR dose 2 booked.',
        },
      ],
    },
  ],
  encounters: [
    {
      id: 'e10',
      kind: 'visit',
      at: '2026-12-05T01:00:00Z',
      title: 'Well child visit',
      clinician: { name: 'Dr. Benjamin Lim', role: 'Paediatrician' },
      status: 'completed',
    },
    {
      id: 'e11',
      kind: 'visit',
      at: '2026-09-05T01:00:00Z',
      title: 'Well child visit',
      clinician: { name: 'Dr. Benjamin Lim' },
      status: 'completed',
    },
  ],
  orders: [],
  careTeam: [
    { id: 'c4', name: 'Dr. Benjamin Lim', role: 'Paediatrician', primary: true },
    team[1]!,
  ],
}

export const charts: Record<string, Chart> = {
  p01: santos,
  p06: alonso,
  p05: child,
}

export function chartFor(id: string): Chart {
  return charts[id] ?? empty
}
