import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ShieldAlert, ShieldCheck } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { formatAge, formatDate, initials, patientStatusLabel, type Patient } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Patient Banner, bar design: the same `Patient` record as `patient-banner`, as one slim line
 * for the top of a chart, an order screen or a sticky header. Name, sex and age, date of birth
 * and MRN read left to right; the allergies sit in a single labelled chip (in words, never
 * colour alone); actions stay at the end. On a narrow container the facts wrap under the name.
 */

/**
 * Looks of the bar. A variant changes the surface only; content, semantics and behaviour are
 * the same in every one. The root carries `data-variant` and `data-dense`. To add a look, add
 * a key here.
 */
export const patientBannerBarVariants = cva('@container/bar min-w-0 text-sm', {
  variants: {
    variant: {
      /** A framed bar on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-lg border shadow-xs',
      /** Full-bleed with a bottom rule only: for the top edge of a page or a sticky header. */
      header: 'bg-background/95 text-foreground supports-backdrop-filter:backdrop-blur border-b',
      /** A quiet muted band, for nesting inside a card or a sheet. */
      muted: 'bg-muted/60 text-foreground rounded-lg',
    },
    /** Less padding and a smaller avatar. Content is identical. */
    dense: { true: '', false: '' },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type PatientBannerBarVariant = NonNullable<
  VariantProps<typeof patientBannerBarVariants>['variant']
>

/** Short sex labels for the bar ("F · 36 y"); the long word stays available to screen readers. */
export const patientBannerBarSex: Record<
  NonNullable<Patient['sex']>,
  { short: string; long: string }
> = {
  female: { short: 'F', long: 'Female' },
  male: { short: 'M', long: 'Male' },
  other: { short: 'X', long: 'Other' },
  unknown: { short: '?', long: 'Sex unknown' },
}

export interface PatientBannerBarProps
  extends ComponentProps<'section'>, VariantProps<typeof patientBannerBarVariants> {
  patient: Patient
  /** Reference date for the age; defaults to today. Pass a fixed date in tests and snapshots. */
  now?: Date
  /** Rendered at the end of the bar (buttons, menus). */
  actions?: ReactNode
  /** Show the photo or initials. Default true. */
  showAvatar?: boolean
  /** Show placeholder shapes instead of the patient. */
  loading?: boolean
}

export function PatientBannerBar({
  patient,
  now,
  actions,
  showAvatar = true,
  loading = false,
  variant = 'default',
  dense = false,
  className,
  ...props
}: PatientBannerBarProps) {
  const root = {
    'data-slot': 'patient-banner-bar',
    'data-variant': variant ?? 'default',
    'data-dense': dense ? 'true' : undefined,
    className: cn(patientBannerBarVariants({ variant, dense }), className),
  }
  const pad = dense ? 'gap-x-3 gap-y-1 px-3 py-1.5' : 'gap-x-4 gap-y-1.5 px-4 py-2.5'

  if (loading) {
    return (
      <section aria-label="Patient" aria-busy="true" {...root} {...props}>
        <div className={cn('flex items-center', pad)}>
          {showAvatar ? (
            <Skeleton className={cn('shrink-0 rounded-full', dense ? 'size-6' : 'size-8')} />
          ) : null}
          <Skeleton className="h-4 w-40" />
          <Skeleton className="hidden h-3 w-56 @lg/bar:block" />
        </div>
      </section>
    )
  }

  const sex = patient.sex ? patientBannerBarSex[patient.sex] : undefined
  const age = formatAge(patient.dateOfBirth, now)
  const allergies = patient.allergies

  return (
    <section aria-label={`Patient ${patient.name}`} {...root} {...props}>
      <div className={cn('flex flex-wrap items-center @2xl/bar:flex-nowrap', pad)}>
        <div className="flex min-w-0 flex-1 items-center gap-2.5 @2xl/bar:max-w-[40%] @2xl/bar:flex-none">
          {showAvatar ? (
            <Avatar className={cn('shrink-0', dense ? 'size-6' : 'size-8')}>
              <AvatarImage src={patient.photoUrl} alt="" />
              <AvatarFallback className="text-[0.625rem]">{initials(patient.name)}</AvatarFallback>
            </Avatar>
          ) : null}
          <h2
            className={cn(
              'min-w-0 truncate leading-tight font-semibold',
              dense ? 'text-sm' : 'text-base',
            )}
            title={patient.name}
          >
            {patient.name}
          </h2>
        </div>

        {actions ? (
          <div className="flex shrink-0 items-center gap-1.5 @2xl/bar:order-last">{actions}</div>
        ) : null}

        <dl className="text-muted-foreground flex min-w-0 basis-full flex-wrap items-center gap-x-3 gap-y-1 @2xl/bar:flex-1 @2xl/bar:basis-auto">
          <div className="flex items-center gap-1 whitespace-nowrap">
            <dt className="sr-only">Sex and age</dt>
            <dd className="text-foreground">
              {sex ? (
                <>
                  <abbr title={sex.long} className="no-underline">
                    <span aria-hidden="true">{sex.short}</span>
                    <span className="sr-only">{sex.long}</span>
                  </abbr>
                  <span aria-hidden="true" className="text-muted-foreground px-1">
                    ·
                  </span>
                </>
              ) : null}
              {age}
            </dd>
          </div>
          <div className="flex items-center gap-1 whitespace-nowrap">
            <dt>DOB</dt>
            <dd className="text-foreground">{formatDate(patient.dateOfBirth)}</dd>
          </div>
          <div className="flex items-center gap-1 whitespace-nowrap">
            <dt>MRN</dt>
            <dd className="text-foreground font-mono">{patient.mrn}</dd>
          </div>
          {patient.status ? (
            <div className="flex items-center gap-1 whitespace-nowrap">
              <dt className="sr-only">Status</dt>
              <dd className="text-foreground">{patientStatusLabel[patient.status]}</dd>
            </div>
          ) : null}
          {allergies ? (
            <div className="flex max-w-full items-center @2xl/bar:ml-auto">
              <dt className="sr-only">Allergies</dt>
              <dd
                data-slot="patient-banner-bar-allergies"
                data-tone={allergies.length ? 'critical' : 'neutral'}
                title={allergies.length ? allergies.join(', ') : undefined}
                className={cn(
                  'flex max-w-full items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium',
                  allergies.length
                    ? 'bg-medkit-critical-soft text-medkit-critical'
                    : 'bg-muted text-muted-foreground',
                )}
              >
                {allergies.length ? (
                  <>
                    <ShieldAlert aria-hidden="true" className="size-3.5 shrink-0" />
                    <span className="shrink-0 uppercase">Allergies:</span>
                    <span className="min-w-[8ch] [overflow-wrap:break-word]">
                      {allergies.join(', ')}
                    </span>
                  </>
                ) : (
                  <>
                    <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0" />
                    <span>No known allergies</span>
                  </>
                )}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </section>
  )
}
