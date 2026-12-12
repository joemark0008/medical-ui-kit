import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  formatAge,
  formatDate,
  initials,
  patientStatusLabel,
  type Patient,
  type PatientStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Patient Table, cards design: the same patient list as a responsive grid of cards for touch
 * screens, dashboards and narrow panels. Same `Patient` record as `patient-table`; swap one for
 * the other without changing your data.
 */

/** The shared `Patient` record from `@/lib/medkit`, with the id the cards need. */
export interface PatientTableCardsPatient extends Patient {
  id: string
}

/**
 * Looks of the grid. A variant changes the card surface only; content, semantics and behaviour
 * are the same in every one. To add a look, add a key here.
 */
export const patientTableCardsVariants = cva('grid gap-3 sm:grid-cols-2 lg:grid-cols-3', {
  variants: {
    variant: {
      /** Framed cards, the house default. */
      default: '[&>li]:bg-card [&>li]:border [&>li]:shadow-xs',
      /** Flat tiles without a border: for busy dashboards. */
      plain: '[&>li]:bg-muted/40',
    },
    /** Smaller cards: no avatar or detail list, allergies inline. */
    dense: {
      true: 'gap-2',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type PatientTableCardsVariant = NonNullable<
  VariantProps<typeof patientTableCardsVariants>['variant']
>

export interface PatientTableCardsProps
  extends Omit<ComponentProps<'ul'>, 'onSelect'>, VariantProps<typeof patientTableCardsVariants> {
  patients: PatientTableCardsPatient[]
  /** Show placeholder cards instead of data. */
  loading?: boolean
  /** Number of placeholder cards while loading. */
  loadingCards?: number
  /** Shown when there are no patients and not loading. */
  emptyMessage?: ReactNode
  /** Accessible name of the list. Defaults to "Patients". */
  label?: string
  /** Card marked as selected. */
  selectedId?: string
  /** Makes cards interactive: the patient's name becomes a button that covers the card. */
  onSelect?: (patient: PatientTableCardsPatient) => void
  /** Actions at the foot of each card; clicks inside do not select the card. */
  renderActions?: (patient: PatientTableCardsPatient) => ReactNode
  /** Reference date for ages; defaults to today. */
  now?: Date
}

const statusVariant: Record<PatientStatus, ComponentProps<typeof Badge>['variant']> = {
  active: 'secondary',
  inactive: 'outline',
  admitted: 'default',
  deceased: 'outline',
}

const MAX_ALLERGY_BADGES = 2

function allergies(patient: Patient) {
  const list = patient.allergies
  if (list === undefined)
    return (
      <span className="text-muted-foreground" aria-label="Allergies unknown">
        —
      </span>
    )
  if (list.length === 0) return <span className="text-muted-foreground">None known</span>
  return (
    <ul className="flex flex-wrap gap-1" aria-label="Allergies">
      {list.slice(0, MAX_ALLERGY_BADGES).map((allergy) => (
        <li key={allergy}>
          <Badge variant="destructive">{allergy}</Badge>
        </li>
      ))}
      {list.length > MAX_ALLERGY_BADGES ? (
        <li>
          <Badge variant="outline">+{list.length - MAX_ALLERGY_BADGES}</Badge>
        </li>
      ) : null}
    </ul>
  )
}

export function PatientTableCards({
  patients,
  loading = false,
  loadingCards = 6,
  emptyMessage = 'No patients',
  label = 'Patients',
  selectedId,
  onSelect,
  renderActions,
  now,
  variant,
  dense,
  className,
  ...props
}: PatientTableCardsProps) {
  const look: PatientTableCardsVariant = variant ?? 'default'
  const isDense = dense ?? false
  const cardClass = cn(
    'relative flex flex-col rounded-xl transition-colors',
    isDense ? 'gap-2 p-3' : 'gap-3 p-4',
    'data-[state=selected]:bg-muted data-[state=selected]:ring-1 data-[state=selected]:ring-primary/40',
    onSelect && 'hover:bg-muted/50',
  )

  return (
    <ul
      data-slot="patient-table-cards"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-label={label}
      aria-busy={loading || undefined}
      className={cn(patientTableCardsVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      {loading ? (
        Array.from({ length: loadingCards }, (_, i) => (
          <li key={i} className={cardClass}>
            <div className="flex items-center gap-3">
              {isDense ? null : <Skeleton className="size-10 rounded-full" />}
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            {isDense ? null : <Skeleton className="h-12 w-full" />}
          </li>
        ))
      ) : patients.length === 0 ? (
        <li className="text-muted-foreground col-span-full py-10 text-center">{emptyMessage}</li>
      ) : (
        patients.map((patient) => {
          const selected = selectedId !== undefined && patient.id === selectedId
          return (
            <li
              key={patient.id}
              data-slot="patient-card"
              data-state={selected ? 'selected' : undefined}
              aria-current={selected ? 'true' : undefined}
              className={cardClass}
            >
              <div className="flex items-start gap-3">
                {isDense ? null : (
                  <Avatar className="size-10">
                    <AvatarImage src={patient.photoUrl} alt="" />
                    <AvatarFallback className="text-xs">{initials(patient.name)}</AvatarFallback>
                  </Avatar>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    {onSelect ? (
                      <button
                        type="button"
                        data-slot="patient-card-select"
                        onClick={() => onSelect(patient)}
                        // Stretched over the whole card; the ring draws around the card.
                        className="focus-visible:after:ring-ring/50 min-w-0 truncate text-left font-medium outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-[3px]"
                      >
                        {patient.name}
                      </button>
                    ) : (
                      <span className="min-w-0 truncate font-medium">{patient.name}</span>
                    )}
                    {patient.status ? (
                      <Badge variant={statusVariant[patient.status]} className="shrink-0">
                        {patientStatusLabel[patient.status]}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-muted-foreground truncate text-xs">
                    {patient.sex ? <span className="capitalize">{patient.sex} · </span> : null}
                    <span>{formatAge(patient.dateOfBirth, now)}</span>
                    <span> · </span>
                    <span className="font-mono">{patient.mrn}</span>
                  </p>
                </div>
              </div>

              {isDense ? (
                <div className="text-xs">{allergies(patient)}</div>
              ) : (
                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-xs">
                  <dt className="text-muted-foreground">DOB</dt>
                  <dd>{formatDate(patient.dateOfBirth)}</dd>
                  <dt className="text-muted-foreground">Last visit</dt>
                  <dd>
                    {patient.lastVisit ? (
                      formatDate(patient.lastVisit)
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </dd>
                  <dt className="text-muted-foreground">Allergies</dt>
                  <dd>{allergies(patient)}</dd>
                </dl>
              )}

              {renderActions ? (
                // Above the stretched select button, so actions never select the card.
                <div className="relative z-10 mt-auto flex justify-end gap-2">
                  {renderActions(patient)}
                </div>
              ) : null}
            </li>
          )
        })
      )}
    </ul>
  )
}
