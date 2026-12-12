import type * as React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { formatAge, formatDate, initials } from '@/lib/medkit'
import { cn } from '@/lib/utils'

export type PatientSex = 'female' | 'male' | 'other' | 'unknown'

export interface PatientBannerPatient {
  /** Full display name. */
  name: string
  /** Medical record number, shown verbatim. */
  mrn: string
  /** ISO date string ("1990-04-12") or Date. */
  dateOfBirth: string | Date
  sex?: PatientSex
  photoUrl?: string
  /** Known allergies; an empty list renders "No known allergies". Omit to hide the row. */
  allergies?: string[]
}

export interface PatientBannerProps extends React.ComponentProps<'section'> {
  patient: PatientBannerPatient
  /** Reference date for the age; defaults to today. Pass a fixed date in tests and snapshots. */
  now?: Date
  /** Actions rendered at the end of the banner (buttons, menus). */
  actions?: React.ReactNode
}

export function PatientBanner({ patient, now, actions, className, ...props }: PatientBannerProps) {
  const age = formatAge(patient.dateOfBirth, now)

  return (
    <section
      aria-label={`Patient ${patient.name}`}
      data-slot="patient-banner"
      className={cn(
        'bg-card text-card-foreground flex flex-wrap items-center gap-4 rounded-xl border p-4 shadow-sm',
        className,
      )}
      {...props}
    >
      <Avatar className="size-12">
        <AvatarImage src={patient.photoUrl} alt="" />
        <AvatarFallback>{initials(patient.name)}</AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h2 className="truncate text-lg leading-tight font-semibold">{patient.name}</h2>
          {patient.sex ? (
            <Badge variant="outline" className="capitalize">
              {patient.sex}
            </Badge>
          ) : null}
        </div>

        <dl className="text-muted-foreground mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <div className="flex gap-1">
            <dt>MRN</dt>
            <dd className="text-foreground font-mono">{patient.mrn}</dd>
          </div>
          <div className="flex gap-1">
            <dt>DOB</dt>
            <dd className="text-foreground">
              {formatDate(patient.dateOfBirth)}{' '}
              <span className="text-muted-foreground">({age})</span>
            </dd>
          </div>
        </dl>

        {patient.allergies ? (
          <ul aria-label="Allergies" className="mt-2 flex flex-wrap items-center gap-1">
            {patient.allergies.length === 0 ? (
              <li>
                <Badge variant="secondary">No known allergies</Badge>
              </li>
            ) : (
              patient.allergies.map((allergy) => (
                <li key={allergy}>
                  <Badge variant="destructive">{allergy}</Badge>
                </li>
              ))
            )}
          </ul>
        ) : null}
      </div>

      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </section>
  )
}
