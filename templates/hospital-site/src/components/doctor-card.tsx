import { type ComponentProps, type KeyboardEvent, type ReactNode, type SyntheticEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CalendarCheck, CircleCheck, CircleX, Video } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { initials, type Location, type Practitioner } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Words. Edit here to change them everywhere on the card.
 */
export const doctorCardText = {
  accepting: 'Accepting new patients',
  notAccepting: 'Not accepting new patients',
  telehealth: 'Telehealth available',
  speaks: 'Speaks',
  seesPatientsAt: 'Sees patients at',
  book: 'Book an appointment',
  profile: 'View profile',
  loading: 'Loading doctor',
}

/**
 * Looks of the card. A variant changes surfaces, rules and spacing only; the content, the
 * links and the behaviour are the same in every one. To add a look, add a key here.
 */
export const doctorCardVariants = cva('relative flex min-w-0', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for a directory on a muted band or a page section. */
      plain: 'rounded-xl',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
    },
    /** Tighter spacing, smaller avatar, no bio: for long directories. */
    dense: {
      true: 'gap-2 p-3',
      false: 'gap-4 p-4',
    },
    /** Avatar above the text, or beside it. */
    layout: {
      vertical: 'flex-col',
      horizontal: 'flex-row items-start',
    },
  },
  defaultVariants: { variant: 'default', dense: false, layout: 'vertical' },
})

export type DoctorCardVariant = NonNullable<VariantProps<typeof doctorCardVariants>['variant']>
export type DoctorCardLayout = NonNullable<VariantProps<typeof doctorCardVariants>['layout']>

export interface DoctorCardProps
  extends Omit<ComponentProps<'article'>, 'onSelect'>, VariantProps<typeof doctorCardVariants> {
  practitioner: Practitioner
  /** Resolves `practitioner.locationIds` to names; unknown ids are shown as given. */
  locations?: Location[]
  headingLevel?: 2 | 3 | 4
  /** Makes the whole card interactive (click, Enter, Space); links inside keep working. */
  onSelect?: (practitioner: Practitioner) => void
  /** Rendered in the footer instead of the default Book and View profile links. */
  actions?: ReactNode
  /** Show placeholder shapes instead of the practitioner. */
  loading?: boolean
}

function stop(event: SyntheticEvent) {
  event.stopPropagation()
}

/** Honorifics dropped before taking initials ("Dr. Ana Reyes" → "AR"). Edit for your locale. */
export const honorifics = /^(dr|dra|prof|mr|mrs|ms|mx)\.?\s+/i

export function doctorInitials(name: string): string {
  return initials(name.replace(honorifics, ''))
}

