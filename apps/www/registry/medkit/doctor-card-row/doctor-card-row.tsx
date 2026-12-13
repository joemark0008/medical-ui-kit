import type { KeyboardEvent, SyntheticEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CalendarCheck, CircleCheck, CircleX, Video } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { doctorCardText, doctorInitials, type DoctorCardProps } from '@/components/doctor-card'
import { cn } from '@/lib/utils'

/**
 * Doctor Card, row design: the same `Practitioner` record and props as `doctor-card`, as one
 * horizontal row for a directory or search results. The photo sits on the left, then the name
 * with credentials, title and availability in words; specialties, languages and sites read as
 * labelled lines on the right; the booking and profile actions close the row. On a narrow
 * container the facts and actions wrap under the name.
 */

/*
 * Words the row adds to `doctorCardText`. Edit here to change them.
 */
export const doctorCardRowText = {
  specialties: 'Specialties',
}

/**
 * Looks of the row. A variant changes surfaces, rules and spacing only; the content, the
 * links and the behaviour are the same in every one. The root carries `data-variant` and
 * `data-dense`. To add a look, add a key here.
 */
export const doctorCardRowVariants = cva('@container/doctor-row relative min-w-0 text-sm', {
  variants: {
    variant: {
      /** Framed row on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-xs',
      /** No frame, no surface: for rows separated by rules in a list. */
      plain: 'rounded-xl',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
    },
    /** Tighter spacing, smaller photo, no bio: for long directories. */
    dense: {
      true: 'p-3',
      false: 'p-4',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type DoctorCardRowVariant = NonNullable<
  VariantProps<typeof doctorCardRowVariants>['variant']
>

/**
 * The same props as `DoctorCard`, so a page swaps designs without reshaping data. The card's
 * `layout` has no meaning for a row and is left out.
 */
export interface DoctorCardRowProps
  extends
    Omit<DoctorCardProps, 'variant' | 'dense' | 'layout'>,
    VariantProps<typeof doctorCardRowVariants> {}

function stop(event: SyntheticEvent) {
  event.stopPropagation()
}

export function DoctorCardRow({
  practitioner,
  locations,
  headingLevel = 3,
  onSelect,
  actions,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: DoctorCardRowProps) {
  const look: DoctorCardRowVariant = variant ?? 'default'
  const isDense = dense ?? false
  const Heading = `h${headingLevel}` as const
  const rootClass = cn(doctorCardRowVariants({ variant: look, dense: isDense }), className)
  const avatarSize = isDense ? 'size-10' : 'size-16'
  const gap = isDense ? 'gap-x-3 gap-y-2' : 'gap-x-4 gap-y-3'

  if (loading) {
    return (
      <article
        data-slot="doctor-card-row"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label={doctorCardText.loading}
        className={rootClass}
        {...props}
      >
        <div className={cn('flex items-center', gap)}>
          <Skeleton className={cn('shrink-0 rounded-full', avatarSize)} />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-40 max-w-full" />
            <Skeleton className="h-3 w-28 max-w-full" />
          </div>
          <Skeleton className="hidden h-3 w-48 @2xl/doctor-row:block" />
          <Skeleton className="hidden h-8 w-32 @2xl/doctor-row:block" />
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
  const facts: { label: string; value: string }[] = []
  if (practitioner.specialties.length > 0) {
    facts.push({ label: doctorCardRowText.specialties, value: practitioner.specialties.join(', ') })
  }
  if (practitioner.languages && practitioner.languages.length > 0) {
    facts.push({ label: doctorCardText.speaks, value: practitioner.languages.join(', ') })
  }
  if (locationNames.length > 0) {
    facts.push({ label: doctorCardText.seesPatientsAt, value: locationNames.join(', ') })
  }
  const hasActions = actions !== undefined || practitioner.bookHref || practitioner.profileHref
  const size = isDense ? 'sm' : 'default'

  return (
    <article
      data-slot="doctor-card-row"
      data-variant={look}
      data-dense={isDense || undefined}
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
      <div className={cn('flex flex-wrap items-start @2xl/doctor-row:flex-nowrap', gap)}>
        <Avatar className={cn('shrink-0', avatarSize)}>
          <AvatarImage src={practitioner.photoUrl} alt="" />
          <AvatarFallback className={isDense ? 'text-sm' : 'text-lg'}>
            {doctorInitials(practitioner.name)}
          </AvatarFallback>
        </Avatar>

        <div className="flex min-w-[10rem] flex-1 flex-col gap-1 @2xl/doctor-row:w-64 @2xl/doctor-row:flex-none">
          <Heading className={cn('leading-tight font-semibold', isDense ? 'text-sm' : 'text-base')}>
            {practitioner.name}
            {practitioner.credentials ? (
              <span className="text-muted-foreground font-normal">
                , {practitioner.credentials}
              </span>
            ) : null}
          </Heading>
          {practitioner.title ? (
            <p className="text-muted-foreground">{practitioner.title}</p>
          ) : null}
          {practitioner.acceptingNewPatients !== undefined || practitioner.telehealth ? (
            <ul className="flex flex-wrap gap-x-3 gap-y-1">
              {practitioner.acceptingNewPatients === true ? (
                <li className="text-medkit-normal flex items-center gap-1" data-tone="normal">
                  <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
                  {doctorCardText.accepting}
                </li>
              ) : null}
              {practitioner.acceptingNewPatients === false ? (
                <li className="text-muted-foreground flex items-center gap-1" data-tone="neutral">
                  <CircleX aria-hidden="true" className="size-4 shrink-0" />
                  {doctorCardText.notAccepting}
                </li>
              ) : null}
              {practitioner.telehealth ? (
                <li className="text-muted-foreground flex items-center gap-1">
                  <Video aria-hidden="true" className="size-4 shrink-0" />
                  {doctorCardText.telehealth}
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>

        {facts.length > 0 || (practitioner.bio && !isDense) ? (
          <div className="flex min-w-0 basis-full flex-col gap-2 @2xl/doctor-row:flex-1 @2xl/doctor-row:basis-auto">
            {facts.length > 0 ? (
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-0.5">
                {facts.map((fact) => (
                  <div key={fact.label} className="contents">
                    <dt className="text-muted-foreground">{fact.label}</dt>
                    <dd className="text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {practitioner.bio && !isDense ? (
              <p className="text-muted-foreground line-clamp-2" title={practitioner.bio}>
                {practitioner.bio}
              </p>
            ) : null}
          </div>
        ) : null}

        {hasActions ? (
          <div
            className="flex basis-full flex-wrap items-center gap-2 @2xl/doctor-row:basis-auto @2xl/doctor-row:flex-col @2xl/doctor-row:items-stretch"
            onClick={stop}
            onKeyDown={stop}
          >
            {actions !== undefined ? (
              actions
            ) : (
              <>
                {practitioner.bookHref ? (
                  <Button asChild size={size}>
                    <a href={practitioner.bookHref}>
                      <CalendarCheck aria-hidden="true" data-icon="inline-start" />
                      {doctorCardText.book}
                    </a>
                  </Button>
                ) : null}
                {practitioner.profileHref ? (
                  <Button asChild variant="outline" size={size}>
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
