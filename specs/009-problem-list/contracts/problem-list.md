# Contract: `@medkit/problem-list`

Installed as `components/problem-list.tsx`. Named exports:

```ts
export function ProblemList(props: ProblemListProps): JSX.Element
export function ProblemItem(props: ProblemItemProps): JSX.Element
export const problemListVariants: ReturnType<typeof cva> // variant: default | plain | striped; dense
export type ProblemListVariant = 'default' | 'plain' | 'striped'
export type ProblemListStatus = 'known' | 'none' | 'unknown'
export function formatProblemOnset(problem: Problem): string | null // "12 Apr 2026" | "childhood" | null
export function problemCode(problem: Problem): string | null // "ICD-10 E11.9"
export type ProblemListProps = Omit<ComponentProps<'div'>, 'title' | 'onSelect'> & {
  problems: Problem[]
  status?: ProblemListStatus
  groupBy?: 'status' | 'none' // default 'status'
  variant?: ProblemListVariant
  dense?: boolean
  max?: number
  onSelect?: (problem: Problem) => void
  title?: ReactNode // default "Problems"
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number // default 3
  recordedAt?: DateInput // for status="none"
  recordedBy?: string
  now?: DateInput
}
export type ProblemItemProps = Omit<ComponentProps<'li'>, 'onSelect'> & {
  problem: Problem
  dense?: boolean
  striped?: boolean
  onSelect?: (problem: Problem) => void
}
```

Root element contract:

- `<div role="region" aria-labelledby=<title id> data-slot="problem-list"
data-variant=<variant> data-dense=<true|absent> data-status=<known|none|unknown>
aria-busy=<true|absent>>`
- One `<section data-slot="problem-group" data-status>` per non-empty status group in
  `problemStatusOrder`, with an `<h4>` ("Active" + count) and `<ul aria-labelledby=<status
word id>>`; `groupBy="none"` gives one `ul` labelled by the title.
- Rows `<li data-slot="problem-item" data-status data-severity>`; with `onSelect` the row body
  is a `<button type="button">` whose name is the row text.
- `status="none"`: a paragraph "No active problems" (+ "Recorded <date> by <name>").
  `status="unknown"`: a paragraph "Problems not assessed". Loading: skeleton rows, no problem
  text.

`medkit-utils` additions: `Problem`, `ProblemStatus`, `ProblemSeverity`, `problemStatusLabel`,
`problemStatusOrder`, `problemSeverityLabel`, `problemOnsetDate`, `sortProblems`.

Registry entry: `registry:component`, `registryDependencies: ["badge", "button", "card",
"skeleton", "@medkit/medkit-utils", "@medkit/medkit-theme"]`, `dependencies:
["class-variance-authority"]`, `categories: ["clinical"]`.
