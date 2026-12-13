import type { ComponentProps, ComponentType, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  formatAddress,
  formatHoursRanges,
  weekdayShortLabel,
  weekdays,
  type Address,
  type NavGroup,
  type NavItem,
  type OpeningHours,
  type SiteBrand,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Site Footer: the public site's closing landmark. Brand, link groups (each its own `nav`),
 * contact facts with call and mail links, an hours summary, social links with accessible
 * names, the legal links (privacy, accessibility, notice of privacy practices), a copyright
 * line and a note ("general information, not medical advice").
 */

/*
 * Vocabulary. Edit the words here to match your site.
 */
export const siteFooterLabel = {
  contact: 'Contact',
  hours: 'Hours',
  phone: 'Phone',
  emergency: 'Emergency',
  email: 'Email',
  address: 'Address',
  social: 'Follow us',
  legal: 'Legal',
  closed: 'Closed',
}

export const siteFooterVariants = cva('w-full', {
  variants: {
    variant: {
      /** Muted band with a rule above, the house default. */
      default: 'bg-muted/40 border-t',
      /** Page surface with a rule above. */
      plain: 'bg-background border-t',
      /** The sidebar surface, for a dark footer on a light site when the theme sets one. */
      inverted: 'bg-sidebar text-sidebar-foreground',
    },
    /** Tighter spacing and smaller type. */
    dense: {
      true: 'py-6 text-sm',
      false: 'py-10 md:py-14',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type SiteFooterVariant = NonNullable<VariantProps<typeof siteFooterVariants>['variant']>

export interface SiteFooterContact {
  phone?: string
  emergencyPhone?: string
  email?: string
  address?: Address
}

export interface SiteFooterSocial {
  /** The network's name ("Facebook"); the accessible name of the link. */
  label: string
  href: string
  icon?: ComponentType<{ className?: string }>
}

export interface SiteFooterProps
  extends ComponentProps<'footer'>, VariantProps<typeof siteFooterVariants> {
  brand: SiteBrand
  /** Short line under the brand. */
  description?: string
  /** Link columns; each becomes a `nav` named by its label. */
  groups?: NavGroup[]
  contact?: SiteFooterContact
  /** One line of hours ("Mon–Fri 08:00–17:00, Sat 09:00–12:00"). */
  hoursSummary?: string
  /** Full weekly hours, rendered as compact lines; `hoursSummary` wins when both are given. */
  hours?: OpeningHours
  social?: SiteFooterSocial[]
  /** Privacy, accessibility, notice of privacy practices, terms. */
  legal?: NavItem[]
  /** "© 2026 Sampaguita Medical Center". */
  copyright?: string
  /** Shown last, muted ("This site provides general information, not medical advice."). */
  note?: string
  /** Rendered after the brand column (newsletter form, app badges). */
  children?: ReactNode
}

export function SiteFooter({
  brand,
  description,
  groups = [],
  contact,
  hoursSummary,
  hours,
  social = [],
  legal = [],
  copyright,
  note,
  variant,
  dense,
  className,
  children,
  ...props
}: SiteFooterProps) {
  const look: SiteFooterVariant = variant ?? 'default'
  const isDense = dense ?? false
  const muted = look === 'inverted' ? 'text-sidebar-foreground/70' : 'text-muted-foreground'
  const hasContact = Boolean(
    contact && (contact.phone || contact.emergencyPhone || contact.email || contact.address),
  )
  const hasHours = Boolean(hoursSummary || hours)
  const columns = groups.length + (hasContact || hasHours ? 1 : 0)

  return (
    <footer
      data-slot="site-footer"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(siteFooterVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className={cn('flex flex-col px-4', isDense ? 'gap-6' : 'gap-10')}>
        <div
          className={cn(
            'grid gap-8',
            columns > 0 &&
              'md:grid-cols-[minmax(0,1.5fr)_repeat(var(--site-footer-columns),minmax(0,1fr))]',
          )}
          style={{ '--site-footer-columns': columns } as React.CSSProperties}
        >
          <div className="flex flex-col gap-3">
            <Brand brand={brand} inverted={look === 'inverted'} />
            {description ? <p className={cn('max-w-sm text-sm', muted)}>{description}</p> : null}
            {social.length > 0 ? (
              <ul aria-label={siteFooterLabel.social} className="flex flex-wrap gap-2">
                {social.map((entry) => {
                  const Icon = entry.icon
                  return (
                    <li key={entry.label}>
                      <a
                        href={entry.href}
                        aria-label={entry.label}
                        className={cn(
                          'focus-visible:ring-ring/50 inline-flex size-8 items-center justify-center rounded-md border outline-none focus-visible:ring-[3px]',
                          look === 'inverted'
                            ? 'border-sidebar-border hover:bg-sidebar-accent'
                            : 'hover:bg-muted',
                        )}
                      >
                        {Icon ? (
                          <Icon aria-hidden="true" className="size-4" />
                        ) : (
                          <span aria-hidden="true" className="text-xs font-semibold">
                            {entry.label.slice(0, 2)}
                          </span>
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            ) : null}
            {children}
          </div>

          {groups.map((group, index) => {
            const heading = group.label ?? `Links ${index + 1}`
            return (
              <nav key={group.id ?? heading} aria-label={heading} className="flex flex-col gap-2">
                <h2 className="text-sm font-semibold">{heading}</h2>
                <ul className="flex flex-col gap-1.5">
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <FooterLink item={item} muted={muted} />
                    </li>
                  ))}
                </ul>
              </nav>
            )
          })}

          {hasContact || hasHours ? (
            <div className="flex flex-col gap-4">
              {hasContact && contact ? (
                <section aria-label={siteFooterLabel.contact} className="flex flex-col gap-2">
                  <h2 className="text-sm font-semibold">{siteFooterLabel.contact}</h2>
                  <dl className="flex flex-col gap-1.5 text-sm">
                    {contact.phone ? (
                      <Fact label={siteFooterLabel.phone} muted={muted}>
                        <a href={`tel:${digits(contact.phone)}`} className="hover:underline">
                          {contact.phone}
                        </a>
                      </Fact>
                    ) : null}
                    {contact.emergencyPhone ? (
                      <Fact label={siteFooterLabel.emergency} muted={muted}>
                        <a
                          href={`tel:${digits(contact.emergencyPhone)}`}
                          className="font-medium hover:underline"
                        >
                          {contact.emergencyPhone}
                        </a>
                      </Fact>
                    ) : null}
                    {contact.email ? (
                      <Fact label={siteFooterLabel.email} muted={muted}>
                        <a href={`mailto:${contact.email}`} className="hover:underline">
                          {contact.email}
                        </a>
                      </Fact>
                    ) : null}
                    {contact.address ? (
                      <Fact label={siteFooterLabel.address} muted={muted}>
                        <span className="whitespace-pre-line">
                          {formatAddress(contact.address, 'lines')}
                        </span>
                      </Fact>
                    ) : null}
                  </dl>
                </section>
              ) : null}
              {hasHours ? (
                <section aria-label={siteFooterLabel.hours} className="flex flex-col gap-2">
                  <h2 className="text-sm font-semibold">{siteFooterLabel.hours}</h2>
                  {hoursSummary ? (
                    <p className={cn('text-sm', muted)}>{hoursSummary}</p>
                  ) : hours ? (
                    <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
                      {weekdays.map((day) => (
                        <div key={day} className="contents">
                          <dt className={muted}>{weekdayShortLabel[day]}</dt>
                          <dd className="tabular-nums">
                            {formatHoursRanges(
                              hours.regular.find((entry) => entry.day === day)?.ranges ?? [],
                              undefined,
                              siteFooterLabel.closed,
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {hours?.emergency ? (
                    <p className="text-sm font-medium">{hours.emergency}</p>
                  ) : null}
                </section>
              ) : null}
            </div>
          ) : null}
        </div>

        {legal.length > 0 || copyright || note ? (
          <div
            className={cn(
              'flex flex-col gap-3 border-t pt-6 text-xs',
              look === 'inverted' && 'border-sidebar-border',
              muted,
            )}
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              {copyright ? <p>{copyright}</p> : null}
              {legal.length > 0 ? (
                <nav aria-label={siteFooterLabel.legal}>
                  <ul className="flex flex-wrap gap-x-4 gap-y-1">
                    {legal.map((item) => (
                      <li key={item.id}>
                        <FooterLink item={item} muted={muted} />
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
            {note ? <p className="max-w-prose">{note}</p> : null}
          </div>
        ) : null}
      </div>
    </footer>
  )
}

function digits(phone: string): string {
  return phone.replace(/[^+\d]/g, '')
}

function Brand({ brand, inverted }: { brand: SiteBrand; inverted: boolean }) {
  const Icon = brand.icon
  const body = brand.logoUrl ? (
    <img src={brand.logoUrl} alt={brand.logoAlt ?? brand.name} className="h-8 w-auto" />
  ) : (
    <>
      {Icon ? (
        <span
          className={cn(
            'flex size-8 items-center justify-center rounded-md',
            inverted
              ? 'bg-sidebar-primary text-sidebar-primary-foreground'
              : 'bg-primary text-primary-foreground',
          )}
        >
          <Icon aria-hidden="true" className="size-4" />
        </span>
      ) : null}
      <span className="flex flex-col leading-tight">
        <span className="font-semibold">{brand.name}</span>
        {brand.tagline ? <span className="text-xs opacity-70">{brand.tagline}</span> : null}
      </span>
    </>
  )
  const className =
    'inline-flex items-center gap-2 self-start rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'
  return brand.href ? (
    <a href={brand.href} className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  )
}

function FooterLink({ item, muted }: { item: NavItem; muted: string }) {
  return (
    <a
      href={item.href ?? '#'}
      aria-disabled={item.disabled || undefined}
      className={cn('hover:text-foreground rounded-sm hover:underline', muted)}
    >
      {item.label}
    </a>
  )
}

function Fact({ label, muted, children }: { label: string; muted: string; children: ReactNode }) {
  return (
    <div className="flex gap-2">
      <dt className={cn('w-20 shrink-0', muted)}>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
