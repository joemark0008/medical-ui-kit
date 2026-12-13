import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Search } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  groupInsurers,
  matchInsurers,
  ungroupedInsurerGroup,
  type Insurer,
  type InsurerGroup,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Copy. Edit here to match the site's voice or language.
 */
export const insuranceListCopy = {
  title: 'Insurance and payment',
  searchLabel: 'Search insurers',
  searchPlaceholder: 'Insurer, plan or scheme',
  paymentOptions: 'Payment options',
  allPlans: 'All plans',
  empty: 'No insurers listed',
  noMatch: 'No insurers match',
  /** "12 insurers", "1 insurer". */
  count: (n: number) => `${n} ${n === 1 ? 'insurer' : 'insurers'}`,
}

/**
 * Looks of the block. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. To add a look, add a key here.
 */
export const insuranceListVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** A muted band for a page section. */
      muted: 'bg-muted/40 rounded-xl',
      /** No frame, no surface: for embedding in the consumer's own section. */
      plain: '',
    },
    dense: {
      true: 'gap-3 p-4',
      false: 'gap-5 p-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type InsuranceListVariant = NonNullable<
  VariantProps<typeof insuranceListVariants>['variant']
>

export interface InsuranceListProps
  extends Omit<ComponentProps<'section'>, 'title'>, VariantProps<typeof insuranceListVariants> {
  insurers: Insurer[]
  /** Heading; defaults to `insuranceListCopy.title`. */
  title?: ReactNode
  /** Short line under the heading ("Coverage depends on your plan; please bring your card."). */
  note?: ReactNode
  /** Ways to pay listed after the insurers ("Cash", "Credit card", "GCash"). */
  paymentOptions?: string[]
  /** Adds a search box that filters the insurers live. */
  searchable?: boolean
  /** Group insurers under their `group` heading. Defaults to true. */
  grouped?: boolean
  /** Columns on wide viewports, 1 to 3. */
  columns?: 1 | 2 | 3
  /** Heading level for the block title; group titles are one level below. */
  headingLevel?: 2 | 3 | 4
}

const columnClass: Record<1 | 2 | 3, string> = {
  1: '',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
}

export function InsuranceList({
  insurers,
  title = insuranceListCopy.title,
  note,
  paymentOptions,
  searchable = false,
  grouped = true,
  columns = 2,
  headingLevel = 2,
  variant,
  dense,
  className,
  ...props
}: InsuranceListProps) {
  const look: InsuranceListVariant = variant ?? 'default'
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
      data-slot="insurance-list"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(insuranceListVariants({ variant: look, dense: isDense }), className)}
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
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-search`} className="sr-only">
            {insuranceListCopy.searchLabel}
          </label>
          <div className="relative">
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
        </div>
      ) : null}

      <p role="status" className="text-muted-foreground text-xs">
        {status}
      </p>

      {matched.length > 0 ? (
        <div className={cn('flex flex-col', isDense ? 'gap-3' : 'gap-5')}>
          {groups.map((group) => (
            <div key={group.group} className="flex flex-col gap-2">
              {showGroupHeadings ? (
                <GroupHeading className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  {group.group}
                </GroupHeading>
              ) : null}
              <ul className={cn('grid gap-2', columnClass[columns])}>
                {group.insurers.map((insurer) => (
                  <InsurerRow key={insurer.id} insurer={insurer} dense={isDense} />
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

function InsurerRow({ insurer, dense }: { insurer: Insurer; dense: boolean }) {
  const name = insurer.href ? (
    <a href={insurer.href} className="font-medium underline-offset-4 hover:underline">
      {insurer.name}
    </a>
  ) : (
    <span className="font-medium">{insurer.name}</span>
  )
  return (
    <li
      className={cn(
        'flex min-w-0 flex-col gap-1 rounded-lg border',
        dense ? 'px-2.5 py-1.5 text-sm' : 'p-3 text-sm',
      )}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {name}
        {insurer.plans && insurer.plans.length > 0 ? (
          <ul className="flex flex-wrap gap-1" aria-label={`${insurer.name} plans`}>
            {insurer.plans.map((plan) => (
              <li key={plan}>
                <Badge variant="outline">{plan}</Badge>
              </li>
            ))}
          </ul>
        ) : (
          <span className="text-muted-foreground text-xs">{insuranceListCopy.allPlans}</span>
        )}
      </div>
      {insurer.note && !dense ? (
        <p className="text-muted-foreground text-xs">{insurer.note}</p>
      ) : null}
    </li>
  )
}
