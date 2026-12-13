import { useId } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Button } from '@/components/ui/button'
import {
  clinicHeroLabel,
  type ClinicHeroAction,
  type ClinicHeroProps,
} from '@/components/clinic-hero'
import type { Accreditation } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Clinic Hero (centred): the centred, full-bleed design of the clinic hero. The copy, calls to
 * action, facts and trust line stack in one centred column over the full width of the page;
 * an `image` becomes the backdrop of the whole section behind a scrim in the surface colour,
 * and other `media` sits full width under the copy. Takes the same props as `clinic-hero`.
 */

export const clinicHeroCenteredVariants = cva('relative isolate w-full overflow-hidden', {
  variants: {
    variant: {
      /** Page surface, the house default; the backdrop sits behind a page-coloured scrim. */
      default: 'bg-background',
      /** Muted band; the backdrop sits behind a muted scrim. */
      muted: 'bg-muted/40',
      /** No surface: the backdrop shows through a lighter scrim. */
      plain: '',
    },
    /** Tighter spacing and a smaller headline. */
    dense: {
      true: 'py-10',
      false: 'py-16 md:py-28',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ClinicHeroCenteredVariant = NonNullable<
  VariantProps<typeof clinicHeroCenteredVariants>['variant']
>

/** Scrim over a backdrop image, so the copy keeps its contrast in every look. */
const scrim: Record<ClinicHeroCenteredVariant, string> = {
  default: 'bg-background/85',
  muted: 'bg-muted/90',
  plain: 'bg-background/70',
}

/** The same props as `ClinicHeroProps`; `align` defaults to `center` in this design. */
export interface ClinicHeroCenteredProps
  extends
    Omit<ClinicHeroProps, 'variant' | 'dense'>,
    VariantProps<typeof clinicHeroCenteredVariants> {}

export function ClinicHeroCentered({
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
  align = 'center',
  variant,
  dense,
  className,
  ...props
}: ClinicHeroCenteredProps) {
  const look: ClinicHeroCenteredVariant = variant ?? 'default'
  const isDense = dense ?? false
  const headingId = useId()
  const Heading = headingLevel === 2 ? 'h2' : 'h1'
  const centered = align === 'center'
  // `media` wins over `image`, as in the base; an image becomes the backdrop.
  const backdrop = media ? null : image

  return (
    <section
      data-slot="clinic-hero-centered"
      data-variant={look}
      data-dense={isDense || undefined}
      data-backdrop={backdrop ? true : undefined}
      aria-labelledby={headingId}
      className={cn(clinicHeroCenteredVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      {backdrop ? (
        <>
          <img
            src={backdrop.src}
            alt={backdrop.alt}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div aria-hidden="true" className={cn('absolute inset-0 -z-10', scrim[look])} />
        </>
      ) : null}

      <div
        className={cn(
          'mx-auto flex w-full max-w-3xl flex-col px-4',
          isDense ? 'gap-5' : 'gap-8',
          centered ? 'items-center text-center' : 'items-start text-start',
        )}
      >
        <div className={cn('flex flex-col', isDense ? 'gap-2' : 'gap-4')}>
          {eyebrow ? (
            <p className="text-primary text-sm font-medium tracking-wide uppercase">{eyebrow}</p>
          ) : null}
          <Heading
            id={headingId}
            className={cn(
              'font-semibold tracking-tight text-balance',
              isDense ? 'text-3xl md:text-4xl' : 'text-4xl md:text-6xl',
            )}
          >
            {headline}
          </Heading>
          {copy ? (
            <p
              className={cn(
                'text-muted-foreground text-pretty',
                isDense ? 'text-base' : 'text-lg md:text-xl',
                centered && 'mx-auto max-w-2xl',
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
            className={cn(
              'bg-card/80 flex flex-wrap divide-x rounded-xl border text-sm',
              centered && 'justify-center',
            )}
          >
            {facts.map((fact) => (
              <div
                key={fact.label}
                className={cn('flex flex-col gap-0.5', isDense ? 'px-3 py-2' : 'px-5 py-3')}
              >
                <dt className="text-muted-foreground text-xs">{fact.label}</dt>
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

      {media ? (
        <div
          className={cn(
            'mx-auto w-full max-w-5xl overflow-hidden px-4',
            isDense ? 'mt-6 max-h-72' : 'mt-12 max-h-[28rem]',
          )}
        >
          {media}
        </div>
      ) : null}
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
