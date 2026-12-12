# Feature Specification: Care Team Card

**Feature Branch**: `019-care-team-card` | **Created**: 2026-12-12 | **Status**: Implemented

**Input**: ROADMAP.md phase 3, row 3: "care-team-card (workflow): the patient's care team:
name, role, specialty, service, primary and on-call in words, contact lines; primary first;
actions slot. Shared type `CareTeamMember`."

## User Scenarios & Testing

### User Story 1 - Know who is looking after the patient (P1)

A clinician, a ward clerk or the patient's family looks at the card to see who is on the team,
in what role, who leads, who is on call right now, and how to reach them.

1. **Given** members, **When** the card renders, **Then** primary members are listed first and
   each row shows name, role and specialty, service, contact lines and since when.
2. **Given** a primary or on-call member, **Then** the row carries the words "Primary" and
   "On call" (the latter in the normal tone), never colour alone.
3. **Given** a phone or email, **Then** it is a link (`tel:`, `mailto:`) named by its kind and
   value; a pager is text.
4. **Given** the team, **Then** the header reads "N members · M on call".

### User Story 2 - Open a member (P2)

1. **Given** `onSelect`, **When** a name is clicked or activated with Enter, **Then** the
   handler receives the member.

### User Story 3 - Fit the card in a chart, a sheet and a side panel (P2)

1. Variants keep rows and words identical and report the look. 2. Dense: one line per member,
   smaller avatar, no contact lines. 3. `max` with "Show N more". 4. `loading` and "No care
   team recorded".

### Edge Cases

- A member with only a name and role renders (initials in the avatar).
- `sort="none"` keeps the input order.

## Requirements

- **FR-001**: `medkit-utils` exports `CareTeamMember`, `CareTeamContact` and `sortCareTeam`.
- **FR-002**: Rows in one list named by the title; primary first by default.
- **FR-003**: Primary and on-call are words; contact lines are links where a protocol exists.
- **FR-004**: `variant` from `careTeamCardVariants`, `dense`, `max`, `onSelect`, `loading`,
  empty state, `title`, `actions`; root is a region named by the title with `data-slot`,
  `data-variant`, `data-dense`; rows `li[data-slot=care-team-member][data-primary]`.
- **FR-005**: Fictional data; tests, registry entry, docs page, npm export, changeset, README
  row and roadmap status.

## Success Criteria

- **SC-001**: A screen-reader user hears each member's name, role, service, the words Primary /
  On call, and each contact's kind before its value.

## Assumptions

- Contact values are shown verbatim; the `tel:` link strips spaces only.
