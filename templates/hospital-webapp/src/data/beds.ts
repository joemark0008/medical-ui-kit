// Fictional bed states per ward, derived from the inpatient list plus empty, cleaning,
// blocked and reserved beds.
import type { Bed } from '@/lib/medkit'
import { inpatients } from './patients'

function occupied(wardId: string): Bed[] {
  return inpatients
    .filter((p) => p.wardId === wardId)
    .map((p) => ({
      id: `${wardId}-${p.bed}`,
      label: p.bed,
      bay: p.bay,
      patient: p,
      triageLevel: p.triageLevel,
      admittedAt: p.admittedAt,
      flags: p.flags,
    }))
}

export const bedsByWard: Record<string, Bed[]> = {
  medical: [
    ...occupied('medical'),
    { id: 'medical-A3', label: 'A3', bay: 'Bay A', status: 'cleaning' },
    {
      id: 'medical-B2',
      label: 'B2',
      bay: 'Bay B',
      status: 'reserved',
      note: 'ED admission, N. Guzman',
    },
    { id: 'medical-B4', label: 'B4', bay: 'Bay B' },
    {
      id: 'medical-S2',
      label: 'S2',
      bay: 'Side rooms',
      status: 'blocked',
      note: 'Oxygen outlet repair',
    },
    { id: 'medical-S3', label: 'S3', bay: 'Side rooms' },
  ],
  surgical: [
    ...occupied('surgical'),
    { id: 'surgical-C3', label: 'C3', bay: 'Bay C', status: 'reserved', note: 'Theatre 1, 14:00' },
    { id: 'surgical-D1', label: 'D1', bay: 'Bay D' },
    { id: 'surgical-D5', label: 'D5', bay: 'Bay D', status: 'cleaning' },
    { id: 'surgical-D6', label: 'D6', bay: 'Bay D' },
  ],
  paeds: [
    ...occupied('paeds'),
    { id: 'paeds-E2', label: 'E2', bay: 'Bay E' },
    { id: 'paeds-E5', label: 'E5', bay: 'Bay E', status: 'cleaning' },
    { id: 'paeds-E6', label: 'E6', bay: 'Bay E' },
    { id: 'paeds-K2', label: 'K2', bay: 'Cubicles', status: 'reserved', note: 'ED admission' },
    { id: 'paeds-K3', label: 'K3', bay: 'Cubicles' },
  ],
}
