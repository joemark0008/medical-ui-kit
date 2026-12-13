// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { FluidEntry } from '@/lib/medkit'
import { chartFor, type Chart } from '@/data/charts'
import { sleep } from '@/data/delay'

export type { Chart }

export async function getChart(id: string): Promise<Chart> {
  await sleep(200)
  return chartFor(id)
}

export async function addFluidEntry(patientId: string, entry: FluidEntry): Promise<void> {
  await sleep(200)
  chartFor(patientId).fluids.push({ ...entry, id: entry.id ?? `f${Date.now()}` })
}
