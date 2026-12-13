// Mock operations: swap the bodies for your backend or CMS calls and keep the names and return
// types. getLocations is also used by home, doctors, booking and contact.
import { sleep } from '@/data/delay'
import { locations } from '@/data/site'

// Static clinic facts the page shows, re-exported so pages never import src/data.
export { mainHours } from '@/data/site'

export async function getLocations() {
  await sleep(100)
  return locations
}
