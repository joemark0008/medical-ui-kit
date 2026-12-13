import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Phone, Star } from 'lucide-react'
import {
  emergencyContactCardLabel,
  summarizeEmergencyContacts,
} from '@/components/emergency-contact-card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { sortEmergencyContacts, type EmergencyContact } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Emergency Contact Card, list design: the same `EmergencyContact` records as
 * `emergency-contact-card`, as one ruled row per contact for side panels and handover sheets.
 * Name and relationship on the left, the call link prominent on the right with the number in
 * full, "Call first" in words for the primary; the alternate phone and language under the name.
 */

/**
 * Looks of the list. A variant changes the surface only; rows, words and behaviour are the same
 * in every one. The root carries `data-variant` and `data-dense`. To add a look, add a key here.
 */
export const emergencyContactCardListVariants = cva('flex min-w-0 flex-col text-sm', {
  variants: {
    variant: {
      /** Framed panel on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-lg border shadow-xs',
      /** No frame, no surface: straight into a sidebar or a sheet. */
      plain: '',
      /** A quiet muted band, for nesting inside a card. */
      muted: 'bg-muted/50 rounded-lg',
    },
    /** Tighter rows and a smaller call button. Same rows and words. */
    dense: { true: '', false: '' },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type EmergencyContactCardListVariant = NonNullable<
  VariantProps<typeof emergencyContactCardListVariants>['variant']
>

export interface EmergencyContactCardListProps
  extends
    Omit<ComponentProps<'section'>, 'title' | 'onSelect'>,
    VariantProps<typeof emergencyContactCardListVariants> {
  contacts: EmergencyContact[]
  /** `primary` (default): the primary contact first. `none`: the input order. */
  sort?: 'primary' | 'none'
  /** When given, each name is a button that reports the contact. */
  onSelect?: (contact: EmergencyContact) => void
  /** Heading. Defaults to "Emergency contacts". */
  title?: ReactNode
  /** Rendered at the end of the heading row. */
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, '')}`

export function EmergencyContactCardList({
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
}: EmergencyContactCardListProps) {
  const titleId = useId()
  const look: EmergencyContactCardListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const sorted = sort === 'primary' ? sortEmergencyContacts(contacts) : contacts
  const summary = loading ? '' : summarizeEmergencyContacts(contacts)
  const pad = isDense ? 'px-3' : 'px-4'
  const label = emergencyContactCardLabel

  return (
    <section
      aria-labelledby={titleId}
      aria-busy={loading || undefined}
      data-slot="emergency-contact-card-list"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(emergencyContactCardListVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className={cn('flex items-center gap-2', pad, isDense ? 'py-2' : 'py-3')}>
        <h3 id={titleId} className="font-semibold">
          {title ?? label.title}
        </h3>
        {summary ? <span className="text-muted-foreground text-xs">{summary}</span> : null}
        {actions ? <div className="ml-auto flex items-center gap-1">{actions}</div> : null}
      </div>

      {loading ? (
        <div className={cn('flex flex-col gap-3 border-t', pad, isDense ? 'py-2' : 'py-3')}>
          {Array.from({ length: loadingRows }, (_, i) => (
            <div
              key={i}
              data-slot="emergency-contact-card-list-skeleton"
              className="flex items-center gap-3"
            >
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-8 w-32 rounded-lg" />
            </div>
          ))}
        </div>
      ) : contacts.length === 0 ? (
        <p
          data-slot="emergency-contact-card-list-empty"
          className={cn('text-muted-foreground border-t', pad, isDense ? 'py-2' : 'py-3')}
        >
          {label.empty}
        </p>
      ) : (
        <ul aria-labelledby={titleId} className="divide-y border-t">
          {sorted.map((contact, index) => (
            <li
              key={contact.id ?? `${contact.name}-${index}`}
              data-slot="emergency-contact-card-list-contact"
              data-primary={contact.primary || undefined}
              className={cn(
                'flex flex-wrap items-center gap-x-3 gap-y-1.5',
                pad,
                isDense ? 'py-1.5' : 'py-2.5',
              )}
            >
              <div className="flex min-w-[10rem] flex-1 flex-col">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  {onSelect ? (
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => onSelect(contact)}
                      className="text-foreground h-auto justify-start p-0 text-left font-semibold whitespace-normal"
                    >
                      {contact.name}
                    </Button>
                  ) : (
                    <span className="font-semibold">{contact.name}</span>
                  )}
                  {contact.relationship ? (
                    <span className="text-muted-foreground text-xs">
                      <span>{contact.relationship}</span>
                    </span>
                  ) : null}
                </span>
                {contact.primary ? (
                  <span
                    data-slot="emergency-contact-card-list-primary"
                    className="text-medkit-normal flex items-center gap-1 text-xs font-semibold"
                  >
                    <Star aria-hidden="true" className="size-3 fill-current" />
                    {label.primary}
                  </span>
                ) : null}
                {contact.alternatePhone || contact.language ? (
                  <span className="text-muted-foreground flex flex-wrap items-center gap-x-3 text-xs">
                    {contact.alternatePhone ? (
                      <a
                        href={telHref(contact.alternatePhone)}
                        className="hover:text-foreground tabular-nums underline-offset-4 hover:underline"
                      >
                        <span className="sr-only">{label.alternatePhone} </span>
                        <span aria-hidden="true">Alt. </span>
                        {contact.alternatePhone}
                      </a>
                    ) : null}
                    {contact.language ? (
                      <span>
                        {label.language} {contact.language}
                      </span>
                    ) : null}
                  </span>
                ) : null}
              </div>
              <Button
                asChild
                variant={contact.primary ? 'default' : 'outline'}
                size={isDense ? 'sm' : 'default'}
                className="ml-auto tabular-nums"
              >
                <a
                  href={telHref(contact.phone)}
                  aria-label={`Call ${contact.name}, ${contact.phone}`}
                >
                  <Phone data-icon="inline-start" aria-hidden="true" />
                  {contact.phone}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
