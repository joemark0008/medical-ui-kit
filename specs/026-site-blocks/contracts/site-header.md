# site-header

## registry.json entry

```json
{
  "name": "site-header",
  "type": "registry:component",
  "title": "Site Header",
  "description": "A clinic site's top bar: brand (logo or icon and name), main navigation with one level of dropdown sub-items, the phone as a call link, an emergency line in words, a \"Book an appointment\" call to action, the current page marked, sticky, an actions slot; below md everything moves into a drawer behind an \"Open menu\" button; default/muted/plain looks and dense.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "navigation-menu",
    "sheet",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    { "path": "registry/medkit/site-header/site-header.tsx", "type": "registry:component" }
  ],
  "categories": ["site"]
}
```

## DocsItem

```tsx
import { SiteHeaderDemo } from '@/demos/site-header'
import siteHeaderDemoSource from '@/demos/site-header.tsx?raw'
import siteHeaderSource from '@registry/medkit/site-header/site-header.tsx?raw'

  {
    name: 'site-header',
    exportName: 'SiteHeader',
    title: 'Site Header',
    type: 'component',
    category: 'site',
    description:
      "A clinic site's top bar: brand, main navigation with one level of dropdown sub-items, the phone as a call link, an emergency line in words and a \"Book an appointment\" call to action. Below the md breakpoint the navigation, phone and call to action move into a drawer behind an \"Open menu\" button.",
    dependsOn: ['button', 'navigation-menu', 'sheet', 'medkit-utils', 'medkit-theme'],
    demo: SiteHeaderDemo,
    demoSource: siteHeaderDemoSource,
    source: siteHeaderSource,
    usage: `import { SiteHeader } from '@/components/site-header'

<SiteHeader
  sticky
  brand={{ name: 'Sampaguita Medical Center', icon: HeartPulse, href: '/' }}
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
        description: 'name, tagline, icon, href, logoUrl, logoAlt. A logo image replaces the icon and name.',
        required: true,
      },
      {
        name: 'items',
        type: 'NavItem[]',
        description: 'Main navigation; an item with items opens a dropdown of them.',
        required: true,
      },
      { name: 'phone', type: 'string', description: 'Main number, shown as a "Call" link.' },
      {
        name: 'emergency',
        type: '{ label?, phone }',
        description: 'A separate emergency line, shown with the word "Emergency" (or label) in the critical tone.',
      },
      {
        name: 'cta',
        type: '{ label, href }',
        description: 'The call to action, a link styled as the primary button.',
      },
      { name: 'currentId', type: 'string', description: 'Id of the current page, marked with aria-current.' },
      { name: 'sticky', type: 'boolean', description: 'Keep the bar at the top while the page scrolls.' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered before the call to action.' },
      {
        name: 'onNavigate',
        type: '(item, event) => void',
        description: 'Called when an item is chosen; preventDefault to route client-side.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from siteHeaderVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter bar, smaller brand.' },
      { name: '...props', type: "ComponentProps<'header'>", description: 'Forwarded to the root header.' },
    ],
  },
```

## npm export

```ts
export * from '@registry/medkit/site-header/site-header'
```
