# Feature Specification: Medical website blocks (Phase 5)

**Feature Branch**: `026-site-blocks`
**Created**: 2026-12-13
**Status**: In progress
**Input**: "next is the medical websites blocks" (ROADMAP.md Phase 5: thirteen `site` items)

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Assemble a clinic landing page (Priority: P1)

A developer building a clinic's public site installs `site-header`, `clinic-hero`,
`service-grid`, `opening-hours`, `location-card` and `site-footer`, passes the clinic's
records (brand, navigation, services, hours, locations) and has a landing page that reads
well on phone and desktop, names the clinic's phone and emergency line, and says whether the
clinic is open now.

**Independent Test**: install the six items in a fresh shadcn project, pass the demo records,
load the page: every block renders, the hours block says Open or Closed with the next change,
the header collapses to a menu on a narrow viewport.

**Acceptance Scenarios**:

1. **Given** a `SiteBrand`, nav items, a phone and a call to action, **When** `site-header`
   renders, **Then** it is a `header` landmark with a `nav`, the phone is a `tel:` link, the
   call to action is a button or link, and on narrow viewports the nav is behind a labelled
   menu button (shadcn `sheet`).
2. **Given** headline, copy, two calls to action and accreditations, **When** `clinic-hero`
   renders, **Then** the headline is the page's `h1`, the actions are links, the trust line is
   a list of accreditation names.
3. **Given** services with departments, **When** `service-grid` renders, **Then** cards are a
   list grouped by department with an optional department filter, each card links to its
   service when `href` is given.
4. **Given** `OpeningHours`, **When** `opening-hours` renders at `now`, **Then** a weekly table
   (`table`, weekday rows, today marked in words) and a status line "Open now · closes 17:00"
   or "Closed · opens Monday 08:00"; an exception for today is named; `emergency` text shown.
5. **Given** a `Location`, **When** `location-card` renders, **Then** address as text, a
   directions link, phone as `tel:`, parking/transit/access notes as a `dl`, and today's hours
   with the open state when `hours` is given; a list of locations keeps the primary first.
6. **Given** brand, link groups, contact and legal links, **When** `site-footer` renders,
   **Then** it is a `contentinfo` landmark with `nav` groups, contact facts and legal links.

---

### User Story 2 - Find a doctor and request an appointment (Priority: P1)

A visitor filters the directory by specialty, location, language, gender and "accepting new
patients", opens a doctor's card and requests an appointment through a form that asks for
contact, new or returning, reason, preferred time and consent, and validates before submit.

**Acceptance Scenarios**:

1. **Given** a `Practitioner`, **When** `doctor-card` renders, **Then** photo or initials,
   name with credentials, title, specialties, languages, "Accepting new patients" in words,
   telehealth in words, profile and book links.
2. **Given** practitioners and locations, **When** `doctor-directory` renders, **Then** a
   labelled search box and selects (shadcn `select`) filter the list live, a results line
   reads "N doctors", and an empty result says so with a clear-filters button.
3. **Given** `appointment-request` with services, practitioners and locations, **When** the
   visitor submits with a missing required field, **Then** the field is marked invalid with
   an error message (shadcn `field`) and focus moves to the first error; **When** all
   required fields are valid, **Then** `onSubmit` receives an `AppointmentRequest`.

---

### User Story 3 - Trust and information blocks (Priority: P2)

Insurance accepted, patient testimonials, an FAQ and health-article teasers.

**Acceptance Scenarios**:

1. `insurance-list`: insurers grouped (`groupInsurers`), a search box filters, plans shown
   per insurer, payment options as a separate list, an empty search says so.
2. `testimonial-list`: each review is a `blockquote` with `cite`, rating in words
   ("4 out of 5 stars") with stars `aria-hidden`, source and date; `layout` `grid` (default)
   or `carousel` (shadcn `carousel`, with previous/next buttons).
3. `faq-list`: shadcn `accordion` grouped by topic, each entry deep-linkable by id
   (`id` on the item, opened when `location.hash` matches via `defaultOpenId`).
4. `health-article-card`: title link, summary, author, "Medically reviewed by X on date",
   reading time in words, topic badge, optional image with alt text.

### Edge Cases

- Empty lists render a sentence ("No services listed"), never a blank box.
- Hours with no `timeZone` use the viewer's; every time string is shown as given.
- A practitioner with no `acceptingNewPatients` field says nothing about it.
- Form submission with `consent` false is blocked with a message.
- Carousel with one item shows no navigation buttons.

## Requirements _(mandatory)_

- **FR-001**: Thirteen items in category `site`, each with `variant` from an exported `cva`
  map (`default` = house look; section blocks also offer `muted` band and `plain`) and
  `dense`, `data-slot`, forwarded props, colocated tests, demo, docs manifest entry,
  registry.json entry, npm export, changeset.
- **FR-002**: Records come from `medkit-utils` (`SiteBrand`, `Address`, `OpeningHours`,
  `Location`, `Service`, `Practitioner`, `Insurer`, `Testimonial`, `FaqEntry`,
  `HealthArticle`, `Accreditation`, `AppointmentRequest`); items never redefine them.
- **FR-003**: Blocks impose no page width: the consumer's layout provides the container. Each
  block fills its parent and lays out responsively with Tailwind breakpoints.
- **FR-004**: Only shadcn primitives (`button`, `badge`, `card`, `sheet`,
  `navigation-menu`, `select`, `input`, `textarea`, `checkbox`, `radio-group`, `field`,
  `label`, `accordion`, `carousel`, `avatar`, `separator`, `table`, `skeleton`) and theme
  tokens; status words never by colour alone.
- **FR-005**: Copy makes no clinical claims; demo data is fictional (Filipino and generic
  names, example.org, +63 900 numbers).
- **FR-006**: Every interactive part is reachable by keyboard with visible focus; tests use
  accessible queries.

## Success Criteria

- **SC-001**: A landing page from the six Story 1 blocks renders with no custom CSS.
- **SC-002**: All gates green: tests, typecheck, lint, format, registry build, npm build.
- **SC-003**: Each block has at least five tests covering content, empty state, variant and
  dense rendering, and the keyboard path for interactive blocks.

## Assumptions

- `appointment-request` validates with plain React state and shadcn `field` (no
  react-hook-form or zod dependency); the consumer handles submission.
- Map embeds are the consumer's responsibility: `location-card` renders an `iframe` only
  when `mapEmbedUrl` is given, titled with the location name.
