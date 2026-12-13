// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { insurers } from '@/data/site'

export async function getInsurers() {
  await sleep(100)
  return insurers
}
