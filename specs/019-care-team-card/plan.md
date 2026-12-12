# Implementation Plan: Care Team Card

**Branch**: `019-care-team-card` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `care-team-card` registry item (category workflow) on the shadcn `Card`: a list of members
with avatar, name, role and specialty, service, contact links and since date; "Primary" and "On
call" badges; primary first. The `CareTeamMember` record goes into `medkit-utils`.

## Technical Context

TypeScript strict, React 19; shadcn `avatar`, `badge`, `button`, `card`, `skeleton`;
`class-variance-authority`; `@medkit/medkit-utils`; Vitest + Testing Library.

## Constitution Check

- I: one file. ✔ II: `Card`, `Avatar`, `Badge`, `Button`, `Skeleton`; cva; tokens only. ✔
- III: region named by the title, one list, names as buttons, links named by kind + value with
  `sr-only` kind words. ✔ IV: no clinical content. ✔ V: sort is a one-liner; no grouping. ✔

## Design

- `careTeamCardVariants = cva('gap-3', { variant: { default, plain, outline }, dense })`.
- `CareTeamMemberItem` (`li`): `Avatar` (initials fallback), name (button when `onSelect`),
  "role · specialty", service, contact line (Phone link, Pager text, Email link, each with an
  `sr-only` kind word), "Since <date>"; right column: Primary / On call badges. Dense: one line.
- `CareTeamCard`: `Card role="region"`, summary "N members · M on call", `ul` labelled by the
  title, `max` with Show more.

## Complexity Tracking

None.
