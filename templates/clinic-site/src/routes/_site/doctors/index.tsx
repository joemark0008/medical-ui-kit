import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { DoctorDirectory } from '@/components/doctor-directory'
import { PageHeading, Section } from '@/components/section'
import { getLocations, getPractitioners } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/doctors/')({
  loader: async () => {
    const [practitioners, locations] = await Promise.all([getPractitioners(), getLocations()])
    return { practitioners, locations }
  },
  component: DoctorsPage,
})

function DoctorsPage() {
  useDocumentTitle('Doctors')
  const { practitioners, locations } = Route.useLoaderData()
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
