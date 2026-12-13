// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { accreditations, brand, testimonials } from '@/data/site'

// Static contact details, re-exported so the page never imports src/data.
export { emergencyPhone } from '@/data/site'

export async function getBrand() {
  await sleep(100)
  return brand
}

export async function getTestimonials() {
  await sleep(100)
  return testimonials
}

export async function getAccreditations() {
  await sleep(100)
  return accreditations
}
