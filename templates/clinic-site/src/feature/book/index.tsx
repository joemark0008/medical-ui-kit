import { AppointmentRequestForm } from '@/components/appointment-request'
import { PageHeading, Section } from '@/components/section'
import { emergencyPhone, submitAppointmentRequest } from '@/feature/book/operations'
import { useDocumentTitle } from '@/lib/seo'
import type { Location, Practitioner, Service } from '@/lib/medkit'

export function BookPage({
  services,
  practitioners,
  locations,
  doctor,
  service,
}: {
  services: Service[]
  practitioners: Practitioner[]
  locations: Location[]
  /** `?doctor=<id>` from the address: pre-selects the doctor. */
  doctor?: string
  /** `?service=<id>` from the address: pre-selects the service. */
  service?: string
}) {
  useDocumentTitle('Book an appointment')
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
