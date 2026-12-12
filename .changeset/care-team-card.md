---
'@joemark0008/medkit': minor
---

New `CareTeamCard`: the patient's care team as a card of members with name, role and
specialty, service, phone (tel link), pager and email (mailto link), and since when; "Primary"
and "On call" as words, primary members first. `variant` (`default`, `plain`, `outline`) via
`careTeamCardVariants`, `dense`, `max`, `sort`, `onSelect`, `loading` and an empty state;
`CareTeamMemberItem` and `summarizeCareTeamLine` exported. `medkit-utils` gains the
`CareTeamMember` and `CareTeamContact` records and `sortCareTeam`.
