// The public frame: the emergency strip, MedKit's site header and footer around the page. The
// pathless `_public` route renders it for every page.
import { Outlet, useNavigate, useRouterState } from '@tanstack/react-router'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { ThemeToggle } from '@/components/theme-toggle'
import {
  accreditations,
  brand,
  campusHours,
  email,
  emergencyPhone,
  locations,
  phone,
} from '@/data/site'
import { currentNavId, footerGroups, legal, nav, useInternalLinks } from '@/lib/navigation'
import { EmergencyBanner } from '@/layout/EmergencyBanner'

export function SiteLayout() {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const onClick = useInternalLinks()
  const main = locations[0]
  return (
    <div className="flex min-h-svh flex-col" onClick={onClick}>
      <EmergencyBanner phone={emergencyPhone} />
      <SiteHeader
        sticky
        brand={brand}
        items={nav}
        phone={phone}
        // The red strip above already carries the emergency number at every width.
        cta={{ label: 'Request an appointment', href: '/appointments' }}
        currentId={currentNavId(pathname)}
        actions={<ThemeToggle />}
        onNavigate={(item, event) => {
          if (!item.href) return
          event.preventDefault()
          void navigate({ to: item.href })
        }}
      />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter
        brand={brand}
        description="A 400-bed general hospital in Quezon City with satellite centers in the north and south of the metro."
        groups={footerGroups}
        contact={{ phone, emergencyPhone, email, address: main?.address }}
        hours={campusHours}
        legal={legal}
        copyright={`© 2026 ${brand.name}`}
        note={`${accreditations.map((a) => a.label).join(' · ')}. This site provides general information about our services. It is not medical advice; in an emergency call the emergency line.`}
      />
    </div>
  )
}
