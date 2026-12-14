# Feature Specification: User List (table and card designs)

**Feature**: `085-user-list` · **Created**: 2026-12-14 · **Status**: Implemented

An admin screen listing the people who can sign in to a clinic system: their roles, whether the
account is active, invited, suspended, locked or deactivated, whether two-factor sign-in is on,
and when they last signed in. Two designs on the same records: a table and a card grid. The
roles are the `PermissionRole` records the permission matrix edits.

## User Scenarios & Testing

### User Story 1 - Find and review accounts in a table (P1)

An administrator sees one row per user: avatar with initials, name with username or email,
role badges, status in words with an icon, two-factor on/off, and last sign-in ("Never" when
the user has not signed in). A toolbar filters by role and status and searches name, username
and email, with a live count. Name and last sign-in sort through header buttons.

**Acceptance**: typing "reyes" leaves only Ana Reyes and the count reads "1 of 5 users";
choosing status "Locked" leaves only locked accounts; a locked account says "Locked" with an
icon, not colour alone.

### User Story 2 - Act on an account (P1)

Each row has an actions menu ("Actions for Ana Reyes") listing the application's actions
(edit, reset password, suspend, reactivate). An action can be hidden or disabled per user and
marked destructive. Choosing one calls `onAction(actionId, user)`. Rows are selectable with
`onSelect` (click, Enter, Space). A header slot takes buttons such as "Invite user".

**Acceptance**: opening the menu for Ana Reyes and choosing "Suspend" calls `onAction` with
`'suspend'` and her record; an action whose `hidden(user)` is true is not listed.

### User Story 3 - Card design (P2)

The same records, toolbar and actions as a responsive grid of cards: avatar, name, email,
role badges, status, two-factor and last sign-in as a `dl`, the actions menu in the card
corner; cards become selectable with `onSelect`.

### User Story 4 - Fit the screen (P2)

Default/striped/plain looks (table), default/muted/plain (cards), and `dense`, without
behaviour changing.

### Edge Cases

- No users: "No users yet"; filters matching nothing: "No users match".
- `loading` shows skeleton rows or cards.
- Role ids not found in `roles` are shown as the raw id.
- A user with no roles shows "No role".

## Requirements

- **FR-001** Records in `medkit-utils`: `SystemUser` (id, name, username, email, avatarUrl,
  roleIds, department, status, mfa, lastSignInAt), `SystemUserStatus`,
  `systemUserStatusLabel`, `systemUserStatusTone`, helper `filterSystemUsers` (query, status,
  roleId).
- **FR-002** Both designs take `users`, `roles`, `actions` (`UserListAction[]`), `onAction`,
  `onSelect`, `selectedId`, `loading`, `title`, `description`, `headerActions`, `timeZone`,
  `locale`, `hideToolbar`, `defaultStatus`, `defaultRole`.
- **FR-003** Table: shadcn `Table` with sortable headers (`aria-sort`), `DropdownMenu` per row.
- **FR-004** Cards: `ul` of `Card`s, the same toolbar, the same menu.
- **FR-005** `variant` from exported `userListVariants` / `userListCardsVariants`, `dense`,
  `data-variant` on the root.
- **FR-006** Docs: category "Billing and admin"; cards are `designOf: 'user-list'`, design
  "Cards"; the base is design "Table".

## Success Criteria

- **SC-001** Every filter, sort and action is reachable by keyboard alone.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The application owns inviting, saving and auditing; the components only report choices.
- Times are shown in the given `timeZone` (default: the viewer's).
