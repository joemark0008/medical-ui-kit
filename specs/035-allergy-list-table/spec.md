# Feature Specification: Allergy List (table)

**Feature**: `035-allergy-list-table` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Reconcile allergies in a table (P1)

A pharmacist or admitting nurse reconciling allergies sees one row per entry with columns
Allergen, Type, Reaction, Severity, Recorded and Status, in the same order as the allergy list
(highest severity first, refuted last), and can pick a row or act on it.

**Acceptance**: given Penicillin (life-threatening, confirmed, onset 2 Mar 2019), the row reads
"Drug allergy", "Anaphylaxis, Urticaria", "Life-threatening", "Onset 2 Mar 2019", "Confirmed";
the row is tinted in the critical tone. A refuted entry is struck through, muted, and last.

### User Story 2 - Fit the table to its place (P2)

A developer picks a framed, plain or striped look and dense, without the content changing. On a
narrow container the Type and Recorded columns fold under the allergen.

### Edge Cases

- Empty list: "No known allergies" (with who and when) and "Allergy status not assessed" stay
  distinct; an empty list without `status` is "not assessed", as in the base.
- Missing reaction, severity or verification shows a dash or "Not recorded" with a label.
- Loading shows placeholder rows and `aria-busy`.

## Requirements

- **FR-001** Same `AllergyEntry` record and `sortAllergies` order as `allergy-list`.
- **FR-002** Severity and verification always in words; tone and row tint are extra cues.
- **FR-003** `variant` (default/plain/striped) from exported `allergyListTableVariants`, `dense`,
  `data-variant` on the root; variants change surfaces only.
- **FR-004** `selectedId`, `onSelect` (click, Enter, Space), `renderActions`, `caption`,
  `loading`; the rest forwarded to the root.
- **FR-005** Docs: lives on the Allergy List page (`designOf: 'allergy-list'`, design "Table").

## Success Criteria

- **SC-001** Every look passes the same content tests.
- **SC-002** At `max-w-sm` the table shows four columns without losing the type or dates.

## Assumptions

- The base list keeps its look; it is labelled design "List".
