import { Fragment, useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, CircleCheck, PenLine, Printer, TriangleAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Skeleton } from '@/components/ui/skeleton'
import {
  dischargeDispositionLabel,
  formatAge,
  formatDate,
  formatDateTime,
  formatLengthOfStay,
  groupDischargeMedications,
  noteStatusLabel,
  toDate,
  type DateInput,
  type DischargeSummaryRecord,
  type NoteStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Disposition, medication-change and status words live in `@/lib/medkit`; the
 * section headings, the precaution lead-in and the status tones are here.
 */
export const dischargeSectionLabel = {
  patient: 'Patient',
  admission: 'Admission',
  diagnoses: 'Diagnoses',
  procedures: 'Procedures',
  course: 'Hospital course',
  condition: 'Condition at discharge',
  medications: 'Medications',
  followUp: 'Follow-up',
  instructions: 'Instructions',
  pending: 'Pending results',
  precautions: 'Return precautions',
  signature: 'Signature',
} as const

export type DischargeSection = keyof typeof dischargeSectionLabel

/** Words before each return precaution: "Seek care if ..." */
export const returnPrecautionLead = 'Seek care if'

export type DischargeStatusTone = 'abnormal' | 'normal' | 'neutral'

/** A draft is abnormal (it must not be read as the record), signed is normal. */
export const dischargeStatusTone: Record<NoteStatus, DischargeStatusTone> = {
  draft: 'abnormal',
  signed: 'normal',
  amended: 'neutral',
}

const toneClass: Record<DischargeStatusTone, string> = {
  abnormal: 'border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal',
  normal: 'border-medkit-normal/40 bg-medkit-normal-soft text-medkit-normal',
  neutral: '',
}

/**
 * Looks of the document. A variant changes the frame only: header, sections, words and
 * behaviour are the same in every one. To add a look, add a key here.
 */
export const dischargeSummaryVariants = cva('flex min-w-0 flex-col rounded-xl', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground ring-foreground/10 ring-1',
      /** No frame, no surface: for a print view or a page that is the summary. */
      plain: '',
      /** Ring only, no surface fill. */
      outline: 'ring-foreground/10 ring-1',
    },
    /** Tighter spacing and smaller type: for side panels and previews. */
    dense: {
      true: 'gap-3 p-3 text-sm',
      false: 'gap-5 p-4 sm:p-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type DischargeSummaryVariant = NonNullable<
  VariantProps<typeof dischargeSummaryVariants>['variant']
>

/** Paragraphs of the hospital course: blank lines split, single line breaks are kept. */
export function courseParagraphs(body: string): string[] {
  return body
    .replace(/\r\n?/g, '\n')
    .split(/\n[ \t]*\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
}

/** A follow-up `when` that is a date reads as one; free text ("In 2 weeks") is shown as given. */
export function formatFollowUpWhen(when: string | DateInput): string {
  if (when instanceof Date) return formatDate(when)
  if (/^\d{4}-\d{2}-\d{2}/.test(when)) {
    try {
      return formatDate(when)
    } catch {
      return when
    }
  }
  return when
}

export interface DischargeSummaryProps
  extends Omit<ComponentProps<'article'>, 'title'>, VariantProps<typeof dischargeSummaryVariants> {
  summary: DischargeSummaryRecord
  /** Heading of the document. */
  title?: string
  /** Reference date for the patient's age; defaults to today. Pass a fixed date in tests. */
  now?: Date
  /** IANA zone for the admission, discharge and signing times. Defaults to the viewer's. */
  timeZone?: string
  /** Show the patient's name, MRN and date of birth as the first section. */
  showPatient?: boolean
  /** Make every section a collapsible with its heading as the trigger, open at first. */
  collapsible?: boolean
  /** Rendered at the end of the header. */
  actions?: ReactNode
  /** Adds a Print button that calls `window.print()`. */
  printable?: boolean
  /** Show placeholder shapes instead of the summary. */
  loading?: boolean
}

export function DischargeSummary({
  summary,
  title = 'Discharge summary',
  now,
  timeZone,
  showPatient = false,
  collapsible = false,
  actions,
  printable = false,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: DischargeSummaryProps) {
  const titleId = useId()
  const look: DischargeSummaryVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(dischargeSummaryVariants({ variant: look, dense: isDense }), className)

  if (loading) {
    return (
      <article
        data-slot="discharge-summary"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading discharge summary"
        className={rootClass}
        {...props}
      >
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-3 w-64" />
        </div>
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ))}
      </article>
    )
  }

  const status = summary.status
  const patient = showPatient ? summary.patient : undefined
  const sections = buildSections(summary, { now, timeZone, isDense })
  const admitted = safeDateTime(summary.admittedAt, timeZone)
  const discharged = safeDateTime(summary.dischargedAt, timeZone)

  return (
    <article
      aria-labelledby={titleId}
      data-slot="discharge-summary"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      className={rootClass}
      {...props}
    >
      <header className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h2 id={titleId} className={cn('leading-tight font-semibold', !isDense && 'text-lg')}>
              {title}
            </h2>
            {status ? (
              <Badge
                variant="outline"
                data-slot="discharge-status"
                className={cn(
                  'h-5 gap-1 px-1.5 text-[11px] font-semibold',
                  toneClass[dischargeStatusTone[status]],
                )}
              >
                {status === 'signed' ? (
                  <CircleCheck aria-hidden="true" />
                ) : status === 'draft' ? (
                  <PenLine aria-hidden="true" />
                ) : null}
                {noteStatusLabel[status]}
              </Badge>
            ) : null}
          </div>
          <p className="text-muted-foreground text-xs">
            {[summary.attending, summary.service].filter(Boolean).join(' · ')}
            {' · '}
            {admitted} – {discharged}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1 print:hidden">
          {actions}
          {printable ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              data-slot="discharge-print"
            >
              <Printer aria-hidden="true" data-icon="inline-start" />
              Print
            </Button>
          ) : null}
        </div>
      </header>

      {patient ? (
        <SummarySection
          id="patient"
          heading={dischargeSectionLabel.patient}
          collapsible={collapsible}
          dense={isDense}
        >
          <Facts
            dense={isDense}
            facts={[
              ['Name', patient.name],
              ['MRN', patient.mrn],
              ['Date of birth', dobText(patient.dateOfBirth, now)],
            ]}
          />
        </SummarySection>
      ) : null}

      {sections.map((section) => (
        <SummarySection
          key={section.id}
          id={section.id}
          heading={section.heading}
          collapsible={collapsible}
          dense={isDense}
        >
          {section.body}
        </SummarySection>
      ))}
    </article>
  )
}

