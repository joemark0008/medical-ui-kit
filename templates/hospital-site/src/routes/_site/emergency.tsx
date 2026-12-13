import { createFileRoute } from '@tanstack/react-router'
import { Siren } from 'lucide-react'
import { LocationCard } from '@/components/location-card'
import { OpeningHoursCard } from '@/components/opening-hours'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { useAsync } from '@/components/use-async'
import { getLocation } from '@/api/site'
import { emergencyHours, emergencyPhone } from '@/data/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/emergency')({ component: EmergencyPage })

const callFor = [
  'Chest pain or pressure, or difficulty breathing',
  'Sudden weakness, numbness, confusion or trouble speaking',
  'Severe bleeding, a serious burn or a major injury',
  'A seizure, fainting or an unresponsive person',
  'A severe allergic reaction',
  'Poisoning or an overdose',
]

function EmergencyPage() {
  useDocumentTitle('Emergency')
  const main = useAsync(() => getLocation('main'), 'main')
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Emergency"
        title="In an emergency, call or come straight in"
        intro="The emergency department at the main campus is open 24 hours, every day. Ambulances enter from Lopez Avenue."
        actions={
          <Button asChild size="lg">
            <a href={`tel:${emergencyPhone.replace(/\s+/g, '')}`}>
              <Siren aria-hidden="true" />
              Call {emergencyPhone}
            </a>
          </Button>
        }
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="when">
          <h2 id="when" className="text-2xl font-semibold tracking-tight">
            Call the emergency line for
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
            {callFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2 className="mt-8 text-2xl font-semibold tracking-tight">When you arrive</h2>
          <p className="mt-3 leading-7">
            A triage nurse sees everyone first and the most urgent patients are treated first, so
            waiting times vary. Bring an ID and a list of your medicines if you can, but never delay
            coming in to find them.
          </p>
          <p className="mt-3 leading-7">
            For something that is not an emergency, the outpatient clinics and the satellite centers
            can usually see you the same week.
          </p>
        </section>
        <div className="flex flex-col gap-6">
          <OpeningHoursCard
            hours={emergencyHours}
            title="Emergency department hours"
            showExceptions={false}
          />
          {main ? <LocationCard location={main} showHours={false} showMap={false} /> : null}
        </div>
      </div>
    </div>
  )
}
