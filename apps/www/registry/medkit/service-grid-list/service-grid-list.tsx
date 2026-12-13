import { useId, useState, type KeyboardEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { serviceGridText, type ServiceGridProps } from '@/components/service-grid'
import { groupServices, type Service } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Service Grid, list design: the same `Service` records and props as `service-grid`, as a
 * ruled list instead of cards. Each row reads icon, name, summary, "Featured" in words and a
 * link arrow; rows group under department sub-headings when `grouped` is set. On a narrow
 * container the summary drops under the name and the featured label follows it.
 */

/**
 * Looks of the list. A variant changes surfaces, rules and spacing only; the rows, the
 * grouping, the filter and the behaviour are the same in every one. To add a look, add a key
 * here and in `listLook`.
 */
export const serviceGridListVariants = cva('@container/services flex w-full min-w-0 flex-col', {
  variants: {
    variant: {
      /** Rows inside a framed card, the house default. */
      default: '',
      /** A muted band with the list on the page background: for alternating sections. */
      muted: 'bg-muted/40 rounded-2xl',
      /** Rules only, no frame or surface: for a text-heavy page or a sidebar. */
      plain: '',
    },
    /** Tighter rows and smaller type; summaries are left out. */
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

export type ServiceGridListVariant = NonNullable<
  VariantProps<typeof serviceGridListVariants>['variant']
>

/** Surface of each list per look. */
const listLook: Record<ServiceGridListVariant, string> = {
  default: 'bg-card text-card-foreground divide-y rounded-xl border shadow-xs',
  muted: 'bg-background divide-y rounded-xl',
  plain: 'divide-y border-y',
}

/**
 * The same props as `ServiceGrid`, so a page swaps designs without reshaping data. `columns`
 * is accepted for that reason and ignored: the list is one column.
 */
export interface ServiceGridListProps
  extends Omit<ServiceGridProps, 'variant'>, VariantProps<typeof serviceGridListVariants> {}

export function ServiceGridList({
  services,
  title = serviceGridText.title,
  headingLevel = 2,
  intro,
  grouped = false,
  filterable = false,
  columns: _columns,
  onSelect,
  max,
  footer,
  variant,
  dense,
  className,
  ...props
}: ServiceGridListProps) {
  const look: ServiceGridListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const [department, setDepartment] = useState<string>(serviceGridText.all)
  const [expanded, setExpanded] = useState(false)
  const headingId = useId()
  const Heading = `h${headingLevel}` as const
  const SubHeading = `h${Math.min(headingLevel + 1, 6)}` as 'h3' | 'h4'

  const departments = groupServices(services).map((group) => group.department)
  const filtered =
    filterable && department !== serviceGridText.all
      ? services.filter((service) => groupServices([service])[0]?.department === department)
      : services
  const capped = max !== undefined && !expanded && filtered.length > max
  const shown = capped ? filtered.slice(0, max) : filtered

  const list = (items: Service[]) => (
    <ul className={listLook[look]}>
      {items.map((service) => (
        <li key={service.id} className="min-w-0">
          <ServiceRow service={service} dense={isDense} onSelect={onSelect} Heading={SubHeading} />
        </li>
      ))}
    </ul>
  )

  return (
    <section
      data-slot="service-grid-list"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={headingId}
      className={cn(serviceGridListVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-col gap-2">
        <Heading
          id={headingId}
          className={cn(
            'font-semibold tracking-tight',
            isDense ? 'text-xl' : 'text-2xl @xl/services:text-3xl',
          )}
        >
          {title}
        </Heading>
        {intro ? (
          <p className="text-muted-foreground max-w-prose text-sm @xl/services:text-base">
            {intro}
          </p>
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
            <div key={group.department} className="flex flex-col gap-2">
              <SubHeading className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                {group.department}
              </SubHeading>
              {list(group.services)}
            </div>
          ))}
        </div>
      ) : (
        list(shown)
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

interface ServiceRowProps {
  service: Service
  dense: boolean
  onSelect?: (service: Service) => void
  Heading: 'h3' | 'h4'
}

function ServiceRow({ service, dense, onSelect, Heading }: ServiceRowProps) {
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
      <span
        aria-hidden="true"
        className={cn(
          'bg-primary/10 text-primary flex shrink-0 items-center justify-center rounded-md',
          dense ? 'size-7 text-xs' : 'size-9 text-sm',
        )}
      >
        {Icon ? <Icon className="size-4" /> : service.name.charAt(0)}
      </span>
      <div className="flex min-w-[12ch] flex-1 flex-col gap-0.5 @lg/services:flex-row @lg/services:items-baseline @lg/services:gap-4">
        <Heading
          className={cn(
            'leading-snug font-medium @lg/services:w-48 @lg/services:shrink-0',
            dense ? 'text-sm' : 'text-base',
          )}
        >
          {service.name}
        </Heading>
        {service.summary && !dense ? (
          <p className="text-muted-foreground min-w-0 flex-1 text-sm">{service.summary}</p>
        ) : null}
      </div>
      {service.featured ? (
        <span
          data-slot="service-grid-list-featured"
          className="text-primary flex shrink-0 items-center gap-1 text-xs font-medium"
        >
          <Star aria-hidden="true" className="size-3.5" />
          {serviceGridText.featured}
        </span>
      ) : null}
      {interactive ? (
        <ArrowRight
          aria-hidden="true"
          className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  )

  const row = cn(
    'group flex items-center',
    dense ? 'gap-2.5 px-3 py-2' : 'gap-3 px-4 py-3',
    interactive &&
      'hover:bg-muted/50 focus-visible:ring-ring/50 cursor-pointer transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-inset',
  )

  if (service.href) {
    return (
      <a
        href={service.href}
        data-slot="service-grid-list-row"
        className={row}
        onClick={onSelect ? () => onSelect(service) : undefined}
      >
        {body}
      </a>
    )
  }
  if (asButton) {
    return (
      <div
        data-slot="service-grid-list-row"
        role="button"
        tabIndex={0}
        className={row}
        onClick={() => onSelect?.(service)}
        onKeyDown={keyDown}
      >
        {body}
      </div>
    )
  }
  return (
    <div data-slot="service-grid-list-row" className={row}>
      {body}
    </div>
  )
}
