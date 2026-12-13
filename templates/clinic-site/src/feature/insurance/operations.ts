// Mock operations: swap the bodies for your backend or CMS calls and keep the names and return
// types.
import { sleep } from '@/data/delay'
import { insurers } from '@/data/site'

// Static clinic facts the page shows, re-exported so pages never import src/data.
export { paymentOptions } from '@/data/site'

export async function getInsurers() {
  await sleep(100)
  return insurers
}
