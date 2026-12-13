// Mock operations: swap the bodies for your backend calls and keep the names and return types.
// Also used by the patient chart.
import type { Order } from '@/lib/medkit'
import { orders } from '@/data/charts'
import { sleep } from '@/data/delay'

export async function listOrders(
  options: { patientId?: string } = {},
): Promise<(Order & { patientId: string })[]> {
  await sleep(150)
  return options.patientId ? orders.filter((o) => o.patientId === options.patientId) : orders
}
