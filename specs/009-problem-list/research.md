# Research: Problem List

## Onset as a date or free text

- **Decision**: `onset?: DateInput | string`. A `Date`, or a string starting with
  `YYYY-MM-DD`, is a dated onset (formatted with `formatDate`, sorted newest first); any other
  string is free text, shown verbatim after "Onset" and sorted after the dated entries.
- **Rationale**: problem lists routinely hold "childhood", "2015", "early 2020s"; formatting a
  bare year through `Date` would print "1 Jan 2015", a day nobody recorded. One regex keeps the
  rule explainable in a sentence and the consumer can pre-normalise if they want years sorted.
- **Alternatives**: separate `onsetDate` and `onsetText` fields (rejected: two optional fields
  for one fact, and every consumer would have to pick); parsing partial dates (rejected:
  guesses a day).

## Status order and the "current" summary

- **Decision**: `problemStatusOrder = ['active', 'chronic', 'inactive', 'resolved']`; the
  header counts active and chronic ("3 active · 2 chronic"); with none current, "N resolved,
  none active" (or "N inactive, none active").
- **Rationale**: the roadmap says "active first"; chronic conditions are current problems a
  reader needs before history, and inactive sits between because it may recur.
- **Alternatives**: `chronic` as a flag on active (rejected: the roadmap lists four statuses
  and a chronic problem can itself be resolved by a different record, which a flag cannot say).

## Severity tone

- **Decision**: `severe` → the word "Severe" as an outline `Badge` in the abnormal tone;
  `mild`/`moderate` muted words; no critical tone.
- **Rationale**: problem severity is a descriptor of a condition, not an alarm like a
  life-threatening allergy or a high-alert drug, so the abnormal tone is enough and keeps
  critical reserved for things that need action now.

## Dense without the card

- **Decision**: `dense` is a cva key that strips the frame (`bg-transparent ring-0 shadow-none
rounded-none py-0`) and tightens spacing, while the structure (region, header, groups) stays.
- **Rationale**: the item description asks for "one line per entry without the card";
  `allergy-list` swaps the root element for that, but a cva key keeps one tree, one set of
  tests and `data-variant` on the same root (constitution: density is a boolean, structure is
  constant). `striped` applies on the rows so it survives dense.
- **Alternatives**: a second root element when dense (rejected: two trees to test).

## Codes

- **Decision**: `code?: { system: string; value: string }`, rendered "<system> <value>" in
  muted monospace, with `title` set to the same text.
- **Rationale**: ICD-10, SNOMED CT and local codes all fit; the item never interprets them
  (constitution IV).
