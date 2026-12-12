import { Fragment, type ComponentProps, type MouseEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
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
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { initials, type AppBrand, type AppUser, type NavGroup, type NavItem } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * App Sidebar, rail design: a narrow column of icon-only items that never expands, for monitor
 * walls, kiosks and tablets. Labels live in tooltips and in the accessible names; groups are
 * separated by rules; sub-items are not shown. Needs a `SidebarProvider` above it.
 */

export const appSidebarRailVariants = cva('w-14 items-center', {
  variants: {
    variant: {
      /** Flush against the edge with a border, the house default. */
      default: 'border-r',
      /** A floating card with a margin and a shadow. */
      floating: 'm-2 h-[calc(100%-1rem)] rounded-xl border shadow-sm',
      /** No border or surface: for a rail laid on a coloured page. */
      plain: 'bg-transparent',
    },
    /** Smaller buttons. */
    dense: {
      true: '[&_[data-slot=sidebar-menu-button]]:size-7',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type AppSidebarRailVariant = NonNullable<
  VariantProps<typeof appSidebarRailVariants>['variant']
>

export type RailNavigateHandler = (item: NavItem, event: MouseEvent<HTMLElement>) => void

export interface AppSidebarRailProps
  extends
    Omit<ComponentProps<typeof Sidebar>, 'variant' | 'collapsible'>,
    VariantProps<typeof appSidebarRailVariants> {
  brand: AppBrand
  groups: NavGroup[]
  user?: AppUser
  userMenu?: NavItem[]
  activeId?: string
  onNavigate?: RailNavigateHandler
}

export function AppSidebarRail({
  brand,
  groups,
  user,
  userMenu = [],
  activeId,
  onNavigate,
  variant,
  dense,
  className,
  ...props
}: AppSidebarRailProps) {
  const look: AppSidebarRailVariant = variant ?? 'default'
  const isDense = dense ?? false
  const BrandIcon = brand.icon

  return (
    <TooltipProvider delayDuration={0}>
      <Sidebar
        collapsible="none"
        data-slot="app-sidebar-rail"
        data-variant={look}
        data-dense={isDense || undefined}
        className={cn(appSidebarRailVariants({ variant: look, dense: isDense }), className)}
        {...props}
      >
        <SidebarHeader className="items-center">
          <RailTooltip label={brand.name}>
            {brand.href ? (
              <a
                href={brand.href}
                aria-label={brand.name}
                className="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 items-center justify-center rounded-lg"
              >
                {BrandIcon ? <BrandIcon aria-hidden="true" className="size-4" /> : null}
              </a>
            ) : (
              <div
                role="img"
                aria-label={brand.name}
                className="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 items-center justify-center rounded-lg"
              >
                {BrandIcon ? <BrandIcon aria-hidden="true" className="size-4" /> : null}
              </div>
            )}
          </RailTooltip>
        </SidebarHeader>

        <SidebarContent role="navigation" aria-label="Main" className="items-center">
          {groups.map((group, index) => (
            <Fragment key={group.id ?? group.label ?? index}>
              {index > 0 ? <SidebarSeparator className="mx-0 w-8" /> : null}
              <SidebarMenu className="w-auto items-center px-2" aria-label={group.label}>
                {group.items.map((item) => (
                  <RailItem
                    key={item.id}
                    item={item}
                    active={item.id === activeId}
                    onNavigate={onNavigate}
                  />
                ))}
              </SidebarMenu>
            </Fragment>
          ))}
        </SidebarContent>

        {user ? (
          <SidebarFooter className="items-center">
            <DropdownMenu>
              <RailTooltip label={user.name}>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton size="lg" className="size-10 justify-center p-1">
                    <Avatar className="size-8 rounded-lg">
                      <AvatarImage src={user.avatarUrl} alt="" />
                      <AvatarFallback className="rounded-lg">{initials(user.name)}</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">{user.name}</span>
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
              </RailTooltip>
              <DropdownMenuContent side="right" align="end" className="min-w-56">
                <DropdownMenuLabel className="flex flex-col gap-0.5 font-normal">
                  <span className="font-medium">{user.name}</span>
                  {user.role ? (
                    <span className="text-muted-foreground text-xs">{user.role}</span>
                  ) : null}
                </DropdownMenuLabel>
                {userMenu.length > 0 ? <DropdownMenuSeparator /> : null}
                {userMenu.map((item) =>
                  item.href ? (
                    <DropdownMenuItem key={item.id} asChild disabled={item.disabled}>
                      <a href={item.href} onClick={(event) => onNavigate?.(item, event)}>
                        {item.label}
                      </a>
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      key={item.id}
                      disabled={item.disabled}
                      onClick={(event) => onNavigate?.(item, event)}
                    >
                      {item.label}
                    </DropdownMenuItem>
                  ),
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        ) : null}
      </Sidebar>
    </TooltipProvider>
  )
}

function RailTooltip({ label, children }: { label: string; children: React.ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

function RailItem({
  item,
  active,
  onNavigate,
}: {
  item: NavItem
  active: boolean
  onNavigate?: RailNavigateHandler
}) {
  const Icon = item.icon
  const showBadge = item.badge !== undefined && item.badge !== 0 && item.badge !== ''
  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" /> : null}
      <span className="sr-only">{item.label}</span>
      {showBadge ? (
        <span
          aria-label={`${item.badge} ${item.label}`}
          className="bg-sidebar-primary text-sidebar-primary-foreground absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-medium tabular-nums"
        >
          {item.badge}
        </span>
      ) : null}
    </>
  )
  const buttonClass = 'relative size-8 justify-center overflow-visible p-2'
  return (
    <SidebarMenuItem>
      <RailTooltip label={item.label}>
        {item.href ? (
          <SidebarMenuButton asChild isActive={active} className={buttonClass}>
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
            className={buttonClass}
            disabled={item.disabled}
            aria-current={active ? 'page' : undefined}
            onClick={(event) => onNavigate?.(item, event)}
          >
            {content}
          </SidebarMenuButton>
        )}
      </RailTooltip>
    </SidebarMenuItem>
  )
}
