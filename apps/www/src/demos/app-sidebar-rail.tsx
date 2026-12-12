import { useState } from 'react'
import {
  AppSidebarRail,
  type AppSidebarRailVariant,
} from '@registry/medkit/app-sidebar-rail/app-sidebar-rail'
import { findNavItem } from '@registry/medkit/lib/medkit'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { brand, navGroups, user, userMenu } from './shell-data'

const variants: { id: AppSidebarRailVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'floating', label: 'Floating' },
  { id: 'plain', label: 'Plain' },
]

export function AppSidebarRailDemo() {
  const [variant, setVariant] = useState<AppSidebarRailVariant>('default')
  const [dense, setDense] = useState(false)
  const [activeId, setActiveId] = useState('patients')
  const active = findNavItem(navGroups, activeId)

  return (
    <SidebarProvider className={variant === 'plain' ? 'bg-muted/40' : undefined}>
      <AppSidebarRail
        brand={brand}
        groups={navGroups}
        user={user}
        userMenu={userMenu}
        activeId={activeId}
        variant={variant}
        dense={dense}
        onNavigate={(item, event) => {
          event.preventDefault()
          setActiveId(item.id)
        }}
      />
      <SidebarInset className="bg-transparent">
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Rail look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as AppSidebarRailVariant)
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
            Hover or focus an icon for its label; the rail never expands.
          </p>
          <div className="bg-muted/50 min-h-40 flex-1 rounded-xl" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
