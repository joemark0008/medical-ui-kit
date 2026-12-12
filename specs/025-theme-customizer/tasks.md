# Tasks: Theme customizer

- [x] T001 `apps/www/src/lib/color.ts` + `color.test.ts` (hex/hsl, luminance, contrast, mix, shade, tint, isHex)
- [x] T002 `apps/www/src/lib/customizer.ts` + `customizer.test.ts` (data-model.md `Design.*`; derive, codec, css, preview style; no `medkit-*` keys; all base tokens present)
- [x] T003 [US2] `apps/www/src/lib/theme.ts` + tests: `CUSTOM_STORAGE_KEY`, `readCustom`, `setCustom`, `custom` preset, injected style; `index.html` inline script injects stored css; `use-theme-preference.ts` exposes `custom`, `setCustom`
- [x] T004 [US2] `apps/www/src/components/theme-toggle.tsx` + test: Custom entry (only when a custom design is stored), choosing another entry clears it
- [x] T005 [US1] `apps/www/src/components/customizer-preview.tsx`: PatientBanner, VitalsCard, PatientTable, Buttons, Badges under inline overrides, local dark class
- [x] T006 [US1][US3] `apps/www/src/routes/docs/customizer.tsx` + `-customizer.test.tsx`: search-param state, controls, contrast lines, snippet, Apply/Reset
- [x] T007 [US1] Links: `components-sidebar.tsx` (+ test), `theming.tsx` Presets section
- [x] T008 Gates, live check per quickstart.md, README line, commit and push to `staging`
