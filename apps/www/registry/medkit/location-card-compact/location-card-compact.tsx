import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { MapPin, Navigation, Phone } from 'lucide-react'
import { locationCardLabel, type LocationCardProps } from '@/components/location-card'
import { OpeningHoursStatus } from '@/components/opening-hours'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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

/**
 * Location Card, compact design: the same `Location` record and props as `location-card`, as
 * one row for lists of many sites. The name with the main-location word, the address on one
 * line, the open state in words with today's hours, and call and directions buttons. On a
 * narrow container the hours and buttons wrap under the name. The vocabulary comes from
 * `location-card`, so both designs say the same thing. There is no map embed and no notes:
 * `showMap` and `layout` are accepted so the designs swap without changes, and ignored.
 */

/** Words this design adds to `locationCardLabel`. Edit here to match the site's voice. */
export const locationCardCompactLabel = {
  call: 'Call',
  directions: 'Directions',
} as const

/**
 * Looks of the row. A variant changes the surface only; content, semantics and behaviour are
 * the same in every one. The root carries `data-variant` and `data-dense`. To add a look, add
 * a key here.
 */
export const locationCardCompactVariants = cva('@container/location min-w-0 text-sm', {
  variants: {
    variant: {
      /** Framed row on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-lg border shadow-xs',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-lg border',
      /** A bottom rule only: for stacking rows edge to edge in a list or a panel. */
      flush: 'border-b',
    },
    /** Less padding. Content is identical. */
    dense: { true: '', false: '' },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type LocationCardCompactVariant = NonNullable<
  VariantProps<typeof locationCardCompactVariants>['variant']
>

export interface LocationCardCompactProps
  extends
    Omit<LocationCardProps, 'variant' | 'dense'>,
    VariantProps<typeof locationCardCompactVariants> {}

export function LocationCardCompact({
  location,
  now,
  showHours = true,
  // Accepted so the designs swap without changes; the row has no map.
  showMap: _showMap,
  layout: _layout,
  actions,
  onSelect,
  loading = false,
  locale,
  variant,
  dense,
  className,
  ...props
}: LocationCardCompactProps) {
  const look: LocationCardCompactVariant = variant ?? 'default'
  const isDense = dense ?? false
  const root = {
    'data-slot': 'location-card-compact',
    'data-variant': look,
    'data-dense': isDense || undefined,
    className: cn(locationCardCompactVariants({ variant: look, dense: isDense }), className),
  }
  const pad = isDense ? 'gap-x-3 gap-y-1.5 px-3 py-2' : 'gap-x-4 gap-y-2 px-4 py-3'

  if (loading) {
    return (
      <section aria-busy="true" aria-label="Loading location" {...root} {...props}>
        <div className={cn('flex items-center', pad)}>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-56 max-w-full" />
          </div>
          <Skeleton className="hidden h-7 w-40 @xl/location:block" />
        </div>
      </section>
    )
  }

  const hours = location.hours
  const reference = now ?? new Date()
  const todayRanges = hours
    ? (() => {
        const clock = localClock(reference, hours.timeZone)
        return hoursOn(hours, clock.date, clock.day).ranges
      })()
    : null
  const address = formatAddress(location.address, 'inline')

  return (
    <section aria-label={location.name} {...root} {...props}>
      <div className={cn('flex flex-wrap items-center @2xl/location:flex-nowrap', pad)}>
        <div className="flex min-w-0 flex-1 basis-full flex-col gap-0.5 @2xl/location:basis-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className={cn('leading-tight font-semibold', isDense ? 'text-sm' : 'text-base')}>
              {onSelect ? (
                <Button
                  variant="link"
                  className="text-foreground h-auto p-0 text-[length:inherit] font-semibold whitespace-normal"
                  onClick={() => onSelect(location)}
                >
                  {location.name}
                </Button>
              ) : (
                location.name
              )}
            </h3>
            {location.primary ? (
              <Badge variant="secondary">{locationCardLabel.primary}</Badge>
            ) : null}
          </div>
          <address
            title={address}
            className="text-muted-foreground flex min-w-0 items-center gap-1.5 not-italic"
          >
            <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">{address}</span>
          </address>
        </div>

        {showHours && hours && todayRanges ? (
          <div
            data-slot="location-card-compact-hours"
            className="flex min-w-0 flex-col gap-0.5 @2xl/location:w-60 @2xl/location:shrink-0"
          >
            <OpeningHoursStatus hours={hours} now={reference} dense locale={locale} />
            <p className="text-muted-foreground text-xs">
              {locationCardLabel.today}: {formatHoursRanges(todayRanges, locale)}
            </p>
          </div>
        ) : null}

        {location.phone || location.mapUrl || actions ? (
          <div className="ml-auto flex shrink-0 flex-wrap items-center gap-1.5">
            {location.phone ? (
              <Button asChild variant="outline" size="sm">
                <a
                  href={`tel:${location.phone.replace(/\s+/g, '')}`}
                  title={location.phone}
                  aria-label={`${locationCardCompactLabel.call} ${location.name}, ${location.phone}`}
                >
                  <Phone data-icon="inline-start" aria-hidden="true" />
                  {locationCardCompactLabel.call}
                </a>
              </Button>
            ) : null}
            {location.mapUrl ? (
              <Button asChild variant="outline" size="sm">
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${locationCardCompactLabel.directions} to ${location.name} ${locationCardLabel.newTab}`}
                >
                  <Navigation data-icon="inline-start" aria-hidden="true" />
                  {locationCardCompactLabel.directions}
                </a>
              </Button>
            ) : null}
            {actions}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export interface LocationListCompactProps
  extends
    Omit<ComponentProps<'ul'>, 'onSelect'>,
    Pick<
      LocationCardCompactProps,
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

/** Every location as a compact row, the main one first. */
export function LocationListCompact({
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
}: LocationListCompactProps) {
  if (locations.length === 0) {
    return (
      <p
        data-slot="location-list-compact"
        className={cn('text-muted-foreground text-sm', className)}
      >
        {emptyMessage}
      </p>
    )
  }
  return (
    <ul
      data-slot="location-list-compact"
      className={cn('flex flex-col', variant === 'flush' ? 'gap-0' : 'gap-2', className)}
      {...props}
    >
      {sortLocations(locations).map((location) => (
        <li key={location.id}>
          <LocationCardCompact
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
