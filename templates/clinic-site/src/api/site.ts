// The data layer. Every page reads through these functions, so a real backend or CMS replaces
// this one file: keep the signatures, swap the bodies for fetch calls.
import type { AppointmentRequest } from '@/lib/medkit'
import {
  accreditations,
  articles,
  faq,
  insurers,
  locations,
  practitioners,
  services,
  testimonials,
  type Article,
} from '@/data/site'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getServices() {
  await sleep(100)
  return services
}

export async function getPractitioners() {
  await sleep(100)
  return practitioners
}

export async function getPractitioner(id: string) {
  await sleep(100)
  return practitioners.find((p) => p.id === id) ?? null
}

export async function getLocations() {
  await sleep(100)
  return locations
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

export async function getArticles(): Promise<Article[]> {
  await sleep(100)
  return articles
}

export async function getArticle(slug: string): Promise<Article | null> {
  await sleep(100)
  return articles.find((a) => a.slug === slug) ?? null
}

export async function getAccreditations() {
  await sleep(100)
  return accreditations
}

/**
 * Sends a booking request. Replace the body with a call to your endpoint, for example
 * `await fetch('/api/appointment-requests', { method: 'POST', body: JSON.stringify(request) })`,
 * and throw on a non-OK response so the form shows its error state.
 */
export async function submitAppointmentRequest(request: AppointmentRequest): Promise<void> {
  await sleep(600)
  console.info('appointment request', request)
}
