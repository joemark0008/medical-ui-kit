# Feature Specification: Audit Log Table (timeline)

**Feature**: `064-audit-log-table-timeline` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Read what happened to a record day by day (P1)

A privacy officer reads the access log as a vertical timeline grouped by day ("Monday, 14 Dec
2026"): each entry shows the time, the action in words with its icon, the subject, "by" the
person with role, the detail and the source. Denied access reads "Access denied" in the
critical tone with a marked dot.

**Acceptance**: three events over two days in UTC show two day headings, newest day first, with
"09:30 Updated Patient MRN-00042 by Ana Reyes · Registrar Phone number changed" first.

### User Story 2 - Narrow it down (P1)

The same toolbar as the table: an action filter listing only the actions present, a text search
over subject and person, a live count ("1 of 3 events"), plus "Newest first"/"Oldest first".
Nothing left reads "No events match".

### User Story 3 - Pick an entry (P2)

With `onSelect`, every entry is a button (click, Enter, Space) and the selected one is pressed.

### Edge Cases

- Days follow `timeZone`: 22:10 UTC is the next day in Manila.
- `defaultSort` by person is ignored: entries are always grouped by time.

## Requirements

- **FR-001** Same `AuditEvent` records and props as `audit-log-table`; filtering through the
  base's exported `filterAuditEvents`, ordering through `sortAuditEvents`.
- **FR-002** Actions and denied access in words; colour and icon are extra cues.
- **FR-003** `variant` (default/muted/plain) from `auditLogTableTimelineVariants`, `dense`,
  `data-variant`/`data-dense` on the root.
- **FR-004** Docs on the Audit Log Table page (`designOf: 'audit-log-table'`, "Timeline").

## Success Criteria

- **SC-001** A day of ten events reads top to bottom without horizontal scrolling at 384 px.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base log is labelled design "Table".
