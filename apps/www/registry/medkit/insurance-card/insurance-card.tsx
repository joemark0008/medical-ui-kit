import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, CircleOff, Clock, Phone, TriangleAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  coveragePriorityLabel,
  coverageStatusLabel,
  formatDate,
  sortCoverage,
  type CoverageStatus,
  type InsuranceCoverage,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/** Words of the card. Edit here to change them everywhere. */
export const insuranceCardLabel = {
  title: 'Insurance',
  empty: 'No coverage on file',
  selfPay: 'Self-pay',
  memberId: 'Member',
  groupNumber: 'Group',
  policyHolder: 'Policy holder',
  effective: 'Effective',
  until: 'until',
  from: 'from',
  copay: 'Copay',
  payerPhone: 'Payer phone',
} as const

/**
 * Status cue: icon plus tone class, always next to the status word. Presentation only: the
 * application decides whether coverage is verified.
 */
export const coverageStatusCue: Record<
  CoverageStatus,
  { icon: typeof CheckCircle2; className: string }
> = {
  active: {
    icon: CheckCircle2,
    className: 'border-medkit-normal/40 bg-medkit-normal-soft text-medkit-normal',
  },
  pending: {
    icon: Clock,
    className: 'border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal',
  },
  inactive: { icon: CircleOff, className: 'text-muted-foreground' },
  expired: {
    icon: TriangleAlert,
    className: 'border-medkit-critical/40 bg-medkit-critical-soft text-medkit-critical',
  },
}

/**
 * Looks of the card. A variant changes the frame only: rows, words and behaviour are the same
 * in every one. Applied on the shadcn `Card`. To add a look, add a key here.
 */
export const insuranceCardVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** One line per plan: payer, member number, priority and status. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type InsuranceCardVariant = NonNullable<
  VariantProps<typeof insuranceCardVariants>['variant']
>

const rowPad = (dense: boolean) =>
  dense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'

/** "Effective 1 Jan 2026 until 31 Dec 2026", or the half that is known. */
export function coveragePeriodText(
  coverage: Pick<InsuranceCoverage, 'effectiveFrom' | 'effectiveTo'>,
): string {
  const from = coverage.effectiveFrom ? formatDate(coverage.effectiveFrom) : ''
  const to = coverage.effectiveTo ? formatDate(coverage.effectiveTo) : ''
  if (from && to) return `${insuranceCardLabel.effective} ${from} ${insuranceCardLabel.until} ${to}`
  if (from) return `${insuranceCardLabel.effective} ${insuranceCardLabel.from} ${from}`
  if (to) return `${insuranceCardLabel.effective} ${insuranceCardLabel.until} ${to}`
  return ''
}

export interface InsuranceCoverageItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  coverage: InsuranceCoverage
  dense?: boolean
  /** When given, the payer name is a button that reports the coverage. */
  onSelect?: (coverage: InsuranceCoverage) => void
}

