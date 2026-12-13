import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Phone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  coverageStatusCue,
  insuranceCardLabel,
  summarizeCoverage,
} from '@/components/insurance-card'
import {
  coveragePriorityLabel,
  coverageStatusLabel,
  formatDate,
  sortCoverage,
  type InsuranceCoverage,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Insurance Card, member-card design: the same `InsuranceCoverage` records and props as
 * `insurance-card`, each plan drawn like the physical card in the patient's wallet. Payer and
 * plan on a header band, the member's name, member and group numbers in mono, policy holder
 * and relationship, the effective period, then copay, the payer phone as a call link and the
 * status in words. Primary first; two cards per row on wide containers.
 */

/** Words of the member card on top of the base's vocabulary (`insuranceCardLabel`). */
export const insuranceCardMemberLabel = {
  ...insuranceCardLabel,
  memberName: 'Member name',
  memberId: 'Member ID',
  call: 'Call',
} as const

/**
 * Looks of the member cards. A variant changes the surfaces only (the header band and the
 * card fill): fields, words and behaviour are the same in every one.
 */
export const insuranceCardMemberVariants = cva('@container/insurance flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Band in the theme's primary colour, like a printed card. The house default. */
      default:
        '[&_[data-slot=member-card-band]]:bg-primary [&_[data-slot=member-card-band]]:text-primary-foreground',
      /** Quiet band on the muted surface. */
      muted:
        '[&_[data-slot=member-card-band]]:bg-muted [&_[data-slot=member-card-band]]:text-foreground',
      /** No fill: a rule under the band and the payer in the primary colour. */
      outline:
        '[&_[data-slot=card]]:bg-transparent [&_[data-slot=member-card-band]]:border-b [&_[data-slot=member-card-band]]:text-primary',
    },
    /** Smaller cards and type. */
    dense: {
      true: 'gap-2 text-xs',
      false: 'gap-3',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type InsuranceCardMemberVariant = NonNullable<
  VariantProps<typeof insuranceCardMemberVariants>['variant']
>

/** "1 Jun 2025 – 31 May 2026", "from 1 Jun 2025", "until 31 May 2026" or "". */
export function memberCardPeriod(
  coverage: Pick<InsuranceCoverage, 'effectiveFrom' | 'effectiveTo'>,
): string {
  const from = coverage.effectiveFrom ? formatDate(coverage.effectiveFrom) : ''
  const to = coverage.effectiveTo ? formatDate(coverage.effectiveTo) : ''
  if (from && to) return `${from} – ${to}`
  if (from) return `${insuranceCardLabel.from} ${from}`
  if (to) return `${insuranceCardLabel.until} ${to}`
  return ''
}

export interface InsuranceCardMemberProps
  extends
    Omit<ComponentProps<'section'>, 'title' | 'onSelect'>,
    VariantProps<typeof insuranceCardMemberVariants> {
  coverage: InsuranceCoverage[]
  /** `priority` (default): primary, secondary, tertiary. `none`: the input order. */
  sort?: 'priority' | 'none'
  /** When given, the payer name on each card is a button that reports the coverage. */
  onSelect?: (coverage: InsuranceCoverage) => void
  /** Heading. Defaults to "Insurance". */
  title?: ReactNode
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
  /**
   * The covered person's name, printed on every card. Without it the policy holder's name is
   * used when the relationship is "Self" or not given.
   */
  memberName?: string
}

export interface InsuranceMemberCardProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  coverage: InsuranceCoverage
  memberName?: string
  dense?: boolean
  onSelect?: (coverage: InsuranceCoverage) => void
}

/** One plan drawn as a member card. Renders an `li`, so place it in a `ul`. */
export function InsuranceMemberCard({
  coverage,
  memberName,
  dense = false,
  onSelect,
  className,
  ...props
}: InsuranceMemberCardProps) {
  const titleId = useId()
  const status = coverage.status ?? 'active'
  const priority = coverage.priority ?? 'primary'
  const cue = coverageStatusCue[status]
  const Icon = cue.icon
  const relationship = coverage.policyHolderRelationship
  const name =
    memberName ??
    (!relationship || relationship.toLowerCase() === 'self' ? coverage.policyHolderName : undefined)
  const holder = [coverage.policyHolderName, relationship].filter(Boolean).join(' · ')
  const period = memberCardPeriod(coverage)

  return (
    <li
      data-slot="member-card"
      data-status={status}
      data-priority={priority}
      aria-labelledby={titleId}
      className={cn('flex min-w-0', className)}
      {...props}
    >
      <Card size={dense ? 'sm' : 'default'} className="w-full gap-0 py-0">
        <CardHeader data-slot="member-card-band" className="py-(--card-spacing)">
          <CardTitle>
            <h3 id={titleId} className="leading-tight font-semibold">
              {onSelect ? (
                <Button
                  type="button"
                  variant="link"
                  onClick={() => onSelect(coverage)}
                  className="h-auto p-0 text-current text-[length:inherit] font-semibold whitespace-normal"
                >
                  {coverage.payer}
                </Button>
              ) : (
                coverage.payer
              )}
            </h3>
          </CardTitle>
          {coverage.planName ? (
            <CardDescription className="text-current opacity-85">
              {coverage.planName}
            </CardDescription>
          ) : null}
          <CardAction
            data-slot="member-card-priority"
            className="text-[11px] font-semibold tracking-[0.08em] uppercase"
          >
            {coveragePriorityLabel[priority]}
          </CardAction>
        </CardHeader>
        <CardContent className={cn('flex flex-col', dense ? 'gap-2 py-2.5' : 'gap-3 py-4')}>
          {name ? (
            <div className="flex flex-col">
              <span className="text-muted-foreground text-[11px] tracking-[0.08em] uppercase">
                {insuranceCardMemberLabel.memberName}
              </span>
              <span
                data-slot="member-card-name"
                className={cn('font-semibold tracking-wide', dense ? 'text-sm' : 'text-lg')}
              >
                {name}
              </span>
            </div>
          ) : null}
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            <div className="flex min-w-0 flex-col">
              <dt className="text-muted-foreground">{insuranceCardMemberLabel.memberId}</dt>
              <dd className="font-mono text-sm break-all">{coverage.memberId}</dd>
            </div>
            {coverage.groupNumber ? (
              <div className="flex min-w-0 flex-col">
                <dt className="text-muted-foreground">{insuranceCardLabel.groupNumber}</dt>
                <dd className="font-mono text-sm break-all">{coverage.groupNumber}</dd>
              </div>
            ) : null}
            {holder ? (
              <div className="flex min-w-0 flex-col">
                <dt className="text-muted-foreground">{insuranceCardLabel.policyHolder}</dt>
                <dd>{holder}</dd>
              </div>
            ) : null}
            {period ? (
              <div className="flex min-w-0 flex-col">
                <dt className="text-muted-foreground">{insuranceCardLabel.effective}</dt>
                <dd>{period}</dd>
              </div>
            ) : null}
          </dl>
          {coverage.note ? <p className="text-muted-foreground text-xs">{coverage.note}</p> : null}
        </CardContent>
        <CardFooter
          className={cn(
            'mt-auto flex-wrap justify-between gap-x-3 gap-y-1.5 text-xs',
            dense && 'py-2',
          )}
        >
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {coverage.copay ? (
              <span data-slot="member-card-copay">
                <span className="text-muted-foreground">{insuranceCardLabel.copay} </span>
                <span className="font-medium">{coverage.copay}</span>
              </span>
            ) : null}
            {coverage.payerPhone ? (
              <a
                href={`tel:${coverage.payerPhone.replace(/\s+/g, '')}`}
                className="text-primary inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                <Phone aria-hidden="true" className="size-3" />
                <span className="sr-only">{insuranceCardLabel.payerPhone} </span>
                {coverage.payerPhone}
              </a>
            ) : null}
          </span>
          <Badge
            variant="outline"
            data-slot="insurance-status"
            data-status={status}
            className={cn('h-5 gap-1 px-1.5 text-[11px] font-semibold', cue.className)}
          >
            <Icon aria-hidden="true" className="size-3" />
            {coverageStatusLabel[status]}
          </Badge>
        </CardFooter>
      </Card>
    </li>
  )
}

export function InsuranceCardMember({
  coverage,
  sort = 'priority',
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 2,
  memberName,
  variant,
  dense,
  className,
  ...props
}: InsuranceCardMemberProps) {
  const titleId = useId()
  const look: InsuranceCardMemberVariant = variant ?? 'default'
  const isDense = dense ?? false
  const sorted = sort === 'priority' ? sortCoverage(coverage) : coverage
  const summary = loading ? '' : summarizeCoverage(coverage)
  const grid = cn('grid grid-cols-1 @xl/insurance:grid-cols-2', isDense ? 'gap-2' : 'gap-3')

  return (
    <section
      aria-labelledby={titleId}
      aria-busy={loading || undefined}
      data-slot="insurance-card-member"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(insuranceCardMemberVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2
            id={titleId}
            className={cn('leading-snug font-semibold', isDense ? 'text-sm' : 'text-base')}
          >
            {title ?? insuranceCardLabel.title}
          </h2>
          {summary ? <p className="text-muted-foreground text-sm">{summary}</p> : null}
        </div>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </header>

      {loading ? (
        <div className={grid}>
          {Array.from({ length: loadingRows }, (_, i) => (
            <Skeleton
              key={i}
              data-slot="insurance-skeleton"
              className={cn('rounded-xl', isDense ? 'h-32' : 'h-48')}
            />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <p
          data-slot="insurance-empty"
          className="text-muted-foreground rounded-xl border border-dashed p-4 text-center text-sm"
        >
          {insuranceCardLabel.empty} · {insuranceCardLabel.selfPay}
        </p>
      ) : (
        <ul aria-labelledby={titleId} className={grid}>
          {sorted.map((item, index) => (
            <InsuranceMemberCard
              key={item.id ?? `${item.payer}-${index}`}
              coverage={item}
              memberName={memberName}
              dense={isDense}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
