import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Star } from 'lucide-react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { formatDate, ratingLabel, type Rating, type Testimonial } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Copy. Edit here to match the site's voice or language.
 */
export const testimonialListCopy = {
  title: 'What patients say',
  empty: 'No reviews yet',
  /** "about Cardiology". */
  about: (context: string) => `about ${context}`,
  /** "via Google". */
  via: (source: string) => `via ${source}`,
  readMore: 'Read the full review',
}

export type TestimonialListLayout = 'grid' | 'carousel'

/**
 * Looks of the block. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. To add a look, add a key here.
 */
export const testimonialListVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Each review on the card surface, the house default. */
      default:
        '[&_figure]:bg-card [&_figure]:text-card-foreground [&_figure]:rounded-xl [&_figure]:border [&_figure]:shadow-sm',
      /** A muted band with plain reviews. */
      muted: 'bg-muted/40 rounded-xl [&_figure]:bg-background [&_figure]:rounded-xl',
      /** No surfaces at all: quotes on the page. */
      plain: '[&_figure]:border-l-2 [&_figure]:rounded-none',
    },
    dense: {
      true: 'gap-3 [&_figure]:gap-2 [&_figure]:p-3',
      false: 'gap-5 [&_figure]:gap-3 [&_figure]:p-5',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type TestimonialListVariant = NonNullable<
  VariantProps<typeof testimonialListVariants>['variant']
>

export interface TestimonialListProps
  extends Omit<ComponentProps<'section'>, 'title'>, VariantProps<typeof testimonialListVariants> {
  testimonials: Testimonial[]
  /** Heading; defaults to `testimonialListCopy.title`. */
  title?: ReactNode
  /** Short line under the heading. */
  note?: ReactNode
  /** `grid` (default) lays reviews out in columns; `carousel` shows one slide at a time. */
  layout?: TestimonialListLayout
  /** Grid columns on wide viewports, 1 to 3. */
  columns?: 1 | 2 | 3
  /** Show at most this many reviews. */
  max?: number
  /** Stars with the rating in words. Defaults to true. */
  showRating?: boolean
  /** The source and date line. Defaults to true. */
  showSource?: boolean
  headingLevel?: 2 | 3 | 4
}

const columnClass: Record<1 | 2 | 3, string> = {
  1: '',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
}

export function TestimonialList({
  testimonials,
  title = testimonialListCopy.title,
  note,
  layout = 'grid',
  columns = 3,
  max,
  showRating = true,
  showSource = true,
  headingLevel = 2,
  variant,
  dense,
  className,
  ...props
}: TestimonialListProps) {
  const look: TestimonialListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const Heading = `h${headingLevel}` as const
  const shown = max === undefined ? testimonials : testimonials.slice(0, Math.max(0, max))

  const review = (testimonial: Testimonial) => (
    <TestimonialFigure
      testimonial={testimonial}
      showRating={showRating}
      showSource={showSource}
      dense={isDense}
    />
  )

  return (
    <section
      data-slot="testimonial-list"
      data-variant={look}
      data-dense={isDense || undefined}
      data-layout={layout}
      aria-labelledby={`${id}-title`}
      className={cn(
        testimonialListVariants({ variant: look, dense: isDense }),
        look === 'muted' && (isDense ? 'p-4' : 'p-6'),
        className,
      )}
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

      {shown.length === 0 ? (
        <p className="text-muted-foreground text-sm">{testimonialListCopy.empty}</p>
      ) : layout === 'carousel' ? (
        <Carousel opts={{ align: 'start', loop: shown.length > 1 }} className="px-10">
          <CarouselContent>
            {shown.map((testimonial) => (
              <CarouselItem key={testimonial.id}>{review(testimonial)}</CarouselItem>
            ))}
          </CarouselContent>
          {shown.length > 1 ? (
            <>
              <CarouselPrevious />
              <CarouselNext />
            </>
          ) : null}
        </Carousel>
      ) : (
        <ul className={cn('grid gap-3', columnClass[columns])}>
          {shown.map((testimonial) => (
            <li key={testimonial.id} className="flex min-w-0">
              {review(testimonial)}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function Stars({ rating }: { rating: Rating }) {
  return (
    <span className="flex items-center gap-1">
      <span aria-hidden="true" className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              'size-3.5',
              star <= rating ? 'fill-current text-foreground' : 'text-muted-foreground/40',
            )}
          />
        ))}
      </span>
      <span className="text-muted-foreground text-xs">{ratingLabel(rating)}</span>
    </span>
  )
}

/** One review as a `figure`: stars with the rating in words, the quote, the author and source. */
export function TestimonialFigure({
  testimonial,
  showRating,
  showSource,
  dense,
}: {
  testimonial: Testimonial
  showRating: boolean
  showSource: boolean
  dense: boolean
}) {
  let date: string | undefined
  if (testimonial.date) {
    try {
      date = formatDate(testimonial.date)
    } catch {
      date = String(testimonial.date)
    }
  }
  const sourceParts = showSource
    ? [testimonial.source ? testimonialListCopy.via(testimonial.source) : null, date].filter(
        Boolean,
      )
    : []

  return (
    <figure className="flex min-w-0 flex-1 flex-col">
      {showRating && testimonial.rating ? <Stars rating={testimonial.rating} /> : null}
      <blockquote className={cn('text-foreground', dense ? 'text-sm' : 'text-base')}>
        <p>“{testimonial.quote}”</p>
      </blockquote>
      <figcaption className="text-muted-foreground flex flex-col gap-0.5 text-xs">
        <span>
          <cite className="text-foreground font-medium not-italic">{testimonial.author}</cite>
          {testimonial.context ? (
            <span> {testimonialListCopy.about(testimonial.context)}</span>
          ) : null}
        </span>
        {sourceParts.length > 0 ? <span>{sourceParts.join(' · ')}</span> : null}
        {testimonial.href ? (
          <a href={testimonial.href} className="text-foreground underline underline-offset-4">
            {testimonialListCopy.readMore}
            <span className="sr-only">{` by ${testimonial.author}`}</span>
          </a>
        ) : null}
      </figcaption>
    </figure>
  )
}
