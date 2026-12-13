// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { edArrivals, type EdArrival } from '@/data/patients'

export type { EdArrival }

export async function listEdArrivals(): Promise<EdArrival[]> {
  await sleep(150)
  return [...edArrivals].sort(
    (a, b) => a.triageLevel - b.triageLevel || a.arrivedAt.localeCompare(b.arrivedAt),
  )
}
