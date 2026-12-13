import { AppointmentRequestForm } from '@/components/appointment-request'
import { PageHeader } from '@/layout/PageHeader'
import { useAsync } from '@/hooks/useAsync'
import { getServices } from '@/feature/departments/operations'
import { getPractitioners } from '@/feature/doctors/operations'
import { emergencyPhone, submitAppointmentRequest } from '@/feature/appointments/operations'
import { getLocations } from '@/feature/locations/operations'
import { useDocumentTitle } from '@/lib/seo'

export function AppointmentsPage({ doctor, service }: { doctor?: string; service?: string }) {
  useDocumentTitle('Request an appointment')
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
