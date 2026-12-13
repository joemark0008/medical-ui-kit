// The site footer: MedKit's SiteFooter with the link groups from src/lib/navigation.ts and the
// clinic's contact details and hours.
import { SiteFooter } from '@/components/site-footer'
import { email, emergencyPhone, locations, mainHours, phone } from '@/data/site'
import { brand, footerGroups, legalLinks } from '@/lib/navigation'

export function Footer() {
  return (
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
  )
}
