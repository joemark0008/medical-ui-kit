import { createFileRoute } from '@tanstack/react-router'
import { AppointmentRequestForm } from '@/components/appointment-request'
import { PageHeading, Section } from '@/components/section'
import { getLocations, getPractitioners, getServices, submitAppointmentRequest } from '@/api/site'
import { emergencyPhone } from '@/data/site'
import { useDocumentTitle } from '@/lib/seo'

type BookSearch = { doctor?: string; service?: string }

export const Route = createFileRoute('/_site/book')({
  validateSearch: (search: Record<string, unknown>): BookSearch => ({
    doctor: typeof search.doctor === 'string' ? search.doctor : undefined,
    service: typeof search.service === 'string' ? search.service : undefined,
  }),
  loader: async () => {
    const [services, practitioners, locations] = await Promise.all([
      getServices(),
      getPractitioners(),
      getLocations(),
    ])
    return { services, practitioners, locations }
  },
  component: BookPage,
})

function BookPage() {
  useDocumentTitle('Book an appointment')
  const { services, practitioners, locations } = Route.useLoaderData()
  const { doctor, service } = Route.useSearch()
  return (
    <Section className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Appointments"
        title="Book an appointment"
        intro="Tell us who you are and what you need. We confirm the time by phone or text within one working day."
      />
      <div className="mx-auto w-full max-w-2xl">
        <AppointmentRequestForm
          services={services}
          practitioners={practitioners}
          locations={locations}
          initial={{ practitionerId: doctor, serviceId: service }}
          emergencyPhone={emergencyPhone}
          privacyHref="/faq"
          now={new Date()}
          onSubmit={submitAppointmentRequest}
        />
      </div>
    </Section>
  )
}
