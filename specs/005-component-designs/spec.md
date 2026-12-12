# Feature Specification: Multiple designs of a component

**Feature Branch**: `005-component-designs`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "How can we have multiple designs of components, like I have 2
different designs of a component?" Agreed recommendation: a three-level ladder (variant,
layout prop, separate `<component>-<design>` item on a shared record type), with the patient
table as the first component shipped in two designs.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Install the design that fits the screen (Priority: P1)

A consumer wants the patient list as a sortable table on desktop and as tappable cards on a
tablet. They install `@medkit/patient-table` and `@medkit/patient-table-cards`, feed both the
same `Patient[]`, and switch between them with no data reshaping.

**Independent Test**: Render both items with the same fictional array; each shows every
patient's name, MRN, age, status word and allergies, and selection reports the same object.

**Acceptance Scenarios**:

1. **Given** one `Patient[]`, **When** passed to both designs, **Then** both compile against the
   same type and show the same facts.
2. **Given** `onSelect` on the cards, **When** a card's name is clicked or activated with
   Enter, **Then** the handler receives the patient and the card is marked current.
3. **Given** `renderActions`, **When** an action inside a card is clicked, **Then** the card is
   not selected.

### User Story 2 - Find the designs in the docs (Priority: P2)

On the Patient Table page a reader sees a "Designs" switcher (Table, Cards) and the sidebar
nests Cards under Patient Table. The cards page shows the same switcher.

### User Story 3 - Add a third design later (Priority: P2)

A contributor adds `patient-table-<design>` as a new folder on the shared `Patient` type, sets
`designOf` in the docs manifest, and the switcher and sidebar pick it up with no other change.

## Requirements _(mandatory)_

- **FR-001**: The shared record `Patient` (with `PatientSex`, `PatientStatus`,
  `patientStatusLabel`) MUST live in `medkit-utils`; `patient-banner`, `patient-table` and
  `patient-table-cards` MUST build on it.
- **FR-002**: `patient-table-cards` MUST be a separate registry item with its own tests, demo,
  manifest entry, npm export and changeset, and MUST take `variant` and `dense`.
- **FR-003**: Cards MUST be a semantic list; selection MUST be a real button; actions MUST not
  select; the selected card MUST carry `aria-current`.
- **FR-004**: The docs manifest MUST support `designOf`/`design`; the component page MUST show
  a Designs switcher when a family has more than one member; the sidebar MUST nest designs.
- **FR-005**: The rule (three levels, naming, shared types, `designOf`) MUST be in the
  constitution, the `ui-design` skill and the project CLAUDE.md.
- **FR-006**: Demo data MUST be fictional.

## Success Criteria _(mandatory)_

- **SC-001**: Both designs pass the same identity assertions with the same data.
- **SC-002**: `npm run build` emits `public/r/patient-table-cards.json` and
  `shadcn add @medkit/patient-table-cards` compiles in a fresh project.
- **SC-003**: The Designs switcher appears on both pages and nowhere else.

## Assumptions

- Cards are the second design most clinics ask for (touch, dashboards); more table designs
  follow the same recipe.
- A design is not a variant: it may drop sorting (cards have none) and add interactions.
