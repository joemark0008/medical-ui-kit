import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, ChevronUp, PauseCircle, TriangleAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
  formatDate,
  groupMedications,
  medicationStatusLabel,
  type Medication,
  type MedicationStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Looks of the list. A variant changes the frame only: groups, rows, words and behaviour are
 * the same in every one. Applied on the shadcn `Card`, whose surface and ring the `plain` and
 * `outline` keys override. To add a look, add a key here.
 */
export const medicationListVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet, a popover or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** One line per row, tighter spacing: for long lists and side panels. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type MedicationListVariant = NonNullable<
  VariantProps<typeof medicationListVariants>['variant']
>

/** "500 mg · PO · twice daily": the parts that are present, in that order. */
export function medicationSig(medication: Medication): string {
  return [medication.dose, medication.route, medication.frequency].filter(Boolean).join(' · ')
}

function contextLine(medication: Medication): string {
  const parts: string[] = []
  if (medication.indication) parts.push(`for ${medication.indication}`)
  if (medication.prescriber) parts.push(medication.prescriber)
  if (medication.startDate) parts.push(`Started ${formatDate(medication.startDate)}`)
  if (medication.stopDate) parts.push(`Stopped ${formatDate(medication.stopDate)}`)
  return parts.join(' · ')
}

const rowPad = (dense: boolean) =>
  dense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'

export interface MedicationItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  medication: Medication
  /** One line: name, sig and status word; no context line or note. */
  dense?: boolean
  /** When given, the row is a button that reports the medication. */
  onSelect?: (medication: Medication) => void
}

/** One medication row. Renders an `li`, so place it in a `ul`. */
export function MedicationItem({
  medication,
  dense = false,
  onSelect,
  className,
  ...props
}: MedicationItemProps) {
  const status: MedicationStatus = medication.status ?? 'active'
  const stopped = status === 'discontinued'
  const sig = medicationSig(medication)
  const context = dense ? '' : contextLine(medication)

  const flags = (
    <>
      {medication.highAlert ? (
        <Badge
          variant="outline"
          data-slot="medication-high-alert"
          className="border-medkit-critical/40 bg-medkit-critical-soft text-medkit-critical h-5 gap-1 px-1.5 text-[11px] font-semibold"
        >
          <TriangleAlert aria-hidden="true" />
          High alert
        </Badge>
      ) : null}
      {status === 'held' ? (
        <span
          data-slot="medication-status"
          className="text-medkit-abnormal flex items-center gap-1 text-xs font-semibold"
        >
          <PauseCircle aria-hidden="true" className="size-3.5" />
          {medicationStatusLabel.held}
        </span>
      ) : status !== 'active' ? (
        <span data-slot="medication-status" className="text-muted-foreground text-xs">
          {medicationStatusLabel[status]}
        </span>
      ) : null}
    </>
  )

  const body = dense ? (
    <span className="flex min-w-0 items-baseline gap-2">
      <span className={cn('shrink-0 truncate font-medium', stopped && 'text-muted-foreground')}>
        {medication.name}
      </span>
      {sig ? (
        <span className="text-muted-foreground min-w-0 truncate text-xs" title={sig}>
          {sig}
        </span>
      ) : null}
      <span className="ml-auto flex shrink-0 items-center gap-2">{flags}</span>
    </span>
  ) : (
    <span className="flex items-start justify-between gap-3">
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className={cn('font-semibold', stopped && 'text-muted-foreground')}>
          {medication.name}
        </span>
        {sig ? (
          <span className={cn('text-sm', stopped && 'text-muted-foreground')}>{sig}</span>
        ) : null}
        {context ? <span className="text-muted-foreground text-xs">{context}</span> : null}
        {medication.note ? (
          <span className="text-muted-foreground text-xs">{medication.note}</span>
        ) : null}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">{flags}</span>
    </span>
  )

  return (
    <li
      data-slot="medication-item"
      data-status={status}
      data-high-alert={medication.highAlert || undefined}
      className={cn(stopped && 'bg-transparent', className)}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(medication)}
          className={cn(
            'hover:bg-accent focus-visible:ring-ring/50 block w-full text-left outline-none focus-visible:ring-[3px]',
            rowPad(dense),
          )}
        >
          {body}
        </button>
      ) : (
        <div className={cn('block', rowPad(dense))}>{body}</div>
      )}
    </li>
  )
}

