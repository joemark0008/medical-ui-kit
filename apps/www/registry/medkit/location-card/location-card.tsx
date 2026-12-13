import {
  Fragment,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ExternalLink, Mail, MapPin, Phone, Printer } from 'lucide-react'
import { OpeningHoursStatus } from '@/components/opening-hours'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  formatAddress,
  formatHoursRanges,
  hoursOn,
  localClock,
  sortLocations,
  type Location,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the site's voice or language.
 */
export const locationCardLabel = {
  primary: 'Main location',
  directions: 'Get directions',
  newTab: '(opens in a new tab)',
  phone: 'Phone',
  fax: 'Fax',
  email: 'Email',
  today: 'Today',
  parking: 'Parking',
  transit: 'Public transport',
  accessibility: 'Accessibility',
  services: 'Services here',
  map: 'Map of',
  empty: 'No locations listed',
} as const

/**
 * Looks of the card. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. To add a look, add a key here.
 */
export const locationCardVariants = cva('relative flex min-w-0', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for a page section or a footer column. */
      plain: 'rounded-xl',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
    },
    /** Tighter spacing, smaller type, no notes and no services: for lists and footers. */
    dense: {
      true: 'gap-2 p-3 text-sm',
      false: 'gap-4 p-4',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type LocationCardVariant = NonNullable<VariantProps<typeof locationCardVariants>['variant']>

export interface LocationCardProps
  extends Omit<ComponentProps<'section'>, 'onSelect'>, VariantProps<typeof locationCardVariants> {
  location: Location
  /** Reference time for today's hours; defaults to now. Fix it in tests. */
  now?: Date
  /** Show today's hours and the open state when the location has `hours`. */
  showHours?: boolean
  /** Embed the map when the location has `mapEmbedUrl`. */
  showMap?: boolean
  /** Map beside the details instead of below them. */
  layout?: 'vertical' | 'horizontal'
  /** Rendered after the name; clicks inside it do not select the card. */
  actions?: ReactNode
  /** Makes the whole card interactive (click, Enter, Space). */
  onSelect?: (location: Location) => void
  /** Show placeholder shapes instead of the location. */
  loading?: boolean
  locale?: string
}

function stop(event: SyntheticEvent) {
  event.stopPropagation()
}

/**
 * One site of the organisation: address, directions, phone, today's hours, access notes and
 * services. The map embeds only when the record has an embeddable URL.
 */
export function LocationCard({
  location,
  now,
  showHours = true,
  showMap = true,
  layout = 'vertical',
  actions,
  onSelect,
  loading = false,
  locale,
  variant,
  dense,
  className,
  ...props
}: LocationCardProps) {
  const look: LocationCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(
    locationCardVariants({ variant: look, dense: isDense }),
    layout === 'horizontal' ? 'flex-col md:flex-row' : 'flex-col',
    className,
  )

  if (loading) {
    return (
      <section
        data-slot="location-card"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading location"
        className={rootClass}
        {...props}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </section>
    )
  }

  const interactive = Boolean(onSelect)
  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(location)
    }
  }

  const reference = now ?? new Date()
  const hours = location.hours
  const todayRanges = (() => {
    if (!hours) return null
    const clock = localClock(reference, hours.timeZone)
    return hoursOn(hours, clock.date, clock.day).ranges
  })()
  const notes: [string, string][] = isDense
    ? []
    : (
        [
          [locationCardLabel.parking, location.parking],
          [locationCardLabel.transit, location.transit],
          [locationCardLabel.accessibility, location.accessibility],
        ] as [string, string | undefined][]
      ).filter((entry): entry is [string, string] => Boolean(entry[1]))
  const services = isDense ? [] : (location.services ?? [])
  const map = showMap && location.mapEmbedUrl

  return (
    <section
      data-slot="location-card"
      data-variant={look}
      data-dense={isDense || undefined}
      data-layout={layout}
      aria-label={location.name}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect?.(location) : undefined}
      onKeyDown={interactive ? keyDown : undefined}
      className={cn(
        rootClass,
        interactive &&
          'hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px]',
      )}
      {...props}
    >
      <div className={cn('flex min-w-0 flex-1 flex-col', isDense ? 'gap-2' : 'gap-3')}>
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3 className={cn('leading-tight font-semibold', isDense ? 'text-base' : 'text-lg')}>
                {location.name}
              </h3>
              {location.primary ? (
                <Badge variant="secondary">{locationCardLabel.primary}</Badge>
              ) : null}
            </div>
            <address className="text-muted-foreground mt-1 flex items-start gap-2 text-sm not-italic">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <span className="whitespace-pre-line">
                {formatAddress(location.address, isDense ? 'inline' : 'lines')}
              </span>
            </address>
          </div>
          {actions ? (
            <div className="flex shrink-0 items-center gap-1" onClick={stop} onKeyDown={stop}>
              {actions}
            </div>
          ) : null}
        </div>

        <ul className={cn('flex flex-col gap-1', isDense ? 'text-sm' : 'text-sm')}>
          {location.mapUrl ? (
            <li>
              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stop}
                className="text-primary inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
              >
                <ExternalLink aria-hidden="true" className="size-4" />
                {locationCardLabel.directions}
                <span className="sr-only"> {locationCardLabel.newTab}</span>
              </a>
            </li>
          ) : null}
          {location.phone ? (
            <li className="flex items-center gap-1.5">
              <Phone aria-hidden="true" className="text-muted-foreground size-4" />
              <span className="sr-only">{locationCardLabel.phone}: </span>
              <a
                href={`tel:${location.phone.replace(/\s+/g, '')}`}
                onClick={stop}
                className="underline-offset-4 hover:underline"
              >
                {location.phone}
              </a>
            </li>
          ) : null}
          {location.fax && !isDense ? (
            <li className="flex items-center gap-1.5">
              <Printer aria-hidden="true" className="text-muted-foreground size-4" />
              <span className="text-muted-foreground">{locationCardLabel.fax}:</span> {location.fax}
            </li>
          ) : null}
          {location.email ? (
            <li className="flex items-center gap-1.5">
              <Mail aria-hidden="true" className="text-muted-foreground size-4" />
              <span className="sr-only">{locationCardLabel.email}: </span>
              <a
                href={`mailto:${location.email}`}
                onClick={stop}
                className="underline-offset-4 hover:underline"
              >
                {location.email}
              </a>
            </li>
          ) : null}
        </ul>

        {showHours && hours && todayRanges ? (
          <div className="flex flex-col gap-1">
            <OpeningHoursStatus hours={hours} now={reference} dense locale={locale} />
            <p className="text-muted-foreground text-sm">
              {locationCardLabel.today}: {formatHoursRanges(todayRanges, locale)}
            </p>
          </div>
        ) : null}

        {notes.length > 0 ? (
          <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
            {notes.map(([label, value]) => (
              <Fragment key={label}>
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </dl>
        ) : null}

        {services.length > 0 ? (
          <div className="flex flex-col gap-1.5">
            <h4
              id={`${location.id}-services`}
              className="text-muted-foreground text-xs font-medium tracking-wide uppercase"
            >
              {locationCardLabel.services}
            </h4>
            <ul aria-labelledby={`${location.id}-services`} className="flex flex-wrap gap-1.5">
              {services.map((service) => (
                <li key={service}>
                  <Badge variant="outline">{service}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {map ? (
        <iframe
          src={location.mapEmbedUrl}
          title={`${locationCardLabel.map} ${location.name}`}
          loading="lazy"
          className={cn(
            'bg-muted w-full rounded-lg border-0',
            layout === 'horizontal' ? 'min-h-48 md:w-72 md:shrink-0' : 'h-48',
          )}
        />
      ) : null}
    </section>
  )
}

export interface LocationListProps
  extends
    Omit<ComponentProps<'ul'>, 'onSelect'>,
    Pick<
      LocationCardProps,
      | 'now'
      | 'showHours'
      | 'showMap'
      | 'layout'
      | 'actions'
      | 'onSelect'
      | 'loading'
      | 'locale'
      | 'variant'
      | 'dense'
    > {
  locations: Location[]
  /** Shown when there are no locations. */
  emptyMessage?: ReactNode
}

/** Every location as a card, the main one first. */
export function LocationList({
  locations,
  emptyMessage = locationCardLabel.empty,
  className,
  now,
  showHours,
  showMap,
  layout,
  actions,
  onSelect,
  loading,
  locale,
  variant,
  dense,
  ...props
}: LocationListProps) {
  if (locations.length === 0) {
    return (
      <p data-slot="location-list" className={cn('text-muted-foreground text-sm', className)}>
        {emptyMessage}
      </p>
    )
  }
  return (
    <ul data-slot="location-list" className={cn('flex flex-col gap-3', className)} {...props}>
      {sortLocations(locations).map((location) => (
        <li key={location.id}>
          <LocationCard
            location={location}
            now={now}
            showHours={showHours}
            showMap={showMap}
            layout={layout}
            actions={actions}
            onSelect={onSelect}
            loading={loading}
            locale={locale}
            variant={variant}
            dense={dense}
          />
        </li>
      ))}
    </ul>
  )
}
