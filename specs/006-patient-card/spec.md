# Feature Specification: Patient Card

**Feature Branch**: `006-patient-card`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "patient-card: a compact patient summary card for the @medkit registry. Shows the patient's identity (name, MRN, age/sex, date of birth, optional photo/initials avatar), key flags (allergies summary, code status, isolation precautions, alerts), and a short set of secondary facts (primary care provider, insurance/payer, contact). Clickable as a whole (onSelect) for use in lists, dashboards and search results; optional actions slot. Follows the house variant convention: a `variant` prop from an exported `patientCardVariants` cva map (default = house look, plus plain and outline or similar looks) and a `dense` boolean. Loading skeleton. Fictional demo data only. Ships with tests, registry.json entry, docs page with demo, packages/react export and changeset."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Identify the patient at a glance (Priority: P1)

A clinician scanning a ward list, a search result page or a dashboard tile needs to confirm
_who_ a patient is before doing anything else: name, medical record number, age and sex, date of
birth, and a photo or initials so the card is recognisable among many. The card presents these
as one consistent block so a reader can match a card to a person in under a second and never
confuses two patients with similar names.

**Why this priority**: Wrong-patient errors are the most serious identification failure in
clinical software; the identity block is the whole reason the card exists and every other
feature hangs off it.

**Independent Test**: Render the card with a fictional patient (name, MRN, DOB, sex, no photo)
and check that the name is the heading, the MRN is labelled and shown verbatim, the DOB is in the
house date format with the computed age, the sex is shown as a word, and the avatar shows the
initials. Render again with a photo and check the photo replaces the initials.

**Acceptance Scenarios**:

1. **Given** a patient with name, MRN, date of birth and sex, **When** the card renders, **Then**
   the name is the card's heading, the MRN is labelled "MRN" and shown verbatim, the date of
   birth is shown in the house format followed by the age, and the sex appears as a word.
2. **Given** a patient without a photo, **When** the card renders, **Then** the avatar shows the
   patient's initials; **Given** a photo URL, **Then** the photo is shown instead with no
   alternative text (the name is already the heading).
3. **Given** a fixed reference date, **When** the age is computed, **Then** it uses that date so
   the output is stable in tests and snapshots.
4. **Given** a very long name, **When** the card renders at a 320px width, **Then** the name
   truncates with an ellipsis, the full name is available on hover and to assistive technology,
   and the MRN stays visible.

---

### User Story 2 - See the safety flags before acting (Priority: P1)

Before a clinician opens the chart, orders a medication or walks into the room, the card
surfaces the facts that change what they do next: whether the patient has allergies (and which,
briefly), the code status (full code, DNR/DNAR, DNI, comfort care, or not recorded), isolation
precautions (contact, droplet, airborne, protective), and any free-text alerts (falls risk,
interpreter needed, violence risk, and so on). Flags are visible without opening anything, are
readable without colour, and are clearly distinguishable from each other.

**Why this priority**: These flags are what makes a _patient card_ different from a contact
card; missing a DNR status or an airborne precaution is a direct patient-safety failure.

**Independent Test**: Render the card with allergies, a DNR code status, airborne precautions
and two alerts, and check each flag is present as text with its kind named; render with no flags
and check the flag row is absent, not empty.

**Acceptance Scenarios**:

1. **Given** allergies are listed, **When** the card renders, **Then** an allergy flag shows
   the count and the first few allergens (for example "Allergies: Penicillin, Latex +1") using
   the abnormal status treatment; **Given** an empty allergy list, **Then** the flag reads "No
   known allergies" in a neutral treatment; **Given** allergies are omitted, **Then** no allergy
   flag is shown.
2. **Given** a code status other than full code, **When** the card renders, **Then** the status
   is shown in words ("DNR", "DNI", "Comfort care") with the critical status treatment; full code
   is shown neutrally; an absent code status shows nothing.
3. **Given** isolation precautions, **When** the card renders, **Then** each precaution is shown
   in words ("Airborne precautions") with the abnormal treatment, and a screen reader hears the
   flag's kind and value together.
