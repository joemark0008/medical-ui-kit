import { PageHeader } from '@/layout/PageHeader'
import { ServiceGrid } from '@/components/service-grid'
import { useAsync } from '@/hooks/useAsync'
import { departmentSlug, getServices } from '@/feature/departments/operations'
import { useDocumentTitle } from '@/lib/seo'

export function DepartmentsPage() {
  useDocumentTitle('Departments')
  const services = useAsync(getServices, 'services')
  const linked = (services ?? []).map((service) => ({
    ...service,
    href: service.href ?? `/departments/${departmentSlug(service.department ?? '')}`,
  }))
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Care"
        title="Departments"
        intro="Every service we offer, grouped by department. Pick a department to see its services, doctors and where to go."
      />
      <ServiceGrid services={linked} title="All services" grouped filterable columns={3} />
    </div>
  )
}
