import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'
import { ServiceGrid } from '@/components/service-grid'
import { useAsync } from '@/components/use-async'
import { departmentSlug, getServices } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/departments/')({ component: DepartmentsPage })

function DepartmentsPage() {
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
