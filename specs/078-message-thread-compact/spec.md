# Feature Specification: Message Thread (compact)

**Feature**: `078-message-thread-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Read a thread like an inbox (P1)

A clinician or patient reading a long secure thread sees every message full width, one after
another, grouped by day: a header line (author or "You", role, time, status in words) and the
body under it, attachments as links. The composer at the bottom works exactly like the base's.

**Acceptance**: a thread of three messages over two days shows two day headings in order; the
doctor's message header reads "Dr. Liwayway Magsaysay · Family medicine · 09:15"; the patient's
failed message says "Not sent"; Enter sends, Shift+Enter breaks a line.

### User Story 2 - Fit the thread to its place (P2)

A developer picks a framed card, no frame or a muted panel, and dense, without the content
changing; the header line wraps on a narrow container.

### Edge Cases

- No messages: the empty message. No status: nothing shown. A send failure is reported in words
  and the draft is kept.

## Requirements

- **FR-001** Same `Message` records and props as `message-thread` (`onSend`, `title`,
  `timeZone`, `locale`, `maxHeight`, `emptyMessage`); no reshaping.
- **FR-002** Status in words; "Not sent" also has an icon and the destructive tone.
- **FR-003** The composer is the base's `MessageThreadComposer` (same keys, busy and failure).
- **FR-004** `variant` (default/plain/muted) from exported `messageThreadCompactVariants`,
  `dense`, `data-variant` on the root; variants change the surface only.
- **FR-005** Docs: lives on the Message Thread page (`designOf: 'message-thread'`, design
  "Compact").

## Success Criteria

- **SC-001** No message is narrower than the thread; the viewer's own are marked with "You".
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base thread keeps its look; it is labelled design "Bubbles".
