import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Ban, Bed as BedIcon, CalendarClock, Sparkles, UserRound } from 'lucide-react'
import { TriageBadge } from '@/components/triage-badge'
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
  bedStatusLabel,
  bedStatusOf,
  formatAge,
  formatLengthOfStay,
  groupBeds,
  summarizeBeds,
  type Bed,
  type BedStatus,
  type PatientSex,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Status words live in `@/lib/medkit`; the icons, tones and the sex letters are
 * here so a ward can change them after `shadcn add`.
 */
export const bedStatusIcon: Record<BedStatus, typeof BedIcon> = {
  occupied: UserRound,
  empty: BedIcon,
  cleaning: Sparkles,
  blocked: Ban,
  reserved: CalendarClock,
}

export type BedTone = 'neutral' | 'free' | 'muted'

/** Tone per status, always next to the word. `free` = can take a patient now. */
export const bedStatusTone: Record<BedStatus, BedTone> = {
  occupied: 'neutral',
  empty: 'free',
  cleaning: 'muted',
  blocked: 'muted',
  reserved: 'neutral',
}

/** One letter after the name ("F 34 y"); edit for your ward's convention. */
export const bedSexLetter: Record<PatientSex, string> = {
  female: 'F',
  male: 'M',
  other: 'X',
  unknown: '',
}

/** Text classes per tone (shared with the table design). */
export const bedToneClass: Record<BedTone, string> = {
  neutral: 'text-muted-foreground',
  free: 'text-medkit-normal',
  muted: 'text-muted-foreground',
}

/**
 * Looks of the board. A variant changes the frame only: groups, tiles, words and behaviour are
 * the same in every one. Applied on the shadcn `Card`. To add a look, add a key here.
 */
export const bedBoardVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a page that is the board. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** Smaller tiles with a one-line patient: for wall boards with many beds. */
    dense: {
      true: '[--card-spacing:--spacing(3)] [--bed-min:8.5rem]',
      false: '[--bed-min:11rem]',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type BedBoardVariant = NonNullable<VariantProps<typeof bedBoardVariants>['variant']>

export interface BedTileProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  bed: Bed
  /** Reference time for the length of stay; defaults to now. Fix it in tests. */
  now?: Date
  dense?: boolean
  /** When given, the tile is a button that reports the bed. */
  onSelect?: (bed: Bed) => void
}

/** One bed. Renders an `li`, so place it in a `ul`. */
export function BedTile({ bed, now, dense = false, onSelect, className, ...props }: BedTileProps) {
  const status = bedStatusOf(bed)
  const Icon = bedStatusIcon[status]
  const patient = bed.patient
  let age: string | undefined
  try {
    age = patient ? formatAge(patient.dateOfBirth, now) : undefined
  } catch {
    age = undefined
  }
  const sex = patient?.sex ? bedSexLetter[patient.sex] : ''
  const demographics = [sex, age].filter(Boolean).join(' ')
  const stay = bed.admittedAt ? formatLengthOfStay(bed.admittedAt, now) : null

  const body = (
    <span className="flex h-full min-w-0 flex-col gap-1">
      <span className="flex items-center justify-between gap-2">
        <span className="font-mono text-sm font-semibold">{bed.label}</span>
        <span
          data-slot="bed-status"
          className={cn(
            'flex items-center gap-1 text-xs font-medium',
            bedToneClass[bedStatusTone[status]],
          )}
        >
          <Icon aria-hidden="true" className="size-3.5" />
          {bedStatusLabel[status]}
        </span>
      </span>
      {patient ? (
        <span className={cn('flex min-w-0 gap-x-2', dense ? 'items-baseline' : 'flex-col')}>
          <span className="min-w-0 truncate font-medium" title={patient.name}>
            {patient.name}
          </span>
          <span className="text-muted-foreground flex shrink-0 flex-wrap items-center gap-x-2 text-xs">
            {demographics ? <span>{demographics}</span> : null}
            {dense ? null : <span className="font-mono">{patient.mrn}</span>}
          </span>
        </span>
      ) : null}
      {bed.triageLevel || stay ? (
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {bed.triageLevel ? <TriageBadge level={bed.triageLevel} dense /> : null}
          {stay ? (
            <span className="text-muted-foreground text-xs">
              <span className="sr-only">Length of stay </span>
              <span aria-hidden="true">LOS </span>
              {stay}
            </span>
          ) : null}
        </span>
      ) : null}
      {!dense && bed.flags?.length ? (
        <span className="flex flex-wrap gap-1">
          {bed.flags.map((flag) => (
            <Badge key={flag} variant="outline" className="h-5 px-1.5 text-[11px]">
              {flag}
            </Badge>
          ))}
        </span>
      ) : null}
      {!dense && bed.note ? (
        <span className="text-muted-foreground line-clamp-2 text-xs">{bed.note}</span>
      ) : null}
    </span>
  )

  const tileClass = cn(
    'bg-card flex h-full w-full flex-col rounded-lg border text-left',
    status === 'empty' && 'border-dashed',
    (status === 'blocked' || status === 'cleaning') && 'bg-muted/40',
    dense ? 'p-2' : 'p-3',
  )

  return (
    <li
      data-slot="bed-tile"
      data-status={status}
      data-level={bed.triageLevel}
      className={cn('min-w-0', className)}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(bed)}
          className={cn(
            tileClass,
            'hover:bg-accent focus-visible:border-ring focus-visible:ring-ring/50 transition-colors outline-none focus-visible:ring-[3px]',
          )}
        >
          {body}
        </button>
      ) : (
        <div className={tileClass}>{body}</div>
      )}
    </li>
  )
}

