import { act, fireEvent, render, screen, within } from '@testing-library/react'
import type { Testimonial } from '@/lib/medkit'
import {
  TestimonialListCarousel,
  testimonialListCarouselVariants,
  type TestimonialListCarouselVariant,
} from './testimonial-list-carousel'

// jsdom cannot lay out slides, so embla is replaced by a small fake with two scroll
// positions that records every move. The component only talks to it through the shadcn
// carousel, as it would to embla.
const embla = vi.hoisted(() => {
  type Handler = (api: unknown) => void
  const handlers = new Map<string, Set<Handler>>()
  const state = { selected: 0, snaps: [0, 0.5] }
  const moves: string[] = []
  const emit = (event: string) => handlers.get(event)?.forEach((handler) => handler(api))
  const go = (index: number) => {
    state.selected = Math.max(0, Math.min(state.snaps.length - 1, index))
    emit('select')
  }
  const api = {
    on(event: string, handler: Handler) {
      if (!handlers.has(event)) handlers.set(event, new Set())
      handlers.get(event)!.add(handler)
      return api
    },
    off(event: string, handler: Handler) {
      handlers.get(event)?.delete(handler)
      return api
    },
    scrollSnapList: () => state.snaps,
    selectedScrollSnap: () => state.selected,
    slidesInView: () => (state.selected === 0 ? [0, 1] : [1, 2]),
    canScrollPrev: () => state.selected > 0,
    canScrollNext: () => state.selected < state.snaps.length - 1,
    scrollPrev: () => {
      moves.push('prev')
      go(state.selected - 1)
    },
    scrollNext: () => {
      moves.push('next')
      go(state.selected + 1)
    },
    scrollTo: (index: number) => {
      moves.push(`to ${index}`)
      go(index)
    },
  }
  return {
    api,
    moves,
    reset() {
      state.selected = 0
      moves.length = 0
      handlers.clear()
    },
  }
})

vi.mock('embla-carousel-react', () => ({
  default: () => [() => {}, embla.api],
}))

beforeEach(() => embla.reset())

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

function carousel() {
  return screen.getByRole('region', { name: 'Reviews' })
}

