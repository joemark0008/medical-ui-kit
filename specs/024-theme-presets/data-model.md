# Data model

## ThemePreset (from registry.json)

| Field         | Type                                    | Notes                                           |
| ------------- | --------------------------------------- | ----------------------------------------------- |
| `name`        | `'teal' \| 'navy' \| 'warm' \| 'slate'` | item name minus `theme-`; `teal` is the default |
| `title`       | `string`                                | registry title                                  |
| `description` | `string`                                | purpose, one sentence                           |
| `light`       | `Record<BaseToken, string>`             | all 35 base tokens, hex                         |
| `dark`        | `Record<BaseToken, string>`             | same keys as `light`                            |

Invariants (tests): keys of `light` = keys of `dark` = the base tokens of `tokens.css`; no key
starts with `medkit-`; `teal` values equal `tokens.css`; contrast and hue rules per plan.

## PresetChoice

| Field    | Type                  | Notes                                                                  |
| -------- | --------------------- | ---------------------------------------------------------------------- |
| `preset` | `ThemePreset['name']` | stored in `localStorage['medkit-preset']`; missing or unknown → `teal` |

`teal` applies no `data-preset`; any other value sets `data-preset="<name>"`.
