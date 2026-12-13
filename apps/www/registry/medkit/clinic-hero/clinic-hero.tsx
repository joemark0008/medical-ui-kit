import { useId, type ComponentProps, type ComponentType, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Button } from '@/components/ui/button'
import type { Accreditation } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Clinic Hero: the landing section of a public site. Eyebrow, headline (the page's `h1` by
 * default), supporting copy, a primary and a secondary call to action, a few facts ("Open today
 * 08:00–17:00"), an image or any media, and a trust line of accreditations. Copy is the site's;
 * the block makes no claim of its own.
 */

/*
 * Vocabulary. Edit the words here to match your site.
 */
export const clinicHeroLabel = {
  /** Heading of the accreditation list, read by assistive technology. */
  trustedBy: 'Accredited by',
}

export const clinicHeroVariants = cva('w-full', {
  variants: {
    variant: {
      /** Page surface, the house default. */
      default: 'bg-background',
      /** Muted band. */
      muted: 'bg-muted/40',
      /** No surface: for a page that paints its own background behind the hero. */
      plain: '',
    },
    /** Tighter spacing and a smaller headline. */
    dense: {
      true: 'py-8',
      false: 'py-12 md:py-20',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ClinicHeroVariant = NonNullable<VariantProps<typeof clinicHeroVariants>['variant']>

export interface ClinicHeroAction {
  label: string
  href: string
  icon?: ComponentType<{ className?: string }>
}

export interface ClinicHeroFact {
  label: string
  value: string
}

export interface ClinicHeroImage {
  src: string
  /** Describe the image; an empty string marks it decorative. */
  alt: string
}

export interface ClinicHeroProps
  extends ComponentProps<'section'>, VariantProps<typeof clinicHeroVariants> {
  /** Short line above the headline ("Family medicine in Quezon City"). */
  eyebrow?: string
  headline: string
  /** Heading level of the headline; `1` on a landing page, `2` further down. */
  headingLevel?: 1 | 2
  copy?: string
  primaryAction?: ClinicHeroAction
  secondaryAction?: ClinicHeroAction
  /** Short facts under the actions, as a description list. */
  facts?: ClinicHeroFact[]
  /** Trust line: accreditations shown as logos or names. */
  accreditations?: Accreditation[]
  image?: ClinicHeroImage
  /** Anything in place of `image` (a video, an illustration, a map). */
  media?: ReactNode
  /** Text alignment; `center` is for heroes without media. */
  align?: 'start' | 'center'
}

export function ClinicHero({
  eyebrow,
  headline,
  headingLevel = 1,
  copy,
  primaryAction,
  secondaryAction,
  facts = [],
  accreditations = [],
  image,
  media,
  align = 'start',
  variant,
  dense,
  className,
  ...props
}: ClinicHeroProps) {
  const look: ClinicHeroVariant = variant ?? 'default'
  const isDense = dense ?? false
  const headingId = useId()
  const Heading = headingLevel === 2 ? 'h2' : 'h1'
  const visual =
    media ??
    (image ? (
      <img src={image.src} alt={image.alt} className="h-full w-full rounded-xl object-cover" />
    ) : null)
  const centered = align === 'center' && !visual

  return (
    <section
      data-slot="clinic-hero"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={headingId}
      className={cn(clinicHeroVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div
        className={cn(
          'flex flex-col gap-8 px-4',
          visual && 'md:grid md:grid-cols-2 md:items-center md:gap-12',
          centered && 'items-center text-center',
        )}
      >
        <div
          className={cn(
            'flex flex-col',
            isDense ? 'gap-4' : 'gap-6',
            centered && 'max-w-2xl items-center',
          )}
        >
          <div className={cn('flex flex-col', isDense ? 'gap-2' : 'gap-3')}>
            {eyebrow ? (
              <p className="text-primary text-sm font-medium tracking-wide uppercase">{eyebrow}</p>
            ) : null}
            <Heading
              id={headingId}
              className={cn(
                'font-semibold tracking-tight text-balance',
                isDense ? 'text-2xl md:text-3xl' : 'text-3xl md:text-5xl',
              )}
            >
              {headline}
            </Heading>
            {copy ? (
              <p
                className={cn(
                  'text-muted-foreground text-pretty',
                  isDense ? 'text-base' : 'text-lg',
                )}
              >
                {copy}
              </p>
            ) : null}
          </div>

          {primaryAction || secondaryAction ? (
            <div className={cn('flex flex-wrap gap-3', centered && 'justify-center')}>
              {primaryAction ? <ActionLink action={primaryAction} primary dense={isDense} /> : null}
              {secondaryAction ? <ActionLink action={secondaryAction} dense={isDense} /> : null}
            </div>
          ) : null}

          {facts.length > 0 ? (
            <dl
              className={cn('flex flex-wrap gap-x-6 gap-y-2 text-sm', centered && 'justify-center')}
            >
              {facts.map((fact) => (
                <div key={fact.label} className="flex gap-1.5">
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {accreditations.length > 0 ? (
            <div className={cn('flex flex-col gap-2', centered && 'items-center')}>
              <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                {clinicHeroLabel.trustedBy}
              </p>
              <ul
                className={cn(
                  'flex flex-wrap items-center gap-x-5 gap-y-2',
                  centered && 'justify-center',
                )}
              >
                {accreditations.map((entry) => (
                  <li key={entry.label}>
                    <AccreditationMark entry={entry} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {visual ? (
          <div
            className={cn('min-h-0 overflow-hidden rounded-xl', isDense ? 'max-h-64' : 'max-h-96')}
          >
            {visual}
          </div>
        ) : null}
      </div>
    </section>
  )
}

function ActionLink({
  action,
  primary = false,
  dense,
}: {
  action: ClinicHeroAction
  primary?: boolean
  dense: boolean
}) {
  const Icon = action.icon
  return (
    <Button asChild variant={primary ? 'default' : 'outline'} size={dense ? 'default' : 'lg'}>
      <a href={action.href}>
        {Icon ? <Icon aria-hidden="true" data-icon="inline-start" /> : null}
        {action.label}
      </a>
    </Button>
  )
}

function AccreditationMark({ entry }: { entry: Accreditation }) {
  const body = entry.logoUrl ? (
    <img src={entry.logoUrl} alt={entry.label} className="h-8 w-auto" />
  ) : (
    <span className="text-muted-foreground text-sm font-medium">{entry.label}</span>
  )
  return entry.href ? (
    <a
      href={entry.href}
      className="focus-visible:ring-ring/50 inline-flex rounded-md outline-none focus-visible:ring-[3px]"
    >
      {body}
    </a>
  ) : (
    body
  )
}
