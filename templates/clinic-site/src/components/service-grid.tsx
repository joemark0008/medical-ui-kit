import { useId, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { groupServices, type Service } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Words. Edit here to change them everywhere in the block.
 */
export const serviceGridText = {
  title: 'Our services',
  empty: 'No services listed',
  featured: 'Featured',
  department: 'Department',
  all: 'All',
  showAll: (n: number) => `Show all ${n} services`,
  noMatch: 'No services in this department',
}

/**
 * Looks of the block. A variant changes surfaces, rules and spacing only; the cards, the
 * grouping, the filter and the behaviour are the same in every one. To add a look, add a key
 * here and in `cardLook`.
 */
export const serviceGridVariants = cva('flex w-full flex-col', {
  variants: {
    variant: {
      /** Cards on the card surface over the page background, the house default. */
      default: '',
      /** A muted band with plain cards: for alternating sections of a landing page. */
      muted: 'bg-muted/40 rounded-2xl',
      /** No surfaces at all: cards are text and an icon. */
      plain: '',
    },
    /** Tighter spacing and smaller type: for a sidebar or a short list. */
    dense: {
      true: 'gap-4',
      false: 'gap-6',
    },
  },
  compoundVariants: [
    { variant: 'muted', dense: true, className: 'p-4' },
    { variant: 'muted', dense: false, className: 'p-6 sm:p-8' },
  ],
  defaultVariants: { variant: 'default', dense: false },
})

export type ServiceGridVariant = NonNullable<VariantProps<typeof serviceGridVariants>['variant']>

/** Card surface per look. */
const cardLook: Record<ServiceGridVariant, string> = {
  default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
  muted: 'bg-background rounded-xl',
  plain: 'rounded-xl',
}

export type ServiceGridColumns = 2 | 3 | 4

const columnClass: Record<ServiceGridColumns, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}

export interface ServiceGridProps
  extends
    Omit<ComponentProps<'section'>, 'onSelect' | 'title'>,
    VariantProps<typeof serviceGridVariants> {
  services: Service[]
  /** Heading of the block; `headingLevel` sets its element. */
  title?: ReactNode
  headingLevel?: 2 | 3
  /** One or two sentences under the heading. */
  intro?: ReactNode
  /** Group the cards by department with a sub-heading per group. */
  grouped?: boolean
  /** Offer a department filter above the cards. */
  filterable?: boolean
  columns?: ServiceGridColumns
  /** Makes cards without an `href` buttons (click, Enter, Space). Cards with an `href` stay links. */
  onSelect?: (service: Service) => void
  /** Show at most this many cards until "Show all" is pressed. */
  max?: number
  /** Rendered after the cards (a link to the full list, for instance). */
  footer?: ReactNode
}

