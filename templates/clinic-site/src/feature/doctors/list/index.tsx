import { useNavigate } from '@tanstack/react-router'
import { DoctorDirectory } from '@/components/doctor-directory'
import { PageHeading, Section } from '@/components/section'
import type { Location, Practitioner } from '@/lib/medkit'
import { useDocumentTitle } from '@/lib/seo'

export function DoctorsPage({
  practitioners,
  locations,
}: {
  practitioners: Practitioner[]
  locations: Location[]
}) {
  useDocumentTitle('Doctors')
  const navigate = useNavigate()
  return (
    <Section className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Our team"
        title="Doctors"
        intro="Search by name, specialty or language, or narrow the list by clinic."
      />
      <DoctorDirectory
        practitioners={practitioners}
        locations={locations}
        title="Find a doctor"
        headingLevel={2}
        variant="plain"
        onSelect={(practitioner) =>
          void navigate({ to: '/doctors/$slug', params: { slug: practitioner.id } })
        }
      />
    </Section>
  )
}
