# Feature Specification: Component variants (patient table first)

**Feature Branch**: `004-table-variants`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "On components let's add `variant` to cater different styles; the
patient table will possibly have many table designs."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Pick the table look that fits the screen (Priority: P1)

A consumer places the patient table on different screens: a dashboard card, a full-page
worklist, a side panel inside their own card, and a legacy-style grid for users who expect
ruled columns. They choose the look with one prop and get the same columns, sorting, selection
and actions in each.

**Why this priority**: Without it every team forks the file for cosmetics, which is the main
drift risk of a copy-in registry.

**Independent Test**: Render the same patients with each `variant` and confirm the column
headers, row count and interactions are identical; only the root and row classes differ.

**Acceptance Scenarios**:

1. **Given** no `variant`, **When** the table renders, **Then** it is the framed card it was
   before this feature (no visual change for existing consumers).
2. **Given** `variant="plain"`, **When** it renders inside a consumer's card, **Then** it has no
   frame, background or rounding of its own.
3. **Given** `variant="striped"`, **When** it renders, **Then** alternate body rows are tinted,
   and hover and selection still read over the tint.
4. **Given** `variant="grid"`, **When** it renders, **Then** the header row is shaded and columns
   are separated by rules.

---

### User Story 2 - Fit many patients on one screen (Priority: P2)

A long worklist needs one line per patient. With `dense`, the avatar and the secondary lines
(sex, date of birth) go away, type and cell padding shrink, and nothing else changes.

**Independent Test**: Render with `dense` and confirm each row has name, MRN, age, allergies,
last visit and status, but no avatar, sex or date of birth.

---

### User Story 3 - Add a new look without touching behaviour (Priority: P2)

A contributor adds a fifth look by adding one key to the exported variant map and one row
class; the tests that run every variant through the same assertions cover it. The same
convention applies to future items (`<item>Variants`, `variant` prop, `dense` boolean).

## Requirements _(mandatory)_

- **FR-001**: `PatientTable` MUST accept `variant` with `default`, `plain`, `striped` and
  `grid`; omitted means `default`, which MUST match the previous appearance.
- **FR-002**: The classes MUST live in one `cva` map exported as `patientTableVariants`, typed
  through `VariantProps`, following the shadcn `buttonVariants` pattern.
- **FR-003**: The root MUST carry `data-variant` and, when dense, `data-dense`.
- **FR-004**: A variant MUST NOT change columns, copy, roles, keyboard behaviour or sorting.
- **FR-005**: `dense` MUST be a boolean, combinable with any variant, and MUST keep every fact
  except avatar, sex and date of birth.
- **FR-006**: Hover and selected states MUST remain visible on striped rows.
- **FR-007**: Theme tokens only; no palette classes or hex.
- **FR-008**: The convention MUST be recorded in the `ui-design` skill so later items follow it.

## Success Criteria _(mandatory)_

- **SC-001**: Existing tests pass unchanged; the default look produces the same classes.
- **SC-002**: One test runs all variants through the same column and row assertions.
- **SC-003**: The docs demo switches between all looks and dense without reloading.
- **SC-004**: Installing `@medkit/patient-table` from the live registry pulls
  `class-variance-authority` and compiles with no manual edits.

## Assumptions

- Density is orthogonal to look, so it is a boolean (as `allergy-list` already does), not a
  variant value.
- Variants are cosmetic. A table with different columns is a different item or a `columns`
  prop, not a variant.
