# Tasks: Vitals Card (list design)

**Input**: specs/031-vitals-card-list/ (plan.md, spec.md, data-model.md, contracts/, research.md)
**Tests**: required by the constitution (every item ships tests).

## Phase 1: Setup

- [x] T001 Create item folder apps/www/registry/medkit/vitals-card-list/ and add the `vitals-card-list` entry (deps card, skeleton, @medkit/vitals-card, @medkit/medkit-utils, @medkit/medkit-theme) to apps/www/registry.json

## Phase 2: Foundational

- [x] T002 Export `vitalsCardListVariants` (variant default|flush, dense) and props per contracts/vitals-card-list.md in apps/www/registry/medkit/vitals-card-list/vitals-card-list.tsx, importing `VitalReading`/`VitalDefinition` (data-model.md VitalReading._, VitalDefinition._) and helpers from `@/components/vitals-card`

## Phase 3: User Story 1 - Scan the latest vitals in a narrow panel (P1) 🎯 MVP

**Independent test**: six fictional readings, one high and one critical → one row each, words, summary "1 critical · 1 out of range".

- [x] T003 [US1] Implement `VitalRow` (label, value+unit, status word, range bar(s), change, sparkline, time; container-query reflow; data-status tint) in apps/www/registry/medkit/vitals-card-list/vitals-card-list.tsx
- [x] T004 [US1] Implement `VitalsCardList` header (title, Taken line, summary, actions) and `dl` of rows in the same file
- [x] T005 [US1] Tests for rows, formatting, change, status words, range bar names, sparkline, BP, takenAt in apps/www/registry/medkit/vitals-card-list/vitals-card-list.test.tsx

## Phase 4: User Story 2 - Same API as the tile card (P1)

- [x] T006 [US2] Loading skeleton rows (`aria-busy`), empty message, `definitions` merge in vitals-card-list.tsx
- [x] T007 [US2] Tests: definitions override, loading, empty, actions, parity of status words with `VitalsCard` in vitals-card-list.test.tsx

## Phase 5: User Story 3 - Looks and density (P2)

- [x] T008 [US3] Wire `variant`/`dense` to `data-variant`/`data-dense` and classes; dense hides sparkline in vitals-card-list.tsx
- [x] T009 [US3] Tests: each variant and dense keep the same rows and words in vitals-card-list.test.tsx

## Phase 6: Polish & cross-cutting

- [x] T010 [P] Docs re-export apps/www/src/components/vitals-card-list.ts and demo apps/www/src/demos/vitals-card-list-demo.tsx (fictional data)
- [x] T011 Manifest entry with `designOf: 'vitals-card'` in apps/www/src/docs/registry.tsx
- [x] T012 [P] Export in packages/react/src/index.ts and changeset .changeset/vitals-card-list.md
- [x] T013 Run quickstart.md checks (tests, typecheck, lint, prettier, registry build, package build)

## Dependencies

T001 → T002 → US1 (T003–T005) → US2, US3 (independent of each other) → Polish. T010/T012 parallel.

## Implementation strategy

MVP = US1; US2 and US3 are small and ship in the same change.
