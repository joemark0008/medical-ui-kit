# Feature Specification: FAQ List (tabs)

**Feature**: `057-faq-list-tabs` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Pick a topic, then a question (P1)

A visitor to a clinic site sees the FAQ topics as tabs ("Appointments 3", "Billing 2") and, under
the chosen one, its questions as an accordion. Long FAQs stop being one long scroll.

**Acceptance**: given entries in three topics, the first tab is selected and only its questions
show; choosing "Billing" shows the billing questions; a question opens its answer and closes it
again; the status line reads "7 questions".

### User Story 2 - Deep links still work (P1)

A link to `#tabs-pay` (or `defaultOpenId`/`openId`) selects that entry's topic and opens it, on
load and when the hash changes later.

### User Story 3 - Side list and looks (P2)

`orientation="vertical"` turns the topics into a side list on wide containers (stacked above the
answers on narrow ones, Up/Down moves); default/plain/card looks and dense keep the content.

### Edge Cases

- Search filters every topic; topics without matches drop out, the selection moves to the first
  topic that has matches; one topic left shows no tab list; none: "No questions match".
- No topics or `grouped={false}`: one accordion. No entries: "No questions yet".

## Requirements

- **FR-001** Same `FaqEntry` records and props as `faq-list`, plus `orientation`.
- **FR-002** shadcn `tabs` + `accordion`; tabs are keyboard operable; counts read in words.
- **FR-003** `#id` in the address opens the entry in its topic; items keep `id` for anchors.
- **FR-004** `variant` (default/plain/card) from exported `faqListTabsVariants`, `dense`,
  `data-variant`/`data-dense` on the root; variants change surfaces only.
- **FR-005** Docs: lives on the FAQ List page (`designOf: 'faq-list'`, design "Tabs").

## Success Criteria

- **SC-001** At 1100 px a vertical FAQ shows the topic list beside the answers; at 360 px above.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base keeps its stacked topic headings; it is labelled "Accordion".
