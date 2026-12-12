# Contract: `@medkit/care-team-card`

```ts
export function CareTeamCard(props: CareTeamCardProps): JSX.Element
export function CareTeamMemberItem(props: CareTeamMemberItemProps): JSX.Element
export const careTeamCardVariants // variant: default | plain | outline; dense
export type CareTeamCardVariant
export function summarizeCareTeamLine(members: CareTeamMember[]): string
export type CareTeamCardProps = Omit<ComponentProps<'div'>, 'title' | 'onSelect'> & {
  members: CareTeamMember[]; sort?: 'primary' | 'none'; max?: number
  onSelect?: (member: CareTeamMember) => void
  title?: ReactNode; actions?: ReactNode; loading?: boolean; loadingRows?: number
  variant?: CareTeamCardVariant; dense?: boolean
}
```

Root `div[role=region][aria-labelledby][data-slot=care-team-card][data-variant][data-dense]`;
`ul[aria-labelledby=title] > li[data-slot=care-team-member][data-primary]`; links named
"Phone <value>" / "Email <value>". Registry: `registryDependencies: ["avatar", "badge",
"button", "card", "skeleton", "@medkit/medkit-utils", "@medkit/medkit-theme"]`, `categories:
["workflow"]`.
