// The data layer. Every page reads through these functions, so a real backend replaces this
// file (and src/data/site.ts) without touching the pages. The delay mimics a network call.
import {
  accreditations,
  admissionSteps,
  articles,
  brand,
  faq,
  insurers,
  locations,
  practitioners,
  services,
  testimonials,
  visitingHours,
  whatToBring,
  type NewsArticle,
} from '@/data/site'
import {
  groupServices,
  sortLocations,
  type AppointmentRequest,
  type Location,
  type Practitioner,
  type Service,
  type ServiceGroup,
} from '@/lib/medkit'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getBrand() {
  await sleep(100)
  return brand
}

export async function getLocations(): Promise<Location[]> {
  await sleep(100)
  return sortLocations(locations)
}

export async function getLocation(id: string): Promise<Location | undefined> {
  await sleep(100)
  return locations.find((location) => location.id === id)
}

export async function getServices(): Promise<Service[]> {
  await sleep(100)
  return services
}

export async function getDepartments(): Promise<ServiceGroup[]> {
  await sleep(100)
  return groupServices(services)
}

/** A department by its slug (the department name, lower-cased, spaces as hyphens). */
export async function getDepartment(slug: string): Promise<ServiceGroup | undefined> {
  await sleep(100)
  return groupServices(services).find((group) => departmentSlug(group.department) === slug)
}

export function departmentSlug(department: string): string {
  return department
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export async function getPractitioners(): Promise<Practitioner[]> {
  await sleep(100)
  return practitioners
}

export async function getPractitioner(id: string): Promise<Practitioner | undefined> {
  await sleep(100)
  return practitioners.find((practitioner) => practitioner.id === id)
}

export async function getInsurers() {
  await sleep(100)
  return insurers
}

export async function getTestimonials() {
  await sleep(100)
  return testimonials
}

export async function getFaq() {
  await sleep(100)
  return faq
}

export async function getArticles(): Promise<NewsArticle[]> {
  await sleep(100)
  return [...articles].sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
}

export async function getArticle(slug: string): Promise<NewsArticle | undefined> {
  await sleep(100)
  return articles.find((article) => article.slug === slug)
}

export async function getAccreditations() {
  await sleep(100)
  return accreditations
}

export async function getVisitorInfo() {
  await sleep(100)
  return { visitingHours, admissionSteps, whatToBring }
}

/** Replace with a POST to your booking system. The form shows "sent" when this resolves. */
export async function submitAppointmentRequest(request: AppointmentRequest): Promise<void> {
  await sleep(600)
  console.info('appointment request', request)
}
