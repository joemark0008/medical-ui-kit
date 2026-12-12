# Contract: `@medkit/triage-badge`

Installed as `components/triage-badge.tsx`. Named exports:

```ts
export function TriageBadge(props: TriageBadgeProps): JSX.Element
export const triageBadgeVariants: ReturnType<typeof cva> // variant: default | solid | outline; status; dense
export type TriageBadgeVariant = 'default' | 'solid' | 'outline'
export interface TriageScale {
  name?: string
  labels?: Partial<Record<TriageLevel, string>>
}
export const defaultTriageScaleName = 'ESI'
export type TriageBadgeProps = Omit<ComponentProps<'span'>, 'children'> & {
  level: TriageLevel // required
  scale?: TriageScale
  showLabel?: boolean // default true
  variant?: TriageBadgeVariant // default 'default'
  dense?: boolean
}
```

Root element contract:

- `<span data-slot="triage-badge" data-variant=<variant> data-dense=<true|absent>
data-level=<1-5> data-status=<critical|abnormal|normal> title="<Scale> level <N>, <Word>">`
- Text content "Triage level <N>, <Word>": "Triage level " and ", " are `sr-only`; the number
  is always visible; the word is visible, or `sr-only` when `showLabel` is false.
- Static: no `role`, no `tabIndex`, no handlers of its own.

`medkit-utils` additions: `TriageLevel`, `TriageStatus`, `triageLevels`, `triageLevelLabel`,
`triageLevelStatus`.

Registry entry: `registry:component`, `registryDependencies: ["badge", "@medkit/medkit-utils",
"@medkit/medkit-theme"]`, `dependencies: ["class-variance-authority"]`, `categories:
["workflow"]`.
