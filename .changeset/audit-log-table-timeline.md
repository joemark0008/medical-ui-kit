---
'@joemark0008/medkit': minor
---

audit-log-table-timeline: timeline design of the audit log. The same AuditEvent records and props as audit-log-table, grouped by day in the given time zone as a vertical timeline: time, the action in words with its icon on the rule, the subject, who with role, the detail and the source, with access denied spelled out and marked. The base's toolbar and filter logic (action filter of the actions present, search over subject and person, live count) plus newest/oldest first; entries become buttons with onSelect. Exports groupAuditEventsByDay and formatAuditDay; default/muted/plain looks and dense.
