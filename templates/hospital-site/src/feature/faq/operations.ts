// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { faq } from '@/data/site'

export async function getFaq() {
  await sleep(100)
  return faq
}
