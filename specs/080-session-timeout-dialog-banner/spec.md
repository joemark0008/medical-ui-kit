# Feature Specification: Session Timeout (banner)

**Feature**: `080-session-timeout-dialog-banner` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - See the auto-logout warning without losing my place (P1)

A clinician typing a note sees a strip pinned to the top of the page: "Your session is about to
end", the time left in words, "Stay signed in" and "Sign out". Nothing is blocked and focus stays
in the note; a screen reader hears the time left politely.

**Acceptance**: with 90 s left the banner reads "You will be signed out in 1 minute 30 seconds."
in a polite status; over a minute it moves in 5-second steps, under a minute every second; at zero
`onExpire` fires once and the banner reads "Your session has ended."

### User Story 2 - Fit the banner to the shell (P2)

A developer picks a soft warning band, a card with a warning edge or a plain band, and dense,
without the content changing; on a narrow container the buttons wrap under the words.

### Edge Cases

- Closed: renders nothing. Changing `expiresAt` re-arms `onExpire`.
- Without `now` it keeps its own one-second clock, as the dialog does.

## Requirements

- **FR-001** Same props as `session-timeout-dialog` (`open`, `expiresAt`, `now`, `onStay`,
  `onSignOut`, `onExpire`, `title`); the timing comes from the dialog's exported
  `useSessionCountdown`, not a copy.
- **FR-002** Non-modal: a `section` region, no focus trap, no focus move; the time left is a
  polite, atomic `status`.
- **FR-003** `variant` (default/card/plain) from exported `sessionTimeoutDialogBannerVariants`,
  `dense`, `data-variant` on the root; variants change the surface only.
- **FR-004** Docs: lives on the Session Timeout Dialog page (`designOf`, design "Banner").

## Success Criteria

- **SC-001** Every look passes the same content tests; the dialog's own tests still pass.

## Assumptions

- The dialog keeps its look; it is labelled design "Dialog".