// ---------------------------------------------------------------------------------------------

interface SectionSpec {
  id: DischargeSection
  heading: string
  body: ReactNode
}

interface BuildOptions {
  now?: Date
  timeZone?: string
  isDense: boolean
}

function buildSections(
  summary: DischargeSummaryRecord,
  { timeZone, isDense }: BuildOptions,
): SectionSpec[] {
  const sections: SectionSpec[] = []
  const list = (items: readonly string[], ordered = false) => {
    const Tag = ordered ? 'ol' : 'ul'
    return (
      <Tag className={cn('flex flex-col gap-1 pl-5', ordered ? 'list-decimal' : 'list-disc')}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </Tag>
    )
  }

  sections.push({
    id: 'admission',
    heading: dischargeSectionLabel.admission,
    body: (
      <Facts
        dense={isDense}
        facts={[
          ['Admitted', safeDateTime(summary.admittedAt, timeZone)],
          ['Discharged', safeDateTime(summary.dischargedAt, timeZone)],
          ['Length of stay', safeLengthOfStay(summary.admittedAt, summary.dischargedAt)],
          ['Attending', summary.attending],
          ['Service', summary.service],
          ['Disposition', dischargeDispositionLabel[summary.disposition]],
        ]}
      />
    ),
  })

  sections.push({
    id: 'diagnoses',
    heading: dischargeSectionLabel.diagnoses,
    body: (
      <div className="flex flex-col gap-1.5">
        <p data-slot="discharge-primary-diagnosis" className="font-semibold">
          {summary.primaryDiagnosis}
        </p>
        {summary.secondaryDiagnoses?.length ? list(summary.secondaryDiagnoses) : null}
      </div>
    ),
  })

  if (summary.procedures?.length)
    sections.push({
      id: 'procedures',
      heading: dischargeSectionLabel.procedures,
      body: list(summary.procedures),
    })

  const paragraphs = courseParagraphs(summary.hospitalCourse)
  sections.push({
    id: 'course',
    heading: dischargeSectionLabel.course,
    body: paragraphs.length ? (
      paragraphs.map((paragraph, index) => (
        <p key={index} className="whitespace-pre-line">
          {paragraph}
        </p>
      ))
    ) : (
      <p className="text-muted-foreground">No content</p>
    ),
  })

  if (summary.conditionAtDischarge)
    sections.push({
      id: 'condition',
      heading: dischargeSectionLabel.condition,
      body: <p className="whitespace-pre-line">{summary.conditionAtDischarge}</p>,
    })

  const groups = summary.medications ? groupDischargeMedications(summary.medications) : []
  if (groups.length)
    sections.push({
      id: 'medications',
      heading: dischargeSectionLabel.medications,
      body: (
        <div className={cn('flex flex-col', isDense ? 'gap-2' : 'gap-3')}>
          {groups.map((group) => (
            <div
              key={group.change}
              data-slot="discharge-medication-group"
              data-change={group.change}
            >
              <h4 className="mb-1 flex items-center gap-2 font-medium">
                <Badge variant="outline" className="h-5 px-1.5 text-[11px]">
                  {group.label}
                </Badge>
                <span className="sr-only">medications</span>
              </h4>
              <ul className="flex flex-col gap-1 pl-5 list-disc">
                {group.medications.map((medication, index) => (
                  <li key={`${medication.name}-${index}`}>
                    <span className="font-medium">{medication.name}</span>
                    {medication.instructions ? <span> — {medication.instructions}</span> : null}
                    {medication.reason ? (
                      <span className="text-muted-foreground"> ({medication.reason})</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ),
    })

  if (summary.followUp?.length)
    sections.push({
      id: 'followUp',
      heading: dischargeSectionLabel.followUp,
      body: (
        <ul className="flex flex-col gap-1 pl-5 list-disc">
          {summary.followUp.map((item, index) => (
            <li key={index}>
              <span className="font-medium">{item.with}</span>
              <span> — {formatFollowUpWhen(item.when)}</span>
              {item.note ? <span className="text-muted-foreground"> · {item.note}</span> : null}
            </li>
          ))}
        </ul>
      ),
    })

  if (summary.instructions?.length)
    sections.push({
      id: 'instructions',
      heading: dischargeSectionLabel.instructions,
      body: list(summary.instructions, true),
    })

  if (summary.pendingResults?.length)
    sections.push({
      id: 'pending',
      heading: dischargeSectionLabel.pending,
      body: list(summary.pendingResults),
    })

  if (summary.returnPrecautions?.length)
    sections.push({
      id: 'precautions',
      heading: dischargeSectionLabel.precautions,
      body: (
        <ul className="flex flex-col gap-1">
          {summary.returnPrecautions.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <TriangleAlert
                aria-hidden="true"
                className="text-medkit-abnormal mt-0.5 size-4 shrink-0"
              />
              <span>
                <span className="font-medium">{returnPrecautionLead}</span> {item}
              </span>
            </li>
          ))}
        </ul>
      ),
    })

  if (summary.status || summary.signedAt || summary.cosigner) {
    const status = summary.status
    sections.push({
      id: 'signature',
      heading: dischargeSectionLabel.signature,
      body: (
        <Facts
          dense={isDense}
          facts={[
            ['Status', status ? noteStatusLabel[status] : undefined],
            ['Signed at', summary.signedAt ? safeDateTime(summary.signedAt, timeZone) : undefined],
            ['Attending', summary.attending],
            ['Cosigner', summary.cosigner],
          ]}
        />
      ),
    })
  }

  return sections
}

interface SummarySectionProps {
  id: DischargeSection
  heading: string
  collapsible: boolean
  dense: boolean
  children: ReactNode
}

function SummarySection({ id, heading, collapsible, dense, children }: SummarySectionProps) {
  const headingId = useId()
  const headingClass = 'text-muted-foreground text-[11px] font-semibold tracking-[0.08em] uppercase'
  const bodyClass = cn('flex min-w-0 flex-col', dense ? 'gap-1' : 'gap-1.5')

  if (!collapsible) {
    return (
      <section
        aria-labelledby={headingId}
        data-slot="discharge-section"
        data-section={id}
        className={bodyClass}
      >
        <h3 id={headingId} className={headingClass}>
          {heading}
        </h3>
        {children}
      </section>
    )
  }

  return (
    <Collapsible defaultOpen asChild>
      <section
        aria-labelledby={headingId}
        data-slot="discharge-section"
        data-section={id}
        className={bodyClass}
      >
        <h3 id={headingId} className={headingClass}>
          <CollapsibleTrigger className="group flex w-full items-center justify-between gap-2 text-left">
            {heading}
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform group-data-[state=open]:rotate-180 print:hidden"
            />
          </CollapsibleTrigger>
        </h3>
        <CollapsibleContent className={bodyClass}>{children}</CollapsibleContent>
      </section>
    </Collapsible>
  )
}

function Facts({
  facts,
  dense,
}: {
  facts: readonly [string, string | undefined][]
  dense: boolean
}) {
  const shown = facts.filter((fact): fact is [string, string] => Boolean(fact[1]))
  return (
    <dl
      className={cn(
        'grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4',
        dense ? 'gap-y-0.5' : 'gap-y-1',
      )}
    >
      {shown.map(([label, value]) => (
        <Fragment key={label}>
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="min-w-0">{value}</dd>
        </Fragment>
      ))}
    </dl>
  )
}

// Dates come from records and may be malformed: show the raw value rather than "Invalid Date".
function safeDateTime(value: DateInput, timeZone?: string): string {
  try {
    return formatDateTime(value, 'en-GB', timeZone)
  } catch {
    return String(value)
  }
}

function safeLengthOfStay(admittedAt: DateInput, dischargedAt: DateInput): string | undefined {
  try {
    toDate(admittedAt)
    toDate(dischargedAt)
    return formatLengthOfStay(admittedAt, dischargedAt)
  } catch {
    return undefined
  }
}

function dobText(dateOfBirth: DateInput, now?: Date): string {
  try {
    return `${formatDate(dateOfBirth)} (${formatAge(dateOfBirth, now)})`
  } catch {
    return String(dateOfBirth)
  }
}
