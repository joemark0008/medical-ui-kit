# Research: vitals-card-list

- **Decision**: depend on `@medkit/vitals-card` for types and helpers.
  **Rationale**: one assessment for both designs (SC-002); precedent in `vitals-chart`, `vitals-entry`.
  **Alternatives**: copy helpers (drift risk), move to `medkit-utils` (breaking refactor).
- **Decision**: row = CSS grid with a container query; wide: `label | value | status | bar | change+spark | time`;
  narrow (< 24rem): two lines — label/status on top, value + change, bar full width, time.
  **Rationale**: FR-008 without JS.
- **Decision**: looks `default` (Card with ruled rows) and `flush` (no card border/shadow/background, for embedding).
  **Rationale**: the narrow-panel use case usually already has a container.
- **Decision**: dense hides the sparkline and shrinks value text; content otherwise identical.
- **Decision**: status cue = word + left-edge inset bar in the status tone + soft surface for critical (as tile card).