describe('TestimonialListCarousel', () => {
  it('renders each review as a labelled slide with quote, cite, rating in words and source', () => {
    render(<TestimonialListCarousel testimonials={reviews} />)
    const section = screen.getByRole('region', { name: 'What patients say' })
    expect(section).toHaveAttribute('data-slot', 'testimonial-list-carousel')
    expect(carousel()).toHaveAttribute('aria-roledescription', 'carousel')
    const slides = within(carousel()).getAllByRole('group', { name: /^Review \d of 3$/ })
    expect(slides).toHaveLength(3)
    const first = within(slides[0]!).getByRole('figure')
    expect(within(first).getByText(/Friendly staff and a short wait/)).toBeInTheDocument()
    expect(within(first).getByText('M. S., Quezon City').tagName).toBe('CITE')
    expect(within(first).getByText('5 out of 5 stars')).toBeInTheDocument()
    expect(within(first).getByText('about Cardiology')).toBeInTheDocument()
    expect(within(first).getByText('via Google · 2 Nov 2026')).toBeInTheDocument()
    expect(within(first).getByRole('link', { name: /Read the full review/ })).toHaveAttribute(
      'href',
      'https://example.org/reviews/t1',
    )
    expect(within(first).queryByRole('img')).not.toBeInTheDocument()
  })

  it('has previous and next buttons and a dot per position, the first marked current', () => {
    render(<TestimonialListCarousel testimonials={reviews} />)
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeEnabled()
    const dots = within(screen.getByRole('group', { name: 'Carousel positions' })).getAllByRole(
      'button',
    )
    expect(dots.map((dot) => dot.getAttribute('aria-label'))).toEqual([
      'Go to position 1 of 2',
      'Go to position 2 of 2',
    ])
    expect(dots[0]).toHaveAttribute('aria-current', 'true')
    expect(dots[1]).not.toHaveAttribute('aria-current')
  })

  it('moves with the buttons and the dots and announces where it is', () => {
    render(<TestimonialListCarousel testimonials={reviews} />)
    const status = within(carousel()).getByRole('status')
    expect(status).toHaveAttribute('aria-live', 'polite')
    expect(status).toHaveTextContent('Showing reviews 1 to 2 of 3')
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(status).toHaveTextContent('Showing reviews 2 to 3 of 3')
    expect(screen.getByRole('button', { name: 'Go to position 2 of 2' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    fireEvent.click(screen.getByRole('button', { name: 'Go to position 1 of 2' }))
    expect(status).toHaveTextContent('Showing reviews 1 to 2 of 3')
    expect(embla.moves).toEqual(['next', 'to 0'])
  })

  it('is focusable and moves with the arrow keys', () => {
    render(<TestimonialListCarousel testimonials={reviews} />)
    const region = carousel()
    expect(region).toHaveAttribute('tabindex', '0')
    region.focus()
    expect(region).toHaveFocus()
    fireEvent.keyDown(region, { key: 'ArrowRight' })
    fireEvent.keyDown(region, { key: 'ArrowLeft' })
    expect(embla.moves).toEqual(['next', 'prev'])
  })

  it('never advances on its own', () => {
    vi.useFakeTimers()
    try {
      render(<TestimonialListCarousel testimonials={reviews} />)
      act(() => {
        vi.advanceTimersByTime(60_000)
      })
      expect(embla.moves).toEqual([])
      expect(within(carousel()).getByRole('status')).toHaveTextContent(
        'Showing reviews 1 to 2 of 3',
      )
    } finally {
      vi.useRealTimers()
    }
  })

  it('shows no controls for a single review', () => {
    render(<TestimonialListCarousel testimonials={[reviews[0]!]} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('figure')).toBeInTheDocument()
  })

  it('caps the list with max and says when there are no reviews', () => {
    const { rerender } = render(<TestimonialListCarousel testimonials={reviews} max={2} />)
    expect(screen.getAllByRole('figure')).toHaveLength(2)
    rerender(<TestimonialListCarousel testimonials={[]} />)
    expect(screen.queryByRole('figure')).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Reviews' })).not.toBeInTheDocument()
    expect(screen.getByText('No reviews yet')).toBeInTheDocument()
  })

  it('omits the rating and the source line when asked', () => {
    render(<TestimonialListCarousel testimonials={reviews} showRating={false} showSource={false} />)
    expect(screen.queryByText(/out of 5 stars/)).not.toBeInTheDocument()
    expect(screen.queryByText(/via Google/)).not.toBeInTheDocument()
  })

  it('uses one review per view on narrow containers and up to columns on wide ones', () => {
    const { rerender } = render(<TestimonialListCarousel testimonials={reviews} columns={1} />)
    const slide = () => screen.getAllByRole('group', { name: /^Review/ })[0]!
    expect(slide()).toHaveClass('basis-full')
    expect(slide().className).not.toMatch(/basis-1\/2/)
    rerender(<TestimonialListCarousel testimonials={reviews} />)
    expect(slide()).toHaveClass('@xl/testimonials:basis-1/2', '@4xl/testimonials:basis-1/3')
  })

  it('uses the heading level and forwards props', () => {
    render(
      <TestimonialListCarousel
        testimonials={reviews}
        headingLevel={3}
        title="Reviews of our clinic"
        id="rev"
        className="extra"
      />,
    )
    const section = screen.getByRole('region', { name: 'Reviews of our clinic' })
    expect(
      screen.getByRole('heading', { level: 3, name: 'Reviews of our clinic' }),
    ).toBeInTheDocument()
    expect(section).toHaveAttribute('id', 'rev')
    expect(section).toHaveClass('extra', '@container/testimonials')
  })

  it.each<TestimonialListCarouselVariant>(['default', 'muted', 'plain'])(
    'renders the same content in the %s look, dense or not',
    (variant) => {
      for (const dense of [false, true]) {
        const { unmount } = render(
          <TestimonialListCarousel testimonials={reviews} variant={variant} dense={dense} />,
        )
        const section = screen.getByRole('region', { name: 'What patients say' })
        expect(section).toHaveAttribute('data-variant', variant)
        if (dense) expect(section).toHaveAttribute('data-dense', 'true')
        else expect(section).not.toHaveAttribute('data-dense')
        expect(screen.getAllByRole('figure')).toHaveLength(3)
        expect(screen.getByText('4 out of 5 stars')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Next slide' })).toBeInTheDocument()
        unmount()
      }
      expect(testimonialListCarouselVariants({ variant, dense: true })).toContain('gap-3')
    },
  )
})