/** One plan row. Renders an `li`, so place it in a `ul`. */
export function InsuranceCoverageItem({
  coverage,
  dense = false,
  onSelect,
  className,
  ...props
}: InsuranceCoverageItemProps) {
  const status = coverage.status ?? 'active'
  const priority = coverage.priority ?? 'primary'
  const cue = coverageStatusCue[status]
  const Icon = cue.icon

  const payer = onSelect ? (
    <button
      type="button"
      onClick={() => onSelect(coverage)}
      className="hover:bg-accent focus-visible:ring-ring/50 rounded text-left font-semibold outline-none focus-visible:ring-[3px]"
    >
      {coverage.payer}
    </button>
  ) : (
    <span className="font-semibold">{coverage.payer}</span>
  )

  const words = (
    <>
      <Badge variant="outline" data-slot="insurance-priority" className="h-5 px-1.5 text-[11px]">
        {coveragePriorityLabel[priority]}
      </Badge>
      <Badge
        variant="outline"
        data-slot="insurance-status"
        data-status={status}
        className={cn('h-5 gap-1 px-1.5 text-[11px] font-semibold', cue.className)}
      >
        <Icon aria-hidden="true" className="size-3" />
        {coverageStatusLabel[status]}
      </Badge>
    </>
  )

  const holder = [coverage.policyHolderName, coverage.policyHolderRelationship]
    .filter(Boolean)
    .join(' · ')
  const period = coveragePeriodText(coverage)

  return (
    <li
      data-slot="insurance-coverage"
      data-status={status}
      data-priority={priority}
      className={cn('flex items-start gap-3', rowPad(dense), className)}
      {...props}
    >
      {dense ? (
        <span className="flex min-w-0 flex-1 items-baseline gap-2">
          <span className="min-w-0 shrink-0 truncate">{payer}</span>
          <span className="text-muted-foreground min-w-0 truncate text-xs">
            {insuranceCardLabel.memberId} {coverage.memberId}
          </span>
          <span className="ml-auto flex shrink-0 items-center gap-1">{words}</span>
        </span>
      ) : (
        <span className="flex min-w-0 flex-1 items-start justify-between gap-3">
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">{payer}</span>
            {coverage.planName ? <span className="text-sm">{coverage.planName}</span> : null}
            <dl className="text-muted-foreground grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5 text-xs">
              <dt>{insuranceCardLabel.memberId}</dt>
              <dd className="text-foreground">{coverage.memberId}</dd>
              {coverage.groupNumber ? (
                <>
                  <dt>{insuranceCardLabel.groupNumber}</dt>
                  <dd className="text-foreground">{coverage.groupNumber}</dd>
                </>
              ) : null}
              {holder ? (
                <>
                  <dt>{insuranceCardLabel.policyHolder}</dt>
                  <dd className="text-foreground">{holder}</dd>
                </>
              ) : null}
              {coverage.copay ? (
                <>
                  <dt>{insuranceCardLabel.copay}</dt>
                  <dd className="text-foreground">{coverage.copay}</dd>
                </>
              ) : null}
            </dl>
            {period ? <span className="text-muted-foreground text-xs">{period}</span> : null}
            {coverage.payerPhone ? (
              <a
                href={`tel:${coverage.payerPhone.replace(/\s+/g, '')}`}
                className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-xs underline-offset-4 hover:underline"
              >
                <Phone aria-hidden="true" className="size-3" />
                <span className="sr-only">{insuranceCardLabel.payerPhone} </span>
                {coverage.payerPhone}
              </a>
            ) : null}
            {coverage.note ? (
              <span className="text-muted-foreground text-xs">{coverage.note}</span>
            ) : null}
          </span>
          <span className="flex shrink-0 flex-col items-end gap-1">{words}</span>
        </span>
      )}
    </li>
  )
}

export interface InsuranceCardProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof insuranceCardVariants> {
  coverage: InsuranceCoverage[]
  /** `priority` (default): primary, secondary, tertiary. `none`: the input order. */
  sort?: 'priority' | 'none'
  onSelect?: (coverage: InsuranceCoverage) => void
  /** Card title. Defaults to "Insurance". */
  title?: ReactNode
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

/** Header line: "2 plans · 1 pending verification". */
export function summarizeCoverage(coverage: InsuranceCoverage[]): string {
  if (coverage.length === 0) return ''
  const parts = [`${coverage.length} ${coverage.length === 1 ? 'plan' : 'plans'}`]
  const pending = coverage.filter((c) => c.status === 'pending').length
  const expired = coverage.filter((c) => c.status === 'expired').length
  if (pending) parts.push(`${pending} ${coverageStatusLabel.pending.toLowerCase()}`)
  if (expired) parts.push(`${expired} ${coverageStatusLabel.expired.toLowerCase()}`)
  return parts.join(' · ')
}

/**
 * The coverage on file: each plan with payer, member and group numbers, policy holder,
 * priority and status in words with an icon, dates and copay. No coverage reads "Self-pay".
 */
export function InsuranceCard({
  coverage,
  sort = 'priority',
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 2,
  variant,
  dense,
  className,
  ...props
}: InsuranceCardProps) {
  const titleId = useId()
  const look: InsuranceCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const sorted = sort === 'priority' ? sortCoverage(coverage) : coverage
  const showList = !loading && sorted.length > 0
  const summary = loading ? '' : summarizeCoverage(coverage)

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="insurance-card"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(
        insuranceCardVariants({ variant: look, dense: isDense }),
        !loading && 'pb-0',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? insuranceCardLabel.title}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {loading ? (
          <div className={cn('flex flex-col gap-3', rowPad(isDense))}>
            {Array.from({ length: loadingRows }, (_, i) => (
              <div key={i} data-slot="insurance-skeleton" className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-40" />
                {isDense ? null : <Skeleton className="h-3 w-28" />}
              </div>
            ))}
          </div>
        ) : null}
        {!loading && coverage.length === 0 ? (
          <div className="border-t pb-(--card-spacing)">
            <p
              data-slot="insurance-empty"
              className={cn('text-muted-foreground text-sm', rowPad(isDense))}
            >
              {insuranceCardLabel.empty} · {insuranceCardLabel.selfPay}
            </p>
          </div>
        ) : null}
        {showList ? (
          <ul aria-labelledby={titleId} className="divide-y border-t">
            {sorted.map((item, index) => (
              <InsuranceCoverageItem
                key={item.id ?? `${item.payer}-${index}`}
                coverage={item}
                dense={isDense}
                onSelect={onSelect}
              />
            ))}
          </ul>
        ) : null}
      </CardContent>
    </Card>
  )
}
