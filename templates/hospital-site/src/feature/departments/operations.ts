// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { services } from '@/data/site'
import { groupServices, type Service, type ServiceGroup } from '@/lib/medkit'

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
