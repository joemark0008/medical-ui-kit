import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ShellHeader } from '@/components/dashboard-shell'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import type { Crumb } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Dashboard Shell, split design: sidebar, header, then a list pane beside a detail pane, the
 * worklist-and-chart layout. The list pane stacks above the detail below `lg`.
 */

export const dashboardShellSplitVariants = cva('', {
  variants: {
    variant: {
      /** Panes flush with the sidebar, the house default. */
      default: '',
      /** Panes in a rounded panel on the sidebar surface (pair with an inset sidebar). */
      inset: 'bg-sidebar',
      /** Panes centred at a reading width. */
      contained: '',
    },
    /** Shorter header and tighter pane padding. */
    dense: {
      true: 'text-sm',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type DashboardShellSplitVariant = NonNullable<
  VariantProps<typeof dashboardShellSplitVariants>['variant']
>

export interface DashboardShellSplitProps
  extends
    Omit<ComponentProps<typeof SidebarProvider>, 'title'>,
    VariantProps<typeof dashboardShellSplitVariants> {
  sidebar?: ReactNode
  crumbs?: Crumb[]
  title?: ReactNode
  actions?: ReactNode
  /** The list pane's content (rows, cards, a search). */
  list: ReactNode
  /** Names the list pane; shown as its heading. */
  listTitle: string
  /** Controls at the end of the list pane's heading row. */
  listActions?: ReactNode
  /** The detail; when absent, `emptyDetail` is shown. */
  children?: ReactNode
  emptyDetail?: ReactNode
}

export function DashboardShellSplit({
  sidebar,
  crumbs,
  title,
  actions,
  list,
  listTitle,
  listActions,
  emptyDetail = 'Select an item to see its details.',
  variant,
  dense,
  className,
  children,
  ...props
}: DashboardShellSplitProps) {
  const look: DashboardShellSplitVariant = variant ?? 'default'
  const isDense = dense ?? false
  const pad = isDense ? 'p-3' : 'p-4 md:p-6'

  return (
    <SidebarProvider
      data-slot="dashboard-shell-split"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(dashboardShellSplitVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      {sidebar}
      <SidebarInset
        className={cn(
          'min-h-0',
          look === 'inset' &&
            'md:peer-data-[variant=sidebar]:m-2 md:peer-data-[variant=sidebar]:rounded-xl md:peer-data-[variant=sidebar]:border md:peer-data-[variant=sidebar]:shadow-sm',
        )}
      >
        <ShellHeader crumbs={crumbs} title={title} actions={actions} dense={isDense}>
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-4" />
        </ShellHeader>
        <div
          data-slot="dashboard-shell-split-body"
          className={cn(
            'flex min-h-0 flex-1 flex-col lg:flex-row',
            look === 'contained' && 'mx-auto w-full max-w-6xl',
          )}
        >
          <aside
            aria-label={listTitle}
            className="bg-background flex max-h-[50%] shrink-0 flex-col border-b lg:max-h-none lg:w-80 lg:border-r lg:border-b-0"
          >
            <div
              className={cn(
                'flex shrink-0 items-center gap-2 border-b px-4',
                isDense ? 'h-10' : 'h-12',
              )}
            >
              <h2 className="truncate text-sm font-semibold">{listTitle}</h2>
              {listActions ? (
                <div className="ml-auto flex items-center gap-1">{listActions}</div>
              ) : null}
            </div>
            <div className="min-h-0 flex-1 overflow-auto">{list}</div>
          </aside>
          <section
            aria-label="Detail"
            className={cn(
              'flex min-h-0 flex-1 flex-col overflow-auto',
              pad,
              isDense ? 'gap-3' : 'gap-4',
            )}
          >
            {children ?? <p className="text-muted-foreground m-auto text-sm">{emptyDetail}</p>}
          </section>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