4. **Given** alerts, **When** the card renders, **Then** each alert appears as its own flag in
   the warning treatment, in source order.
5. **Given** no allergies, code status, precautions or alerts, **When** the card renders,
   **Then** the flag row is not rendered at all.

---

### User Story 3 - Use the card in a list, a grid and a search result (Priority: P2)

The same card is used as a clickable row in a ward list, as a tile in a dashboard grid, as a
search result, and as a static summary in a side panel. A consumer can make the whole card
activatable (mouse and keyboard) to open the chart, attach actions (open, assign, message) that
do not trigger the card's own selection, show a few secondary facts (primary care provider,
payer, contact), switch between the house card look, a plain embeddable look and an outlined
look, and tighten the density for long lists. A loading placeholder keeps the layout stable
while data arrives.

**Why this priority**: The card is only useful if one implementation fits the four places it
is needed; without this the identity and flag blocks would be re-implemented per surface.

**Independent Test**: Render the card with `onSelect`, an actions slot, secondary facts, each
variant and the dense mode, and check: activation (click, Enter, Space) calls back with the
patient; clicking an action does not; each variant changes only surfaces and spacing; dense
mode drops the secondary facts and tightens spacing; loading shows placeholders with a busy
marker and no patient text.

**Acceptance Scenarios**:

1. **Given** an `onSelect` handler, **When** the card is clicked or activated with Enter or
   Space, **Then** the handler receives the patient; the card is focusable, announced as a
   button-like control labelled with the patient's name, and shows a hover and focus treatment.
   **Given** no handler, **Then** the card is not interactive and has no hover treatment.
2. **Given** an actions slot and an `onSelect` handler, **When** an action inside the slot is
   clicked, **Then** the action runs and the card's `onSelect` is not called.
3. **Given** secondary facts (primary care provider, payer, contact), **When** the card renders
   in normal density, **Then** they appear as a labelled list below the flags; **When** it
   renders in dense mode, **Then** they are omitted and the identity row, flags and actions fit
   in a tighter block.
4. **Given** each variant (`default`, `plain`, `outline`), **When** the card renders, **Then**
   the identity, flags, facts and behaviour are identical and only the surface, border and
   padding differ; the root reports the active variant and density for styling and tests.
5. **Given** the loading state, **When** the card renders, **Then** it shows placeholder shapes
   for the avatar, name, identifiers and flags, is marked busy, is not interactive, and shows
   no patient text.

---

### Edge Cases

- A patient with no sex recorded shows no sex word (not "unknown") unless the consumer passes
  `unknown` explicitly, in which case "Sex unknown" is shown.
- A date of birth in the future or an unparseable date shows the raw text with no age rather
  than a negative or "NaN" age.
- More than three allergens: the flag shows the first three and "+N"; the full list is available
  on hover and to assistive technology.
- Alerts longer than a short phrase wrap in normal density and truncate with an ellipsis in
  dense mode, with the full text available on hover and to assistive technology.
- A contact with only a phone number, only an email, or neither renders only what is present;
  an empty secondary facts object renders no facts section.
- A card inside a list of a hundred cards is rendered as a plain block per card; the consumer
  wraps them in a list, so the card never adds its own list semantics.
- `onSelect` and the actions slot are both present and an action opens a menu: keyboard
  navigation inside the menu never activates the card.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The item MUST accept a patient with name, MRN, date of birth, and optional sex,
  photo and allergies, compatible with the shape used by the existing patient banner so the
  same patient object can feed both.
- **FR-002**: The item MUST show the name as the heading, the MRN labelled and verbatim, the
  date of birth in the house format with the computed age (using an optional fixed reference
  date), the sex as a word when present, and an avatar with the photo or the initials.
