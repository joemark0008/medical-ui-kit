import { createFileRoute } from '@tanstack/react-router'
import { LocationList } from '@/components/location-card'
import { PageHeader } from '@/components/page-header'
import { useAsync } from '@/components/use-async'
import { getLocations } from '@/api/site'
import { email, emergencyPhone, phone } from '@/data/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/contact')({ component: ContactPage })

function ContactPage() {
  useDocumentTitle('Contact')
  const locations = useAsync(getLocations, 'locations')
  const tel = (number: string) => `tel:${number.replace(/\s+/g, '')}`
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="About"
        title="Contact"
        intro="How to reach us by phone or email, and where each site is."
      />
      <dl className="mb-12 grid gap-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground">Main number</dt>
          <dd className="mt-1 text-lg font-medium">
            <a href={tel(phone)}>{phone}</a>
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Emergency line, 24 hours</dt>
          <dd className="text-medkit-critical mt-1 text-lg font-medium">
            <a href={tel(emergencyPhone)}>{emergencyPhone}</a>
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Email</dt>
          <dd className="mt-1 text-lg font-medium">
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
      </dl>
      <LocationList locations={locations ?? []} showHours={false} showMap={false} dense />
    </div>
  )
}
