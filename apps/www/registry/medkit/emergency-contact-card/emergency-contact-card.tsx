import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Languages, Mail, MapPin, Phone } from 'lucide-react'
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
import { formatAddress, sortEmergencyContacts, type EmergencyContact } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/** Words of the card. Edit here to change them everywhere. */
export const emergencyContactCardLabel = {
  title: 'Emergency contacts',
  primary: 'Call first',
  empty: 'No emergency contacts on file',
  phone: 'Phone',
  alternatePhone: 'Alternate phone',
  email: 'Email',
  address: 'Address',
  language: 'Speaks',
} as const

/**
 * Looks of the card. A variant changes the frame only: rows, words and behaviour are the same
 * in every one. Applied on the shadcn `Card`. To add a look, add a key here.
 */
export const emergencyContactCardVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** One line per contact: name, relationship and the first phone. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type EmergencyContactCardVariant = NonNullable<
  VariantProps<typeof emergencyContactCardVariants>['variant']
>

const rowPad = (dense: boolean) =>
  dense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'

function telHref(phone: string): string {
  return `tel:${phone.replace(/\s+/g, '')}`
}

export interface EmergencyContactItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  contact: EmergencyContact
  dense?: boolean
  /** When given, the name is a button that reports the contact. */
  onSelect?: (contact: EmergencyContact) => void
}

/** One contact row. Renders an `li`, so place it in a `ul`. */
export function EmergencyContactItem({
  contact,
  dense = false,
  onSelect,
  className,
  ...props
}: EmergencyContactItemProps) {
  const name = onSelect ? (
    <button
      type="button"
      onClick={() => onSelect(contact)}
      className="hover:bg-accent focus-visible:ring-ring/50 rounded text-left font-semibold outline-none focus-visible:ring-[3px]"
    >
      {contact.name}
    </button>
  ) : (
    <span className="font-semibold">{contact.name}</span>
  )

  const primary = contact.primary ? (
    <Badge
      variant="outline"
      data-slot="emergency-contact-primary"
      className="border-medkit-normal/40 bg-medkit-normal-soft text-medkit-normal h-5 px-1.5 text-[11px] font-semibold"
    >
      {emergencyContactCardLabel.primary}
    </Badge>
  ) : null

  const phoneLink = (phone: string, label: string) => (
    <a
      href={telHref(phone)}
      className="hover:text-foreground flex items-center gap-1 underline-offset-4 hover:underline"
    >
      <Phone aria-hidden="true" className="size-3" />
      <span className="sr-only">{label} </span>
      {phone}
    </a>
  )

  return (
    <li
      data-slot="emergency-contact"
      data-primary={contact.primary || undefined}
      className={cn('flex items-start gap-3', rowPad(dense), className)}
      {...props}
    >
      {dense ? (
        <span className="flex min-w-0 flex-1 items-baseline gap-2">
          <span className="min-w-0 shrink-0 truncate">{name}</span>
          {contact.relationship ? (
            <span className="text-muted-foreground min-w-0 truncate text-xs">
              {contact.relationship}
            </span>
          ) : null}
          <span className="ml-auto flex shrink-0 items-center gap-2 text-xs">
            {phoneLink(contact.phone, emergencyContactCardLabel.phone)}
            {primary}
          </span>
        </span>
      ) : (
        <span className="flex min-w-0 flex-1 items-start justify-between gap-3">
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">{name}</span>
            {contact.relationship ? <span className="text-sm">{contact.relationship}</span> : null}
            <span className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
              {phoneLink(contact.phone, emergencyContactCardLabel.phone)}
              {contact.alternatePhone
                ? phoneLink(contact.alternatePhone, emergencyContactCardLabel.alternatePhone)
                : null}
              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-foreground flex items-center gap-1 underline-offset-4 hover:underline"
                >
                  <Mail aria-hidden="true" className="size-3" />
                  <span className="sr-only">{emergencyContactCardLabel.email} </span>
                  {contact.email}
                </a>
              ) : null}
            </span>
            {contact.address ? (
              <span className="text-muted-foreground flex items-center gap-1 text-xs">
                <MapPin aria-hidden="true" className="size-3" />
                <span className="sr-only">{emergencyContactCardLabel.address} </span>
                {formatAddress(contact.address)}
              </span>
            ) : null}
            {contact.language ? (
              <span className="text-muted-foreground flex items-center gap-1 text-xs">
                <Languages aria-hidden="true" className="size-3" />
                {emergencyContactCardLabel.language} {contact.language}
              </span>
            ) : null}
            {contact.note ? (
              <span className="text-muted-foreground text-xs">{contact.note}</span>
            ) : null}
          </span>
          <span className="flex shrink-0 flex-col items-end gap-1">{primary}</span>
        </span>
      )}
    </li>
  )
}

export interface EmergencyContactCardProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof emergencyContactCardVariants> {
  contacts: EmergencyContact[]
  /** `primary` (default): the primary contact first. `none`: the input order. */
  sort?: 'primary' | 'none'
  onSelect?: (contact: EmergencyContact) => void
  /** Card title. Defaults to "Emergency contacts". */
  title?: ReactNode
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

/** Header line: "2 contacts". */
export function summarizeEmergencyContacts(contacts: EmergencyContact[]): string {
  if (contacts.length === 0) return ''
  return `${contacts.length} ${contacts.length === 1 ? 'contact' : 'contacts'}`
}

/**
 * The patient's emergency contacts, the one to call first on top, each with relationship,
 * phones, email, address and language. The empty state is explicit in words.
 */
export function EmergencyContactCard({
  contacts,
  sort = 'primary',
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 2,
  variant,
  dense,
  className,
  ...props
}: EmergencyContactCardProps) {
  const titleId = useId()
  const look: EmergencyContactCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const sorted = sort === 'primary' ? sortEmergencyContacts(contacts) : contacts
  const showList = !loading && sorted.length > 0
  const summary = loading ? '' : summarizeEmergencyContacts(contacts)

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="emergency-contact-card"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(
        emergencyContactCardVariants({ variant: look, dense: isDense }),
        !loading && 'pb-0',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? emergencyContactCardLabel.title}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {loading ? (
          <div className={cn('flex flex-col gap-3', rowPad(isDense))}>
            {Array.from({ length: loadingRows }, (_, i) => (
              <div key={i} data-slot="emergency-contact-skeleton" className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-36" />
                {isDense ? null : <Skeleton className="h-3 w-24" />}
              </div>
            ))}
          </div>
        ) : null}
        {!loading && contacts.length === 0 ? (
          <div className="border-t pb-(--card-spacing)">
            <p
              data-slot="emergency-contact-empty"
              className={cn('text-muted-foreground text-sm', rowPad(isDense))}
            >
              {emergencyContactCardLabel.empty}
            </p>
          </div>
        ) : null}
        {showList ? (
          <ul aria-labelledby={titleId} className="divide-y border-t">
            {sorted.map((contact, index) => (
              <EmergencyContactItem
                key={contact.id ?? `${contact.name}-${index}`}
                contact={contact}
                dense={isDense}
                onSelect={onSelect}
              />
            ))}
          </ul>
        ) : null}
      </CardContent>
    </Card>
  )
}
