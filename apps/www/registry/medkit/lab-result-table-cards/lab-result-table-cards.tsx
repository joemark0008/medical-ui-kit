import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { TriangleAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  formatDateTime,
  formatLabDelta,
  formatLabRange,
  formatLabValue,
  groupLabResults,
  labFlagLabel,
  labFlagStatus,
  labResultStatusLabel,
  type LabFlagStatus,
  type LabPanel,
  type LabRange,
  type LabResult,
  type LabResultStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Lab Result Table, cards design: the same results as `lab-result-table`, one card per test in
 * a responsive grid grouped by panel, for phones, patient portals and side panels. Same
 * `LabResult` record as the table; swap one for the other without changing your data. The
 * cards never compute a flag: they show the record's own flag and status.
 */

/** Heading of the panel that holds results without a `panel`. Edit after install. */
export const ungroupedPanelCardsLabel = 'Other results'

/**
 * Looks of each card. A variant changes the card surface only; content, semantics and
 * behaviour are the same in every one. The root carries `data-variant` and `data-dense`.
 * To add a look, add a key here.
 */
export const labResultTableCardsVariants = cva(
  'relative flex flex-col rounded-xl transition-colors',
  {
    variants: {
      variant: {
        /** Framed cards, the house default. */
        default: 'bg-card border shadow-xs',
        /** Flat tiles with a hairline: for busy dashboards and sheets. */
        plain: 'border-border/60 border',
      },
      /** Smaller cards: value and flag on one line, no reference bar, no note. */
      dense: {
        true: 'gap-1.5 p-3 text-sm',
        false: 'gap-2 p-4',
      },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type LabResultTableCardsVariant = NonNullable<
  VariantProps<typeof labResultTableCardsVariants>['variant']
>

export interface LabResultTableCardsProps
  extends
    Omit<ComponentProps<'div'>, 'onSelect' | 'results'>,
    VariantProps<typeof labResultTableCardsVariants> {
  results: LabResult[]
  /** `panel` (default): a section with a heading per panel. `none`: one grid without headings. */
  groupBy?: 'panel' | 'none'
  /** Show placeholder cards instead of data. */
  loading?: boolean
  /** Number of placeholder cards while loading. */
  loadingCards?: number
  /** Shown when there are no results and not loading. */
  emptyMessage?: ReactNode
  /** Accessible name of the grid(s). Defaults to "Lab results"; grouped grids add the panel. */
  label?: string
  /** Card marked as selected. */
  selectedId?: string
  /** Makes cards interactive: the test name becomes a button that covers the card. */
  onSelect?: (result: LabResult) => void
  /** Actions at the foot of each card; clicks inside do not select the card. */
  renderActions?: (result: LabResult) => ReactNode
  /** IANA zone for the collected time in panel headings; defaults to the viewer's. */
  timeZone?: string
}

const flagClass: Record<LabFlagStatus, string> = {
  normal: 'text-muted-foreground',
  abnormal: 'text-medkit-abnormal font-semibold',
  critical: 'text-medkit-critical font-semibold',
}

const markerClass: Record<LabFlagStatus | 'none', string> = {
  none: 'bg-muted-foreground',
  normal: 'bg-medkit-normal',
  abnormal: 'bg-medkit-abnormal',
  critical: 'bg-medkit-critical',
}

export interface RangeBarGeometry {
  /** Start of the normal band, percent of the track. */
  bandStart: number
  /** End of the normal band, percent of the track. */
  bandEnd: number
  /** Where the value sits, percent of the track, clamped to the ends. */
  position: number
}

/**
 * Where to draw the reference bar: the normal band padded by half its width on each side,
 * so the band sits at 25–75 % and the marker is clamped to the ends. `null` unless the
 * value is a number and the range has numeric `low` and `high` with `low < high`.
 */
export function rangeBarGeometry(
  value: number | string,
  range?: LabRange,
): RangeBarGeometry | null {
  if (typeof value !== 'number' || !range) return null
  const { low, high } = range
  if (low === undefined || high === undefined || !(low < high)) return null
  const pad = (high - low) / 2
  const min = low - pad
  const span = high + pad - min
  const pct = (n: number) => ((n - min) / span) * 100
  return {
    bandStart: pct(low),
    bandEnd: pct(high),
    position: Math.min(100, Math.max(0, pct(value))),
  }
}

function Dash({ label }: { label?: string }) {
  return (
    <span className="text-muted-foreground" aria-label={label}>
      —
    </span>
  )
}

interface LabResultCardProps {
  result: LabResult
  look: LabResultTableCardsVariant
  dense: boolean
  selected: boolean
  onSelect?: (result: LabResult) => void
  renderActions?: (result: LabResult) => ReactNode
}

function LabResultCard({
  result,
  look,
  dense,
  selected,
  onSelect,
  renderActions,
}: LabResultCardProps) {
  const criticalId = useId()
  const status: LabResultStatus = result.status ?? 'final'
  const cancelled = status === 'cancelled'
  const flag = cancelled ? undefined : result.flag
  const tone = flag ? labFlagStatus[flag] : undefined
  const critical = tone === 'critical'
  const numeric = typeof result.value === 'number'
  const delta = formatLabDelta(result.value, result.previous)
  const rangeText = formatLabRange(result.range)
  const bar = dense ? null : rangeBarGeometry(result.value, result.range)

  const flagWord =
    flag && tone ? (
      <span
        data-slot="lab-flag"
        className={cn('inline-flex shrink-0 items-center gap-1 text-sm', flagClass[tone])}
      >
        {critical ? <TriangleAlert aria-hidden="true" className="size-3.5 shrink-0" /> : null}
        {labFlagLabel[flag]}
        {critical ? (
          <span id={criticalId} className="sr-only">
            Critical result
          </span>
        ) : null}
      </span>
    ) : null

  return (
    <li
      data-slot="lab-result-card"
      data-flag={flag ?? 'none'}
      data-status={status}
      data-state={selected ? 'selected' : undefined}
      aria-current={selected ? 'true' : undefined}
      aria-describedby={critical ? criticalId : undefined}
      className={cn(
        labResultTableCardsVariants({ variant: look, dense }),
        'data-[state=selected]:bg-muted data-[state=selected]:ring-1 data-[state=selected]:ring-primary/40',
        onSelect && 'hover:bg-muted/50',
        critical && 'border-medkit-critical/40 bg-medkit-critical-soft',
        cancelled && 'text-muted-foreground',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {onSelect ? (
            <button
              type="button"
              data-slot="lab-result-card-select"
              onClick={() => onSelect(result)}
              // Stretched over the whole card; the ring draws around the card.
              className={cn(
                'focus-visible:after:ring-ring/50 min-w-0 text-left font-medium outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-[3px]',
                critical && 'font-semibold',
              )}
            >
              {result.test}
            </button>
          ) : (
            <span className={cn('min-w-0 font-medium', critical && 'font-semibold')}>
              {result.test}
            </span>
          )}
          {result.code ? (
            <span
              data-slot="lab-code"
              className="text-muted-foreground font-mono text-xs"
              title={result.code}
            >
              {result.code}
            </span>
          ) : null}
        </div>
        {status !== 'final' ? (
          <Badge
            variant="outline"
            data-slot="lab-status"
            className="h-5 shrink-0 px-1.5 text-[11px] font-medium"
          >
            {labResultStatusLabel[status]}
          </Badge>
        ) : null}
      </div>

      <div
        className={cn('flex flex-wrap items-baseline gap-x-3 gap-y-1', dense && 'justify-between')}
      >
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
          {result.value === '' ? (
            <Dash label="No value" />
          ) : (
            <span
              data-slot="lab-value"
              className={cn(
                'font-semibold',
                numeric ? (dense ? 'text-lg tabular-nums' : 'text-2xl tabular-nums') : 'text-base',
              )}
            >
              {formatLabValue(result.value)}
            </span>
          )}
          {numeric && result.unit ? (
            <span className="text-muted-foreground text-xs">{result.unit}</span>
          ) : null}
          {delta ? (
            <span
              data-slot="lab-delta"
              className="text-muted-foreground text-xs tabular-nums"
              title="Change from the previous result"
            >
              <span className="sr-only">Change </span>
              {delta}
            </span>
          ) : null}
        </div>
        {dense ? flagWord : null}
      </div>

      {!dense ? flagWord : null}

      {bar ? (
        // Decorative: the value, flag word and reference text next to it carry the meaning.
        <div
          data-slot="lab-range-bar"
          aria-hidden="true"
          className="bg-muted relative h-1.5 w-full rounded-full"
        >
          <div
            className="bg-medkit-normal/30 absolute inset-y-0 rounded-full"
            style={{ left: `${bar.bandStart}%`, width: `${bar.bandEnd - bar.bandStart}%` }}
          />
          <div
            data-slot="lab-range-marker"
            className={cn(
              'absolute top-1/2 h-3 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full',
              markerClass[tone ?? 'none'],
            )}
            style={{ left: `${bar.position}%` }}
          />
        </div>
      ) : null}

      {rangeText ? (
        <p data-slot="lab-range" className="text-muted-foreground text-xs tabular-nums">
          Reference {rangeText}
        </p>
      ) : null}

      {!dense && result.note ? (
        <p data-slot="lab-note" className="text-muted-foreground text-xs">
          {result.note}
        </p>
      ) : null}

      {renderActions ? (
        // Above the stretched select button, so actions never select the card.
        <div className="relative z-10 mt-auto flex justify-end gap-2">{renderActions(result)}</div>
      ) : null}
    </li>
  )
}

interface PanelSectionProps {
  panel: LabPanel
  label: string
  dense: boolean
  timeZone?: string
  children: ReactNode
}

function PanelSection({ panel, label, dense, timeZone, children }: PanelSectionProps) {
  const headingId = useId()
  const name = panel.name ?? ungroupedPanelCardsLabel
  const facts = [
    panel.collectedAt ? `Collected ${formatDateTime(panel.collectedAt, 'en-GB', timeZone)}` : null,
    panel.specimen,
    panel.lab,
  ].filter(Boolean)
  return (
    <section
      data-slot="lab-panel"
      data-panel={panel.name ?? undefined}
      aria-labelledby={headingId}
      className={cn('flex flex-col', dense ? 'gap-2' : 'gap-3')}
    >
      <h3 id={headingId} className="text-sm font-semibold">
        {name}
        {facts.map((fact) => (
          <span key={fact} className="text-muted-foreground text-xs font-normal">
            <span aria-hidden="true"> · </span>
            {fact}
          </span>
        ))}
      </h3>
      <ul aria-label={`${label}: ${name}`} className={gridClass(dense)}>
        {children}
      </ul>
    </section>
  )
}

/** One column on phones, two from `sm`, three from `lg`. */
function gridClass(dense: boolean) {
  return cn('grid sm:grid-cols-2 lg:grid-cols-3', dense ? 'gap-2' : 'gap-3')
}

export function LabResultTableCards({
  results,
  groupBy = 'panel',
  loading = false,
  loadingCards = 6,
  emptyMessage = 'No results',
  label = 'Lab results',
  selectedId,
  onSelect,
  renderActions,
  timeZone,
  variant,
  dense,
  className,
  ...props
}: LabResultTableCardsProps) {
  const look: LabResultTableCardsVariant = variant ?? 'default'
  const isDense = dense ?? false
  const panels: LabPanel[] =
    groupBy === 'panel' ? groupLabResults(results) : [{ name: null, results }]

  const cards = (list: LabResult[]) =>
    list.map((result, index) => (
      <LabResultCard
        key={result.id ?? `${result.test}-${index}`}
        result={result}
        look={look}
        dense={isDense}
        selected={selectedId !== undefined && result.id === selectedId}
        onSelect={onSelect}
        renderActions={renderActions}
      />
    ))

  return (
    <div
      data-slot="lab-result-table-cards"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn('flex flex-col', isDense ? 'gap-4' : 'gap-6', className)}
      {...props}
    >
      {loading ? (
        <ul aria-label={label} className={gridClass(isDense)}>
          {Array.from({ length: loadingCards }, (_, i) => (
            <li
              key={i}
              data-slot="lab-result-card"
              data-loading="true"
              className={labResultTableCardsVariants({ variant: look, dense: isDense })}
            >
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className={cn('w-1/3', isDense ? 'h-5' : 'h-7')} />
              {isDense ? null : <Skeleton className="h-1.5 w-full rounded-full" />}
              <Skeleton className="h-3 w-1/2" />
            </li>
          ))}
        </ul>
      ) : results.length === 0 ? (
        <ul aria-label={label} className={gridClass(isDense)}>
          <li className="text-muted-foreground col-span-full py-10 text-center">{emptyMessage}</li>
        </ul>
      ) : groupBy === 'panel' ? (
        panels.map((panel) => (
          <PanelSection
            key={panel.name ?? '\u0000'}
            panel={panel}
            label={label}
            dense={isDense}
            timeZone={timeZone}
          >
            {cards(panel.results)}
          </PanelSection>
        ))
      ) : (
        <ul aria-label={label} className={gridClass(isDense)}>
          {cards(results)}
        </ul>
      )}
    </div>
  )
}
