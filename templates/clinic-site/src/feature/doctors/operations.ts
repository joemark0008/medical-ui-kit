// Mock operations: swap the bodies for your backend or CMS calls and keep the names and return
// types. Shared by the doctor list and profile; getPractitioners is also used by home and booking.
import { sleep } from '@/data/delay'
import { practitioners } from '@/data/site'

export async function getPractitioners() {
  await sleep(100)
  return practitioners
}

export async function getPractitioner(id: string) {
  await sleep(100)
  return practitioners.find((p) => p.id === id) ?? null
}
