# Feature Specification: Insurance Card (member card)

**Feature**: `079-insurance-card-member` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Read coverage like the card in the wallet (P1)

Front-desk staff checking a patient in see each plan drawn like the physical member card: payer
and plan on a header band with the priority word, the member's name, member and group numbers in
mono, policy holder and relationship, the effective period, then copay, the payer phone as a call
link and the status in words. Primary comes first.

**Acceptance**: for a primary active plan and a secondary pending one, the first card shows the
payer on the band, "Primary", "12-345678901-2" in mono, "Maria Clara Santos · Self", "1 Jun 2025
– 31 May 2026", the copay, a `tel:` link and "Active"; the second says "Pending verification".

### User Story 2 - Fit the cards to their place (P2)

A developer picks a primary band, a muted band or an outline card, and dense, without the content
changing; two cards sit side by side on wide containers and stack on narrow ones.

### Edge Cases

- No coverage: "No coverage on file · Self-pay". Loading: card-shaped placeholders, `aria-busy`.
- No member name given and the holder is not "Self": the name line is left out.

## Requirements

- **FR-001** Same `InsuranceCoverage` records and props as `insurance-card` (`sort`, `onSelect`,
  `title`, `actions`, `loading`, `loadingRows`); plus optional `memberName`.
- **FR-002** Status in words with the base's icon and tone as extra cues only.
- **FR-003** `onSelect` makes the payer a `Button`.
- **FR-004** `variant` (default/muted/outline) from exported `insuranceCardMemberVariants`,
  `dense`, `data-variant` on the root; variants change the surfaces only.
- **FR-005** Docs: lives on the Insurance Card page (`designOf: 'insurance-card'`, design
  "Member card").

## Success Criteria

- **SC-001** Every field of the record that the base shows is on the card.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The record has no member name, so the design takes an optional `memberName` and otherwise
  uses the policy holder when the relationship is "Self". The base is labelled design "List".
