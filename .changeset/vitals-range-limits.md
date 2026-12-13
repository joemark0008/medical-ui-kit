---
'@joemark0008/medkit': minor
---

vitals-card, vitals-card-list: the reference-range bar now prints the normal limits under the green band (e.g. 60 and 100), so it reads like a small ruler, and blood pressure's two bars are labelled Sys and Dia (new `BloodPressureBars` export, `showLimits` prop on `RangeBar`). The tile no longer repeats the range as "Ref 60–100" text, and the bar's accessible name now says "normal range" instead of "reference".
