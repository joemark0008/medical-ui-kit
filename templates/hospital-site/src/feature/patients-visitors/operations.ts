// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { admissionSteps, visitingHours, whatToBring } from '@/data/site'

export async function getVisitorInfo() {
  await sleep(100)
  return { visitingHours, admissionSteps, whatToBring }
}
