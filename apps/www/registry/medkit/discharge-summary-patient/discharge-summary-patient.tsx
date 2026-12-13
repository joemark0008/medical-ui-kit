import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  CalendarDays,
  FlaskConical,
  Hospital,
  ListChecks,
  PenLine,
  Pill,
  Printer,
  TriangleAlert,
  UsersRound,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { courseParagraphs, formatFollowUpWhen } from '@/components/discharge-summary'
import {
  dischargeDispositionLabel,
  formatDate,
  formatLengthOfStay,
  groupDischargeMedications,
  type DateInput,
  type DischargeMedicationChange,
  type DischargeSummaryRecord,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Discharge Summary, patient design: the same `DischargeSummaryRecord` as `discharge-summary`,
 * written out for the patient and family as large, plain-language cards: what happened, your
 * medicines, follow-up appointments, things to do at home, "come back or get help if", results
 * still to come and who looked after you. It only re-arranges the record's own words under
 * friendly headings; it adds no clinical text. Prints as one card after another.
 */

/** Friendly card headings. Change them to translate or re-word the page. */
export const dischargePatientHeading = {
  happened: 'What happened',
  medicines: 'Your medicines',
  followUp: 'Your follow-up appointments',
  home: 'Things to do at home',
  warning: 'Come back or get help if',
  pending: 'Results still to come',
  contacts: 'Who looked after you',
} as const

export type DischargePatientCard = keyof typeof dischargePatientHeading

/** Medicine groups in words a patient reads at home. */
export const dischargePatientMedicineHeading: Record<DischargeMedicationChange, string> = {
  new: 'Start taking (new)',
  changed: 'Take differently (changed)',
  continued: 'Keep taking',
  stopped: 'Stop taking',
}

/**
 * Looks of the page. A variant changes surfaces only: cards, words and order are the same in
 * every one. To add a look, add a key here and in `cardLook` below.
 */
export const dischargeSummaryPatientVariants = cva(
  '@container/dsp flex min-w-0 flex-col text-foreground',
  {
    variants: {
      variant: {
        /** Framed cards on the card surface, the house default. */
        default: '',
        /** Soft muted panels without a ring: a calmer take-home sheet. */
        soft: '',
        /** No surfaces, a rule between sections: for printing on plain paper. */
        plain: '',
      },
      /** Smaller type and spacing, for a preview beside the clinical summary. */
      dense: {
        true: 'gap-3 text-base',
        false: 'gap-5 text-lg',
      },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type DischargeSummaryPatientVariant = NonNullable<
  VariantProps<typeof dischargeSummaryPatientVariants>['variant']
>

const cardLook: Record<DischargeSummaryPatientVariant, string> = {
  default: '',
  soft: 'bg-muted/60 ring-0',
  plain: 'rounded-none bg-transparent ring-0 border-t first:border-t-0',
}

export interface DischargeSummaryPatientProps
  extends
    Omit<ComponentProps<'article'>, 'title'>,
    VariantProps<typeof dischargeSummaryPatientVariants> {
  summary: DischargeSummaryRecord
  /** Heading of the page. */
  title?: string
  /** Ward or clinic phone numbers and the like, shown in the "Who looked after you" card. */
  contact?: ReactNode
  /** Adds a Print button that calls `window.print()`. */
  printable?: boolean
  /** Rendered at the end of the header. */
  actions?: ReactNode
  /** Show placeholder shapes instead of the summary. */
  loading?: boolean
}

export function DischargeSummaryPatient({
  summary,
  title = 'Your hospital stay',
  contact,
  printable = false,
  actions,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: DischargeSummaryPatientProps) {
  const titleId = useId()
  const look: DischargeSummaryPatientVariant = variant ?? 'default'
  const isDense = dense ?? false
  const root = {
    'data-slot': 'discharge-summary-patient',
    'data-variant': look,
    'data-dense': isDense ? 'true' : undefined,
    className: cn(dischargeSummaryPatientVariants({ variant: look, dense: isDense }), className),
  }

  if (loading) {
    return (
      <article aria-busy="true" aria-label="Loading your hospital stay" {...root} {...props}>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-7 w-56" />
          <Skeleton className="h-4 w-72" />
        </div>
        {Array.from({ length: 3 }, (_, i) => (
          <Card key={i} className={cn('gap-3 px-5', cardLook[look])}>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </Card>
        ))}
      </article>
    )
  }

  const stay = [
    safeDate(summary.admittedAt) && safeDate(summary.dischargedAt)
      ? `${safeDate(summary.admittedAt)} to ${safeDate(summary.dischargedAt)}`
      : undefined,
    safeLengthOfStay(summary.admittedAt, summary.dischargedAt),
  ].filter(Boolean)
  const paragraphs = courseParagraphs(summary.hospitalCourse)
  const medicines = summary.medications ? groupDischargeMedications(summary.medications) : []
  const listClass = cn('flex flex-col', isDense ? 'gap-1.5' : 'gap-2.5')
  const bullets = (items: readonly string[], ordered = false) => {
    const Tag = ordered ? 'ol' : 'ul'
    return (
      <Tag className={cn(listClass, 'pl-6', ordered ? 'list-decimal' : 'list-disc')}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </Tag>
    )
  }
  const card = (id: DischargePatientCard, icon: ReactNode, body: ReactNode, wide = false) => (
    <PatientCard
      key={id}
      id={id}
      icon={icon}
      look={look}
      dense={isDense}
      wide={wide}
      tone={id === 'warning' ? 'warning' : undefined}
    >
      {body}
    </PatientCard>
  )

  const cards: ReactNode[] = []

  if (summary.returnPrecautions?.length)
    cards.push(
      card(
        'warning',
        <TriangleAlert />,
        <ul className={listClass}>
          {summary.returnPrecautions.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <TriangleAlert
                aria-hidden="true"
                className="text-medkit-critical mt-1 size-4 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>,
        true,
      ),
    )

  cards.push(
    card(
      'happened',
      <Hospital />,
      <div className={listClass}>
        <Fact label="Why you were in hospital">
          <span className="font-semibold">{summary.primaryDiagnosis}</span>
        </Fact>
        {summary.secondaryDiagnoses?.length ? (
          <Fact label="Other conditions we looked after">
            {bullets(summary.secondaryDiagnoses)}
          </Fact>
        ) : null}
        {summary.procedures?.length ? (
          <Fact label="Tests and procedures">{bullets(summary.procedures)}</Fact>
        ) : null}
        {paragraphs.length ? (
          <Fact label="Your stay">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </Fact>
        ) : null}
        {summary.conditionAtDischarge ? (
          <Fact label="How you were when you left">
            <p className="whitespace-pre-line">{summary.conditionAtDischarge}</p>
          </Fact>
        ) : null}
        <Fact label="Where you went">{dischargeDispositionLabel[summary.disposition]}</Fact>
      </div>,
      true,
    ),
  )

  if (medicines.length)
    cards.push(
      card(
        'medicines',
        <Pill />,
        <div className={cn('flex flex-col', isDense ? 'gap-3' : 'gap-4')}>
          {medicines.map((group) => (
            <section
              key={group.change}
              aria-label={dischargePatientMedicineHeading[group.change]}
              data-slot="discharge-patient-medicine-group"
              data-change={group.change}
              className="flex flex-col gap-1.5"
            >
              <h4 className="font-semibold">{dischargePatientMedicineHeading[group.change]}</h4>
              <ul className={listClass}>
                {group.medications.map((medication, index) => (
                  <li
                    key={`${medication.name}-${index}`}
                    className="border-l-2 pl-3 [overflow-wrap:anywhere]"
                  >
                    <span className="block font-semibold">{medication.name}</span>
                    {medication.instructions ? (
                      <span className="block">{medication.instructions}</span>
                    ) : null}
                    {medication.reason ? (
                      <span className="text-muted-foreground block">
                        Why: <span>{medication.reason}</span>
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>,
      ),
    )

  if (summary.followUp?.length)
    cards.push(
      card(
        'followUp',
        <CalendarDays />,
        <ul className={listClass}>
          {summary.followUp.map((item, index) => (
            <li key={index} className="flex flex-col">
              <span className="font-semibold">{formatFollowUpWhen(item.when)}</span>
              <span>{item.with}</span>
              {item.note ? <span className="text-muted-foreground">{item.note}</span> : null}
            </li>
          ))}
        </ul>,
      ),
    )

  if (summary.instructions?.length)
    cards.push(card('home', <ListChecks />, bullets(summary.instructions, true)))

  if (summary.pendingResults?.length)
    cards.push(card('pending', <FlaskConical />, bullets(summary.pendingResults)))

  cards.push(
    card(
      'contacts',
      <UsersRound />,
      <div className={listClass}>
        <Fact label="Your doctor">{summary.attending}</Fact>
        {summary.service ? <Fact label="Team">{summary.service}</Fact> : null}
        {contact ? <div data-slot="discharge-patient-contact">{contact}</div> : null}
      </div>,
    ),
  )

  return (
    <article aria-labelledby={titleId} data-status={summary.status} {...root} {...props}>
      <header className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h2
            id={titleId}
            className={cn('leading-tight font-semibold', isDense ? 'text-xl' : 'text-2xl')}
          >
            {title}
          </h2>
          {summary.patient ? (
            <p data-slot="discharge-patient-name" className="font-medium">
              {summary.patient.name}
            </p>
          ) : null}
          {stay.length ? <p className="text-muted-foreground">{stay.join(' · ')}</p> : null}
          {summary.status === 'draft' ? (
            <p
              data-slot="discharge-patient-draft"
              className="bg-medkit-abnormal-soft text-medkit-abnormal mt-1 flex w-fit items-center gap-1.5 rounded-md px-2 py-1 text-base font-medium"
            >
              <PenLine aria-hidden="true" className="size-4 shrink-0" />
              Draft: this summary is not final yet
            </p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-2 print:hidden">
          {actions}
          {printable ? (
            <Button type="button" variant="outline" onClick={() => window.print()}>
              <Printer aria-hidden="true" data-icon="inline-start" />
              Print
            </Button>
          ) : null}
        </div>
      </header>

      <div
        className={cn(
          'grid min-w-0 grid-cols-1 @2xl/dsp:grid-cols-2 print:block',
          isDense ? 'gap-3' : 'gap-4',
          look === 'plain' && 'gap-0 @2xl/dsp:gap-x-6',
        )}
      >
        {cards}
      </div>
    </article>
  )
}

// ---------------------------------------------------------------------------------------------

interface PatientCardProps {
  id: DischargePatientCard
  icon: ReactNode
  look: DischargeSummaryPatientVariant
  dense: boolean
  wide: boolean
  tone?: 'warning'
  children: ReactNode
}

function PatientCard({ id, icon, look, dense, wide, tone, children }: PatientCardProps) {
  const headingId = useId()
  return (
    <Card
      role="region"
      aria-labelledby={headingId}
      data-card={id}
      data-tone={tone}
      className={cn(
        'min-w-0 text-[length:inherit] break-inside-avoid print:mb-4',
        dense ? 'gap-2 py-3' : 'gap-3 py-5',
        cardLook[look],
        wide && '@2xl/dsp:col-span-2',
        tone === 'warning' &&
          look !== 'plain' &&
          'bg-medkit-critical-soft ring-medkit-critical/40 ring-1',
        tone === 'warning' && look === 'plain' && 'border-l-medkit-critical border-l-4 pl-3',
      )}
    >
      <CardHeader className={dense ? 'px-3' : 'px-5'}>
        <CardTitle
          id={headingId}
          role="heading"
          aria-level={3}
          className={cn(
            'flex items-center gap-2 font-semibold [&_svg]:size-5 [&_svg]:shrink-0',
            dense ? 'text-lg' : 'text-xl',
            tone === 'warning' && 'text-medkit-critical',
          )}
        >
          <span aria-hidden="true" className="contents">
            {icon}
          </span>
          {dischargePatientHeading[id]}
        </CardTitle>
      </CardHeader>
      <CardContent className={cn('leading-relaxed', dense ? 'px-3' : 'px-5')}>
        {children}
      </CardContent>
    </Card>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <h4 className="text-muted-foreground text-base font-medium">{label}</h4>
      <div className="flex min-w-0 flex-col gap-2">{children}</div>
    </div>
  )
}

// Dates come from records and may be malformed: leave them out rather than "Invalid Date".
function safeDate(value: DateInput): string | undefined {
  try {
    return formatDate(value)
  } catch {
    return undefined
  }
}

function safeLengthOfStay(admittedAt: DateInput, dischargedAt: DateInput): string | undefined {
  try {
    // formatLengthOfStay gives "2 d", "5 h" or "<1 h"; a patient reads it in whole words.
    const [amount, unit] = formatLengthOfStay(admittedAt, dischargedAt).split(' ')
    if (amount === '<1') return 'Less than an hour in hospital'
    const word = unit === 'd' ? 'day' : 'hour'
    return `${amount} ${word}${amount === '1' ? '' : 's'} in hospital`
  } catch {
    return undefined
  }
}
