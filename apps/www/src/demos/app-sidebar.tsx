import { useState } from 'react'
import { AppSidebar, type AppSidebarVariant } from '@registry/medkit/app-sidebar/app-sidebar'
import { findNavItem } from '@registry/medkit/lib/medkit'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { brand, navGroups, user, userMenu } from './shell-data'

const variants: { id: AppSidebarVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'floating', label: 'Floating' },
  { id: 'inset', label: 'Inset' },
]

export function AppSidebarDemo() {
  const [variant, setVariant] = useState<AppSidebarVariant>('default')
  const [dense, setDense] = useState(false)
  const [activeId, setActiveId] = useState('patients')
  const active = findNavItem(navGroups, activeId)

  return (
    <SidebarProvider className={variant === 'inset' ? 'bg-sidebar' : undefined}>
      <AppSidebar
        brand={brand}
        groups={navGroups}
        user={user}
        userMenu={userMenu}
        activeId={activeId}
        variant={variant}
        dense={dense}
        onNavigate={(item, event) => {
          event.preventDefault()
          if (!item.items) setActiveId(item.id)
        }}
      />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Sidebar look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as AppSidebarVariant)
            }}
          >
            {variants.map((v) => (
              <ToggleGroupItem key={v.id} value={v.id}>
                {v.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
            Dense
          </Toggle>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-6">
          <h1 className="text-lg font-semibold">{active?.label ?? 'Page'}</h1>
          <p className="text-muted-foreground text-sm">
            Pick an item in the sidebar; collapse it with the toggle or the rail on its edge.
          </p>
          <div className="bg-muted/50 min-h-40 flex-1 rounded-xl" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
