# Feature Specification: Clinical Note

**Feature Branch**: `021-clinical-note` | **Created**: 2026-12-12 | **Status**: Implemented

**Input**: ROADMAP.md phase 3, row 5: "clinical-note (clinical): one note as a document:
kind, author, time, status (draft/signed/amended) in words, cosigner; sections (SOAP or any
headings) with preserved line breaks; collapsible. Shared types `ClinicalNoteRecord`, `NoteSection`."

## User Scenarios & Testing

### User Story 1 - Read a note as it was written (P1)

A clinician reads a progress note: who wrote it, when, whether it is signed, and its sections
in order with the author's paragraphs and line breaks intact.

1. **Given** a note with a kind and no title, **Then** the title is the kind's word ("Progress
   note"); with a title, the kind word follows it.
2. **Given** author, role and time, **Then** the byline reads "Author, Role · 12 Dec 2026,
   08:30".
3. **Given** a status, **Then** it is a word: Draft (abnormal tone), Signed (normal tone, with
   "Signed <time>"), Amended ("Amended <time>"); with a cosigner, "Cosigned by <name> <time>".
   No status word when the record has none.
4. **Given** sections, **Then** each is a region named by its heading, with blank lines split
   into paragraphs and single line breaks kept; an empty body reads "No content".

### User Story 2 - Fold notes in a list (P2)

1. **Given** `collapsible`, **Then** a "Show note" / "Show less" control with `aria-expanded`
   hides and shows the sections; the header stays; `defaultCollapsed` starts it closed.

### User Story 3 - Fit the note in a chart, a sheet and a print view (P2)

Variants keep content identical; dense tightens spacing and drops signing lines and tags;
`loading` shows placeholders; `actions` sit in the header.

### Edge Cases

- A note with no sections reads "No content".
- Windows line endings are normalised.
- Tags are outline badges; the note never interprets them.

## Requirements

- **FR-001**: `medkit-utils` exports `ClinicalNoteRecord`, `NoteSection`, `NoteKind`, `NoteStatus`,
  their word tables and `soapSections`, with tests.
- **FR-002**: Root is an `article` named by the title; sections are `section`s named by `h4`
  headings; `data-slot="clinical-note"`, `data-variant`, `data-dense`, `data-status`,
  `data-collapsed`.
- **FR-003**: Status, signing and cosigning are words; colour is never the only cue.
- **FR-004**: `variant` from `clinicalNoteVariants`, `dense`, `collapsible`,
  `defaultCollapsed`, `timeZone`, `actions`, `loading`.
- **FR-005**: Fictional data; tests, registry entry, docs page, npm export, changeset, README
  row and roadmap status.

## Success Criteria

- **SC-001**: A screen-reader user hears the title, byline, status word and each section
  heading, and can fold a note by name.

## Assumptions

- Section bodies are plain text; rich text is out of scope for this item.
