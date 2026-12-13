import { Link, createFileRoute } from '@tanstack/react-router'
import { CalendarCheck, Phone } from 'lucide-react'
import { ClinicHero } from '@/components/clinic-hero'
import { DoctorCard } from '@/components/doctor-card'
import { FaqList } from '@/components/faq-list'
import { HealthArticleList } from '@/components/health-article-card'
import { LocationList } from '@/components/location-card'
import { OpeningHoursCard } from '@/components/opening-hours'
import { Section } from '@/components/section'
import { ServiceGrid } from '@/components/service-grid'
import { TestimonialList } from '@/components/testimonial-list'
import { Button } from '@/components/ui/button'
import {
  getAccreditations,
  getArticles,
  getFaq,
  getLocations,
  getPractitioners,
  getServices,
  getTestimonials,
} from '@/api/site'
import { mainHours, phone } from '@/data/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/')({
  loader: async () => {
    const [services, practitioners, locations, testimonials, faq, articles, accreditations] =
      await Promise.all([
        getServices(),
        getPractitioners(),
        getLocations(),
        getTestimonials(),
        getFaq(),
        getArticles(),
        getAccreditations(),
      ])
    return { services, practitioners, locations, testimonials, faq, articles, accreditations }
  },
  component: HomePage,
})

function HomePage() {
  useDocumentTitle()
  const { services, practitioners, locations, testimonials, faq, articles, accreditations } =
    Route.useLoaderData()
  const featuredDoctors = practitioners.filter((p) => p.acceptingNewPatients).slice(0, 3)

  return (
    <>
      <Section className="py-6 sm:py-10">
        <ClinicHero
          eyebrow="Family medicine in Quezon City"
          headline="Care for every family, close to home"
          copy="Same-week appointments, two clinics, and doctors who know your history. Walk-ins welcome during opening hours."
          primaryAction={{ label: 'Book an appointment', href: '/book', icon: CalendarCheck }}
          secondaryAction={{ label: `Call ${phone}`, href: `tel:${phone}`, icon: Phone }}
          facts={[
            { label: 'Clinics', value: 'Rizal Ave and Katipunan' },
            { label: 'Open', value: 'Mon–Sat' },
            { label: 'Doctors', value: String(practitioners.length) },
          ]}
          accreditations={accreditations}
        />
      </Section>

      <Section id="services">
        <ServiceGrid
          services={services}
          title="Services"
          intro="From check-ups to vaccinations and laboratory tests, under one roof."
          max={6}
          footer={
            <Button asChild variant="outline">
              <Link to="/services">All services</Link>
            </Button>
          }
        />
      </Section>

      <Section id="doctors" className="bg-muted/40">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Meet the doctors</h2>
              <p className="text-muted-foreground mt-1">Accepting new patients this month.</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/doctors">Find a doctor</Link>
            </Button>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDoctors.map((practitioner) => (
              <li key={practitioner.id}>
                <DoctorCard practitioner={practitioner} locations={locations} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="hours">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <OpeningHoursCard hours={mainHours} title="Opening hours" />
          <LocationList locations={locations} showMap={false} />
        </div>
      </Section>

      <Section id="testimonials" className="bg-muted/40">
        <TestimonialList
          testimonials={testimonials}
          title="What patients say"
          note="Reviews are shared with the patient's permission and lightly edited for length."
        />
      </Section>

      <Section id="faq">
        <FaqList
          entries={faq.slice(0, 4)}
          title="Common questions"
          grouped={false}
          note={
            <Link to="/faq" className="underline underline-offset-4">
              See every question
            </Link>
          }
        />
      </Section>

      <Section id="articles" className="bg-muted/40">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-tight">Health articles</h2>
            <Button asChild variant="outline">
              <Link to="/articles">All articles</Link>
            </Button>
          </div>
          <HealthArticleList articles={articles} max={3} />
        </div>
      </Section>
    </>
  )
}
