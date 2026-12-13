# testimonial-list

## registry.json entry

```json
{
  "name": "testimonial-list",
  "type": "registry:component",
  "title": "Testimonial List",
  "description": "Patient reviews for a clinic website: each as a figure with the quote, the author as cite, what it is about, the rating in words with decorative stars, source and date, and a link to the full review; a grid with columns or a carousel with previous/next buttons; a cap, default/muted/plain looks and a dense mode; \"No reviews yet\" when empty.",
  "dependencies": ["class-variance-authority", "embla-carousel-react"],
  "registryDependencies": ["carousel", "@medkit/medkit-utils"],
  "files": [
    {
      "path": "registry/medkit/testimonial-list/testimonial-list.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["site"]
}
```

## DocsItem (src/docs/registry.tsx)

```tsx
import { TestimonialListDemo } from '@/demos/testimonial-list'
import testimonialListDemoSource from '@/demos/testimonial-list.tsx?raw'
import testimonialListSource from '@registry/medkit/testimonial-list/testimonial-list.tsx?raw'

  {
    name: 'testimonial-list',
    exportName: 'TestimonialList',
    title: 'Testimonial List',
    type: 'component',
    category: 'site',
    description:
      'Patient reviews for a clinic website: each a quote with its author, what it is about, the rating in words, source and date, in a grid or a carousel. Says "No reviews yet" when empty.',
    dependsOn: ['carousel', 'medkit-utils'],
    demo: TestimonialListDemo,
    demoSource: testimonialListDemoSource,
    source: testimonialListSource,
    usage: `import { TestimonialList } from '@/components/testimonial-list'

<TestimonialList
  testimonials={[
    { id: 't1', quote: 'Friendly staff and a short wait.', author: 'M. S., Quezon City', rating: 5, source: 'Google', date: '2026-11-02', context: 'Cardiology' },
    { id: 't2', quote: 'Easy to book online.', author: 'Verified patient', rating: 4 },
  ]}
  layout="carousel"
/>`,
    props: [
      {
        name: 'testimonials',
        type: 'Testimonial[]',
        description: 'id, quote, author, rating (1–5), source, date, context, href.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "What patients say".' },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      { name: 'layout', type: "'grid' | 'carousel'", description: 'Columns, or one slide at a time with previous/next buttons (none for a single review). Default grid.' },
      { name: 'columns', type: '1 | 2 | 3', description: 'Grid columns on wide viewports. Default 3.' },
      { name: 'max', type: 'number', description: 'Show at most this many reviews.' },
      { name: 'showRating', type: 'boolean', description: 'Stars (decorative) with the rating in words. Default true.' },
      { name: 'showSource', type: 'boolean', description: 'The source and date line. Default true.' },
      { name: 'headingLevel', type: '2 | 3 | 4', description: 'Heading level of the title. Default 2.' },
      { name: 'variant', type: "'default' | 'muted' | 'plain'", description: 'Look, from testimonialListVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter cards and smaller quotes.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## npm export (packages/react/src/index.ts)

```ts
export * from '@registry/medkit/testimonial-list/testimonial-list'
```

Note: `packages/react/package.json` needs `"embla-carousel-react": "^8.6.0"` in dependencies (the carousel primitive imports it).
