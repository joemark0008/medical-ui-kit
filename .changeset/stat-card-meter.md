---
'@joemark0008/medkit': minor
---

stat-card: new look. The tone is a dot and a word instead of a badge, the change is a chip with its period, the figure is larger, and a meter shows the value against a capacity (`max`, "24 of 28 beds") or a `target` (a labelled tick, "Target 30 min"); tiles that need attention get a top rule in the tone colour instead of a left one. `Stat` gains optional `max` and `target`, and `statMeter()` in medkit-utils. New exports `StatMeter`, `StatDelta` and `StatToneWord`. The tile no longer depends on `badge`.
