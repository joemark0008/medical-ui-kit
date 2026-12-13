// Mock operations: swap the bodies for your backend or CMS calls and keep the names and return
// types. The home page also reads services, doctors, locations, questions and articles through
// those features' operations.
import { sleep } from '@/data/delay'
import { accreditations, testimonials } from '@/data/site'

// Static clinic facts the page shows, re-exported so pages never import src/data.
export { mainHours, phone } from '@/data/site'

export async function getTestimonials() {
  await sleep(100)
  return testimonials
}

export async function getAccreditations() {
  await sleep(100)
  return accreditations
}
