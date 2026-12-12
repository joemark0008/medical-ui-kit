# Research: Encounter Timeline

## Day grouping in the display zone

- **Decision**: `groupEncountersByDay` keys and labels days with `Intl.DateTimeFormat` in the
  given `timeZone` (the viewer's zone when none is given): the key with the `en-CA` locale
  (YYYY-MM-DD, the same trick `appointment-card` uses to test "same day"), the label with the
  `en-GB` short form ("12 Dec 2026"). `formatDate` is not used because it is fixed to UTC.
- **Rationale**: the time of day is shown in the display zone, so the day heading must be too,
  or an event at 23:30 would sit under the wrong date.
- **Alternatives**: UTC days (rejected: wrong near midnight for any non-UTC viewer); a
  `formatDate` zone parameter (rejected: `formatDate` is for calendar dates such as a date of
  birth, which must not shift with the zone).

## Direction inside a day

- **Decision**: events inside a day follow `order` like the days: `desc` reads latest first all
  the way down, `asc` oldest first.
- **Rationale**: one direction for the whole list; a reader scanning down always moves the same
  way in time. The order is one stable sort by instant, then bucketing, so the helper is
  simple.
- **Alternatives**: days descending, events ascending within a day (rejected: the eye has to
  reverse direction at every heading).

## Malformed timestamps

- **Decision**: an `at` that is not a date lands in a trailing group with `day: 'unknown'` and
  the label "Date unknown"; the row shows the raw value in place of the time with no `time`
  element.
- **Rationale**: one bad record must not blank the history (`appointment-card` shows a raw
  start the same way). A last group keeps the known days clean and still surfaces the event.
- **Alternatives**: throwing (rejected: blanks the chart); dropping the event (rejected:
  hides a record).

## Status and flag

- **Decision**: `status` is optional and shown only when given; tones: `planned` and
  `completed` neutral, `in-progress` the normal tone (as `appointment-card`), `cancelled`
  muted with the row text muted and no line-through. `flagged` renders a "Needs attention"
  badge in the abnormal tone with a `CircleAlert` icon; the item never sets it.
- **Rationale**: history events are mostly past, so a default status word would be noise on
  every row. The abnormal tone (not critical) is the tone for "look at this"; the badge carries
  words, so it reads without colour. Constitution IV forbids inferring the flag from the title
  or kind.
- **Alternatives**: a default `completed` status (rejected: noise); a `severity` enum
  (rejected: not in the roadmap; the consumer's flag is enough).

## Dense content

- **Decision**: dense rows read time, kind icon with an `sr-only` word, title, and at the end
  the "Needs attention" badge and the status word when set; summary, location, clinician and
  tags are dropped.
- **Rationale**: the brief's "time, icon, title" is the core; the flag and status are safety
  cues the consumer set and must not disappear with density.

## Cap and filter

- **Decision**: `filter` applies before grouping and capping; `filter: []` shows nothing with
  "No encounters match the filter"; `max` counts events across days in display order and the
  control reads "Show N more" / "Show less".
- **Rationale**: the consumer owns the filter UI, so the item only needs the kind words and
  icons exported and a simple `filter` prop; capping events (not days) is what the roadmap
  asks and what `problem-list` does with rows.
- **Alternatives**: an internal filter bar (rejected: the consumer's screen decides where the
  filter lives); capping days (rejected: a busy day would hide everything else).

## Sticky day headings

- **Decision**: day headings are `sticky top-0` on the card surface (`bg-card`; `plain`
  switches the card to `overflow-visible` so the heading sticks within the page). In the
  framed look they stick when the consumer gives the card a height and `overflow-y-auto`.
- **Rationale**: "sticky-looking" without script; the shadcn `Card` sets `overflow-hidden`, so
  the framed card is its own sticky context.

## Markers and rule

- **Decision**: the rule is a `before:` pseudo-element on the events `ol`; each marker is an
  `aria-hidden` span holding the kind icon; the kind word is real text in the row.
- **Rationale**: pseudo-elements and hidden spans are decorative and out of the accessibility
  tree; the word stays.
