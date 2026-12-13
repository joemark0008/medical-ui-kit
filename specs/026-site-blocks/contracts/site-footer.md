# site-footer

## registry.json entry

```json
{
  "name": "site-footer",
  "type": "registry:component",
  "title": "Site Footer",
  "description": "A clinic site's contentinfo landmark: brand, link groups as named navigations, contact facts with call and mail links and the address, an hours summary or the weekly hours as compact lines with the emergency line, social links with accessible names, legal links (privacy, accessibility, notice of privacy practices), copyright and a note; default/plain/inverted looks and dense.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["@medkit/medkit-utils"],
  "files": [
    { "path": "registry/medkit/site-footer/site-footer.tsx", "type": "registry:component" }
  ],
  "categories": ["site"]
}
```

## DocsItem

```tsx
import { SiteFooterDemo } from '@/demos/site-footer'
import siteFooterDemoSource from '@/demos/site-footer.tsx?raw'
import siteFooterSource from '@registry/medkit/site-footer/site-footer.tsx?raw'

  {
    name: 'site-footer',
    exportName: 'SiteFooter',
    title: 'Site Footer',
    type: 'component',
    category: 'site',
    description:
      "A clinic site's closing landmark: brand, link groups as named navigations, contact facts with call and mail links, an hours summary or the weekly hours, social links with accessible names, the legal links, a copyright line and a note such as \"general information, not medical advice\".",
    dependsOn: ['medkit-utils'],
    demo: SiteFooterDemo,
    demoSource: siteFooterDemoSource,
    source: siteFooterSource,
    usage: `import { SiteFooter } from '@/components/site-footer'

<SiteFooter
  brand={{ name: 'Sampaguita Medical Center', icon: HeartPulse, href: '/' }}
  groups={[
    { label: 'Services', items: [{ id: 'family', label: 'Family medicine', href: '/services/family' }] },
    { label: 'For patients', items: [{ id: 'book', label: 'Book an appointment', href: '/book' }] },
  ]}
  contact={{ phone: '+63 900 000 0000', emergencyPhone: '+63 900 000 0911', email: 'hello@example.org' }}
  hoursSummary="Mon–Fri 08:00–17:00, Sat 09:00–12:00"
  legal={[{ id: 'privacy', label: 'Privacy', href: '/privacy' }]}
  copyright="© 2026 Sampaguita Medical Center"
  note="This site provides general information, not medical advice."
/>`,
    props: [
      { name: 'brand', type: 'SiteBrand', description: 'name, tagline, icon, href, logoUrl, logoAlt.', required: true },
      { name: 'description', type: 'string', description: 'Short line under the brand.' },
      { name: 'groups', type: 'NavGroup[]', description: 'Link columns; each a nav named by its label.' },
      {
        name: 'contact',
        type: '{ phone?, emergencyPhone?, email?, address?: Address }',
        description: 'Contact facts as a description list with tel: and mailto: links.',
      },
      { name: 'hoursSummary', type: 'string', description: 'One line of hours; wins over hours.' },
      { name: 'hours', type: 'OpeningHours', description: 'Weekly hours as compact lines, closed days named, plus the emergency line.' },
      { name: 'social', type: '{ label, href, icon? }[]', description: 'Social links; label is the accessible name.' },
      { name: 'legal', type: 'NavItem[]', description: 'Privacy, accessibility, notice of privacy practices, terms.' },
      { name: 'copyright', type: 'string', description: 'Copyright line.' },
      { name: 'note', type: 'string', description: 'Shown last, muted.' },
      { name: 'children', type: 'ReactNode', description: 'Rendered after the brand column.' },
      { name: 'variant', type: "'default' | 'plain' | 'inverted'", description: 'Look, from siteFooterVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller type.' },
      { name: '...props', type: "ComponentProps<'footer'>", description: 'Forwarded to the root footer.' },
    ],
  },
```

## npm export

```ts
export * from '@registry/medkit/site-footer/site-footer'
```
