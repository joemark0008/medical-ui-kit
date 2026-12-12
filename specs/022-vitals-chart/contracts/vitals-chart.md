# Contract: `@medkit/vitals-chart`

```ts
export function VitalsChart(props: VitalsChartProps): JSX.Element
export const vitalsChartVariants // variant: default | plain | outline; dense
export type VitalsChartVariant
export const vitalStatusColor
export interface VitalPoint { at: DateInput; value: number; status?: VitalStatus }
export function assessPoints(points, range?): AssessedPoint[]
export function valueDomain(points, range?): [number, number]
export function describePoint(point, unit, fractionDigits?): string
export type VitalsChartProps = Omit<ComponentProps<'figure'>, 'title'> & {
  kind: VitalKind | string; points: VitalPoint[]; label?: string; unit?: string
  range?: VitalRange; fractionDigits?: number; timeZone?: string
  title?: ReactNode; actions?: ReactNode; showTable?: boolean; loading?: boolean
  variant?: VitalsChartVariant; dense?: boolean
}
```

Root `figure[aria-labelledby][aria-describedby][data-slot=vitals-chart][data-variant][data-dense][data-status]`;
plot `div[role=img][aria-label=caption]`; points `circle[data-slot=vitals-point][data-status]`;
`figcaption.sr-only`; `table` captioned "<label> readings" (wrapper `.sr-only` unless
`showTable`). Registry: `dependencies: ["class-variance-authority", "recharts"]`,
`registryDependencies: ["chart", "skeleton", "table", "@medkit/vitals-card",
"@medkit/medkit-utils", "@medkit/medkit-theme"]`, `categories: ["clinical"]`.