export interface BedBoardProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof bedBoardVariants> {
  beds: Bed[]
  /** Bay order; bays not listed follow in first-seen order. */
  bays?: readonly string[]
  /** Reference time for lengths of stay and ages; defaults to now. */
  now?: Date
  onSelect?: (bed: Bed) => void
  /** Board title. Defaults to "Beds". */
  title?: ReactNode
  actions?: ReactNode
  loading?: boolean
  loadingTiles?: number
}

/** Header line: "12 occupied · 3 empty · 1 cleaning" (statuses with a count, in order). */
export function summarizeBedsLine(beds: Bed[]): string {
  const summary = summarizeBeds(beds)
  return (['occupied', 'empty', 'cleaning', 'blocked', 'reserved'] as const)
    .filter((status) => summary[status] > 0)
    .map((status) => `${summary[status]} ${bedStatusLabel[status].toLowerCase()}`)
    .join(' · ')
}

export function BedBoard({
  beds,
  bays,
  now,
  onSelect,
  title,
  actions,
  loading = false,
  loadingTiles = 6,
  variant,
  dense,
  className,
  ...props
}: BedBoardProps) {
  const titleId = useId()
  const look: BedBoardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const groups = loading ? [] : groupBeds(beds, bays)
  const summary = loading ? '' : summarizeBedsLine(beds)
  const gridClass = 'grid gap-2 grid-cols-[repeat(auto-fill,minmax(var(--bed-min),1fr))]'

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="bed-board"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(bedBoardVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? 'Beds'}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {loading ? (
          <ul aria-labelledby={titleId} className={gridClass}>
            {Array.from({ length: loadingTiles }, (_, i) => (
              <li key={i} data-slot="bed-skeleton" className="rounded-lg border p-3">
                <Skeleton className="h-4 w-10" />
                <Skeleton className="mt-2 h-4 w-3/4" />
              </li>
            ))}
          </ul>
        ) : null}
        {!loading && groups.length === 0 ? (
          <p data-slot="bed-empty" className="text-muted-foreground text-sm">
            No beds
          </p>
        ) : null}
        {groups.map((group) => (
          <BedBay
            key={group.bay ?? '\0none'}
            bay={group.bay}
            beds={group.beds}
            now={now}
            dense={isDense}
            onSelect={onSelect}
            labelledBy={titleId}
            gridClass={gridClass}
          />
        ))}
      </CardContent>
    </Card>
  )
}

function BedBay({
  bay,
  beds,
  now,
  dense,
  onSelect,
  labelledBy,
  gridClass,
}: {
  bay: string | null
  beds: Bed[]
  now?: Date
  dense: boolean
  onSelect?: (bed: Bed) => void
  labelledBy: string
  gridClass: string
}) {
  const headingId = useId()
  return (
    <section data-slot="bed-bay" className="flex flex-col gap-2">
      {bay ? (
        <h4
          id={headingId}
          className="text-muted-foreground text-[11px] font-semibold tracking-[0.08em] uppercase"
        >
          {bay}
        </h4>
      ) : null}
      <ul aria-labelledby={bay ? headingId : labelledBy} className={gridClass}>
        {beds.map((bed, index) => (
          <BedTile
            key={bed.id ?? `${bed.label}-${index}`}
            bed={bed}
            now={now}
            dense={dense}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  )
}
