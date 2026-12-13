import { createFileRoute } from '@tanstack/react-router'
import { LocationList } from '@/components/location-card'
import { OpeningHoursCard } from '@/components/opening-hours'
import { PageHeading, Section } from '@/components/section'
import { getLocations } from '@/api/site'
import { brand, email, emergencyPhone, mainHours, phone } from '@/data/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/contact')({
  loader: () => getLocations(),
  component: ContactPage,
})

function ContactPage() {
  useDocumentTitle('Contact')
  const locations = Route.useLoaderData()
  return (
    <Section className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Get in touch"
        title={`Contact ${brand.name}`}
        intro="Call during opening hours, email any time, or visit either clinic."
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-6">
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-muted-foreground">Phone</dt>
            <dd>
              <a href={`tel:${phone}`} className="underline-offset-4 hover:underline">
                {phone}
              </a>
            </dd>
            <dt className="text-muted-foreground">Emergency</dt>
            <dd>
              <a
                href={`tel:${emergencyPhone}`}
                className="font-medium underline-offset-4 hover:underline"
              >
                {emergencyPhone}
              </a>
            </dd>
            <dt className="text-muted-foreground">Email</dt>
            <dd>
              <a href={`mailto:${email}`} className="underline-offset-4 hover:underline">
                {email}
              </a>
            </dd>
          </dl>
          <OpeningHoursCard hours={mainHours} title="Opening hours" />
        </div>
        <LocationList locations={locations} showMap={false} />
      </div>
    </Section>
  )
}