export interface MedicationListProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof medicationListVariants> {
  medications: Medication[]
  /** `status` (default): one group per status in `medicationStatusOrder`. `none`: input order. */
  groupBy?: 'status' | 'none'
  /** Show at most this many rows (across groups, in display order) behind a "Show N more" control. */
  max?: number
  onSelect?: (medication: Medication) => void
  /** Card title. Defaults to "Medications". */
  title?: ReactNode
  /** Rendered at the end of the header. */
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

function summarize(medications: Medication[]): string {
  const count = (status: MedicationStatus) =>
    medications.filter((m) => (m.status ?? 'active') === status).length
  const parts: string[] = []
  const active = count('active')
  const prn = count('prn')
  const held = count('held')
  if (active) parts.push(`${active} active`)
  if (prn) parts.push(`${prn} as needed`)
  if (held) parts.push(`${held} held`)
  if (!parts.length) {
    const stopped = count('discontinued')
    return stopped ? `${stopped} discontinued, none current` : ''
  }
  return parts.join(' · ')
}

export function MedicationList({
  medications,
  groupBy = 'status',
  max,
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 3,
  variant,
  dense,
  className,
  ...props
}: MedicationListProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: MedicationListVariant = variant ?? 'default'
  const isDense = dense ?? false

  const groups =
    groupBy === 'status'
      ? groupMedications(medications)
      : medications.length
        ? [{ status: null, medications }]
        : []
  const total = medications.length
  const limit = max !== undefined && !expanded ? max : total
  const hidden = Math.max(0, total - limit)

  // Cap the rows across groups in display order: the first groups fill first.
  let remaining = limit
  const visibleGroups = groups
    .map((group) => {
      const slice = group.medications.slice(0, Math.max(0, remaining))
      remaining -= slice.length
      return { ...group, medications: slice }
    })
    .filter((group) => group.medications.length > 0)

  const showList = !loading && total > 0
  const summary = loading ? '' : summarize(medications)

  const skeleton = loading ? (
    <div className={cn('flex flex-col gap-2', rowPad(isDense))}>
      {Array.from({ length: loadingRows }, (_, i) => (
        <div key={i} data-slot="medication-skeleton" className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-40" />
          {isDense ? null : <Skeleton className="h-3 w-24" />}
        </div>
      ))}
    </div>
  ) : null

  const empty =
    !loading && total === 0 ? (
      <p
        data-slot="medication-empty"
        className={cn('text-muted-foreground text-sm', rowPad(isDense))}
      >
        No medications recorded
      </p>
    ) : null

  const more =
    showList && max !== undefined && total > max ? (
      <div className="border-t px-(--card-spacing) py-1.5">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? 'Show less' : `Show ${hidden} more`}
          {expanded ? (
            <ChevronUp aria-hidden="true" data-icon="inline-end" />
          ) : (
            <ChevronDown aria-hidden="true" data-icon="inline-end" />
          )}
        </Button>
      </div>
    ) : null

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="medication-list"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(
        medicationListVariants({ variant: look, dense: isDense }),
        (showList || empty) && 'pb-0',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? 'Medications'}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {skeleton}
        {empty ? <div className="border-t pb-(--card-spacing)">{empty}</div> : null}
        {showList
          ? visibleGroups.map((group) => (
              <MedicationGroupSection
                key={group.status ?? 'all'}
                status={group.status}
                medications={group.medications}
                dense={isDense}
                onSelect={onSelect}
                labelledBy={titleId}
              />
            ))
          : null}
        {more}
      </CardContent>
    </Card>
  )
}

function MedicationGroupSection({
  status,
  medications,
  dense,
  onSelect,
  labelledBy,
}: {
  status: MedicationStatus | null
  medications: Medication[]
  dense: boolean
  onSelect?: (medication: Medication) => void
  labelledBy: string
}) {
  const headingId = useId()
  return (
    <section data-slot="medication-group" data-status={status ?? 'all'} className="border-t">
      {status ? (
        <h4
          id={headingId}
          className="text-muted-foreground px-(--card-spacing) pt-2 pb-1 text-[11px] font-semibold tracking-[0.08em] uppercase"
        >
          {medicationStatusLabel[status]}
        </h4>
      ) : null}
      <ul aria-labelledby={status ? headingId : labelledBy} className="divide-y">
        {medications.map((medication, index) => (
          <MedicationItem
            key={medication.id ?? `${medication.name}-${index}`}
            medication={medication}
            dense={dense}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  )
}
