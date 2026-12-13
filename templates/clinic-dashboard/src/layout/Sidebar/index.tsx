// The app sidebar: brand, main menu and user menu, with the current page highlighted.
import type { MouseEvent } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { AppSidebar } from '@/components/app-sidebar'
import type { NavItem } from '@/lib/medkit'
import { signOut } from '@/lib/auth-client'
import { brand, navGroups, userMenu } from '@/lib/navigation'
import { useCurrentUser } from '@/hooks/useCurrentUser'

/** Which sidebar item the current path belongs to. */
function activeIdFor(pathname: string): string {
  if (pathname.startsWith('/patients')) return 'patients'
  if (pathname.startsWith('/schedule')) return 'schedule'
  if (pathname.startsWith('/tasks')) return 'tasks'
  if (pathname.startsWith('/forms/intake')) return 'intake'
  return 'overview'
}

export function Sidebar() {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const user = useCurrentUser()

  function onNavigate(item: NavItem, event: MouseEvent<HTMLElement>) {
    if (item.id === 'sign-out') {
      signOut()
      void navigate({ to: '/sign-in' })
      return
    }
    if (item.href) {
      event.preventDefault()
      void navigate({ to: item.href })
    }
  }

  return (
    <AppSidebar
      brand={brand}
      groups={navGroups}
      user={user}
      userMenu={userMenu}
      activeId={activeIdFor(pathname)}
      onNavigate={onNavigate}
    />
  )
}
