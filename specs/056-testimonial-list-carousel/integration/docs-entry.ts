  {
    name: 'testimonial-list-carousel',
    exportName: 'TestimonialListCarousel',
    title: 'Testimonial List (carousel)',
    designOf: 'testimonial-list',
    design: 'Carousel',
    type: 'component',
    category: 'site',
    description:
      'Patient reviews one to three per view on the shadcn carousel, with previous/next buttons and a dot per position. It never moves on its own; the arrow keys move it and a polite line says which reviews are showing. Same Testimonial records, rating in words.',
    dependsOn: ['carousel', 'button', 'testimonial-list', 'medkit-utils'],
    demo: TestimonialListCarouselDemo,
    demoSource: testimonialListCarouselDemoSource,
    source: testimonialListCarouselSource,
    usage: `import { TestimonialListCarousel } from '@/components/testimonial-list-carousel'

<TestimonialListCarousel
  testimonials={[
    { id: 't1', quote: 'Friendly staff and a short wait.', author: 'M. S., Quezon City', rating: 5, source: 'Google', date: '2026-11-02', context: 'Cardiology' },
    { id: 't2', quote: 'Easy to book online.', author: 'Verified patient', rating: 4 },
    { id: 't3', quote: 'Parking was easy to find.', author: 'R. D., Pasig', rating: 5 },
  ]}
  columns={2}
/>`,
    props: [
      {
        name: 'testimonials',
        type: 'Testimonial[]',
        description: 'The same records as Testimonial List: id, quote, author, rating (1–5), source, date, context, href.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "What patients say".' },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'columns',
        type: '1 | 2 | 3',
        description: 'Reviews per view on wide containers (one on narrow ones). Default 3.',
      },
      { name: 'max', type: 'number', description: 'Show at most this many reviews.' },
      {
        name: 'showRating',
        type: 'boolean',
        description: 'Stars (decorative) with the rating in words. Default true.',
      },
      { name: 'showSource', type: 'boolean', description: 'The source and date line. Default true.' },
      { name: 'headingLevel', type: '2 | 3 | 4', description: 'Heading level of the title. Default 2.' },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Reviews on cards (default), a muted band, or plain quotes. Classes are exported as testimonialListCarouselVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter padding and a smaller heading.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
