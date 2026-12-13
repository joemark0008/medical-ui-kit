import type { ComponentProps, ComponentType, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Mail, Phone, Siren } from 'lucide-react'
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
 * Site Footer (compact): the compact design of the site footer, for app-like sites and long
 * pages that need a short close. Two lines: the brand, every link group as one inline
 * navigation and the social links; then contact as call and mail links, hours, copyright,
 * the legal links and the note. Still the page's `contentinfo` landmark with named
 * navigations. Takes the same props as `site-footer`; `description` and the brand tagline are
 * not shown in this design.
 */

/*
 * Vocabulary. Edit the words here to match your site (the same words as `siteFooterLabel`).
 */
export const siteFooterCompactLabel = {
  /** Accessible name of the inline navigation that holds every link group. */
  links: 'Footer',
  /** Read before the phone number. */
  call: 'Call',
  contact: 'Contact',
  hours: 'Hours',
  emergency: 'Emergency',
  email: 'Email',
  address: 'Address',
  social: 'Follow us',
  legal: 'Legal',
  closed: 'Closed',
}

export const siteFooterCompactVariants = cva('w-full', {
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
      true: 'py-3 text-xs',
      false: 'py-5 text-sm',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type SiteFooterCompactVariant = NonNullable<
  VariantProps<typeof siteFooterCompactVariants>['variant']
>

/** Same shape as `SiteFooterContact` in `site-footer`. */
export interface SiteFooterCompactContact {
  phone?: string
  emergencyPhone?: string
  email?: string
  address?: Address
}

/** Same shape as `SiteFooterSocial` in `site-footer`. */
export interface SiteFooterCompactSocial {
  /** The network's name ("Facebook"); the accessible name of the link. */
  label: string
  href: string
  icon?: ComponentType<{ className?: string }>
}

/** The same props as `SiteFooterProps`, so the two designs swap without reshaping data. */
export interface SiteFooterCompactProps
  extends ComponentProps<'footer'>, VariantProps<typeof siteFooterCompactVariants> {
  brand: SiteBrand
  /** Accepted for parity with `site-footer`; not shown in this design. */
  description?: string
  /** Link groups; their items join one inline navigation, each link once. */
  groups?: NavGroup[]
  contact?: SiteFooterCompactContact
  /** One line of hours ("Mon–Fri 08:00–17:00, Sat 09:00–12:00"). */
  hoursSummary?: string
  /** Full weekly hours, summarised on one line; `hoursSummary` wins when both are given. */
  hours?: OpeningHours
  social?: SiteFooterCompactSocial[]
  /** Privacy, accessibility, notice of privacy practices, terms. */
  legal?: NavItem[]
  /** "© 2026 Sampaguita Medical Center". */
  copyright?: string
  /** Shown last, muted ("This site provides general information, not medical advice."). */
  note?: string
  /** Rendered after the social links (newsletter form, app badges). */
  children?: ReactNode
}

export function SiteFooterCompact({
  brand,
  description: _description,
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
}: SiteFooterCompactProps) {
  const look: SiteFooterCompactVariant = variant ?? 'default'
  const isDense = dense ?? false
  const inverted = look === 'inverted'
  const muted = inverted ? 'text-sidebar-foreground/70' : 'text-muted-foreground'
  const links = uniqueItems(groups.flatMap((group) => group.items))
  const hasContact = Boolean(
    contact && (contact.phone || contact.emergencyPhone || contact.email || contact.address),
  )
  const hoursLine = hoursSummary ?? (hours ? siteFooterCompactHours(hours) : undefined)
  const hasSecondLine = Boolean(
    hasContact || hoursLine || hours?.emergency || copyright || legal.length > 0 || note,
  )

  return (
    <footer
      data-slot="site-footer-compact"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(siteFooterCompactVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className={cn('flex flex-col px-4', isDense ? 'gap-2' : 'gap-3')}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Brand brand={brand} inverted={inverted} dense={isDense} />
          {links.length > 0 ? (
            <nav aria-label={siteFooterCompactLabel.links} className="min-w-0">
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {links.map((item) => (
                  <li key={item.id}>
                    <FooterLink item={item} muted={muted} />
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          {social.length > 0 || children ? (
            <div className="flex flex-wrap items-center gap-2 md:ml-auto">
              {social.length > 0 ? (
                <ul aria-label={siteFooterCompactLabel.social} className="flex flex-wrap gap-1">
                  {social.map((entry) => {
                    const Icon = entry.icon
                    return (
                      <li key={entry.label}>
                        <a
                          href={entry.href}
                          aria-label={entry.label}
                          className={cn(
                            'focus-visible:ring-ring/50 inline-flex items-center justify-center rounded-md outline-none focus-visible:ring-[3px]',
                            isDense ? 'size-6' : 'size-7',
                            inverted ? 'hover:bg-sidebar-accent' : 'hover:bg-muted',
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
          ) : null}
        </div>

        {hasSecondLine ? (
          <div
            className={cn(
              'flex flex-wrap items-center gap-x-4 gap-y-1 text-xs',
              (links.length > 0 || social.length > 0) && 'border-t pt-2',
              inverted && 'border-sidebar-border',
              muted,
            )}
          >
            {hasContact && contact ? (
              <section
                aria-label={siteFooterCompactLabel.contact}
                className="flex flex-wrap items-center gap-x-4 gap-y-1"
              >
                {contact.phone ? (
                  <a
                    href={`tel:${digits(contact.phone)}`}
                    aria-label={`${siteFooterCompactLabel.call} ${contact.phone}`}
                    className="hover:text-foreground inline-flex items-center gap-1 hover:underline"
                  >
                    <Phone aria-hidden="true" className="size-3.5" />
                    <span className="whitespace-nowrap">{contact.phone}</span>
                  </a>
                ) : null}
                {contact.emergencyPhone ? (
                  <a
                    href={`tel:${digits(contact.emergencyPhone)}`}
                    aria-label={`${siteFooterCompactLabel.emergency} ${contact.emergencyPhone}`}
                    className={cn(
                      'inline-flex items-center gap-1 font-medium hover:underline',
                      !inverted && 'text-medkit-critical',
                    )}
                  >
                    <Siren aria-hidden="true" className="size-3.5" />
                    <span>{siteFooterCompactLabel.emergency}</span>
                    <span className="whitespace-nowrap tabular-nums">{contact.emergencyPhone}</span>
                  </a>
                ) : null}
                {contact.email ? (
                  <a
                    href={`mailto:${contact.email}`}
                    aria-label={`${siteFooterCompactLabel.email} ${contact.email}`}
                    className="hover:text-foreground inline-flex items-center gap-1 hover:underline"
                  >
                    <Mail aria-hidden="true" className="size-3.5" />
                    <span>{contact.email}</span>
                  </a>
                ) : null}
                {contact.address ? (
                  <address className="not-italic">
                    <span className="sr-only">{siteFooterCompactLabel.address}: </span>
                    {formatAddress(contact.address)}
                  </address>
                ) : null}
              </section>
            ) : null}
            {hoursLine ? (
              <p>
                <span className="font-medium">{siteFooterCompactLabel.hours}:</span>{' '}
                <span>{hoursLine}</span>
              </p>
            ) : null}
            {hours?.emergency ? <p className="font-medium">{hours.emergency}</p> : null}
            {copyright ? <p>{copyright}</p> : null}
            {legal.length > 0 ? (
              <nav aria-label={siteFooterCompactLabel.legal}>
                <ul className="flex flex-wrap gap-x-3 gap-y-1">
                  {legal.map((item) => (
                    <li key={item.id}>
                      <FooterLink item={item} muted={muted} />
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
            {note ? <p className="basis-full">{note}</p> : null}
          </div>
        ) : null}
      </div>
    </footer>
  )
}

function digits(phone: string): string {
  return phone.replace(/[^+\d]/g, '')
}

/** Items of every group in order, each id once. */
function uniqueItems(items: NavItem[]): NavItem[] {
  const seen = new Set<string>()
  return items.filter((item) => (seen.has(item.id) ? false : (seen.add(item.id), true)))
}

/** "Mon–Fri 08:00–17:00 · Sat 09:00–12:00 · Sun Closed": runs of days with the same hours. */
export function siteFooterCompactHours(hours: OpeningHours): string {
  const runs: { from: string; to: string; text: string }[] = []
  for (const day of weekdays) {
    const text = formatHoursRanges(
      hours.regular.find((entry) => entry.day === day)?.ranges ?? [],
      undefined,
      siteFooterCompactLabel.closed,
    )
    const last = runs[runs.length - 1]
    if (last && last.text === text) last.to = weekdayShortLabel[day]
    else runs.push({ from: weekdayShortLabel[day], to: weekdayShortLabel[day], text })
  }
  return runs
    .map((run) => `${run.from === run.to ? run.from : `${run.from}–${run.to}`} ${run.text}`)
    .join(' · ')
}

function Brand({
  brand,
  inverted,
  dense,
}: {
  brand: SiteBrand
  inverted: boolean
  dense: boolean
}): ReactNode {
  const Icon = brand.icon
  const body = brand.logoUrl ? (
    <img
      src={brand.logoUrl}
      alt={brand.logoAlt ?? brand.name}
      className={cn('w-auto', dense ? 'h-5' : 'h-6')}
    />
  ) : (
    <>
      {Icon ? (
        <span
          className={cn(
            'flex items-center justify-center rounded-md',
            dense ? 'size-5' : 'size-6',
            inverted
              ? 'bg-sidebar-primary text-sidebar-primary-foreground'
              : 'bg-primary text-primary-foreground',
          )}
        >
          <Icon aria-hidden="true" className={dense ? 'size-3' : 'size-3.5'} />
        </span>
      ) : null}
      <span className="font-semibold">{brand.name}</span>
    </>
  )
  const className =
    'inline-flex items-center gap-2 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'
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
