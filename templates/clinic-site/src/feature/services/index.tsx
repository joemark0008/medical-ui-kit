import { PageHeading, Section } from '@/components/section'
import { ServiceGrid } from '@/components/service-grid'
import { useDocumentTitle } from '@/lib/seo'
import type { Service } from '@/lib/medkit'

export function ServicesPage({ services }: { services: Service[] }) {
  useDocumentTitle('Services')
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
