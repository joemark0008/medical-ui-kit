import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronRight, ChevronsUpDown } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import {
  initials,
  navItemContains,
  type AppBrand,
  type AppUser,
  type NavGroup,
  type NavItem,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * App Sidebar, sections design: the application's primary navigation on the shadcn sidebar.
 * Grouped links with icons and counts, one level of collapsible sections, the product at the
 * top and the signed-in user at the bottom. Needs a `SidebarProvider` above it (the
 * `dashboard-shell` items provide one).
 */

/**
 * Looks of the sidebar. The look maps onto the primitive's own `variant` (flush, floating
 * card, inset); the map holds what the primitive does not: density. Content, semantics and
 * behaviour are the same in every look.
 */
export const appSidebarVariants = cva('', {
  variants: {
    variant: {
      /** Flush against the window edge with a border, the house default. */
      default: '',
      /** A floating card with a margin and a shadow. */
      floating: '',
      /** Inset: the page content sits in a rounded panel beside it. */
      inset: '',
    },
    /** Smaller type and shorter rows for long menus. */
    dense: {
      true: 'text-xs',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type AppSidebarVariant = NonNullable<VariantProps<typeof appSidebarVariants>['variant']>

const sidebarVariant: Record<AppSidebarVariant, 'sidebar' | 'floating' | 'inset'> = {
  default: 'sidebar',
  floating: 'floating',
  inset: 'inset',
}

export type NavigateHandler = (item: NavItem, event: MouseEvent<HTMLElement>) => void

export interface AppSidebarProps
  extends Omit<ComponentProps<typeof Sidebar>, 'variant'>, VariantProps<typeof appSidebarVariants> {
  brand: AppBrand
  groups: NavGroup[]
  /** Signed-in person, shown in the footer with a menu of `userMenu` items. */
  user?: AppUser
  userMenu?: NavItem[]
  /** Id of the current item; it is marked `aria-current="page"` and its section opens. */
  activeId?: string
  /** Called on activation of any item; links keep their `href` (call `preventDefault` for a router). */
  onNavigate?: NavigateHandler
  /** How the sidebar collapses: to icons (default), off the canvas, or not at all. */
  collapsible?: 'icon' | 'offcanvas' | 'none'
  /** Extra content between the groups and the footer. */
  children?: ReactNode
}

export function AppSidebar({
  brand,
  groups,
  user,
  userMenu = [],
  activeId,
  onNavigate,
  collapsible = 'icon',
  variant,
  dense,
  className,
  children,
  ...props
}: AppSidebarProps) {
  const look: AppSidebarVariant = variant ?? 'default'
  const isDense = dense ?? false
  const size = isDense ? 'sm' : 'default'

  return (
    <TooltipProvider delayDuration={0}>
      <Sidebar
        variant={sidebarVariant[look]}
        collapsible={collapsible}
        data-slot="app-sidebar"
        data-variant={look}
        data-dense={isDense || undefined}
        className={cn(appSidebarVariants({ variant: look, dense: isDense }), className)}
        {...props}
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <BrandButton brand={brand} />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent role="navigation" aria-label="Main">
          {groups.map((group, index) => (
            <SidebarGroup key={group.id ?? group.label ?? index}>
              {group.label ? <SidebarGroupLabel>{group.label}</SidebarGroupLabel> : null}
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <NavMenuItem
                      key={item.id}
                      item={item}
                      activeId={activeId}
                      onNavigate={onNavigate}
                      size={size}
                    />
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
          {children}
        </SidebarContent>

        {user ? (
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <UserMenu user={user} items={userMenu} onNavigate={onNavigate} />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        ) : null}
        {collapsible === 'none' ? null : <SidebarRail />}
      </Sidebar>
    </TooltipProvider>
  )
}

/** The product at the top: icon tile, name and tagline. A link when the brand has an `href`. */
export function BrandButton({ brand }: { brand: AppBrand }) {
  const Icon = brand.icon
  const body = (
    <>
      <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
        {Icon ? <Icon aria-hidden="true" className="size-4" /> : null}
      </div>
      <div className="grid flex-1 text-left leading-tight">
        <span className="truncate font-semibold">{brand.name}</span>
        {brand.tagline ? <span className="truncate text-xs">{brand.tagline}</span> : null}
      </div>
    </>
  )
  if (brand.href) {
    return (
      <SidebarMenuButton size="lg" asChild>
        <a href={brand.href}>{body}</a>
      </SidebarMenuButton>
    )
  }
  return (
    <SidebarMenuButton size="lg" asChild>
      <div>{body}</div>
    </SidebarMenuButton>
  )
}

interface NavMenuItemProps {
  item: NavItem
  activeId?: string
  onNavigate?: NavigateHandler
  size: 'default' | 'sm'
}

function NavMenuItem({ item, activeId, onNavigate, size }: NavMenuItemProps) {
  const active = item.id === activeId
  const Icon = item.icon
  const showBadge = item.badge !== undefined && item.badge !== 0 && item.badge !== ''
  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" /> : null}
      <span>{item.label}</span>
    </>
  )

  const button = item.href ? (
    <SidebarMenuButton asChild isActive={active} tooltip={item.label} size={size}>
      <a
        href={item.href}
        aria-current={active ? 'page' : undefined}
        aria-disabled={item.disabled || undefined}
        onClick={(event) => onNavigate?.(item, event)}
      >
        {content}
      </a>
    </SidebarMenuButton>
  ) : (
    <SidebarMenuButton
      isActive={active}
      tooltip={item.label}
      size={size}
      disabled={item.disabled}
      aria-current={active ? 'page' : undefined}
      onClick={(event) => onNavigate?.(item, event)}
    >
      {content}
    </SidebarMenuButton>
  )

  if (!item.items?.length) {
    return (
      <SidebarMenuItem>
        {button}
        {showBadge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
      </SidebarMenuItem>
    )
  }

  // A section: the row navigates (or does nothing without an href); the chevron opens it.
  return (
    <Collapsible asChild defaultOpen={navItemContains(item, activeId)} className="group/section">
      <SidebarMenuItem>
        {item.href ? button : <CollapsibleTrigger asChild>{button}</CollapsibleTrigger>}
        <CollapsibleTrigger asChild>
          <SidebarMenuAction aria-label={`Toggle ${item.label}`}>
            <ChevronRight
              aria-hidden="true"
              className="transition-transform group-data-[state=open]/section:rotate-90"
            />
          </SidebarMenuAction>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.items.map((child) => {
              const childActive = child.id === activeId
              const ChildIcon = child.icon
              const childContent = (
                <>
                  {ChildIcon ? <ChildIcon aria-hidden="true" /> : null}
                  <span>{child.label}</span>
                </>
              )
              return (
                <SidebarMenuSubItem key={child.id}>
                  {child.href ? (
                    <SidebarMenuSubButton
                      asChild
                      isActive={childActive}
                      size={size === 'sm' ? 'sm' : 'md'}
                    >
                      <a
                        href={child.href}
                        aria-current={childActive ? 'page' : undefined}
                        aria-disabled={child.disabled || undefined}
                        onClick={(event) => onNavigate?.(child, event)}
                      >
                        {childContent}
                      </a>
                    </SidebarMenuSubButton>
                  ) : (
                    <SidebarMenuSubButton
                      asChild
                      isActive={childActive}
                      size={size === 'sm' ? 'sm' : 'md'}
                    >
                      <button
                        type="button"
                        disabled={child.disabled}
                        aria-current={childActive ? 'page' : undefined}
                        onClick={(event) => onNavigate?.(child, event)}
                      >
                        {childContent}
                      </button>
                    </SidebarMenuSubButton>
                  )}
                </SidebarMenuSubItem>
              )
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}

export interface UserMenuProps {
  user: AppUser
  items?: NavItem[]
  onNavigate?: NavigateHandler
  /** Where the menu opens; `right` beside a sidebar, `bottom` under a top nav. */
  side?: 'right' | 'bottom' | 'top'
}

/** The signed-in user as a menu button: avatar, name, role, then the `items`. */
export function UserMenu({ user, items = [], onNavigate, side = 'right' }: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        >
          <UserAvatar user={user} />
          <div className="grid flex-1 text-left leading-tight">
            <span className="truncate font-medium">{user.name}</span>
            {user.role ? <span className="truncate text-xs">{user.role}</span> : null}
          </div>
          <ChevronsUpDown aria-hidden="true" className="ml-auto" />
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={side} align="end" className="min-w-56">
        <DropdownMenuLabel className="flex flex-col gap-0.5 font-normal">
          <span className="font-medium">{user.name}</span>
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

export function UserAvatar({ user, className }: { user: AppUser; className?: string }) {
  return (
    <Avatar className={cn('size-8 rounded-lg', className)}>
      <AvatarImage src={user.avatarUrl} alt="" />
      <AvatarFallback className="rounded-lg">{initials(user.name)}</AvatarFallback>
    </Avatar>
  )
}