- **FR-003**: The item MUST accept optional flags: allergies summary (derived from the allergy
  list), code status (`full` | `dnr` | `dni` | `dnr-dni` | `comfort` | absent), isolation
  precautions (list of `contact` | `droplet` | `airborne` | `protective`), and alerts (list of
  short text). Each flag MUST be rendered as text naming its kind, never by colour or icon alone.
- **FR-004**: Code status other than full code MUST use the critical status treatment;
  allergies present and isolation precautions MUST use the abnormal treatment; alerts MUST use
  the warning treatment; "No known allergies" and full code MUST be neutral.
- **FR-005**: The flag row MUST be omitted entirely when no flag has a value.
- **FR-006**: The item MUST accept optional secondary facts: primary care provider (text),
  payer (text) and contact (phone and/or email), rendered as a labelled description list and
  omitted entirely when none is given or when dense.
- **FR-007**: The item MUST support `onSelect`; when given, the whole card is activatable with
  mouse and keyboard (Enter and Space), is focusable, is announced with the patient's name, and
  shows hover and focus treatments. Without it the card is static.
- **FR-008**: The item MUST provide an `actions` slot whose contents do not trigger `onSelect`.
- **FR-009**: The item MUST take a `variant` prop (`default` = house card, `plain` = no border
  or shadow for embedding, `outline` = border without surface fill) from an exported
  `patientCardVariants` map and a `dense` boolean; the root MUST carry `data-variant` and
  `data-dense`. Variants MUST NOT change structure, copy or behaviour, and every variant MUST
  pass the same tests.
- **FR-010**: The item MUST support `loading` with placeholder shapes, a busy marker, no
  interactivity and no patient text.
- **FR-011**: Long names, allergen lists and alerts MUST truncate in dense mode and wrap in
  normal density, with the full text available on hover and to assistive technology.
- **FR-012**: The item MUST render the card as a single section labelled with the patient's
  name and MUST NOT add list semantics of its own.
- **FR-013**: Demo data MUST be fictional.
- **FR-014**: The item MUST ship with tests, a registry entry, a docs page with a demo that
  offers a variant and density switch, an npm package export and a changeset.

### Key Entities

- **Patient**: name (text), mrn (text), dateOfBirth (date), sex (`female` | `male` | `other` |
  `unknown`, optional), photoUrl (optional), allergies (list of text, optional), id (optional,
  for selection).
- **Flags**: codeStatus (`full` | `dnr` | `dni` | `dnr-dni` | `comfort`, optional),
  precautions (list of `contact` | `droplet` | `airborne` | `protective`, optional), alerts
  (list of text, optional).
- **Facts**: primaryCareProvider (text, optional), payer (text, optional), contact ({ phone?,
  email? }, optional).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: In a check with ten fictional cards in a list, a reader finds a named patient and
  reads their MRN within 5 seconds.
- **SC-002**: Every flag kind (allergies, code status, precautions, alerts) is correctly named
  by 100% of readers shown a monochrome rendering.
- **SC-003**: The dense card fits the identity row and up to three flags within 72px of height
  at a 320px width without horizontal scrolling.
- **SC-004**: A card with `onSelect` is operable with the keyboard alone, and an action inside
  it can be activated without triggering the card.
- **SC-005**: Installing the item from the registry into a fresh shadcn project succeeds with no
  manual edits, and the item passes the project's automated accessibility assertions.

## Assumptions

- The patient shape extends the patient banner's shape so both components accept the same
  object; extra fields are ignored by the banner.
- The allergy summary is a count and short list only; the full allergy list with severities is
  the existing `allergy-list` item, reached through `actions` or `onSelect`.
- Code status vocabulary follows common hospital practice (full code, DNR, DNI, DNR/DNI,
  comfort care); consumers map their own coding to it.
- Isolation precaution vocabulary follows CDC transmission-based precaution categories plus
  protective isolation.
- Dates are shown in the house format ("12 Apr 1990") via the shared helpers.
- The card does not edit patient data; editing happens in the consumer's forms.
- Contact is the patient's own contact, not an emergency contact; emergency contacts are out of
  scope for this version.
