import type { MouseEvent, ReactNode } from 'react'
import { useRouter, useRouterState } from '@tanstack/react-router'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { ThemeToggle } from '@/components/theme-toggle'
import {
  brand,
  email,
  emergencyPhone,
  footerGroups,
  legalLinks,
  locations,
  mainHours,
  navigation,
  phone,
} from '@/data/site'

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

/**
 * Header, main and footer around every page. Internal links inside the MedKit blocks are plain
 * anchors; one click handler turns them into client-side navigations so the app never reloads.
 */
export function SiteLayout({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  function onClick(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = (event.target as HTMLElement).closest('a')
    if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
    const href = anchor.getAttribute('href')
    if (!href || !href.startsWith('/') || href.startsWith('//')) return
    event.preventDefault()
    void router.navigate({ href })
  }

  return (
    <div className="flex min-h-svh flex-col" onClick={onClick}>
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
      <main className="flex-1">{children}</main>
      <SiteFooter
        brand={brand}
        description="A family clinic with two sites in Quezon City, open six days a week."
        groups={footerGroups}
        contact={{
          phone,
          emergencyPhone,
          email,
          address: locations[0]?.address,
        }}
        hours={mainHours}
        legal={legalLinks}
        copyright={`© ${new Date().getFullYear()} ${brand.name}`}
        note="This site provides general information about our services. It is not medical advice; in an emergency call the emergency line."
        className="border-t"
      />
    </div>
  )
}
