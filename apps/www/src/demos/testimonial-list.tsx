import { useState } from 'react'
import {
  TestimonialList,
  type TestimonialListLayout,
  type TestimonialListVariant,
} from '@registry/medkit/testimonial-list/testimonial-list'
import type { Testimonial } from '@/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: TestimonialListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'muted', label: 'Muted' },
  { id: 'plain', label: 'Plain' },
]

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
]

export function TestimonialListDemo() {
  const [variant, setVariant] = useState<TestimonialListVariant>('default')
  const [layout, setLayout] = useState<TestimonialListLayout>('grid')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Block look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as TestimonialListVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Layout"
          value={layout}
          onValueChange={(value) => {
            if (value) setLayout(value as TestimonialListLayout)
          }}
        >
          <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
          <ToggleGroupItem value="carousel">Carousel</ToggleGroupItem>
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
      </div>
      <TestimonialList
        testimonials={reviews}
        note="Reviews are shared with the patient's permission and lightly edited for length."
        layout={layout}
        columns={2}
        variant={variant}
        dense={dense}
      />
    </div>
  )
}
