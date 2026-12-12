# Data model: Lab Result Table (cards design)

No new shared types. The item renders the existing `LabResult` and `LabPanel` from
`medkit-utils` unchanged (see `specs/010-lab-result-table/data-model.md`).

## LabResultTableCardsProps

| Prop            | Type                                                | Default         | Notes                                                       |
| --------------- | --------------------------------------------------- | --------------- | ----------------------------------------------------------- |
| `results`       | `LabResult[]`                                       | required        | Input order kept inside each panel.                         |
| `groupBy`       | `'panel' \| 'none'`                                 | `'panel'`       | Sections per panel via `groupLabResults`, or one grid.      |
| `variant`       | `'default' \| 'plain'`                              | `'default'`     | `labResultTableCardsVariants`; surfaces/rules/spacing only. |
| `dense`         | `boolean`                                           | `false`         | Smaller cards; value + flag on one line; no bar, no note.   |
| `selectedId`    | `string`                                            | —               | Card marked `aria-current`.                                 |
| `onSelect`      | `(result: LabResult) => void`                       | —               | Name becomes a button covering the card.                    |
| `renderActions` | `(result: LabResult) => ReactNode`                  | —               | Foot of the card; clicks never select.                      |
| `label`         | `string`                                            | `'Lab results'` | Accessible name of each list (": <panel>" appended).        |
| `loading`       | `boolean`                                           | `false`         | Placeholder cards, `aria-busy`.                             |
| `loadingCards`  | `number`                                            | `6`             |                                                             |
| `emptyMessage`  | `ReactNode`                                         | `'No results'`  |                                                             |
| `timeZone`      | `string`                                            | viewer's        | For the heading's collected time.                           |
| `className`     | `string`                                            | —               | Merged on the root.                                         |
| `...props`      | `ComponentProps<'div'>` minus `onSelect`, `results` | —               | Forwarded to the root.                                      |

## Derived values per card

| Value       | Source                                                                                                    |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| `status`    | `result.status ?? 'final'`                                                                                |
| `cancelled` | `status === 'cancelled'`                                                                                  |
| `flag`      | `cancelled ? undefined : result.flag`                                                                     |
| `tone`      | `flag ? labFlagStatus[flag] : undefined`                                                                  |
| `critical`  | `tone === 'critical'`                                                                                     |
| `numeric`   | `typeof result.value === 'number'`                                                                        |
| `delta`     | `formatLabDelta(result.value, result.previous)`                                                           |
| `rangeText` | `formatLabRange(result.range)`                                                                            |
| `bar`       | `rangeBarGeometry(result.value, result.range)` → `{ bandStart, bandEnd, position }` in percent, or `null` |

## rangeBarGeometry(value, range)

- `null` unless `value` is a number and `range.low`, `range.high` are numbers with `low < high`.
- `pad = (high - low) / 2`; `min = low - pad`; `max = high + pad`; `span = max - min`.
- `bandStart = (low - min) / span * 100` (= 25), `bandEnd = (high - min) / span * 100` (= 75).
- `position = clamp((value - min) / span * 100, 0, 100)`.

## Exported names

`LabResultTableCards`, `LabResultTableCardsProps`, `labResultTableCardsVariants`,
`LabResultTableCardsVariant`, `ungroupedPanelCardsLabel`, `rangeBarGeometry`.
