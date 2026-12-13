import { Fragment, type ComponentProps, type HTMLAttributes, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import type { Crumb } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Dashboard Shell, sidebar design: the page frame of an application. The sidebar you pass
 * (an `app-sidebar` or any shadcn sidebar) on the left, a header with the sidebar toggle,
 * breadcrumbs, the page title and page actions, and the content in `main`.
 */

/**
 * Looks of the shell. A variant changes surfaces, radii and widths only; landmarks, content
 * and behaviour are the same in every one. To add a look, add a key here.
 */
export const dashboardShellVariants = cva('', {
  variants: {
    variant: {
      /** Content flush with the sidebar, the house default. */
      default: '',
      /** Content in a rounded panel on the sidebar surface (pair with an inset sidebar). */
      inset: 'bg-sidebar',
      /** Content centred at a reading width. */
      contained: '',
    },
    /** Shorter header and tighter content padding. */
    dense: {
      true: 'text-sm',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type DashboardShellVariant = NonNullable<
  VariantProps<typeof dashboardShellVariants>['variant']
>

export interface DashboardShellProps
  extends
    Omit<ComponentProps<typeof SidebarProvider>, 'title'>,
    VariantProps<typeof dashboardShellVariants> {
  /** The sidebar: an `AppSidebar` or any shadcn `Sidebar`. */
  sidebar?: ReactNode
  /** Breadcrumb trail; the last crumb is the current page. */
  crumbs?: Crumb[]
  /** Page heading, shown in the header after the breadcrumbs. */
  title?: ReactNode
  /** Page actions at the end of the header. */
  actions?: ReactNode
  children?: ReactNode
}

export function DashboardShell({
  sidebar,
  crumbs,
  title,
  actions,
  variant,
  dense,
  className,
  children,
  ...props
}: DashboardShellProps) {
  const look: DashboardShellVariant = variant ?? 'default'
  const isDense = dense ?? false

  return (
    <SidebarProvider
      data-slot="dashboard-shell"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(dashboardShellVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      {sidebar}
      <SidebarInset
        className={cn(
          look === 'inset' &&
            'md:peer-data-[variant=sidebar]:m-2 md:peer-data-[variant=sidebar]:rounded-xl md:peer-data-[variant=sidebar]:border md:peer-data-[variant=sidebar]:shadow-sm',
        )}
      >
        <ShellHeader crumbs={crumbs} title={title} actions={actions} dense={isDense}>
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-4" />
        </ShellHeader>
        <div
          data-slot="dashboard-shell-content"
          className={cn(
            'flex flex-1 flex-col',
            isDense ? 'gap-3 p-4' : 'gap-4 p-4 md:p-6',
            look === 'contained' && 'mx-auto w-full max-w-6xl',
          )}
        >
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export interface ShellHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  crumbs?: Crumb[]
  title?: ReactNode
  actions?: ReactNode
  dense?: boolean
  /** Leading controls (sidebar toggle, menu button). */
  children?: ReactNode
  /** Render as a plain `div` when the page already has a `header` landmark. */
  as?: 'header' | 'div'
}

/** The page header shared by the shell designs: leading controls, breadcrumbs, title, actions. */
export function ShellHeader({
  crumbs,
  title,
  actions,
  dense = false,
  as: Tag = 'header',
  className,
  children,
  ...props
}: ShellHeaderProps) {
  return (
    <Tag
      data-slot="shell-header"
      className={cn(
        'bg-background flex shrink-0 items-center gap-2 border-b px-4',
        dense ? 'h-12' : 'h-14',
        className,
      )}
      {...props}
    >
      {children}
      {crumbs?.length ? <ShellBreadcrumbs crumbs={crumbs} /> : null}
      {title ? (
        <h1 className={cn('truncate font-semibold', dense ? 'text-sm' : 'text-base')}>{title}</h1>
      ) : null}
      {actions ? <div className="ml-auto flex items-center gap-2">{actions}</div> : null}
    </Tag>
  )
}

/** Breadcrumb trail from `Crumb`s; the last one is the current page. */
export function ShellBreadcrumbs({ crumbs, className }: { crumbs: Crumb[]; className?: string }) {
  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1
          return (
            <Fragment key={`${crumb.label}-${index}`}>
              {index > 0 ? <BreadcrumbSeparator /> : null}
              <BreadcrumbItem>
                {last ? (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                ) : crumb.href ? (
                  <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </BreadcrumbItem>
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
