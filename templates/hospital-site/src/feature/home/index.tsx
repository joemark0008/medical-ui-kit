import { Siren, Stethoscope } from 'lucide-react'
import { ClinicHero } from '@/components/clinic-hero'
import { DoctorCard } from '@/components/doctor-card'
import { HealthArticleList } from '@/components/health-article-card'
import { LocationList } from '@/components/location-card'
import { Section } from '@/components/section'
import { ServiceGrid } from '@/components/service-grid'
import { TestimonialList } from '@/components/testimonial-list'
import { Button } from '@/components/ui/button'
import { useAsync } from '@/hooks/useAsync'
import { getServices } from '@/feature/departments/operations'
import { getPractitioners } from '@/feature/doctors/operations'
import { emergencyPhone, getAccreditations, getTestimonials } from '@/feature/home/operations'
import { getLocations } from '@/feature/locations/operations'
import { getArticles } from '@/feature/news/operations'
import { useDocumentTitle } from '@/lib/seo'

export function HomePage() {
  useDocumentTitle()
  const services = useAsync(getServices, 'services')
  const practitioners = useAsync(getPractitioners, 'practitioners')
  const locations = useAsync(getLocations, 'locations')
  const articles = useAsync(getArticles, 'articles')
  const testimonials = useAsync(getTestimonials, 'testimonials')
  const accreditations = useAsync(getAccreditations, 'accreditations')
  const featured = (practitioners ?? []).filter((p) => p.acceptingNewPatients).slice(0, 4)

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
        <ClinicHero
          eyebrow="Quezon City's general hospital"
          headline="Care for every emergency, every specialty, every family"
          copy="Three sites, 28 departments and an emergency department that never closes. Find a doctor, request an appointment or learn what to expect as a patient or visitor."
          primaryAction={{ label: 'Find a doctor', href: '/doctors', icon: Stethoscope }}
          secondaryAction={{ label: 'Emergency information', href: '/emergency', icon: Siren }}
          facts={[
            { label: 'Emergency line', value: `${emergencyPhone}, 24 hours` },
            { label: 'Outpatient clinics', value: 'Mon–Fri 07:00–19:00, Sat 08:00–14:00' },
            { label: 'Sites', value: 'Main campus, North and South centers' },
          ]}
          accreditations={accreditations ?? []}
        />
      </div>

      <Section
        id="departments"
        title="Departments"
        intro="From emergency and critical care to rehabilitation, every department has consultant-led clinics."
      >
        <ServiceGrid
          services={(services ?? []).filter((s) => s.featured)}
          title="Featured departments"
          headingLevel={3}
          columns={3}
          footer={
            <Button asChild variant="outline">
              <a href="/departments">All departments</a>
            </Button>
          }
        />
      </Section>

      <Section
        id="doctors"
        title="Find a doctor"
        intro="Doctors accepting new patients this month."
        muted
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Featured doctors">
          {featured.map((practitioner) => (
            <li key={practitioner.id}>
              <DoctorCard
                practitioner={practitioner}
                locations={locations}
                headingLevel={3}
                dense
              />
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Button asChild>
            <a href="/doctors">Search all doctors</a>
          </Button>
        </div>
      </Section>

      <Section
        id="locations"
        title="Locations"
        intro="The main campus on Lopez Avenue and two satellite centers for outpatient care."
      >
        <LocationList locations={locations ?? []} showMap={false} dense />
      </Section>

      <Section id="news" title="News" muted>
        <HealthArticleList articles={articles ?? []} max={3} headingLevel={3} />
        <div className="mt-6">
          <Button asChild variant="outline">
            <a href="/news">All news</a>
          </Button>
        </div>
      </Section>

      <Section id="testimonials">
        <TestimonialList
          testimonials={testimonials ?? []}
          title="What patients say"
          note="Reviews are shared with the patient's permission and lightly edited for length."
          columns={2}
        />
      </Section>
    </>
  )
}
