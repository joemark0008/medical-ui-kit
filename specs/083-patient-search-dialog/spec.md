# Feature Specification: Patient Search (dialog)

**Feature**: `083-patient-search-dialog` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Jump to a patient from anywhere with Ctrl/⌘ K (P1)

A clinician presses Ctrl K (⌘ K on a Mac) or clicks the "Search patients" button in the header;
a command palette opens with the search input focused. Recent patients show while the query is
empty; typing shows the consumer's results with name, MRN, sex and age and the status word.
Enter or a click picks, the palette closes, focus returns to the trigger and the trigger now
names the patient and MRN.

**Acceptance**: with recent = [Andres] the empty palette lists him under "Recent"; typing
"andres" and pressing Enter calls `onSelect(andres)`, closes, and the focused trigger reads
"Selected patient: Andres Bonifacio, MRN MRN-00007".

### User Story 2 - Fit the trigger to its place (P2)

A developer picks an outlined, muted or ghost trigger, and dense, without the dialog changing;
a second trigger on the page turns its shortcut off with `shortcut={false}`.

### Edge Cases

- Loading, too-short query, no matches and "N more" come from the base unchanged.
- Controlled `open` and `selected` are followed; `selected={null}` shows the label.

## Requirements

- **FR-001** Same query/results/loading/empty/recent/selection props as `patient-search`; the
  dialog never filters. Rows and helpers are the base's own.
- **FR-002** Adds `open`/`defaultOpen`/`onOpenChange`, `shortcut` (letter or `false`) and
  `selected`; the hint is `aria-hidden`, the trigger carries `aria-keyshortcuts`.
- **FR-003** Built on the shadcn `CommandDialog`, titled with the label.
- **FR-004** `variant` (default/secondary/ghost) from exported `patientSearchDialogVariants`,
  `dense`, `data-variant` on the trigger root; the rest forwarded to the trigger.
- **FR-005** Docs: lives on the Patient Search page (`designOf: 'patient-search'`, design "Dialog").

## Success Criteria

- **SC-001** Keyboard only: Ctrl K, type, Enter lands focus back on the trigger.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base keeps its look; it is labelled design "Inline box".
