# Feature Specification: Problem List (table)

**Feature**: `036-problem-list-table` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Review the problem list as a table (P1)

A clinician at admission, handover or coding review sees one row per problem with columns
Problem (with severity in words), Code (system + value, verbatim), Status, Onset and
Recorded / note, grouped by status under heading rows that name and count each group.

**Acceptance**: given two active, two chronic and one resolved problem, the heading rows read
"Active (2)", "Chronic (2)", "Resolved (1)" in that order; inside a group the newest onset comes
first; "ICD-10 E11.9" shows verbatim; a free-text onset ("childhood") shows as written.

### User Story 2 - Fit the table to its place (P2)

A developer picks a framed, plain or grid look and dense, without the content changing; one list
without heading rows with `groupBy="none"`. On a narrow container Code and Recorded / note fold
under the problem name.

### Edge Cases

- Empty list: "No active problems" (with who and when) and "Problems not assessed" stay
  distinct; an empty list without `status` is "not assessed", as in the base.
- Missing code, onset or recorded/note shows a dash with a label.
- Loading shows placeholder rows and `aria-busy`.

## Requirements

- **FR-001** Same `Problem` record and `sortProblems` order as `problem-list`; no reshaping.
- **FR-002** Status and severity always in words; heading rows are `th scope="colgroup"`.
- **FR-003** `variant` (default/plain/grid) from exported `problemListTableVariants`, `dense`,
  `data-variant` on the root; variants change surfaces only.
- **FR-004** `selectedId`, `onSelect` (click, Enter, Space; never heading rows),
  `renderActions`, `caption`, `loading`, `now`; the rest forwarded to the root.
- **FR-005** Docs: lives on the Problem List page (`designOf: 'problem-list'`, design "Table").

## Success Criteria

- **SC-001** Every look passes the same content tests.
- **SC-002** At `max-w-sm` the table shows three columns without losing the code or note.

## Assumptions

- The record has no "last updated" date; the last column shows who recorded it and the note.
- The base list keeps its look; it is labelled design "List".
