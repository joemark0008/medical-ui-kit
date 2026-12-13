  {
    name: 'site-header-centered',
    exportName: 'SiteHeaderCentered',
    title: 'Site Header (centered)',
    designOf: 'site-header',
    design: 'Centered',
    type: 'component',
    category: 'site',
    description:
      'Centred design of the site header: the brand centred on its own row with the phone on one side and the emergency line and call to action on the other, the main navigation centred on a row below with the same dropdowns. Below the md breakpoint it collapses into the same drawer behind an "Open menu" button. Same props as Site Header.',
    dependsOn: ['button', 'navigation-menu', 'sheet', 'medkit-utils', 'medkit-theme'],
    demo: SiteHeaderCenteredDemo,
    demoSource: siteHeaderCenteredDemoSource,
    source: siteHeaderCenteredSource,
    usage: `import { SiteHeaderCentered } from '@/components/site-header-centered'

<SiteHeaderCentered
  sticky
  brand={{ name: 'Sampaguita Medical Center', tagline: 'Care for every family', icon: HeartPulse, href: '/' }}
  items={[
    { id: 'services', label: 'Services', href: '/services' },
    { id: 'doctors', label: 'Doctors', href: '/doctors' },
    {
      id: 'patients',
      label: 'For patients',
      items: [
        { id: 'hours', label: 'Hours and locations', href: '/locations' },
        { id: 'insurance', label: 'Insurance', href: '/insurance' },
      ],
    },
  ]}
  phone="+63 900 000 0000"
  emergency={{ phone: '+63 900 000 0911' }}
  cta={{ label: 'Book an appointment', href: '/book' }}
  currentId="doctors"
/>`,
    props: [
      {
        name: 'brand',
        type: 'SiteBrand',
        description:
          'name, tagline, icon, href, logoUrl, logoAlt. Centred on the top row; a logo image replaces the icon and name.',
        required: true,
      },
      {
        name: 'items',
        type: 'NavItem[]',
        description: 'Main navigation, centred below the brand; an item with items opens a dropdown.',
        required: true,
      },
      { name: 'phone', type: 'string', description: 'Main number, a "Call" link on the start side.' },
      {
        name: 'emergency',
        type: '{ label?, phone }',
        description:
          'A separate emergency line on the end side, with the word "Emergency" (or label) in the critical tone.',
      },
      {
        name: 'cta',
        type: '{ label, href }',
        description: 'The call to action, a link styled as the primary button.',
      },
      {
        name: 'currentId',
        type: 'string',
        description: 'Id of the current page, marked with aria-current.',
      },
      {
        name: 'sticky',
        type: 'boolean',
        description: 'Keep the header at the top while the page scrolls.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered before the call to action.' },
      {
        name: 'onNavigate',
        type: '(item, event) => void',
        description: 'Called when an item is chosen; preventDefault to route client-side.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Look, from siteHeaderCenteredVariants; plain also drops the rule between the rows.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter rows, smaller brand.' },
      {
        name: '...props',
        type: "ComponentProps<'header'>",
        description: 'Forwarded to the root header.',
      },
    ],
  },
