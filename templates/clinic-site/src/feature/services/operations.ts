// Mock operations: swap the bodies for your backend or CMS calls and keep the names and return
// types. getServices is also used by the home and booking pages.
import { sleep } from '@/data/delay'
import { services } from '@/data/site'

export async function getServices() {
  await sleep(100)
  return services
}
