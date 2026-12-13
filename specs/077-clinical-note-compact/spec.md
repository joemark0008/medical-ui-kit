# Feature Specification: Clinical Note (compact)

**Feature**: `077-clinical-note-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Scan notes in a list or side panel (P1)

A clinician scrolling a patient's notes sees each note as one header line (title or kind, author
and role, time, status in words) and a summary: every section heading with its first line.
"Show full note" expands the note in place; the signing and cosigning lines close the note.

**Acceptance**: a signed progress note shows "Progress note", "Dr Rosa Reyes, Attending
physician", the time and "Signed"; Subjective shows only its first line until "Show full note"
is pressed; the footer reads "Signed … · Cosigned by …".

### User Story 2 - Fit the note to its place (P2)

A developer picks a framed card, a plain row or a muted panel, and dense, without the content
changing; on a narrow container the section headings stack above their text.

### Edge Cases

- A note whose sections are all one line has no toggle. Empty note or section: "No content".
- No status: no word is shown. Loading shows placeholders and `aria-busy`.

## Requirements

- **FR-001** Same `ClinicalNoteRecord` and props as `clinical-note`; no reshaping.
- **FR-002** Status in words with tone and icon as extra cues only.
- **FR-003** `collapsible` (default true) and `defaultCollapsed` (default true) drive the summary;
  the toggle is a `Button` with `aria-expanded`/`aria-controls`.
- **FR-004** `variant` (default/plain/muted) from exported `clinicalNoteCompactVariants`, `dense`,
  `data-variant` on the root; variants change the surface only.
- **FR-005** Docs: lives on the Clinical Note page (`designOf: 'clinical-note'`, design "Compact").

## Success Criteria

- **SC-001** A four-section SOAP note fits in about six lines while collapsed.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base note keeps its look; it is labelled design "Document".
