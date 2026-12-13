  {
    name: 'site-footer-compact',
    exportName: 'SiteFooterCompact',
    title: 'Site Footer (compact)',
    designOf: 'site-footer',
    design: 'Compact',
    type: 'component',
    category: 'site',
    description:
      'Compact design of the site footer in two lines: the brand, every link group as one inline navigation and the social links; then contact as call and mail links with the emergency line in words, hours, copyright, the legal links and the note. Still the contentinfo landmark with named navigations. Same props as Site Footer.',
    dependsOn: ['medkit-utils', 'medkit-theme'],
    demo: SiteFooterCompactDemo,
    demoSource: siteFooterCompactDemoSource,
    source: siteFooterCompactSource,
    usage: `import { SiteFooterCompact } from '@/components/site-footer-compact'

<SiteFooterCompact
  brand={{ name: 'Sampaguita Medical Center', icon: HeartPulse, href: '/' }}
  groups={[
    { label: 'Services', items: [{ id: 'family', label: 'Family medicine', href: '/services/family' }] },
    { label: 'About', items: [{ id: 'doctors', label: 'Our doctors', href: '/doctors' }] },
  ]}
  contact={{ phone: '+63 900 000 0000', emergencyPhone: '+63 900 000 0911', email: 'hello@example.org' }}
  hoursSummary="Mon–Fri 08:00–17:00, Sat 09:00–12:00"
  legal={[{ id: 'privacy', label: 'Privacy', href: '/privacy' }]}
  copyright="© 2026 Sampaguita Medical Center"
/>`,
    props: [
      {
        name: 'brand',
        type: 'SiteBrand',
        description: 'name, icon, href, logoUrl, logoAlt. The tagline is not shown in this design.',
        required: true,
      },
      {
        name: 'description',
        type: 'string',
        description: 'Accepted for parity with Site Footer; not shown in this design.',
      },
      {
        name: 'groups',
        type: 'NavGroup[]',
        description: 'Their items join one inline navigation named "Footer", each link once.',
      },
      {
        name: 'contact',
        type: '{ phone?, emergencyPhone?, email?, address? }',
        description:
          'Call and mail links, the emergency line in words and the address on one line.',
      },
      { name: 'hoursSummary', type: 'string', description: 'One line of hours; wins over hours.' },
      {
        name: 'hours',
        type: 'OpeningHours',
        description:
          'Weekly hours, summarised as runs of equal days ("Mon–Fri 08:00–17:00 · Sun Closed"), plus hours.emergency.',
      },
      {
        name: 'social',
        type: '{ label, href, icon? }[]',
        description: 'Icon links named by label.',
      },
      { name: 'legal', type: 'NavItem[]', description: 'Legal links, a navigation named "Legal".' },
      { name: 'copyright', type: 'string', description: 'Copyright line.' },
      { name: 'note', type: 'string', description: 'Shown last, muted.' },
      { name: 'children', type: 'ReactNode', description: 'Rendered after the social links.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'inverted'",
        description: 'Look, from siteFooterCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller type.' },
      {
        name: '...props',
        type: "ComponentProps<'footer'>",
        description: 'Forwarded to the root footer.',
      },
    ],
  },
