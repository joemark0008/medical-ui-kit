import { createFileRoute } from '@tanstack/react-router'
import { PageHeading, Section } from '@/components/section'
import { ServiceGrid } from '@/components/service-grid'
import { getServices } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/services')({
  loader: () => getServices(),
  component: ServicesPage,
})

function ServicesPage() {
  useDocumentTitle('Services')
  const services = Route.useLoaderData()
  return (
    <Section className="flex flex-col gap-8">
      <PageHeading
        eyebrow="What we offer"
        title="Services"
        intro="Primary care, prevention and diagnostics at both clinics. Laboratory and imaging are at Rizal Avenue."
      />
      <ServiceGrid
        services={services}
        title="Every service"
        headingLevel={2}
        grouped
        filterable
        variant="plain"
      />
    </Section>
  )
}
