import { createFileRoute, notFound } from '@tanstack/react-router'
import { getDepartment } from '@/feature/departments/operations'
import { DepartmentPage } from '@/feature/departments/detail'
import { getPractitioners } from '@/feature/doctors/operations'
import { getLocations } from '@/feature/locations/operations'

export const Route = createFileRoute('/_public/departments/$slug')({
  loader: async ({ params }) => {
    const [department, practitioners, locations] = await Promise.all([
      getDepartment(params.slug),
      getPractitioners(),
      getLocations(),
    ])
    if (!department) throw notFound()
    const names = new Set(department.services.map((service) => service.name))
    return {
      department,
      doctors: practitioners.filter((p) => p.specialties.some((s) => names.has(s))),
      locations,
    }
  },
  component: Page,
})

function Page() {
  const { department, doctors, locations } = Route.useLoaderData()
  return <DepartmentPage department={department} doctors={doctors} locations={locations} />
}
