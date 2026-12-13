import { TestimonialListCarousel } from '@registry/medkit/testimonial-list-carousel/testimonial-list-carousel'
import type { Testimonial } from '@/lib/medkit'

// Fictional reviews. None claims a clinical outcome.
const reviews: Testimonial[] = [
  {
    id: 't1',
    quote: 'Friendly staff and a short wait. The doctor took time to explain the next steps.',
    author: 'M. S., Quezon City',
    rating: 5,
    source: 'Google',
    date: '2026-11-02',
    context: 'Cardiology',
    href: 'https://example.org/reviews/t1',
  },
  {
    id: 't2',
    quote: 'Easy to book online and the clinic is well signposted from the station.',
    author: 'Verified patient',
    rating: 4,
    source: 'Patient survey',
    date: '2026-10-18',
    context: 'Family medicine',
  },
  {
    id: 't3',
    quote: 'The paediatric waiting area kept my two kids busy. Parking was easy to find.',
    author: 'R. D., Pasig',
    rating: 5,
    source: 'Google',
    date: '2026-09-30',
    context: 'Paediatrics',
  },
  {
    id: 't4',
    quote: 'Reception answered the phone quickly and rescheduled without fuss.',
    author: 'Verified patient',
    rating: 4,
    source: 'Patient survey',
    date: '2026-09-12',
  },
  {
    id: 't5',
    quote: 'Clear signs to the laboratory and the results came by email the next day.',
    author: 'J. L., Makati',
    rating: 5,
    source: 'Facebook',
    date: '2026-08-21',
    context: 'Laboratory',
  },
]

export function TestimonialListCarouselDemo() {
  return (
    <div className="flex flex-col gap-8">
      <TestimonialListCarousel
        testimonials={reviews}
        note="Reviews are shared with the patient's permission and lightly edited for length."
      />
      <TestimonialListCarousel
        testimonials={reviews}
        title="From our patients"
        variant="muted"
        columns={2}
        dense
      />
      <div className="max-w-sm">
        <TestimonialListCarousel
          testimonials={reviews.slice(0, 3)}
          title="Reviews"
          variant="plain"
          headingLevel={3}
        />
      </div>
    </div>
  )
}
