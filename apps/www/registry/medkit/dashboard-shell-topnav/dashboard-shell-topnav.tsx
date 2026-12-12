import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, Menu } from 'lucide-react'
import { ShellHeader } from '@/components/dashboard-shell'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { initials, type AppBrand, type AppUser, type Crumb, type NavItem } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Dashboard Shell, top-nav design: the page frame with a horizontal navigation bar instead of
 * a sidebar, for small applications and portals. Brand, items and the user in the header; the
 * items move into a drawer below the `md` breakpoint; optional breadcrumbs, title and actions
 * row; content in `main`.
 */

export const dashboardShellTopnavVariants = cva('flex min-h-svh flex-col', {
  variants: {
    variant: {
      /** Content flush under the header, the house default. */
      default: 'bg-background',
      /** Content in a rounded panel on a muted surface. */
      inset: 'bg-sidebar',
      /** Header and content centred at a reading width. */
      contained: 'bg-background',
    },
    /** Shorter header and tighter content padding. */
    dense: {
      true: 'text-sm',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type DashboardShellTopnavVariant = NonNullable<
  VariantProps<typeof dashboardShellTopnavVariants>['variant']
>

export type TopnavNavigateHandler = (item: NavItem, event: MouseEvent<HTMLElement>) => void

export interface DashboardShellTopnavProps
  extends Omit<ComponentProps<'div'>, 'title'>, VariantProps<typeof dashboardShellTopnavVariants> {
  brand: AppBrand
  items: NavItem[]
  user?: AppUser
  userMenu?: NavItem[]
  activeId?: string
  onNavigate?: TopnavNavigateHandler
  crumbs?: Crumb[]
  title?: ReactNode
  actions?: ReactNode
  children?: ReactNode
}

export function DashboardShellTopnav({
  brand,
  items,
  user,
  userMenu = [],
  activeId,
  onNavigate,
  crumbs,
  title,
  actions,
  variant,
  dense,
  className,
  children,
  ...props
}: DashboardShellTopnavProps) {
  const look: DashboardShellTopnavVariant = variant ?? 'default'
  const isDense = dense ?? false
  const contained = look === 'contained'
  const hasPageRow = Boolean(crumbs?.length || title || actions)

  return (
    <div
      data-slot="dashboard-shell-topnav"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(dashboardShellTopnavVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <header
        data-slot="topnav-header"
        className={cn('bg-background sticky top-0 z-10 border-b', isDense ? 'h-12' : 'h-14')}
      >
        <div
          className={cn(
            'flex h-full items-center gap-3 px-4',
            contained && 'mx-auto w-full max-w-6xl',
          )}
        >
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle>{brand.name}</SheetTitle>
                <SheetDescription className="sr-only">Navigation</SheetDescription>
              </SheetHeader>
              <nav aria-label="Main" className="px-2">
                <ul className="flex flex-col gap-1">
                  {items.map((item) => (
                    <li key={item.id}>
                      <NavLink
                        item={item}
                        active={item.id === activeId}
                        onNavigate={onNavigate}
                        block
                      />
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>

          <Brand brand={brand} />

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => (
                <li key={item.id}>
                  <NavLink item={item} active={item.id === activeId} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            {user ? <TopnavUserMenu user={user} items={userMenu} onNavigate={onNavigate} /> : null}
          </div>
        </div>
      </header>

      {hasPageRow ? (
        <ShellHeader
          as="div"
          crumbs={crumbs}
          title={title}
          actions={actions}
          dense={isDense}
          className={cn(contained && 'mx-auto w-full max-w-6xl border-b-0')}
        />
      ) : null}

      <main
        className={cn(
          'flex flex-1 flex-col',
          isDense ? 'gap-3 p-4' : 'gap-4 p-4 md:p-6',
          contained && 'mx-auto w-full max-w-6xl',
          look === 'inset' && 'bg-background m-2 rounded-xl border shadow-sm',
        )}
      >
        {children}
      </main>
    </div>
  )
}

function Brand({ brand }: { brand: AppBrand }) {
  const Icon = brand.icon
  const body = (
    <>
      <span className="bg-sidebar-primary text-sidebar-primary-foreground flex size-7 items-center justify-center rounded-md">
        {Icon ? <Icon aria-hidden="true" className="size-4" /> : null}
      </span>
      <span className="font-semibold">{brand.name}</span>
    </>
  )
  return brand.href ? (
    <a href={brand.href} className="flex items-center gap-2 rounded-md">
      {body}
    </a>
  ) : (
    <div className="flex items-center gap-2">{body}</div>
  )
}

interface NavLinkProps {
  item: NavItem
  active: boolean
  onNavigate?: TopnavNavigateHandler
  /** Full-width rows in the drawer. */
  block?: boolean
}

function NavLink({ item, active, onNavigate, block = false }: NavLinkProps) {
  const Icon = item.icon
  const showBadge = item.badge !== undefined && item.badge !== 0 && item.badge !== ''
  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" /> : null}
      <span>{item.label}</span>
      {showBadge ? (
        <span className="bg-muted text-muted-foreground ml-auto rounded-md px-1.5 text-xs tabular-nums">
          {item.badge}
        </span>
      ) : null}
    </>
  )
  const className = cn(
    'data-[active=true]:bg-accent data-[active=true]:text-accent-foreground',
    block && 'w-full justify-start',
  )
  return item.href ? (
    <Button asChild variant="ghost" size="sm" className={className}>
      <a
        href={item.href}
        data-active={active}
        aria-current={active ? 'page' : undefined}
        aria-disabled={item.disabled || undefined}
        onClick={(event) => onNavigate?.(item, event)}
      >
        {content}
      </a>
    </Button>
  ) : (
    <Button
      variant="ghost"
      size="sm"
      className={className}
      data-active={active}
      aria-current={active ? 'page' : undefined}
      disabled={item.disabled}
      onClick={(event) => onNavigate?.(item, event)}
    >
      {content}
    </Button>
  )
}

function TopnavUserMenu({
  user,
  items,
  onNavigate,
}: {
  user: AppUser
  items: NavItem[]
  onNavigate?: TopnavNavigateHandler
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 px-1.5">
          <Avatar className="size-7 rounded-md">
            <AvatarImage src={user.avatarUrl} alt="" />
            <AvatarFallback className="rounded-md text-xs">{initials(user.name)}</AvatarFallback>
          </Avatar>
          <span className="hidden sm:inline">{user.name}</span>
          <ChevronDown aria-hidden="true" className="text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56">
        <DropdownMenuLabel className="flex flex-col gap-0.5 font-normal">
          <span className="font-medium">{user.name}</span>
          {user.role ? <span className="text-muted-foreground text-xs">{user.role}</span> : null}
          {user.email ? <span className="text-muted-foreground text-xs">{user.email}</span> : null}
        </DropdownMenuLabel>
        {items.length > 0 ? <DropdownMenuSeparator /> : null}
        {items.map((item) => {
          const Icon = item.icon
          return item.href ? (
            <DropdownMenuItem key={item.id} asChild disabled={item.disabled}>
              <a href={item.href} onClick={(event) => onNavigate?.(item, event)}>
                {Icon ? <Icon aria-hidden="true" /> : null}
                {item.label}
              </a>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem
              key={item.id}
              disabled={item.disabled}
              onClick={(event) => onNavigate?.(item, event)}
            >
              {Icon ? <Icon aria-hidden="true" /> : null}
              {item.label}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
