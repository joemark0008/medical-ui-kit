import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  invoiceStatusIcon,
  invoiceStatusLabel,
  invoiceSummaryLabel,
} from '@/components/invoice-summary'
import {
  formatDate,
  formatMoney,
  invoiceTotals,
  type InvoiceRecord,
  type InvoiceStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Invoice Summary, receipt design: the same `InvoiceRecord` as `invoice-summary`, as a narrow
 * till receipt. A centred header (number, dates, payer), each charge as a two-column row (the
 * description left, the amount right, quantity × unit price and code under it), then subtotal,
 * covered by payer, patient share, payments and the balance due, all in monospaced figures,
 * and the status spelled out at the foot. Prints at 80 mm wide.
 */

/** Receipt words on top of the base's vocabulary (`invoiceSummaryLabel`). */
export const invoiceReceiptLabel = {
  ...invoiceSummaryLabel,
  receipt: 'Receipt',
  charges: 'Charges',
  totals: 'Totals',
  status: 'Status',
  print: 'Print',
} as const

const statusTone: Record<InvoiceStatus, string> = {
  draft: 'text-muted-foreground',
  issued: '',
  'partially-paid': '',
  paid: 'text-medkit-normal',
  overdue: 'text-medkit-critical',
  void: 'text-muted-foreground',
}

/**
 * Looks of the receipt. A variant changes the paper only: rows, words and figures are the same
 * in every one. To add a look, add a key here.
 */
export const invoiceSummaryReceiptVariants = cva(
  'flex w-full max-w-[22rem] min-w-0 flex-col print:w-[80mm] print:max-w-[80mm] print:shadow-none print:ring-0',
  {
    variants: {
      variant: {
        /** A paper slip on the card surface with a soft shadow, the house default. */
        default: 'bg-card text-card-foreground ring-foreground/10 rounded-sm shadow-md ring-1',
        /** A dashed outline only, like a tear-off slip. */
        outline: 'rounded-sm border border-dashed',
        /** No frame, no surface: for printing straight to a receipt printer. */
        plain: '',
      },
      /** Smaller type and tighter rows. */
      dense: {
        true: 'gap-2 px-3 py-3 text-xs',
        false: 'gap-3 px-5 py-5 text-sm',
      },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type InvoiceSummaryReceiptVariant = NonNullable<
  VariantProps<typeof invoiceSummaryReceiptVariants>['variant']
>

export interface InvoiceSummaryReceiptProps
  extends
    Omit<ComponentProps<'article'>, 'title'>,
    VariantProps<typeof invoiceSummaryReceiptVariants> {
  invoice: InvoiceRecord
  /** Locale for the amounts and dates. */
  locale?: string
  /** Clinic name, address or logo, printed above the receipt number. */
  header?: ReactNode
  /** Rendered under the receipt; hidden when printing. */
  actions?: ReactNode
  /** Adds a Print button that calls `window.print()`. */
  printable?: boolean
}

const rule = 'border-t border-dashed border-foreground/30'

export function InvoiceSummaryReceipt({
  invoice,
  locale,
  header,
  actions,
  printable = false,
  variant,
  dense,
  className,
  ...props
}: InvoiceSummaryReceiptProps) {
  const look: InvoiceSummaryReceiptVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const status = invoice.status
  const StatusIcon = invoiceStatusIcon[status]
  const totals = invoiceTotals(invoice)
  const money = (amount: number) => formatMoney(amount, invoice.currency, locale)
  const L = invoiceReceiptLabel

  const totalRows: { label: string; value: string; muted?: boolean; strong?: boolean }[] = [
    { label: L.subtotal, value: money(totals.subtotal) },
    ...(invoice.payerShare !== undefined
      ? [
          { label: L.payerShare, value: `−${money(totals.payerShare)}`, muted: true },
          { label: L.patientShare, value: money(totals.patientShare), strong: true },
        ]
      : []),
    ...(invoice.paid !== undefined
      ? [{ label: L.paid, value: `−${money(totals.paid)}`, muted: true }]
      : []),
  ]
  const nothingOwed = totals.balance === 0 && status !== 'draft'

  return (
    <article
      data-slot="invoice-summary-receipt"
      data-variant={look}
      data-dense={isDense ? 'true' : undefined}
      data-status={status}
      aria-labelledby={`${id}-title`}
      className={cn(invoiceSummaryReceiptVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <header className="flex flex-col items-center gap-1 text-center">
        {header ? <div data-slot="invoice-receipt-header">{header}</div> : null}
        <h2
          id={`${id}-title`}
          className={cn(
            'font-semibold tracking-[0.2em] uppercase',
            isDense ? 'text-sm' : 'text-base',
          )}
        >
          {L.receipt}
        </h2>
        <p className="font-mono tabular-nums">
          <span className="sr-only">{L.invoice} </span>
          {invoice.number}
        </p>
        <dl className="text-muted-foreground grid grid-cols-[auto_auto] justify-center gap-x-2">
          <dt>{L.issued}</dt>
          <dd className="text-foreground font-mono tabular-nums">
            {formatDate(invoice.issuedAt, locale)}
          </dd>
          {invoice.dueAt ? (
            <>
              <dt>{L.due}</dt>
              <dd className="text-foreground font-mono tabular-nums">
                {formatDate(invoice.dueAt, locale)}
              </dd>
            </>
          ) : null}
          {invoice.payerName ? (
            <>
              <dt>{L.payer}</dt>
              <dd className="text-foreground">{invoice.payerName}</dd>
            </>
          ) : null}
        </dl>
      </header>

      <div className={rule} />

      {invoice.lines.length === 0 ? (
        <p className="text-muted-foreground py-2 text-center">{L.noLines}</p>
      ) : (
        <ul aria-label={L.charges} className={cn('flex flex-col', isDense ? 'gap-1' : 'gap-2')}>
          {invoice.lines.map((line, index) => (
            <li
              key={line.id ?? index}
              data-slot="invoice-receipt-line"
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3"
            >
              <span className="[overflow-wrap:anywhere]">{line.description}</span>
              <span className="text-right font-mono tabular-nums">
                {money(line.quantity * line.unitAmount)}
              </span>
              <span className="text-muted-foreground col-span-2 font-mono text-[0.9em] tabular-nums">
                {line.quantity} × {money(line.unitAmount)}
                {line.code ? <span> · {line.code}</span> : null}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className={rule} />

      <dl aria-label={L.totals} className="flex flex-col gap-0.5">
        {totalRows.map((row) => (
          <div
            key={row.label}
            className={cn(
              'flex justify-between gap-3',
              row.muted && 'text-muted-foreground',
              row.strong && 'font-medium',
            )}
          >
            <dt>{row.label}</dt>
            <dd className="font-mono tabular-nums">{row.value}</dd>
          </div>
        ))}
        <div
          data-slot="invoice-receipt-balance"
          className={cn(
            'mt-1 flex justify-between gap-3 border-t-2 border-double pt-1.5 font-semibold uppercase',
            isDense ? 'text-sm' : 'text-base',
          )}
        >
          <dt>{L.balance}</dt>
          <dd className={cn('font-mono tabular-nums', !nothingOwed && 'normal-case')}>
            {nothingOwed ? L.nothingOwed : money(totals.balance)}
          </dd>
        </div>
      </dl>

      <div className={rule} />

      <p
        data-slot="invoice-receipt-status"
        data-status={status}
        className={cn(
          'flex items-center justify-center gap-1.5 font-semibold tracking-wider uppercase',
          statusTone[status],
        )}
      >
        <StatusIcon aria-hidden="true" className="size-4 shrink-0" />
        <span className="sr-only">{L.status}: </span>
        <span className={cn(status === 'void' && 'line-through')}>
          {invoiceStatusLabel[status]}
        </span>
      </p>

      {invoice.note ? (
        <p className="text-muted-foreground text-center text-[0.9em]">{invoice.note}</p>
      ) : null}

      {actions || printable ? (
        <div className="flex flex-wrap justify-center gap-2 pt-1 print:hidden">
          {actions}
          {printable ? (
            <Button type="button" variant="outline" size="sm" onClick={() => window.print()}>
              <Printer aria-hidden="true" data-icon="inline-start" />
              {L.print}
            </Button>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}
