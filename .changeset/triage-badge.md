---
'@joemark0008/medkit': minor
---

New `TriageBadge`: an acuity badge for ED boards, triage queues and worklists. Shows the triage
level 1-5 as its number and word (ESI wording by default, any five-level scale through `scale`),
never colour alone; levels 1-2 use the critical tone, 3 abnormal, 4-5 normal. `variant`
(`default`, `solid`, `outline`) via `triageBadgeVariants`, `dense` and `showLabel`.
`medkit-utils` gains `TriageLevel`, `TriageStatus`, `triageLevels`, `triageLevelLabel` and
`triageLevelStatus`.
