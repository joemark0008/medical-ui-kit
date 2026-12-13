import { useCallback, useEffect, useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'
import { Button } from '@/components/ui/button'
import { TestimonialFigure, testimonialListCopy } from '@/components/testimonial-list'
import type { Testimonial } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Testimonial List, carousel design: the same `Testimonial` records as `testimonial-list`, one
 * or several reviews per view on the shadcn carousel, with previous/next buttons and a dot per
 * position under the slides. It never moves on its own: only the buttons, the dots, the arrow
 * keys or a swipe change the view, and a polite status line says where the reader is. Each
 * review is the same figure as the base (rating in words, the stars decoration only).
 */

/*
 * Copy. Edit here to match the site's voice or language.
 */
export const testimonialListCarouselCopy = {
  ...testimonialListCopy,
  carousel: 'Reviews',
  /** "Review 2 of 5", the name of each slide. */
  slide: (index: number, count: number) => `Review ${index} of ${count}`,
  /** "Go to position 2 of 3", the name of each dot. */
  goTo: (index: number, count: number) => `Go to position ${index} of ${count}`,
  /** "Showing reviews 1 to 3 of 5", the live status line. */
  status: (from: number, to: number, count: number) =>
    from === to
      ? `Showing review ${from} of ${count}`
      : `Showing reviews ${from} to ${to} of ${count}`,
  positions: 'Carousel positions',
}

/**
 * Looks of the carousel. A variant changes surfaces, rules and spacing only; content,
 * semantics and behaviour are the same in every one. The root carries `data-variant` and
 * `data-dense`. To add a look, add a key here.
 */
export const testimonialListCarouselVariants = cva(
  '@container/testimonials flex min-w-0 flex-col',
  {
    variants: {
      variant: {
        /** Each review on the card surface, the house default. */
        default:
          '[&_figure]:bg-card [&_figure]:text-card-foreground [&_figure]:rounded-xl [&_figure]:border [&_figure]:shadow-sm',
        /** A muted band with reviews on the page background. */
        muted: 'bg-muted/40 rounded-xl [&_figure]:bg-background [&_figure]:rounded-xl',
        /** No surfaces: quotes with a rule on the left. */
        plain: '[&_figure]:border-l-2 [&_figure]:rounded-none',
      },
      dense: {
        true: 'gap-3 [&_figure]:gap-2 [&_figure]:p-3',
        false: 'gap-5 [&_figure]:gap-3 [&_figure]:p-5',
      },
    },
    compoundVariants: [
      { variant: 'muted', dense: true, className: 'p-4' },
      { variant: 'muted', dense: false, className: 'p-6' },
    ],
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type TestimonialListCarouselVariant = NonNullable<
  VariantProps<typeof testimonialListCarouselVariants>['variant']
>

export interface TestimonialListCarouselProps
  extends
    Omit<ComponentProps<'section'>, 'title'>,
    VariantProps<typeof testimonialListCarouselVariants> {
  testimonials: Testimonial[]
  /** Heading; defaults to `testimonialListCopy.title`. */
  title?: ReactNode
  /** Short line under the heading. */
  note?: ReactNode
  /** Reviews per view on wide containers, 1 to 3. Narrow containers always show one. */
  columns?: 1 | 2 | 3
  /** Show at most this many reviews. */
  max?: number
  /** Stars with the rating in words. Defaults to true. */
  showRating?: boolean
  /** The source and date line. Defaults to true. */
  showSource?: boolean
  headingLevel?: 2 | 3 | 4
}

// Container queries on the root: one review per view until the container is wide enough.
const basisClass: Record<1 | 2 | 3, string> = {
  1: 'basis-full',
  2: 'basis-full @xl/testimonials:basis-1/2',
  3: 'basis-full @xl/testimonials:basis-1/2 @4xl/testimonials:basis-1/3',
}

export function TestimonialListCarousel({
  testimonials,
  title = testimonialListCopy.title,
  note,
  columns = 3,
  max,
  showRating = true,
  showSource = true,
  headingLevel = 2,
  variant,
  dense,
  className,
  ...props
}: TestimonialListCarouselProps) {
  const look: TestimonialListCarouselVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const Heading = `h${headingLevel}` as const
  const shown = max === undefined ? testimonials : testimonials.slice(0, Math.max(0, max))
  const count = shown.length

  const [api, setApi] = useState<CarouselApi>()
  const [snaps, setSnaps] = useState<number[]>([])
  const [selected, setSelected] = useState(0)
  const [inView, setInView] = useState<number[]>([])

  const sync = useCallback((carousel: NonNullable<CarouselApi>) => {
    setSnaps(carousel.scrollSnapList())
    setSelected(carousel.selectedScrollSnap())
    setInView(carousel.slidesInView())
  }, [])

  // Read the first state when the carousel hands over its api, then follow its events.
  const takeApi = useCallback(
    (next: CarouselApi) => {
      setApi(next)
      if (next) sync(next)
    },
    [sync],
  )

  useEffect(() => {
    if (!api) return
    api.on('select', sync)
    api.on('reInit', sync)
    api.on('slidesInView', sync)
    return () => {
      api.off('select', sync)
      api.off('reInit', sync)
      api.off('slidesInView', sync)
    }
  }, [api, sync])

  // Before embla measures (and where it cannot), fall back to one position per review.
  const positions = snaps.length > 0 ? snaps.length : count
  const current = Math.min(selected, positions - 1)
  const visible = inView.length > 0 ? [...inView].sort((a, b) => a - b) : [current]
  const from = (visible[0] ?? 0) + 1
  const to = (visible[visible.length - 1] ?? 0) + 1

  return (
    <section
      data-slot="testimonial-list-carousel"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(testimonialListCarouselVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <Heading
          id={`${id}-title`}
          className={cn('font-semibold tracking-tight', isDense ? 'text-lg' : 'text-xl')}
        >
          {title}
        </Heading>
        {note ? <p className="text-muted-foreground text-sm">{note}</p> : null}
      </div>

      {count === 0 ? (
        <p className="text-muted-foreground text-sm">{testimonialListCopy.empty}</p>
      ) : (
        <Carousel
          setApi={takeApi}
          opts={{ align: 'start', loop: false, containScroll: 'trimSnaps' }}
          aria-label={testimonialListCarouselCopy.carousel}
          tabIndex={0}
          className={cn(
            'focus-visible:ring-ring/50 flex flex-col rounded-xl outline-none focus-visible:ring-[3px]',
            isDense ? 'gap-2' : 'gap-3',
          )}
        >
          <CarouselContent className="items-stretch">
            {shown.map((testimonial, index) => (
              <CarouselItem
                key={testimonial.id}
                aria-label={testimonialListCarouselCopy.slide(index + 1, count)}
                className={cn('flex', basisClass[columns])}
              >
                <TestimonialFigure
                  testimonial={testimonial}
                  showRating={showRating}
                  showSource={showSource}
                  dense={isDense}
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          {count > 1 ? (
            <div
              data-slot="testimonial-list-carousel-controls"
              className="flex items-center justify-center gap-2"
            >
              <CarouselPrevious className="static inset-auto my-0 translate-none" />
              {positions > 1 ? (
                <div
                  role="group"
                  aria-label={testimonialListCarouselCopy.positions}
                  className="flex flex-wrap items-center justify-center"
                >
                  {Array.from({ length: positions }, (_, index) => (
                    <Button
                      key={index}
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      aria-label={testimonialListCarouselCopy.goTo(index + 1, positions)}
                      aria-current={index === current ? 'true' : undefined}
                      data-active={index === current || undefined}
                      className="group/dot rounded-full"
                      onClick={() => api?.scrollTo(index)}
                    >
                      <span
                        aria-hidden="true"
                        className="bg-muted-foreground/40 group-data-[active]/dot:bg-foreground block size-2 rounded-full transition-[width] group-data-[active]/dot:w-4"
                      />
                    </Button>
                  ))}
                </div>
              ) : null}
              <CarouselNext className="static inset-auto my-0 translate-none" />
            </div>
          ) : null}

          <p role="status" aria-live="polite" className="sr-only">
            {testimonialListCarouselCopy.status(from, Math.max(from, to), count)}
          </p>
        </Carousel>
      )}
    </section>
  )
}
