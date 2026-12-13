import { createFileRoute } from '@tanstack/react-router'
import { AppointmentRequestForm } from '@/components/appointment-request'
import { PageHeader } from '@/components/page-header'
import { useAsync } from '@/components/use-async'
import { getLocations, getPractitioners, getServices, submitAppointmentRequest } from '@/api/site'
import { emergencyPhone } from '@/data/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/appointments')({
  validateSearch: (search: Record<string, unknown>) => ({
    doctor: typeof search.doctor === 'string' ? search.doctor : undefined,
    service: typeof search.service === 'string' ? search.service : undefined,
  }),
  component: AppointmentsPage,
})

function AppointmentsPage() {
  useDocumentTitle('Request an appointment')
  const { doctor, service } = Route.useSearch()
  const services = useAsync(getServices, 'services')
  const practitioners = useAsync(getPractitioners, 'practitioners')
  const locations = useAsync(getLocations, 'locations')
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Appointments"
        title="Request an appointment"
        intro="Tell us who you would like to see and when suits you. We confirm by phone within one working day. This is a request, not a booking."
      />
      <AppointmentRequestForm
        services={services ?? []}
        practitioners={practitioners ?? []}
        locations={locations ?? []}
        initial={{ practitionerId: doctor, serviceId: service }}
        emergencyPhone={emergencyPhone}
        privacyHref="/privacy"
        onSubmit={submitAppointmentRequest}
      />
    </div>
  )
}
