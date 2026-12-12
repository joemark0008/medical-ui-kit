# Contract: `@medkit/clinical-note`

```ts
export function ClinicalNote(props: ClinicalNoteProps): JSX.Element
export function NoteSectionBlock(props: NoteSectionBlockProps): JSX.Element
export const clinicalNoteVariants // variant: default | plain | outline; dense
export type ClinicalNoteVariant
export const noteStatusTone
export function noteParagraphs(body: string): string[]
export type ClinicalNoteProps = Omit<ComponentProps<'article'>, 'title'> & {
  note: ClinicalNoteRecord; timeZone?: string; collapsible?: boolean; defaultCollapsed?: boolean
  actions?: ReactNode; loading?: boolean; variant?: ClinicalNoteVariant; dense?: boolean
}
```

Root `article[aria-labelledby][data-slot=clinical-note][data-variant][data-dense][data-status][data-collapsed]`;
sections `section[data-slot=note-section][aria-labelledby] > h4 + p*`; collapse control
`button[aria-expanded][aria-controls]` named "Show note" / "Show less". Registry:
`registryDependencies: ["badge", "button", "skeleton", "@medkit/medkit-utils",
"@medkit/medkit-theme"]`, `categories: ["clinical"]`.
