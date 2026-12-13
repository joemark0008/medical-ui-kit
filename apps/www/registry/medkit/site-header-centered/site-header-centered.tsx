import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Menu, Phone, Siren } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import type { NavItem, SiteBrand } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Site Header (centred): the centred design of the site header. The brand sits centred on its
 * own row with the phone on one side and the emergency line and call to action on the other;
 * the main navigation is centred on a second row, with the same one-level dropdowns as the
 * base. Below the `md` breakpoint the navigation, phone and call to action move into the same
 * drawer behind a labelled menu button. Takes the same props as `site-header`.
 */

/*
 * Vocabulary. Edit the words here to match your site.
 */
export const siteHeaderCenteredLabel = {
  /** Accessible name of the main navigation landmark. */
  navigation: 'Main',
  /** Accessible name of the menu button on small screens. */
  openMenu: 'Open menu',
  /** Read before the phone number. */
  call: 'Call',
  /** Shown before the emergency number when `emergency.label` is not given. */
  emergency: 'Emergency',
}

export const siteHeaderCenteredVariants = cva('w-full', {
  variants: {
    variant: {
      /** Page surface with a rule underneath, the house default. */
      default: 'bg-background border-b',
      /** Muted band. */
      muted: 'bg-muted/40 border-b',
      /** No surface and no rules: for a hero that carries its own background. */
      plain: '',
    },
    /** Shorter rows and a smaller brand. */
    dense: {
      true: 'text-sm',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type SiteHeaderCenteredVariant = NonNullable<
  VariantProps<typeof siteHeaderCenteredVariants>['variant']
>

/** Same shape as `SiteHeaderAction` in `site-header`. */
export interface SiteHeaderCenteredAction {
  label: string
  href: string
}

/** Same shape as `SiteHeaderEmergency` in `site-header`. */
export interface SiteHeaderCenteredEmergency {
  /** Defaults to `siteHeaderCenteredLabel.emergency`. */
  label?: string
  phone: string
}

export type SiteHeaderCenteredNavigateHandler = (
  item: NavItem,
  event: MouseEvent<HTMLElement>,
) => void

/** The same props as `SiteHeaderProps`, so the two designs swap without reshaping data. */
export interface SiteHeaderCenteredProps
  extends ComponentProps<'header'>, VariantProps<typeof siteHeaderCenteredVariants> {
  brand: SiteBrand
  /** Main navigation; an item with `items` opens a dropdown of them. */
  items: NavItem[]
  /** Main phone number, shown as a call link. */
  phone?: string
  /** A separate emergency line, shown with the word "Emergency" (or `label`). */
  emergency?: SiteHeaderCenteredEmergency
  /** The call to action ("Book an appointment"), a link styled as the primary button. */
  cta?: SiteHeaderCenteredAction
  /** Id of the item for the current page; marked with `aria-current`. */
  currentId?: string
  /** Keep the header at the top while the page scrolls. */
  sticky?: boolean
  /** Rendered before the call to action (language switch, search, sign in). */
  actions?: ReactNode
  /** Called when a navigation item is chosen; call `preventDefault` to route client-side. */
  onNavigate?: SiteHeaderCenteredNavigateHandler
}

export function SiteHeaderCentered({
  brand,
  items,
  phone,
  emergency,
  cta,
  currentId,
  sticky = false,
  actions,
  onNavigate,
  variant,
  dense,
  className,
  ...props
}: SiteHeaderCenteredProps) {
  const look: SiteHeaderCenteredVariant = variant ?? 'default'
  const isDense = dense ?? false
  const hasDrawer = items.length > 0 || phone || cta || emergency

  return (
    <header
      data-slot="site-header-centered"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(
        siteHeaderCenteredVariants({ variant: look, dense: isDense }),
        sticky && 'sticky top-0 z-40',
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-4',
          isDense ? 'min-h-12 py-1.5' : 'min-h-16 py-3',
        )}
      >
        <div className="flex min-w-0 items-center justify-start gap-2">
          {phone ? <CallLink phone={phone} className="hidden md:inline-flex" /> : null}
        </div>

        <Brand brand={brand} dense={isDense} />

        <div className="flex min-w-0 items-center justify-end gap-2">
          {emergency ? <EmergencyLine emergency={emergency} className="hidden lg:flex" /> : null}
          {actions}
          {cta ? (
            <Button asChild size={isDense ? 'sm' : 'default'} className="hidden md:inline-flex">
              <a href={cta.href}>{cta.label}</a>
            </Button>
          ) : null}

          {hasDrawer ? (
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="md:hidden"
                  aria-label={siteHeaderCenteredLabel.openMenu}
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle>{brand.name}</SheetTitle>
                  <SheetDescription className="sr-only">
                    {siteHeaderCenteredLabel.navigation}
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-4 px-4 pb-4">
                  {items.length > 0 ? (
                    <nav aria-label={siteHeaderCenteredLabel.navigation}>
                      <ul className="flex flex-col gap-0.5">
                        {items.map((item) => (
                          <li key={item.id}>
                            {item.items && item.items.length > 0 ? (
                              <>
                                <span className="text-muted-foreground block px-2 pt-2 pb-1 text-xs font-medium">
                                  {item.label}
                                </span>
                                <ul className="flex flex-col gap-0.5">
                                  {item.items.map((sub) => (
                                    <li key={sub.id}>
                                      <DrawerLink
                                        item={sub}
                                        currentId={currentId}
                                        onNavigate={onNavigate}
                                      />
                                    </li>
                                  ))}
                                </ul>
                              </>
                            ) : (
                              <DrawerLink
                                item={item}
                                currentId={currentId}
                                onNavigate={onNavigate}
                              />
                            )}
                          </li>
                        ))}
                      </ul>
                    </nav>
                  ) : null}
                  {emergency ? <EmergencyLine emergency={emergency} /> : null}
                  {phone ? <CallLink phone={phone} className="justify-start" /> : null}
                  {cta ? (
                    <Button asChild>
                      <a href={cta.href}>{cta.label}</a>
                    </Button>
                  ) : null}
                </div>
              </SheetContent>
            </Sheet>
          ) : null}
        </div>
      </div>

      {items.length > 0 ? (
        <div
          className={cn(
            'hidden justify-center px-4 md:flex',
            isDense ? 'py-0.5' : 'py-1.5',
            look !== 'plain' && 'border-t',
          )}
        >
          <NavigationMenu viewport={false} aria-label={siteHeaderCenteredLabel.navigation}>
            <NavigationMenuList className="flex-wrap justify-center">
              {items.map((item) => (
                <NavigationMenuItem key={item.id}>
                  {item.items && item.items.length > 0 ? (
                    <>
                      <NavigationMenuTrigger disabled={item.disabled}>
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid w-56 gap-0.5">
                          {item.items.map((sub) => (
                            <li key={sub.id}>
                              <MenuLink item={sub} currentId={currentId} onNavigate={onNavigate} />
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <MenuLink
                      item={item}
                      currentId={currentId}
                      onNavigate={onNavigate}
                      className={navigationMenuTriggerStyle()}
                    />
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      ) : null}
    </header>
  )
}

function Brand({ brand, dense }: { brand: SiteBrand; dense: boolean }) {
  const Icon = brand.icon
  const body = brand.logoUrl ? (
    <img
      src={brand.logoUrl}
      alt={brand.logoAlt ?? brand.name}
      className={cn('w-auto', dense ? 'h-7' : 'h-10')}
    />
  ) : (
    <>
      {Icon ? (
        <span
          className={cn(
            'bg-primary text-primary-foreground flex shrink-0 items-center justify-center rounded-md',
            dense ? 'size-6' : 'size-9',
          )}
        >
          <Icon aria-hidden="true" className={dense ? 'size-3.5' : 'size-5'} />
        </span>
      ) : null}
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={cn('line-clamp-2 font-semibold text-balance', dense ? 'text-sm' : 'text-lg')}
        >
          {brand.name}
        </span>
        {brand.tagline && !dense ? (
          <span className="text-muted-foreground hidden text-xs sm:block">{brand.tagline}</span>
        ) : null}
      </span>
    </>
  )
  const className =
    'flex max-w-xs min-w-0 items-center justify-center gap-2 rounded-md text-center outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'
  return brand.href ? (
    <a href={brand.href} className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  )
}

interface LinkProps {
  item: NavItem
  currentId?: string
  onNavigate?: SiteHeaderCenteredNavigateHandler
  className?: string
}

function MenuLink({ item, currentId, onNavigate, className }: LinkProps) {
  const active = item.id === currentId
  return (
    <NavigationMenuLink
      asChild
      active={active}
      className={cn('data-[active]:bg-muted/50', className)}
    >
      <a
        href={item.href ?? '#'}
        aria-current={active ? 'page' : undefined}
        aria-disabled={item.disabled || undefined}
        onClick={(event) => onNavigate?.(item, event)}
      >
        {item.label}
      </a>
    </NavigationMenuLink>
  )
}

function DrawerLink({ item, currentId, onNavigate }: LinkProps) {
  const active = item.id === currentId
  return (
    <Button asChild variant="ghost" className="data-[active=true]:bg-muted w-full justify-start">
      <a
        href={item.href ?? '#'}
        data-active={active}
        aria-current={active ? 'page' : undefined}
        aria-disabled={item.disabled || undefined}
        onClick={(event) => onNavigate?.(item, event)}
      >
        {item.label}
      </a>
    </Button>
  )
}

function CallLink({ phone, className }: { phone: string; className?: string }) {
  return (
    <Button asChild variant="ghost" size="sm" className={className}>
      <a
        href={`tel:${phone.replace(/[^+\d]/g, '')}`}
        aria-label={`${siteHeaderCenteredLabel.call} ${phone}`}
      >
        <Phone aria-hidden="true" data-icon="inline-start" />
        <span className="whitespace-nowrap">{phone}</span>
      </a>
    </Button>
  )
}

function EmergencyLine({
  emergency,
  className,
}: {
  emergency: SiteHeaderCenteredEmergency
  className?: string
}) {
  const label = emergency.label ?? siteHeaderCenteredLabel.emergency
  return (
    <a
      href={`tel:${emergency.phone.replace(/[^+\d]/g, '')}`}
      aria-label={`${label} ${emergency.phone}`}
      className={cn(
        'text-medkit-critical hover:bg-medkit-critical-soft focus-visible:ring-ring/50 flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium outline-none focus-visible:ring-[3px]',
        className,
      )}
    >
      <Siren aria-hidden="true" className="size-4" />
      <span className="whitespace-nowrap">{label}</span>
      <span className="tabular-nums whitespace-nowrap">{emergency.phone}</span>
    </a>
  )
}
