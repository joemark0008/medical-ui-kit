import { render, screen, within } from '@testing-library/react'
import type { Testimonial } from '@/lib/medkit'
import { TestimonialList, testimonialListVariants } from './testimonial-list'

// embla (the carousel) observes size and visibility; jsdom has neither observer.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
beforeAll(() => {
  vi.stubGlobal('IntersectionObserver', NoopObserver)
  vi.stubGlobal('ResizeObserver', NoopObserver)
})
afterAll(() => {
  vi.unstubAllGlobals()
})

// Fictional reviews; none claims an outcome.
const reviews: Testimonial[] = [
  {
    id: 't1',
    quote: 'Friendly staff and a short wait. The doctor explained everything clearly.',
    author: 'M. S., Quezon City',
    rating: 5,
    source: 'Google',
    date: '2026-11-02',
    context: 'Cardiology',
    href: 'https://example.org/reviews/t1',
  },
  {
    id: 't2',
    quote: 'Easy to book online and the clinic is well signposted.',
    author: 'Verified patient',
    rating: 4,
    source: 'Patient survey',
    date: '2026-10-18',
  },
  { id: 't3', quote: 'Parking was easy to find.', author: 'A. B.' },
]

describe('TestimonialList', () => {
  it('renders each review as a figure with quote, cite, rating in words, source and date', () => {
    render(<TestimonialList testimonials={reviews} />)
    const section = screen.getByRole('region', { name: 'What patients say' })
    expect(section).toHaveAttribute('data-slot', 'testimonial-list')
    const figures = within(section).getAllByRole('figure')
    expect(figures).toHaveLength(3)
    const first = figures[0]!
    expect(within(first).getByText(/Friendly staff and a short wait/)).toBeInTheDocument()
    expect(first.querySelector('blockquote')).not.toBeNull()
    expect(within(first).getByText('M. S., Quezon City').tagName).toBe('CITE')
    expect(within(first).getByText('5 out of 5 stars')).toBeInTheDocument()
    expect(within(first).getByText('about Cardiology')).toBeInTheDocument()
    expect(within(first).getByText('via Google · 2 Nov 2026')).toBeInTheDocument()
    expect(
      within(first).getByRole('link', { name: /Read the full review.*by M\. S\., Quezon City/ }),
    ).toHaveAttribute('href', 'https://example.org/reviews/t1')
    // Stars are decoration: no img roles, no star text.
    expect(within(first).queryByRole('img')).not.toBeInTheDocument()
  })

  it('omits the rating and the source line when asked, and when the review has none', () => {
    render(<TestimonialList testimonials={reviews} showRating={false} showSource={false} />)
    expect(screen.queryByText(/out of 5 stars/)).not.toBeInTheDocument()
    expect(screen.queryByText(/via Google/)).not.toBeInTheDocument()
    const figures = screen.getAllByRole('figure')
    expect(within(figures[2]!).queryByText(/·/)).not.toBeInTheDocument()
  })

  it('caps the list with max and says when there are no reviews', () => {
    const { rerender } = render(<TestimonialList testimonials={reviews} max={2} />)
    expect(screen.getAllByRole('figure')).toHaveLength(2)
    rerender(<TestimonialList testimonials={[]} />)
    expect(screen.queryByRole('figure')).not.toBeInTheDocument()
    expect(screen.getByText('No reviews yet')).toBeInTheDocument()
  })

  it('lays reviews out as a carousel with previous and next buttons', () => {
    render(<TestimonialList testimonials={reviews} layout="carousel" />)
    const carousel = screen.getByRole('region', { name: 'What patients say' })
    expect(carousel).toHaveAttribute('data-layout', 'carousel')
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeInTheDocument()
    expect(screen.getAllByRole('group')).toHaveLength(3)
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('shows no carousel buttons for a single review', () => {
    render(<TestimonialList testimonials={[reviews[0]!]} layout="carousel" />)
    expect(screen.queryByRole('button', { name: /slide/ })).not.toBeInTheDocument()
    expect(screen.getByRole('figure')).toBeInTheDocument()
  })

  it('exposes variants and density on the root and forwards props', () => {
    const { rerender } = render(
      <TestimonialList testimonials={reviews} variant="muted" dense title="Reviews" />,
    )
    const section = screen.getByRole('region', { name: 'Reviews' })
    expect(section).toHaveAttribute('data-variant', 'muted')
    expect(section).toHaveAttribute('data-dense', 'true')
    rerender(<TestimonialList testimonials={reviews} variant="plain" className="extra" id="rev" />)
    expect(section).toHaveAttribute('data-variant', 'plain')
    expect(section).toHaveClass('extra')
    expect(section).toHaveAttribute('id', 'rev')
    expect(testimonialListVariants({ variant: 'default', dense: true })).toContain('gap-3')
  })

  it('shows the raw date when it cannot be formatted and uses the heading level', () => {
    render(
      <TestimonialList
        testimonials={[
          { id: 'x', quote: 'Clean waiting room.', author: 'L. V.', date: 'last year' },
        ]}
        headingLevel={3}
      />,
    )
    expect(screen.getByRole('heading', { level: 3, name: 'What patients say' })).toBeInTheDocument()
    expect(screen.getByText('last year')).toBeInTheDocument()
  })
})
