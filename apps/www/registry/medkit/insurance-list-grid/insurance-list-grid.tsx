import { useId, useState } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Search } from 'lucide-react'
import { insuranceListCopy, type InsuranceListProps } from '@/components/insurance-list'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  groupInsurers,
  initials,
  matchInsurers,
  ungroupedInsurerGroup,
  type Insurer,
  type InsurerGroup,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Insurance List, grid design: the same `Insurer[]` and props as `insurance-list`, as a wall of
 * tiles grouped by scheme, the way clinic sites show "accredited HMOs". Each tile has the logo
 * (or the insurer's initials), the name, the scheme and a plans summary; the search, the
 * results line and the payment options work exactly as in the list design, with its copy.
 * Logos are optional: pass `logos` keyed by insurer id.
 */

/** Words this design adds to `insuranceListCopy`. Edit here to match the site's voice. */
export const insuranceListGridCopy = {
  scheme: 'Scheme',
  /** "3 plans: Gold, Silver, Corporate", "1 plan: Premier". */
  plans: (plans: string[]) =>
    `${plans.length} ${plans.length === 1 ? 'plan' : 'plans'}: ${plans.join(', ')}`,
}

/**
 * Looks of the block. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. The root carries `data-variant` and `data-dense`.
 * To add a look, add a key here.
 */
export const insuranceListGridVariants = cva('@container/insurers flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, tiles bordered, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** A muted band for a page section, tiles on the card surface. */
      muted: 'bg-muted/40 rounded-xl',
      /** No frame, no surface: for embedding in the consumer's own section. */
      plain: '',
    },
    /** Smaller tiles, no notes, tighter spacing. */
    dense: {
      true: 'gap-3 p-4',
      false: 'gap-5 p-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type InsuranceListGridVariant = NonNullable<
  VariantProps<typeof insuranceListGridVariants>['variant']
>

export interface InsuranceListGridProps
  extends
    Omit<InsuranceListProps, 'variant' | 'dense'>,
    VariantProps<typeof insuranceListGridVariants> {
  /** Logo image URLs keyed by insurer id; insurers without one show their initials. */
  logos?: Partial<Record<string, string>>
}

/** Tiles per row on wide containers: `columns` 1, 2, 3 give up to 2, 3, 4 tiles. */
const tileColumns: Record<1 | 2 | 3, string> = {
  1: '@lg/insurers:grid-cols-2',
  2: '@lg/insurers:grid-cols-3',
  3: '@lg/insurers:grid-cols-3 @3xl/insurers:grid-cols-4',
}

export function InsuranceListGrid({
  insurers,
  title = insuranceListCopy.title,
  note,
  paymentOptions,
  searchable = false,
  grouped = true,
  columns = 2,
  headingLevel = 2,
  logos,
  variant,
  dense,
  className,
  ...props
}: InsuranceListGridProps) {
  const look: InsuranceListGridVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [query, setQuery] = useState('')

  const Heading = `h${headingLevel}` as const
  const GroupHeading = `h${Math.min(headingLevel + 1, 6)}` as 'h3' | 'h4' | 'h5'

  const matched = searchable ? matchInsurers(insurers, query) : insurers
  const groups: InsurerGroup[] = grouped
    ? groupInsurers(matched)
    : [{ group: ungroupedInsurerGroup, insurers: matched }]
  const showGroupHeadings = grouped && groups.some((g) => g.group !== ungroupedInsurerGroup)

  const status =
    insurers.length === 0
      ? insuranceListCopy.empty
      : matched.length === 0
        ? insuranceListCopy.noMatch
        : insuranceListCopy.count(matched.length)

  return (
    <section
      data-slot="insurance-list-grid"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(insuranceListGridVariants({ variant: look, dense: isDense }), className)}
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

      {searchable ? (
        <div className="relative">
          <label htmlFor={`${id}-search`} className="sr-only">
            {insuranceListCopy.searchLabel}
          </label>
          <Search
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2"
          />
          <Input
            id={`${id}-search`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={insuranceListCopy.searchPlaceholder}
            className="pl-8"
          />
        </div>
      ) : null}

      <p role="status" className="text-muted-foreground text-xs">
        {status}
      </p>

      {matched.length > 0 ? (
        <div className={cn('flex flex-col', isDense ? 'gap-4' : 'gap-6')}>
          {groups.map((group) => (
            <div key={group.group} className="flex flex-col gap-2">
              {showGroupHeadings ? (
                <GroupHeading className="text-muted-foreground flex items-center gap-2 text-xs font-medium tracking-wide uppercase">
                  {group.group}
                  <span aria-hidden="true" className="bg-border h-px flex-1" />
                </GroupHeading>
              ) : null}
              <ul
                aria-label={showGroupHeadings ? group.group : undefined}
                className={cn('grid grid-cols-2 gap-2', tileColumns[columns])}
              >
                {group.insurers.map((insurer) => (
                  <InsurerTile
                    key={insurer.id}
                    insurer={insurer}
                    logo={logos?.[insurer.id]}
                    dense={isDense}
                    raised={look === 'muted'}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}

      {paymentOptions && paymentOptions.length > 0 ? (
        <div className="flex flex-col gap-2">
          <GroupHeading className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {insuranceListCopy.paymentOptions}
          </GroupHeading>
          <ul className="flex flex-wrap gap-1.5">
            {paymentOptions.map((option) => (
              <li key={option}>
                <Badge variant="secondary">{option}</Badge>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  )
}

function InsurerTile({
  insurer,
  logo,
  dense,
  raised,
}: {
  insurer: Insurer
  logo?: string
  dense: boolean
  raised: boolean
}) {
  const plans = insurer.plans && insurer.plans.length > 0 ? insurer.plans : null
  return (
    <li
      data-slot="insurance-list-grid-tile"
      className={cn(
        'flex min-w-0 flex-col items-start rounded-lg border text-sm',
        dense ? 'gap-1.5 p-2.5' : 'gap-2 p-3',
        raised && 'bg-card',
      )}
    >
      <Avatar
        className={cn(
          'rounded-md after:rounded-md',
          dense ? 'size-8' : 'size-10',
          logo && 'bg-background',
        )}
      >
        {logo ? <AvatarImage src={logo} alt="" className="rounded-md object-contain" /> : null}
        <AvatarFallback className="rounded-md text-xs font-semibold">
          {initials(insurer.name)}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-col gap-0.5">
        {insurer.href ? (
          <a
            href={insurer.href}
            className="leading-tight font-medium underline-offset-4 [overflow-wrap:break-word] hover:underline"
          >
            {insurer.name}
          </a>
        ) : (
          <span className="leading-tight font-medium [overflow-wrap:break-word]">
            {insurer.name}
          </span>
        )}
        {insurer.group ? (
          <span className="text-muted-foreground text-xs">
            <span className="sr-only">{insuranceListGridCopy.scheme}: </span>
            <span>{insurer.group}</span>
          </span>
        ) : null}
      </div>
      <p className="text-muted-foreground text-xs">
        {plans ? insuranceListGridCopy.plans(plans) : insuranceListCopy.allPlans}
      </p>
      {insurer.note && !dense ? (
        <p className="text-muted-foreground text-xs">{insurer.note}</p>
      ) : null}
    </li>
  )
}
