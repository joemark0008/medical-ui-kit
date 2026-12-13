import { createFileRoute } from '@tanstack/react-router'
import { getArticles } from '@/feature/articles/operations'
import { getPractitioners } from '@/feature/doctors/operations'
import { getFaq } from '@/feature/faq/operations'
import { HomePage } from '@/feature/home'
import { getAccreditations, getTestimonials } from '@/feature/home/operations'
import { getLocations } from '@/feature/locations/operations'
import { getServices } from '@/feature/services/operations'

export const Route = createFileRoute('/_public/')({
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
  component: Page,
})

function Page() {
  return <HomePage {...Route.useLoaderData()} />
}
