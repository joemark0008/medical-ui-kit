---
'@joemark0008/medkit': minor
---

prescription-form-sig: sig-builder design of the prescription form. The same props, PrescriptionValues, validation and onSubmit as prescription-form, with the directions written as one sentence of inline blanks ("Take [1] [tablet] [by mouth] [twice daily] for [7] days, dispense [14], refills [0]") and read back live in plain language through the new `prescriptionPlainSig` and editable `prescriptionRoutePhrase`. Default/outline/plain looks and dense. prescription-form now also exports `PrescriptionFormDraft`, `initialPrescriptionFormDraft`, `prescriptionFormFieldOrder`, `prescriptionFormDuration` and `prescriptionFormRecord`.
