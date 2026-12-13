// The site header: MedKit's SiteHeader with the menu from src/lib/navigation.ts, the booking
// button and the theme toggle.
import { useRouter, useRouterState } from '@tanstack/react-router'
import { SiteHeader } from '@/components/site-header'
import { ThemeToggle } from '@/components/theme-toggle'
import { emergencyPhone, phone } from '@/data/site'
import { brand, navigation } from '@/lib/navigation'

/** Which navigation item the current path belongs to, for `aria-current`. */
function currentNavId(pathname: string): string | undefined {
  for (const item of navigation) {
    for (const sub of item.items ?? []) {
      if (sub.href && pathname.startsWith(sub.href)) return sub.id
    }
    if (item.href && (pathname === item.href || pathname.startsWith(`${item.href}/`))) {
      return item.id
    }
  }
  return undefined
}

export function Header() {
  const router = useRouter()
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <SiteHeader
      sticky
      brand={brand}
      items={navigation}
      phone={phone}
      emergency={{ phone: emergencyPhone }}
      cta={{ label: 'Book an appointment', href: '/book' }}
      currentId={currentNavId(pathname)}
      actions={<ThemeToggle />}
      onNavigate={(item, event) => {
        if (!item.href) return
        event.preventDefault()
        void router.navigate({ href: item.href })
      }}
      className="border-b"
    />
  )
}
