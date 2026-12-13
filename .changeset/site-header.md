---
'@joemark0008/medkit': minor
---

New `SiteHeader`, the first Phase 5 website block: a clinic site's top bar with the brand
(logo or icon and name), main navigation with one level of dropdown sub-items on shadcn
`navigation-menu`, the phone as a call link, an emergency line in words, a "Book an
appointment" call to action, `aria-current` on the current page, `sticky`, an `actions` slot
and `onNavigate`. Below `md` everything moves into a drawer behind an "Open menu" button.
`variant` (`default`, `muted`, `plain`) via `siteHeaderVariants` and `dense`.
