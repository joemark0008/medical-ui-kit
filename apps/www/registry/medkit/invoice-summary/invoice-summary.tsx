import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  Ban,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CirclePercent,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  formatDate,
  formatMoney,
  invoiceStatusLabel,
  invoiceTotals,
  type InvoiceRecord,
  type InvoiceStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const invoiceSummaryLabel = {
  invoice: 'Invoice',
  issued: 'Issued',
  due: 'Due',
  payer: 'Payer',
  description: 'Description',
  code: 'Code',
  quantity: 'Qty',
  unitAmount: 'Unit',
  amount: 'Amount',
  subtotal: 'Subtotal',
  payerShare: 'Covered by payer',
  patientShare: 'Patient share',
  paid: 'Paid',
  balance: 'Balance due',
  nothingOwed: 'Nothing owed',
  note: 'Note',
  noLines: 'No charges',
} as const

export { invoiceStatusLabel }

/** Icon per status: the non-colour cue next to the word. */
export const invoiceStatusIcon: Record<InvoiceStatus, LucideIcon> = {
  draft: CircleDashed,
  issued: CircleDot,
  'partially-paid': CirclePercent,
  paid: CircleCheck,
  overdue: TriangleAlert,
  void: Ban,
}

const statusClass: Record<InvoiceStatus, string> = {
  draft: '',
  issued: '',
  'partially-paid': '',
  paid: 'text-medkit-normal border-medkit-normal',
  overdue: 'text-medkit-critical border-medkit-critical',
  void: 'text-muted-foreground line-through',
}

/**
 * Looks of the document. A variant changes the frame only: lines, words and totals are the
 * same in every one. To add a look, add a key here.
 */
export const invoiceSummaryVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page or a print view. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Smaller type and tighter rows. */
    dense: {
      true: 'gap-4 text-sm [&_td]:py-1.5 [&_th]:h-8',
      false: 'gap-6',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type InvoiceSummaryVariant = NonNullable<
  VariantProps<typeof invoiceSummaryVariants>['variant']
>

export interface InvoiceSummaryProps
  extends Omit<ComponentProps<'article'>, 'title'>, VariantProps<typeof invoiceSummaryVariants> {
  invoice: InvoiceRecord
  /** Locale for the amounts and dates. */
  locale?: string
  /** Rendered in the header, after the status. */
  actions?: ReactNode
}

const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

/**
 * A bill as a document: number, status in words with an icon, dates, payer, the charge lines
 * and the totals from `invoiceTotals`, with the balance due emphasised or "Nothing owed".
 */
export function InvoiceSummary({
  invoice,
  locale,
  actions,
  variant,
  dense,
  className,
  ...props
}: InvoiceSummaryProps) {
  const look: InvoiceSummaryVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const status = invoice.status
  const StatusIcon = invoiceStatusIcon[status]
  const totals = invoiceTotals(invoice)
  const money = (amount: number) => formatMoney(amount, invoice.currency, locale)

  const totalRows: { label: string; value: string; muted?: boolean }[] = [
    { label: invoiceSummaryLabel.subtotal, value: money(totals.subtotal) },
    ...(invoice.payerShare !== undefined
      ? [
          {
            label: invoiceSummaryLabel.payerShare,
            value: `− ${money(totals.payerShare)}`,
            muted: true,
          },
          { label: invoiceSummaryLabel.patientShare, value: money(totals.patientShare) },
        ]
      : []),
    ...(invoice.paid !== undefined
      ? [{ label: invoiceSummaryLabel.paid, value: `− ${money(totals.paid)}`, muted: true }]
      : []),
  ]

  return (
    <article
      data-slot="invoice-summary"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      aria-labelledby={`${id}-title`}
      className={cn(invoiceSummaryVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2
            id={`${id}-title`}
            className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-xl')}
          >
            {invoiceSummaryLabel.invoice} {invoice.number}
          </h2>
          <dl className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <div className="flex gap-1">
              <dt>{invoiceSummaryLabel.issued}</dt>
              <dd className="text-foreground">{formatDate(invoice.issuedAt, locale)}</dd>
            </div>
            {invoice.dueAt ? (
              <div className="flex gap-1">
                <dt>{invoiceSummaryLabel.due}</dt>
                <dd className="text-foreground">{formatDate(invoice.dueAt, locale)}</dd>
              </div>
            ) : null}
            {invoice.payerName ? (
              <div className="flex gap-1">
                <dt>{invoiceSummaryLabel.payer}</dt>
                <dd className="text-foreground">{invoice.payerName}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" data-status={status} className={statusClass[status]}>
            <StatusIcon aria-hidden="true" data-icon="inline-start" />
            {invoiceStatusLabel[status]}
          </Badge>
          {actions}
        </div>
      </header>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={headClass}>{invoiceSummaryLabel.description}</TableHead>
            <TableHead className={headClass}>{invoiceSummaryLabel.code}</TableHead>
            <TableHead className={cn(headClass, 'text-right')}>
              {invoiceSummaryLabel.quantity}
            </TableHead>
            <TableHead className={cn(headClass, 'text-right')}>
              {invoiceSummaryLabel.unitAmount}
            </TableHead>
            <TableHead className={cn(headClass, 'text-right')}>
              {invoiceSummaryLabel.amount}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoice.lines.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-muted-foreground h-16 text-center">
                {invoiceSummaryLabel.noLines}
              </TableCell>
            </TableRow>
          ) : (
            invoice.lines.map((line, index) => (
              <TableRow key={line.id ?? index}>
                <TableCell className="font-medium whitespace-normal">{line.description}</TableCell>
                <TableCell className="text-muted-foreground tabular-nums">
                  {line.code ?? '—'}
                </TableCell>
                <TableCell className="text-right tabular-nums">{line.quantity}</TableCell>
                <TableCell className="text-right tabular-nums">{money(line.unitAmount)}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {money(line.quantity * line.unitAmount)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <dl className="ml-auto flex w-full max-w-xs flex-col gap-1">
        {totalRows.map((row) => (
          <div
            key={row.label}
            className={cn('flex justify-between gap-4', row.muted && 'text-muted-foreground')}
          >
            <dt>{row.label}</dt>
            <dd className="tabular-nums">{row.value}</dd>
          </div>
        ))}
        <div
          data-slot="invoice-summary-balance"
          className={cn(
            'mt-1 flex justify-between gap-4 border-t pt-2 font-semibold',
            isDense ? 'text-base' : 'text-lg',
          )}
        >
          <dt>{invoiceSummaryLabel.balance}</dt>
          <dd className="tabular-nums">
            {totals.balance === 0 && status !== 'draft'
              ? invoiceSummaryLabel.nothingOwed
              : money(totals.balance)}
          </dd>
        </div>
      </dl>

      {invoice.note ? (
        <p className="text-muted-foreground text-sm">
          <span className="text-foreground font-medium">{invoiceSummaryLabel.note}: </span>
          {invoice.note}
        </p>
      ) : null}
    </article>
  )
}
