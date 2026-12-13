// Mock operations: swap the bodies for your backend or CMS calls and keep the names and return
// types. getFaq is also used by the home page.
import { sleep } from '@/data/delay'
import { faq } from '@/data/site'

export async function getFaq() {
  await sleep(100)
  return faq
}
