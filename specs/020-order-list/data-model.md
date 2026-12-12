# Data model: Order List

## `Order` (medkit-utils)

| Field       | Type             | Notes                                                                         |
| ----------- | ---------------- | ----------------------------------------------------------------------------- |
| `id`        | `string?`        | Key and selection identity.                                                   |
| `kind`      | `OrderKind`      | Required: medication, lab, imaging, procedure, diet, nursing, consult, other. |
| `name`      | `string`         | Required, verbatim.                                                           |
| `detail`    | `string?`        | Sig, indication or detail under the name.                                     |
| `priority`  | `OrderPriority?` | routine (default), urgent, stat.                                              |
| `status`    | `OrderStatus?`   | active, pending (default), held, completed, cancelled.                        |
| `orderedBy` | `string?`        |                                                                               |
| `orderedAt` | `DateInput?`     | "Ordered 12 Dec 2026, 08:30".                                                 |
| `dueAt`     | `DateInput?`     | "Due 12 Dec 2026, 10:00".                                                     |
| `note`      | `string?`        |                                                                               |

`groupOrders(orders, 'kind' | 'status')` → `{ key, orders }[]`, STAT → urgent → routine inside
a group, stable.
