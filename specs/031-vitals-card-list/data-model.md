# Data model: vitals-card-list

No new entities. Consumes, unchanged, from `vitals-card`:

- `VitalReading` — kind, value (`number | {systolic, diastolic}`), label?, unit?, takenAt?, range?,
  status?, previous?, history?
- `VitalDefinition` / `definitions` overrides — label, unit, range | systolic+diastolic, fractionDigits
- `VitalAssessment` — status (`normal|abnormal|critical|unknown`) + flag (`low|high|none`), from `assessReading`