export function ServiceGrid({
  services,
  title = serviceGridText.title,
  headingLevel = 2,
  intro,
  grouped = false,
  filterable = false,
  columns = 3,
  onSelect,
  max,
  footer,
  variant,
  dense,
  className,
  ...props
}: ServiceGridProps) {
  const look: ServiceGridVariant = variant ?? 'default'
  const isDense = dense ?? false
  const [department, setDepartment] = useState<string>(serviceGridText.all)
  const [expanded, setExpanded] = useState(false)
  const headingId = useId()
  const Heading = `h${headingLevel}` as const
  const SubHeading = `h${Math.min(headingLevel + 1, 6)}` as 'h3' | 'h4'

  const groups = groupServices(services)
  const departments = groups.map((group) => group.department)
  const filtered =
    filterable && department !== serviceGridText.all
      ? services.filter((service) => groupServices([service])[0]?.department === department)
      : services
  const capped = max !== undefined && !expanded && filtered.length > max
  const shown = capped ? filtered.slice(0, max) : filtered

  const card = (service: Service) => (
    <li key={service.id} className="min-w-0">
      <ServiceCard
        service={service}
        look={look}
        dense={isDense}
        onSelect={onSelect}
        Heading={SubHeading}
      />
    </li>
  )

  return (
    <section
      data-slot="service-grid"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={headingId}
      className={cn(serviceGridVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-col gap-2">
        <Heading
          id={headingId}
          className={cn(
            'font-semibold tracking-tight',
            isDense ? 'text-xl' : 'text-2xl sm:text-3xl',
          )}
        >
          {title}
        </Heading>
        {intro ? (
          <p className="text-muted-foreground max-w-prose text-sm sm:text-base">{intro}</p>
        ) : null}
      </div>

      {filterable && departments.length > 1 ? (
        <div className="flex flex-wrap items-center gap-2">
          <span id={`${headingId}-department`} className="text-muted-foreground text-sm">
            {serviceGridText.department}
          </span>
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-labelledby={`${headingId}-department`}
            value={department}
            onValueChange={(value) => {
              if (value) setDepartment(value)
            }}
            className="flex-wrap"
          >
            <ToggleGroupItem value={serviceGridText.all}>{serviceGridText.all}</ToggleGroupItem>
            {departments.map((name) => (
              <ToggleGroupItem key={name} value={name}>
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      ) : null}

      {services.length === 0 ? (
        <p className="text-muted-foreground text-sm">{serviceGridText.empty}</p>
      ) : shown.length === 0 ? (
        <p className="text-muted-foreground text-sm">{serviceGridText.noMatch}</p>
      ) : grouped ? (
        <div className={cn('flex flex-col', isDense ? 'gap-4' : 'gap-6')}>
          {groupServices(shown).map((group) => (
            <div key={group.department} className="flex flex-col gap-3">
              <SubHeading className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                {group.department}
              </SubHeading>
              <ul className={cn('grid gap-3', columnClass[columns])}>{group.services.map(card)}</ul>
            </div>
          ))}
        </div>
      ) : (
        <ul className={cn('grid', isDense ? 'gap-2' : 'gap-3 sm:gap-4', columnClass[columns])}>
          {shown.map(card)}
        </ul>
      )}

      {capped ? (
        <div>
          <Button type="button" variant="outline" size="sm" onClick={() => setExpanded(true)}>
            {serviceGridText.showAll(filtered.length)}
          </Button>
        </div>
      ) : null}

      {footer ? <div className="text-sm">{footer}</div> : null}
    </section>
  )
}

interface ServiceCardProps {
  service: Service
  look: ServiceGridVariant
  dense: boolean
  onSelect?: (service: Service) => void
  Heading: 'h3' | 'h4'
}

function ServiceCard({ service, look, dense, onSelect, Heading }: ServiceCardProps) {
  const Icon = service.icon
  const asButton = !service.href && Boolean(onSelect)
  const interactive = Boolean(service.href) || asButton

  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(service)
    }
  }

  const body = (
    <>
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'bg-primary/10 text-primary flex shrink-0 items-center justify-center rounded-lg',
            dense ? 'size-8 text-sm' : 'size-10',
          )}
        >
          {Icon ? <Icon className={dense ? 'size-4' : 'size-5'} /> : service.name.charAt(0)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <Heading className={cn('leading-tight font-semibold', dense ? 'text-sm' : 'text-base')}>
              {service.name}
            </Heading>
            {service.featured ? (
              <Badge variant="secondary">{serviceGridText.featured}</Badge>
            ) : null}
          </div>
          {service.summary && !dense ? (
            <p className="text-muted-foreground text-sm">{service.summary}</p>
          ) : null}
        </div>
        {interactive ? (
          <ArrowRight
            aria-hidden="true"
            className="text-muted-foreground size-4 shrink-0 self-center transition-transform group-hover:translate-x-0.5"
          />
        ) : null}
      </div>
    </>
  )

  const surface = cn(
    'group flex h-full flex-col',
    cardLook[look],
    dense ? 'p-3' : 'p-4',
    interactive &&
      'hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px]',
  )

  if (service.href) {
    return (
      <a
        href={service.href}
        data-slot="service-card"
        className={surface}
        onClick={onSelect ? () => onSelect(service) : undefined}
      >
        {body}
      </a>
    )
  }
  if (asButton) {
    return (
      <div
        data-slot="service-card"
        role="button"
        tabIndex={0}
        className={surface}
        onClick={() => onSelect?.(service)}
        onKeyDown={keyDown}
      >
        {body}
      </div>
    )
  }
  return (
    <div data-slot="service-card" className={surface}>
      {body}
    </div>
  )
}
