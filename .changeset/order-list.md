---
'@joemark0008/medkit': minor
---

New `OrderList`: a patient's orders grouped by kind (medication, lab, imaging, procedure,
diet, nursing, consult, other) or by status, each row with a kind icon, name and detail, the
priority as a word (Urgent, STAT in the abnormal and critical tones), the status word (Active,
Pending, Held, Completed, Cancelled), who ordered it and when, the due time and a note; STAT
orders first in their group. `variant` (`default`, `plain`, `outline`) via `orderListVariants`,
`dense`, `max`, `onSelect`, `timeZone`, `loading` and an empty state; `OrderItem` and
`summarizeOrdersLine` exported. `medkit-utils` gains the `Order` record, `OrderKind`,
`OrderPriority`, `OrderStatus`, their word tables and `groupOrders`.
