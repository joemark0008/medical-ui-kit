# Contract: `lab-result-table-cards`

## Registry

- `name`: `lab-result-table-cards`, `type`: `registry:component`, `categories`: `["clinical"]`
- `dependencies`: `class-variance-authority`
- `registryDependencies`: `badge`, `skeleton`, `@medkit/medkit-utils`, `@medkit/medkit-theme`
- `files`: `registry/medkit/lab-result-table-cards/lab-result-table-cards.tsx`
- Installed import: `import { LabResultTableCards } from '@/components/lab-result-table-cards'`

## DOM

```text
div[data-slot=lab-result-table-cards][data-variant][data-dense?][aria-busy?]   (groupBy=panel)
  section[data-slot=lab-panel][aria-labelledby=h3]  (per panel)
    h3  "<panel> · Collected <time> · <specimen> · <lab>"   (facts only when present)
    ul[aria-label="<label>: <panel>"]
      li[data-slot=lab-result-card][data-flag][data-status][data-state=selected?][aria-current?][aria-describedby?]
        header row: button|span (test) · span.font-mono (code) · Badge (status, not final)
        value line: span (value) span (unit, numeric) span[data-slot=lab-delta] ("Change" sr + delta)
        flag line: span[data-slot=lab-flag] (TriangleAlert aria-hidden when critical) word (+ sr "Critical result" id)
        div[data-slot=lab-range-bar][aria-hidden] > band + marker         (not dense, numeric, both bounds)
        p[data-slot=lab-range] (range text)                                 (when any range text)
        p[data-slot=lab-note]                                               (not dense)
        div.relative.z-10 (renderActions)
ul[data-slot=lab-result-table-cards]...[aria-label="<label>"]               (groupBy=none; cards directly)
```

Loading: `loadingCards` placeholder `li`s in one `ul`. Empty: one `li` with `emptyMessage`.

## Words

- Flag: `labFlagLabel` (Normal, Low, High, Critical low, Critical high, Abnormal).
- Status badge: `labResultStatusLabel` for preliminary, corrected, cancelled.
- Hidden: "Change " before the delta; "Critical result" on critical cards.
- Headings: `<panel name>` or `ungroupedPanelCardsLabel` ("Other results"), then facts joined
  with " · ": `Collected <formatDateTime(..., 'en-GB', timeZone)>`, specimen, lab.

## Tones (always with a word)

| State     | Classes                                                                                                                                 |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| normal    | flag `text-muted-foreground`; marker `bg-medkit-normal`                                                                                 |
| abnormal  | flag `text-medkit-abnormal font-semibold`; marker `bg-medkit-abnormal`                                                                  |
| critical  | flag `text-medkit-critical font-semibold` + icon; card `border-medkit-critical/40 bg-medkit-critical-soft`; marker `bg-medkit-critical` |
| no flag   | marker `bg-muted-foreground`                                                                                                            |
| cancelled | card `text-muted-foreground`, no flag                                                                                                   |