export function DoctorCard({
  practitioner,
  locations,
  headingLevel = 3,
  onSelect,
  actions,
  loading = false,
  variant,
  dense,
  layout,
  className,
  ...props
}: DoctorCardProps) {
  const look: DoctorCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const arrangement: DoctorCardLayout = layout ?? 'vertical'
  const Heading = `h${headingLevel}` as const
  const rootClass = cn(
    doctorCardVariants({ variant: look, dense: isDense, layout: arrangement }),
    className,
  )
  const avatarSize = isDense ? 'size-12' : arrangement === 'vertical' ? 'size-20' : 'size-16'

  if (loading) {
    return (
      <article
        data-slot="doctor-card"
        data-variant={look}
        data-dense={isDense || undefined}
        data-layout={arrangement}
        aria-busy="true"
        aria-label={doctorCardText.loading}
        className={rootClass}
        {...props}
      >
        <Skeleton className={cn('shrink-0 rounded-full', avatarSize)} />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-1/3" />
          <Skeleton className="h-5 w-24 rounded-4xl" />
        </div>
      </article>
    )
  }

  const interactive = Boolean(onSelect)

  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(practitioner)
    }
  }

  const locationNames = (practitioner.locationIds ?? []).map(
    (id) => locations?.find((location) => location.id === id)?.name ?? id,
  )
  const hasFooter = actions !== undefined || practitioner.bookHref || practitioner.profileHref

  return (
    <article
      data-slot="doctor-card"
      data-variant={look}
      data-dense={isDense || undefined}
      data-layout={arrangement}
      aria-label={practitioner.name}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect?.(practitioner) : undefined}
      onKeyDown={interactive ? keyDown : undefined}
      className={cn(
        rootClass,
        interactive &&
          'hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px]',
      )}
      {...props}
    >
      <Avatar className={cn('shrink-0', avatarSize)}>
        <AvatarImage src={practitioner.photoUrl} alt="" />
        <AvatarFallback className={isDense ? 'text-sm' : 'text-lg'}>
          {doctorInitials(practitioner.name)}
        </AvatarFallback>
      </Avatar>

      <div className={cn('flex min-w-0 flex-1 flex-col', isDense ? 'gap-1.5' : 'gap-2.5')}>
        <div className="flex flex-col gap-0.5">
          <Heading className={cn('leading-tight font-semibold', isDense ? 'text-sm' : 'text-base')}>
            {practitioner.name}
            {practitioner.credentials ? (
              <span className="text-muted-foreground font-normal">
                , {practitioner.credentials}
              </span>
            ) : null}
          </Heading>
          {practitioner.title ? (
            <p className="text-muted-foreground text-sm">{practitioner.title}</p>
          ) : null}
        </div>

        {practitioner.specialties.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5" aria-label="Specialties">
            {practitioner.specialties.map((specialty) => (
              <li key={specialty}>
                <Badge variant="secondary">{specialty}</Badge>
              </li>
            ))}
          </ul>
        ) : null}

        <dl className="text-muted-foreground flex flex-col gap-0.5 text-sm">
          {practitioner.languages && practitioner.languages.length > 0 ? (
            <div className="flex gap-1">
              <dt>{doctorCardText.speaks}</dt>
              <dd className="text-foreground">{practitioner.languages.join(', ')}</dd>
            </div>
          ) : null}
          {locationNames.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              <dt>{doctorCardText.seesPatientsAt}</dt>
              <dd className="text-foreground">{locationNames.join(', ')}</dd>
            </div>
          ) : null}
        </dl>

        {(practitioner.acceptingNewPatients !== undefined || practitioner.telehealth) && (
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
            {practitioner.acceptingNewPatients === true ? (
              <li className="text-medkit-normal flex items-center gap-1" data-tone="normal">
                <CircleCheck aria-hidden="true" className="size-4" />
                {doctorCardText.accepting}
              </li>
            ) : null}
            {practitioner.acceptingNewPatients === false ? (
              <li className="text-muted-foreground flex items-center gap-1" data-tone="neutral">
                <CircleX aria-hidden="true" className="size-4" />
                {doctorCardText.notAccepting}
              </li>
            ) : null}
            {practitioner.telehealth ? (
              <li className="text-muted-foreground flex items-center gap-1">
                <Video aria-hidden="true" className="size-4" />
                {doctorCardText.telehealth}
              </li>
            ) : null}
          </ul>
        )}

        {practitioner.bio && !isDense ? (
          <p className="text-muted-foreground line-clamp-3 text-sm" title={practitioner.bio}>
            {practitioner.bio}
          </p>
        ) : null}

        {hasFooter ? (
          <div
            className="mt-auto flex flex-wrap items-center gap-2 pt-1"
            onClick={stop}
            onKeyDown={stop}
          >
            {actions !== undefined ? (
              actions
            ) : (
              <>
                {practitioner.bookHref ? (
                  <Button asChild size={isDense ? 'sm' : 'default'}>
                    <a href={practitioner.bookHref}>
                      <CalendarCheck aria-hidden="true" data-icon="inline-start" />
                      {doctorCardText.book}
                    </a>
                  </Button>
                ) : null}
                {practitioner.profileHref ? (
                  <Button asChild variant="outline" size={isDense ? 'sm' : 'default'}>
                    <a href={practitioner.profileHref}>{doctorCardText.profile}</a>
                  </Button>
                ) : null}
              </>
            )}
          </div>
        ) : null}
      </div>
    </article>
  )
}
