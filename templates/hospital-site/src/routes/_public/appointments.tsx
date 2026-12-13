import { createFileRoute } from '@tanstack/react-router'
import { AppointmentsPage } from '@/feature/appointments'

export const Route = createFileRoute('/_public/appointments')({
  validateSearch: (search: Record<string, unknown>) => ({
    doctor: typeof search.doctor === 'string' ? search.doctor : undefined,
    service: typeof search.service === 'string' ? search.service : undefined,
  }),
  component: Page,
})

function Page() {
  const { doctor, service } = Route.useSearch()
  return <AppointmentsPage doctor={doctor} service={service} />
}
