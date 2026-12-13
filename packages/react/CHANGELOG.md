# @joemark0008/medkit

## 0.7.0

### Minor Changes

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - account-setup-form-split: split design of the invitation (account setup) page. The AccountSetupForm itself, with the same props, fields, states and values, beside the full-height brand panel of login-form-split (name, tagline, optional decorative image, free content and a bottom line); the panel sits at the start or the end and hides on small screens, where the brand name moves above the form; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - allergy-list-table: table design of the allergy list for reconciliation screens. The same AllergyEntry[] in columns (Allergen with the note, Type, Reaction, Severity in words, Recorded/onset, Status as the verification word), sorted like the list (highest severity first, refuted last and struck through), life-threatening rows tinted; Type and Recorded fold under the allergen on narrow containers; selectable rows, an actions column, explicit "No known allergies" / "Allergy status not assessed" states, default/plain/striped looks, dense and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - appointment-card-row: row design of the appointment card for dense worklists. The same Appointment record as one ticket-like row: a bold time column (start, end, duration) and the patient, type, modality, location, provider and reason on one line that wraps on narrow containers, the status word and actions at the end; clickable, default/plain/outline looks, dense and loading. appointment-card now exports `appointmentModalityIcon` and `appointmentStatusToneClass` so both designs share one vocabulary.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - appointment-request-steps: mobile-first step-by-step design of the appointment request. Who, when and why steps then a review with the consent, under a bar indicator (current step marked with aria-current, states in words); Back and Next full width on a phone, each step validated before moving on with focus on the first problem; Edit per step on the review. Same AppointmentRequest, validateAppointmentRequest rules and onSubmit as AppointmentRequestForm, which now also exports appointmentRequestRecord, initialAppointmentRequestDraft, appointmentRequestFieldOrder, appointmentRequestDay and AppointmentRequestChoiceField; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - audit-log-table-timeline: timeline design of the audit log. The same AuditEvent records and props as audit-log-table, grouped by day in the given time zone as a vertical timeline: time, the action in words with its icon on the rule, the subject, who with role, the detail and the source, with access denied spelled out and marked. The base's toolbar and filter logic (action filter of the actions present, search over subject and person, live count) plus newest/oldest first; entries become buttons with onSelect. Exports groupAuditEventsByDay and formatAuditDay; default/muted/plain looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - bed-board-table: table design of the bed board for nurse stations on desktop. The same Bed records as one row per bed under bay row headers with their own counts: bed, status as icon and word, patient with sex, age and MRN, triage, length of stay, flags and note; selectable bed labels, default, plain and striped looks, dense and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - care-team-card-list: list design of the care team card for side panels. The same CareTeamMember records as a compact avatar list: name, role and service, "Primary" and "On call" in words, and an inline call link per member plus a page button (`onPage`) or the pager number; a cap behind "Show N more", selectable names, default/plain/muted looks, dense, empty and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - clinic-hero-centered: centred, full-bleed design of the clinic hero. Eyebrow, headline, copy, calls to action, facts as a framed description list and the trust line sit in one centred column; an image becomes the backdrop of the whole section behind a scrim in the surface colour, other media sits full width under the copy; align start or centre. Same props as clinic-hero; default/muted/plain looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - clinical-note-compact: compact design of the clinical note for note lists and side panels. The same `ClinicalNoteRecord` and props as `clinical-note`: one header line (title or kind, author and role, time, the status in words), the sections as a summary with each heading and its first line that "Show full note" expands in place, and the signing and cosigning lines and tags at the end; default, plain and muted looks and dense. `clinical-note` now also exports `noteStatusToneClass`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - consent-form-document: document design of the consent form. The same props, ConsentFormValues, validation and onSubmit as consent-form, laid out like a printed consent: a centred title block with the procedure and clinician, the description as body text, each statement as a numbered paragraph with its own acknowledgement box, the consent-or-decline choice and a signature block with the typed name and date on lines at the end. Optional Print button, buttons hidden on paper; paper/outline/plain looks and dense. consent-form now also exports `ConsentFormDraft` and `initialConsentFormDraft`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - discharge-summary-patient: patient-facing design of the discharge summary. The same DischargeSummaryRecord as large plain-language cards for the patient and family: "Come back or get help if" first in words and icon, then what happened, your medicines grouped as start, change, keep and stop taking, follow-up appointments, things to do at home, results still to come and who looked after you with a contact slot. Only the record's own words under friendly headings; a draft says so in words. Print button, default/soft/plain looks, dense and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - doctor-card-row: row design of the doctor card for directories and search results. The same Practitioner record and props as one horizontal row: photo on the left, name with credentials, title and availability in words, specialties, languages and sites as labelled lines, and the booking and profile links at the end; wraps under the name on narrow containers; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - doctor-directory-sidebar: sidebar design of the doctor directory. The same Practitioner records, props and filtering as a results page: the search box and filters stacked in a left column (above on narrow containers), a live count and the matching doctors as doctor-card-row rows with Clear filters and "Show more" paging; default, muted and plain looks and dense. doctor-directory now exports its search, filter and paging state as `useDoctorDirectory`, with no change in behaviour.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - emergency-contact-card-list: list design of the emergency contact card. The same EmergencyContact records as one ruled row per contact: name and relationship, the call link prominent with the number in full (filled for the primary), "Call first" in words on the primary, alternate phone and language under the name; selectable names, default/plain/muted looks, dense, empty and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - encounter-timeline-table: table design of the encounter timeline. The same Encounter record as a compact ruled table for audit-heavy review: one row per event (time, kind with icon and word, title, clinician and location, status in words, "Needs attention" flag) under a row header per day, newest or oldest first, with kind filter, "Show N more" cap and selectable titles; default, plain and striped looks, dense, loading and empty states. encounter-timeline now exports `encounterTime`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - faq-list-tabs: tabs design of the FAQ list. The same FaqEntry records with the topics as shadcn tabs (or a side list on wide containers) carrying a count each and the chosen topic's questions as an accordion; a #id in the address, defaultOpenId or openId selects the topic and opens the entry; the search covers every topic; default, plain and card looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - fluid-balance-chart: chart design of the fluid balance on the shadcn chart primitive. The same FluidEntry records and props, with intake per hour or per shift as bars above zero, output below and a running-balance line; the intake and output totals and the balance as a signed number and a word above, totals by kind, the shared add form and an sr-only table of every bucket; default, plain and striped looks and dense. `fluid-balance` now also exports `FluidEntryForm` and `periodText`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - forgot-password-form-split: split design of the forgot-password page. The ForgotPasswordForm itself, with the same props, fields, states and values, beside the full-height brand panel of login-form-split (name, tagline, optional decorative image, free content and a bottom line); the panel sits at the start or the end and hides on small screens, where the brand name moves above the form; default, plain and outline looks and dense. login-form-split now also exports LoginFormSplitPanel, LoginFormSplitMain and loginFormSplitLooks so every split page shares one brand panel.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - growth-chart-compact: summary design of the growth chart. The same props and reference data as growth-chart as one tile per measure the references cover (weight, length/height, head circumference, BMI): the latest value and age, the percentile in words ("55th percentile", "Below 3rd percentile"), the change since the previous visit with the earlier percentile, and a small sparkline of the percentile over time named in words; every reading in a table for screen readers (shown on request); empty and loading states, an optional View button per tile; default/plain/outline looks and dense. growth-chart now also exports `measurementsFor` and `AssessedMeasurement`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - health-article-card-featured: featured design of the health article card. The same HealthArticle as a large image with the topic, the title link covering the card, the summary and the "medically reviewed by" meta on a scrim of the card's own surface token, so text contrast holds over any photo; a solid surface without an image; default, inverse and plain looks, dense and loading; plus HealthArticleListFeatured with a wide lead above a grid. health-article-card now also exports `healthArticleMetaLines`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - immunization-list-grid: grid design of the immunization list. The same Immunization record laid out like a printed vaccination card: one row per vaccine, one column per dose plus Booster, each cell holding the date given or the record's own word (Due, Overdue, Refused, ...) with its date, selectable doses; default, plain and ledger looks, dense, loading and the list's empty states.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - insurance-card-member: member-card design of the insurance card. The same `InsuranceCoverage` records and props as `insurance-card`, each plan drawn like the physical card: payer and plan on a header band in theme colours with the priority word, the member's name (optional `memberName`, else a "Self" policy holder), member and group numbers in mono, policy holder and relationship, the effective period, copay, the payer phone as a call link and the status in words; primary first, two per row on wide containers, `InsuranceMemberCard` for one plan; default, muted and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - insurance-list-grid: grid design of the insurance list for clinic websites. The same Insurer[] and props as tiles grouped by scheme: the logo (optional `logos` keyed by insurer id) or the insurer's initials, the name or its link, the scheme and a plans summary ("2 plans: Gold, Silver" or "All plans"), the note unless dense; the same live search, results line, payment options and note; up to four tiles a row by container width; default/muted/plain looks and dense; "No insurers listed" when empty.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - intake-form-steps: step-by-step design of the intake form. One section per step under a step indicator (current step marked with aria-current, states in words), Back and Next with each step validated before moving on and focus on the first problem, and a review of every answer with Edit per section before sending. Same IntakeFormValues, validateIntakeForm rules and onSubmit as IntakeForm, which now also exports intakeFormRecord, initialIntakeFormDraft, intakeFormFieldOrder and intakeFormDay; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - invoice-summary-receipt: receipt design of the invoice summary. The same InvoiceRecord as a narrow till receipt that prints at 80 mm: a centred header with an optional clinic slot, the number, dates and payer; each charge as a two-column row with quantity × unit price and code under it; subtotal, covered by payer, patient share, payments and the balance due (or "Nothing owed") in monospaced figures; the status spelled out with its icon at the foot, then the note. Print button and actions hidden on paper; default/outline/plain looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - location-card-compact: compact row design of the location card for lists of many sites. The same Location record and props: the name with "Main location", the address on one line, the open state in words with today's hours, and Call and Directions buttons named for the site, then an actions slot; wraps under the name on narrow containers; the name becomes a button with `onSelect`; LocationListCompact lists every site with the main one first; default/outline/flush looks, dense and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - message-thread-compact: compact, email-style design of the message thread. The same `Message` records and props as `message-thread`, with messages stacked full width instead of bubbles and grouped by day, each with a header line of author, role, time and status in words and the body under it, attachments as links, and the same composer and `onSend` callback; default, plain and muted looks and dense. `message-thread` now also exports its composer as `MessageThreadComposer`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - opening-hours-compact: compact design of the opening hours for sidebars, footers and location pages. The same OpeningHours record and props: today's hours large with the open-now line, the week as a small seven-day strip (day initial and the hours, or "Closed" in words, today marked), and upcoming holiday and special hours, day notes, the emergency line and the note below; side by side from a medium container up; default/outline/muted looks and dense. opening-hours now exports `formatExceptionDate`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - order-list-table: table design of the order list for order review. The same Order[] in columns (Order with detail and note, Kind with its icon, Priority as a word with STAT and Urgent badges, Status as a word with Held flagged, Ordered at/by, Due), grouped by status (default), by kind or not at all with a heading row and count, STAT first in each group; Kind and Ordered fold under the name on narrow containers; selectable rows, an actions column, default/plain/striped looks, dense and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - otp-form-split: split design of the verification-code page. The OtpForm itself, with the same props, fields, states and values, beside the full-height brand panel of login-form-split (name, tagline, optional decorative image, free content and a bottom line); the panel sits at the start or the end and hides on small screens, where the brand name moves above the form; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - patient-banner-bar: bar design of the patient banner. The same Patient record as one slim line for a chart header or sticky top bar (name, sex and age, date of birth, MRN, status, allergies in one labelled chip, actions), wrapping under the name on narrow containers; default, header and muted looks, dense and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - patient-card-wristband: wristband design of the patient card. The same PatientCardPatient as a horizontal ID band (name large, MRN, date of birth with age and sex on one line) with the safety flags as coloured end segments in words; a slot for your own barcode, actions, clickable, default/plain looks and dense. patient-card now exports `patientFlags()`, `PatientCardFlag` and `precautionShortLabel` so both designs share one flag vocabulary.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - patient-registration-form-steps: step-by-step design of the patient registration form. One section per step under a step indicator (current step marked with aria-current, states in words), Back and Next with each step validated before moving on and focus on the first problem, and a review of the record (address as one block) with Edit per section before saving. Same PatientRegistration, validatePatientRegistrationForm rules and onSubmit as PatientRegistrationForm, which now also exports patientRegistrationFormRecord, initialPatientRegistrationFormDraft, patientRegistrationFormFieldOrder and patientRegistrationFormDay; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - prescription-form-sig: sig-builder design of the prescription form. The same props, PrescriptionValues, validation and onSubmit as prescription-form, with the directions written as one sentence of inline blanks ("Take [1] [tablet] [by mouth] [twice daily] for [7] days, dispense [14], refills [0]") and read back live in plain language through the new `prescriptionPlainSig` and editable `prescriptionRoutePhrase`. Default/outline/plain looks and dense. prescription-form now also exports `PrescriptionFormDraft`, `initialPrescriptionFormDraft`, `prescriptionFormFieldOrder`, `prescriptionFormDuration` and `prescriptionFormRecord`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - problem-list-table: table design of the problem list. The same Problem[] in columns (Problem with severity in words, Code with its system verbatim, Status, Onset with "N ago", Recorded / note), one row group per status with a heading row and count in the list's order (newest onset first inside a group); Code and Recorded / note fold under the name on narrow containers; selectable rows, an actions column, explicit "No active problems" / "Problems not assessed" states, default/plain/grid looks, dense and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - questionnaire-stepper: stepper design of the questionnaire. The same Questionnaire record, initial answers, showScore and onSubmit as questionnaire, asked one question at a time: large answer choices, "Question 3 of 9" with a progress bar and the running score, Back and Next (Enter advances, focus moves to each new question), required questions stop Next until answered, and the thank-you screen shows the score out of the maximum and the band in words, scored as the base does. Adds the shadcn `progress` primitive. Default/outline/plain looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - queue-board-list: list design of the queue board for a reception desk monitor. The same QueueTicket records as a compact table of stations (ticket now serving, status and lane in words) in a polite live region, then the waiting tickets in issue order with position and lane, and finished tickets on request; numbers only, default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - referral-form-compact: compact design of the referral form for a side sheet. The same props, ReferralValues, validation and onSubmit as referral-form, with labels left of their inputs on wide containers (above them on narrow ones), the priority as a segmented Routine / Urgent / STAT toggle group and the send button in a footer row. Default (no frame), card and muted looks and dense. referral-form now also exports `ReferralFormDraft`, `initialReferralFormDraft`, `referralFormDay`, `referralFormFieldOrder` and `referralFormRecord`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - reset-password-form-split: split design of the reset-password page. The ResetPasswordForm itself, with the same props, fields, states and values, beside the full-height brand panel of login-form-split (name, tagline, optional decorative image, free content and a bottom line); the panel sits at the start or the end and hides on small screens, where the brand name moves above the form; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - schedule-grid-agenda: agenda design of the schedule grid. The same appointments, resources and props as a list grouped by time slot or by column (`groupBy`), one ruled row per appointment with time range, patient, visit type, column, modality and the status in words; rows as buttons with onSelect, free slots as "Book" buttons with onSlotSelect and a Now marker; rows stack on a phone; default, plain and striped looks and dense. `schedule-grid` now also exports `deriveResources`, `dayLabel` and `timeOf`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - service-grid-list: list design of the service grid. The same Service records and props as a ruled list, one row per service with icon, name, summary, "Featured" in words and a link arrow, grouped under department sub-headings when asked, with the department filter, the "Show all" cap and rows as buttons with onSelect; default, muted and plain looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - session-timeout-dialog-banner: non-modal banner design of the session timeout warning. The same props as session-timeout-dialog as a sticky strip at the top of the page: the title, the time left in words in a polite live region (5-second steps over a minute, every second under), "Stay signed in" and "Sign out"; focus is not moved and the page stays usable; onExpire fires once at zero and the banner says the session has ended. Default/card/plain looks and dense. session-timeout-dialog now also exports the shared `useSessionCountdown` hook and `announced`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - site-footer-compact: compact design of the site footer in two lines. The brand, every link group as one inline "Footer" navigation and the social links; then contact as call and mail links with the emergency line in words and the address inline, the hours (summary, or the weekly hours as runs of equal days), copyright, the "Legal" navigation and the note. Still the contentinfo landmark. Same props as site-footer; default/plain/inverted looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - site-header-centered: centred design of the site header. The brand sits centred on its own row with the phone as a call link on one side and the emergency line in words, an actions slot and the call to action on the other; the main navigation is centred on a second row with the same one-level dropdowns and current-page marking, and below md it collapses into the same "Open menu" drawer. Same props as site-header; sticky; default/muted/plain looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - stat-card: new look. The tone is a dot and a word instead of a badge, the change is a chip with its period, the figure is larger, and a meter shows the value against a capacity (`max`, "24 of 28 beds") or a `target` (a labelled tick, "Target 30 min"); tiles that need attention get a top rule in the tone colour instead of a left one. `Stat` gains optional `max` and `target`, and `statMeter()` in medkit-utils. New exports `StatMeter`, `StatDelta` and `StatToneWord`. The tile no longer depends on `badge`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - stat-card-strip: strip design of the stat card. Several figures in one card divided by hairline rules (one row wide, three or two columns narrow), each cell with the tile's label and tone word, figure, change chip, meter and hint; selectable cells, default/plain looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - task-list-board: board design of the task list. The same Task records, clock and actions as columns side by side (overdue, due now, later, then done and cancelled), each task a small card with priority and due time in words, a done checkbox and a selectable title; columns stack on narrow containers and scroll sideways on wide ones, a per-column cap, default, plain and outline looks, dense and loading.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - testimonial-list-carousel: carousel design of the testimonial list. The same Testimonial records one to three per view (one on narrow containers) on the shadcn carousel, with previous/next buttons, a dot per position, arrow keys and a polite status line; it never auto-advances. Rating in words, default, muted and plain looks and dense. testimonial-list now also exports `TestimonialFigure`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - triage-badge-scale: scale design of the triage badge. The same level and scale props drawn as the whole five-level scale, the current segment filled in its tone with its number, the others muted, the word alongside, and one accessible name ("Triage level 3 of 5, Urgent"); default, soft and outline looks, dense, local scale words and a hidden-label mode for table cells.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - two-factor-setup-wizard: wizard design of the two-step sign-in setup. Only the current step is shown, under "Step 2 of 3" and a labelled progress bar, with Back and Continue (Verify, Done) in a footer; the same steps, QR code and key, code check, recovery codes and callbacks as TwoFactorSetupForm, which now also exports useTwoFactorSetup, twoFactorSetupSteps, twoFactorSetupStepLabel, TwoFactorSetupScan, TwoFactorSetupCodeField, TwoFactorSetupRecovery and TwoFactorSetupFinished; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - vitals-card-list: list design of the vitals card for sidebars and narrow panels. The same `VitalReading[]` and props as `VitalsCard`, one compact row per vital (label and time, value and unit, reference-range bar, signed change, sparkline, status word from the same assessment); rows reflow on narrow containers; default/flush looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - vitals-chart-compact: compact sparkline-tile design of the vitals chart for dashboards. The same readings and props, with the latest value large, its status in words and the change since the reading before, a small trend line on the reference band with flagged readings as dots, min and max over the period, and an sr-only readings table; default, plain and outline looks and dense.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - vitals-entry-compact: compact one-row design of the vitals entry form for a bedside or a flowsheet. The same props, values, definitions, validation and onSubmit as vitals-entry: every vital as a small labelled input in one wrapping row with its unit as a suffix and its usual range on hover (and as the input's description), values outside the usual range flagged inline in words ("High", "Critical low") without blocking, one Save button, the same saving, recorded and failed states. Default/plain/muted looks and dense. vitals-entry now also exports `initialValues`, `parseNumber` and `vitalsEntryBloodPressureKeys`.

- [#13](https://github.com/joemark0008/medical-ui-kit/pull/13) [`a3bc3bb`](https://github.com/joemark0008/medical-ui-kit/commit/a3bc3bb5bf8ce24e56fc9b67ff24204b53c2a029) Thanks [@joemark0008](https://github.com/joemark0008)! - vitals-card, vitals-card-list: the reference-range bar now prints the normal limits under the green band (e.g. 60 and 100), so it reads like a small ruler, and blood pressure's two bars are labelled Sys and Dia (new `BloodPressureBars` export, `showLimits` prop on `RangeBar`). The tile no longer repeats the range as "Ref 60–100" text, and the bar's accessible name now says "normal range" instead of "reference".

## 0.6.0

### Minor Changes

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - account-setup-form: account setup form for an invited person with full name, the invited email read-only, a password and its confirmation against rules listed in words and ticked as they are met, show and hide on both, an optional role choice and the terms with a link; validation that moves focus to the first problem, and the creating, ready (with a sign-in link) and failed states in words; default/plain/outline looks and a dense two-column layout.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - audit-log-table: the access log as a table of AuditEvent records: when, who with role, the action in words with an icon (viewed, created, updated, deleted, printed, exported, signed in, signed out, access denied with a warning cue), subject, detail and source; a toolbar with an action filter and a text search over subject and person with a live count, sorting by time (newest first) and person with aria-sort, selectable rows by click and keyboard, "no events match" state; default/striped/plain looks and a dense setting.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - emergency-contact-card: the patient's emergency contacts on a card, primary first and marked "Call first" in words, with relationship, phone and alternate phone as call links, email, address, language and note; a count in the header, an empty state in words, loading rows, an actions slot and selectable names; default/plain/outline looks and a dense one-line layout.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - forgot-password-form: email field with validation, a busy state, a neutral sent message that does not reveal whether the account exists, a way to use a different address, failure in words and a back-to-sign-in link; default/plain/outline looks and dense spacing.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - insurance-card: the coverage on file on a card, primary then secondary then tertiary, each with payer, plan, member and group numbers, policy holder, priority and status in words with an icon (active, pending verification, inactive, expired), the effective period, copay, payer phone and note; a summary in the header, a self-pay empty state, loading rows, an actions slot and selectable plans; default/plain/outline looks and a dense one-line layout.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - invoice-summary: a bill as a document from an InvoiceRecord: number, status in words with an icon (draft, issued, partially paid, paid, overdue, void), issued and due dates, payer, the charge lines with codes, quantities and amounts in the invoice's currency, and the totals from invoiceTotals (subtotal, payer share, patient share, paid) with the balance due emphasised or "Nothing owed"; note and an actions slot; default/plain/outline looks and a dense setting.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - login-form-split: split design of the sign-in page with a full-height brand panel (name, tagline, optional decorative image, free content and a bottom line) beside the login-form, the panel on either side and hidden on small screens; default/plain/outline looks and dense padding.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - login-form: sign-in form with the product at the top, email or username and password with a show/hide button, an optional keep-me-signed-in checkbox, forgot-password and create-account links, validation that moves focus to the first problem, a busy state, server errors and a failure message that does not reveal whether the account exists, and a slot for single sign-on buttons; default/plain/outline looks and dense spacing.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - message-thread: secure messaging thread grouped by day in time order, the viewer's own messages on the right with their status in words, author name and role, times, preserved line breaks and attachments as links; an optional composer where Enter sends and Shift+Enter breaks a line, busy while sending and a failure in words; empty state and a scrolling height; default/plain/outline looks and a dense setting.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - otp-form: verification code form on the shadcn input-otp primitive with one slot per digit, the masked destination of the code, auto-submit on the last digit or a Verify button, a resend button behind a countdown, and the incomplete, wrong-code, resent and verified states in words; default/plain/outline looks and a dense size.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - patient-registration-form: front-desk form that creates the administrative patient record in sections (identity, contact with the preferred method, address, emergency contact, insurance, care team and language, consents), with an optional record number field, a date of birth that cannot be in the future, validation that moves focus to the first problem, sections that can be left out, and saving, saved and failed states in words; submits a PatientRegistration; default/plain/outline looks and a dense two-column layout.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - prescription-form: prescription form with medication, dose, route chosen from an editable list, frequency, as needed, duration, quantity, refills up to a presentation maximum, generic substitution, instructions and indication, and the directions read back in one line as the form is filled in; no drug data and no interaction checks; validation that moves focus to the first problem and sending, sent and failed states in words; submits PrescriptionValues; default/plain/outline looks and a dense two-column layout.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - questionnaire: QuestionnaireForm renders a scored screening questionnaire the application defines (questions, answer choices, score bands, source): one radio group per question, a running score announced politely, unanswered questions marked on submit with focus to the first, and the score with its band in words once sent; MedKit ships no instrument; default/plain/outline looks and a dense layout with the choices in a row.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - queue-board: waiting-room display with the ticket now being served at each station in large type (status and priority lane in words, announced politely), the waiting numbers in issue order with a count, finished tickets on request and explicit "no ticket is being called" and "nobody is waiting" states; numbers only, never names; default/plain/outline looks and a dense setting.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - referral-form: referral form with the specialty (a list when the application gives one, typed otherwise), a named recipient, priority routine/urgent/stat in words, reason, clinical summary, the question to answer, a see-by date not in the past and the patient-informed confirmation; validation that moves focus to the first problem and sending, sent and failed states in words; submits ReferralValues; default/plain/outline looks and a dense two-column layout.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - reset-password-form: new password and confirmation with show/hide buttons, the password rules listed in words and ticked as they are met (defaultPasswordRules unless given), validation that moves focus to the first problem, a busy state, failure in words and a done state with a sign-in link; default/plain/outline looks and dense spacing.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - session-timeout-dialog: auto-logout warning on the shadcn dialog with the time left in words updated live (5-second steps over a minute, every second under), "Stay signed in" focused by default and "Sign out now", dismissal counted as staying, and onExpire called once when the countdown reaches zero; default/plain/outline looks and a dense size.

- [#10](https://github.com/joemark0008/medical-ui-kit/pull/10) [`27cab44`](https://github.com/joemark0008/medical-ui-kit/commit/27cab441ddaea9735559cc58e5421378b35358ab) Thanks [@joemark0008](https://github.com/joemark0008)! - two-factor-setup: two-step sign-in setup in three ordered steps with the current one marked: add the account to an authenticator app (the QR code the application supplies and the key for manual entry, with copy), verify a code on the shadcn input-otp primitive (incomplete and wrong-code states in words, back), and save the recovery codes, shown once, with copy all and a .txt download, then a done state; default/plain/outline looks and a dense size.

## 0.5.0

### Minor Changes

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - appointment-request: appointment request form for public sites with contact, new or returning, reason, optional service, doctor, location, date and time, consent, validation that moves focus to the first problem, and sent and failed states in words.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - New `ClinicHero`, a Phase 5 website block: the landing section of a clinic site with eyebrow,
  headline (`h1`, or `h2` with `headingLevel`), copy, primary and secondary call-to-action links,
  facts as a description list, an image or any `media`, a trust line of `Accreditation`s and
  `align`. `variant` (`default`, `muted`, `plain`) via `clinicHeroVariants` and `dense`.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - consent-form: consent form with the procedure and clinician, statements to acknowledge, consent or decline, and a typed signature with date, relationship to the patient, optional witness and interpreter and a note; required statements must be acknowledged to consent, declining needs only the signature; validation that moves focus to the first problem and saved and failed states in words.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `DischargeSummary`: a discharge document from a `DischargeSummaryRecord` with admission facts and length of stay, diagnoses, procedures, hospital course, condition at discharge, medications grouped by change (new, changed, continue, stop), follow-up, instructions, pending results, return precautions ("Seek care if ...") and the signature; optional patient facts, collapsible sections, a Print button and an actions slot; default/plain/outline looks, dense and loading.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `doctor-card`: one practitioner for a public site: photo or initials, name and credentials, title, specialties, languages, sites, "Accepting new patients" and telehealth in words, bio, Book and View profile links; vertical or horizontal layout, default/plain/outline looks, dense and loading.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `doctor-directory`: a searchable, filterable list of practitioners on `doctor-card` (search text, specialty, location, language, gender, accepting new patients) with a live count, clear filters and paging; default/muted/plain looks and dense.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `FaqList`: questions and answers on the shadcn accordion, grouped by topic, searchable, deep-linkable by entry id; default/plain/card looks and a dense mode. For clinic websites.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - fluid-balance: intake and output chart with every volume in time order, optional grouping by shift with subtotals, intake, output and balance totals with the sign in words, totals per kind, row selection and an inline add form; default/plain/striped looks, dense.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - growth-chart: a child's measurements plotted over the percentile curves of a reference the application supplies, with a measure switch, every reading in a table with its estimated percentile, the latest reading in words and the source named; default/plain/outline looks, dense. MedKit ships no reference data.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `HealthArticleCard` and `HealthArticleList`: article teasers for health-information pages with topic, linked title, summary, author, the "medically reviewed by" line, updated date and reading time; vertical or horizontal, default/plain/outline looks, dense and loading. For clinic websites.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `InsuranceList`: accepted insurers grouped by scheme with plans, notes and links, a live search, payment options, and default/muted/plain looks with a dense mode. For clinic websites.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - intake-form: new patient intake form with about-you, contact, emergency contact, insurance, visit (reason, allergies or no known allergies, medicines, conditions) and agreements sections; validation that moves focus to the first problem, sections that can be left out, and sent and failed states in words.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - location-card and LocationList: a site's address, directions, phone, today's hours with the open state, access notes, services and an optional map embed; the main location first.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - opening-hours: weekly hours table with today marked, an open-now line with the next change, holiday hours and the emergency line; OpeningHoursStatus for footers and cards.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `ScheduleGrid`: a day schedule on a CSS grid with a time axis and one column per clinician, room or device; appointments as blocks named by patient, type, time range and status word, overlapping blocks split into lanes, free slots bookable as "Book <resource> at <time>", a Now line, cancelled and no-show blocks muted with the word; default/plain/striped looks, dense (15-minute slots) and loading. Pure `layoutBlocks`, `parseClock`, `clockOf` and `slotInstant` helpers are exported.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `service-grid`: services and specialties as cards with icon, summary, Featured word and link, grouped by department, with a department filter and a "Show all" cap; default/muted/plain looks and dense.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - New `SiteFooter`, a Phase 5 website block: the `contentinfo` landmark of a clinic site with
  brand, link groups as named `nav`s, contact facts with call and mail links, an hours summary
  or the weekly `OpeningHours` as compact lines, social links with accessible names, legal
  links, copyright and a note. `variant` (`default`, `plain`, `inverted`) via
  `siteFooterVariants` and `dense`.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - New `SiteHeader`, the first Phase 5 website block: a clinic site's top bar with the brand
  (logo or icon and name), main navigation with one level of dropdown sub-items on shadcn
  `navigation-menu`, the phone as a call link, an emergency line in words, a "Book an
  appointment" call to action, `aria-current` on the current page, `sticky`, an `actions` slot
  and `onNavigate`. Below `md` everything moves into a drawer behind an "Open menu" button.
  `variant` (`default`, `muted`, `plain`) via `siteHeaderVariants` and `dense`.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - `TestimonialList`: patient reviews as quotes with the author, the rating in words, source and date, in a grid or a carousel; default/muted/plain looks and a dense mode. For clinic websites.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - Theme presets: `@joemark0008/medkit/themes/teal.css`, `navy.css`, `warm.css` and `slate.css`, whole base palettes for light and dark generated from the registry's `theme-*` items. Import one instead of `theme.css`; the clinical status tokens are unchanged.

- [#8](https://github.com/joemark0008/medical-ui-kit/pull/8) [`00d800d`](https://github.com/joemark0008/medical-ui-kit/commit/00d800d745ade03f6632ff105f56f968ab513009) Thanks [@joemark0008](https://github.com/joemark0008)! - vitals-entry: form for recording a set of vital signs with one input per vital, its unit and usual range, blood pressure as a systolic and diastolic pair, when they were taken and a note; checks numbers and limits on submit, moves focus to the first problem, warns in words about a value outside the usual range without blocking it, and reports saved or failed.

## 0.4.0

### Minor Changes

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - App shell: `AppSidebar` (sections) with the `AppSidebarRail` and `AppSidebarPatient` designs,
  `DashboardShell` (sidebar) with the `DashboardShellTopnav` and `DashboardShellSplit` designs, and
  `StatCard` for KPI tiles. Shared `NavItem`, `NavGroup`, `AppBrand`, `AppUser`, `Crumb` and `Stat`
  records with `flattenNav`, `findNavItem`, `navItemContains`, `trendOf`, `formatStatDelta` and
  `formatStatValue` in the lib. Every item takes `variant` and `dense`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `AppointmentCard`: one appointment for clinic schedules, patient portals, check-in desks and
  provider worklists. The header reads the start date and time, the end time of day and the
  duration ("12 Dec 2026, 08:30 – 09:00 (30 min)"), the schedule's status as a word (Scheduled,
  Confirmed, Checked in, In progress, Completed, Cancelled, No-show; checked-in and in-progress in
  the normal tone, cancelled and no-show muted; never inferred from the clock) and an `actions`
  slot (Check in, Reschedule, Join) that never selects the card. Below it the patient as a compact
  identity line (initials, name, MRN, age, sex) with a `TriageBadge` when the record carries
  `triageLevel`, and a description list of facts: Type, Modality (icon and word: In person, Video,
  Phone), Location, Provider ("name, role"), Reason, Note. `hidePatient` for patient-facing
  screens, `onSelect` (click, Enter, Space), `variant` (`default`, `plain`, `outline`) via
  `appointmentCardVariants`, `dense` (one row: time, patient, modality icon, status, actions),
  `loading`, `timeZone`, `now`; `appointmentStatusTone`, `appointmentSexLabel` and
  `defaultAppointmentLabel` exported. `medkit-utils` gains the `Appointment` record,
  `AppointmentStatus`, `appointmentStatuses`, `appointmentStatusLabel`, `AppointmentModality`,
  `appointmentModalities`, `appointmentModalityLabel`, `AppointmentProvider`,
  `AppointmentPatient`, `formatTime` and `formatDuration`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `BedBoard`: a unit's beds as a grid grouped by bay. Each tile shows the bed label, the
  status as an icon and a word (occupied, empty, cleaning, blocked, reserved), the patient with
  sex and age, a dense `TriageBadge`, the length of stay and flags; the header counts beds per
  status. `variant` (`default`, `plain`, `outline`) via `bedBoardVariants`, `dense`, `bays` order,
  `now`, `onSelect` tiles, `loading` and an empty state; `BedTile` and `summarizeBedsLine`
  exported. `medkit-utils` gains the `Bed` record, `BedStatus`, `bedStatuses`, `bedStatusLabel`,
  `bedStatusOf`, `groupBeds`, `summarizeBeds` and `formatLengthOfStay`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `CareTeamCard`: the patient's care team as a card of members with name, role and
  specialty, service, phone (tel link), pager and email (mailto link), and since when; "Primary"
  and "On call" as words, primary members first. `variant` (`default`, `plain`, `outline`) via
  `careTeamCardVariants`, `dense`, `max`, `sort`, `onSelect`, `loading` and an empty state;
  `CareTeamMemberItem` and `summarizeCareTeamLine` exported. `medkit-utils` gains the
  `CareTeamMember` and `CareTeamContact` records and `sortCareTeam`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `ClinicalNote`: one note as a document with the kind or title, author and role, time, the
  status as a word (Draft in the abnormal tone, Signed in the normal tone, Amended) with signing
  and cosigning lines, tags, and its sections as labelled regions with paragraphs and line breaks
  kept. `variant` (`default`, `plain`, `outline`) via `clinicalNoteVariants`, `dense`,
  `collapsible` / `defaultCollapsed`, `timeZone`, `actions`, `loading`; `NoteSectionBlock` and
  `noteParagraphs` exported. `medkit-utils` gains the `ClinicalNoteRecord` and `NoteSection` records,
  `NoteKind`, `NoteStatus`, their word tables and `soapSections`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `EncounterTimeline`: a patient's history as a vertical timeline for the chart overview and
  the encounter history screen. Events are grouped by calendar day in the display `timeZone`
  (newest first by default, `order` `desc` | `asc`) under a sticky day heading ("12 Dec 2026"),
  each row on a decorative rule with a marker icon per kind (visit, admission, discharge,
  procedure, result, note, medication, imaging, referral, other; the kind word always visible or
  screen-reader only), the time of day in a `time` element, the title, a two-line summary, the
  location, the clinician ("name, role"), the record's status word (Planned, In progress,
  Completed, Cancelled muted), a "Needs attention" badge when the record is `flagged` (never
  inferred) and tags as outline badges. `onSelect` makes rows buttons (click, Enter, Space),
  `filter` limits the kinds, `max` caps the events behind "Show N more", `dense` reduces each row
  to one line, `variant` (`default`, `plain`) via `encounterTimelineVariants`, `title`
  ("History"), `actions`, `emptyMessage`, `loading`/`loadingRows`. `encounterKindIcon`,
  `encounterStatusTone`, `flaggedLabel`, `noMatchMessage`, `encounterClinician` and
  `EncounterItem` exported. `medkit-utils` gains the `Encounter` record, `EncounterKind`,
  `encounterKinds`, `encounterKindLabel`, `EncounterStatus`, `encounterStatuses`,
  `encounterStatusLabel`, `EncounterClinician`, `EncounterDayGroup`, `groupEncountersByDay`,
  `unknownDay` and `unknownDayLabel`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `ImmunizationList`: a patient's vaccination record for the chart summary, school and travel
  clinics and the patient portal. Doses are grouped by vaccine (order of first appearance) under
  a heading that counts them ("2 of 3", "2 doses", "None given"), oldest first with pending doses
  last, or shown as one flat list newest first (`groupBy` `vaccine` | `none`). Each row shows the
  dose label ("Dose 2 of 3", or free `doseLabel` text), the date given or "Due <date>", the
  record's status word (Given with a check, Due with a calendar, Overdue in the abnormal tone
  with a clock-calendar icon, Refused, Contraindicated and Not given muted; never computed from
  dates), the site, route, lot verbatim in mono, manufacturer, administered-by and note. The
  header counts the statuses ("12 given · 1 due · 1 overdue"). `onSelect` makes rows buttons
  (click, Enter, Space), `max` caps the entries behind "Show N more", `dense` reduces each row to
  one line, `variant` (`default`, `plain`, `striped`) via `immunizationListVariants`, `status`
  `known` | `none` ("No immunizations recorded" with `recordedAt`/`recordedBy`) | `unknown`
  ("Immunization history not available"), `title` ("Immunizations"), `actions`, `now`,
  `loading`/`loadingRows`. `immunizationStatusIcon`, `immunizationStatusTone`, `noneMessage`,
  `unknownMessage`, `immunizationDoseLabel`, `immunizationDateText`, `immunizationDoseCount`,
  `immunizationDetails`, `immunizationSummaryText` and `ImmunizationItem` exported.
  `medkit-utils` gains the `Immunization` record, `ImmunizationSeries`, `ImmunizationStatus`,
  `immunizationStatuses`, `immunizationStatusOrder`, `immunizationStatusLabel`,
  `ImmunizationGroup`, `ImmunizationSummary`, `immunizationDate`, `sortImmunizations`,
  `groupImmunizations` and `summarizeImmunizations`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `LabResultTableCards`: the cards design of the lab result table for phones, patient
  portals and side panels, on the same `LabResult` record as `LabResultTable`. A responsive grid
  of cards (one column on phones, two from `sm`, three from `lg`), grouped under a `section` with
  a heading per panel (panel name, "Collected <time>" via `formatDateTime` and `timeZone`,
  specimen, lab) or one grid with `groupBy="none"`. Each card shows the test and code, a status
  badge when not final (a cancelled card is muted and shows no flag), the value large with its
  unit (`formatLabValue`) and the signed change (`formatLabDelta`), the record's flag as a word
  in its tone (critical with an icon, a hidden "Critical result" description and a tinted card),
  a decorative reference bar (normal band and value marker, `aria-hidden`) when the value and
  both bounds are numeric, the reference text (`formatLabRange`) and the note. `selectedId` /
  `onSelect` make the test name a button that covers the card; `renderActions` at the foot never
  selects; `label`, `loading` / `loadingCards`, `emptyMessage`, `variant` (`default`, `plain`)
  via `labResultTableCardsVariants` and `dense` (value and flag on one line, no bar or note). No
  sorting: cards keep input order. Also exported: `LabResultTableCardsProps`,
  `LabResultTableCardsVariant`, `ungroupedPanelCardsLabel`, `rangeBarGeometry`, `RangeBarGeometry`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `LabResultTable`: laboratory results in a table grouped by panel, each panel headed by its
  name, collected time, specimen and lab; each row shows the test and code, the value with unit
  (numbers right aligned in tabular numerals, strings verbatim), the reference text, the record's
  flag as a word ("Low"/"High"/"Abnormal" in the abnormal tone, "Critical low"/"Critical high" in
  the critical tone with an icon and a spoken "Critical result"), the status word when not final,
  the note and the signed change from the previous result. Sorting on Test, Value and Collected
  inside each panel, selectable rows (click, Enter, Space), `variant` (`default`, `plain`,
  `striped`, `grid`) via `labResultTableVariants`, `dense`, `groupBy`, `caption`, `loading`,
  `emptyMessage`, `timeZone`; `sortLabResults` and `ungroupedPanelLabel` exported. The table
  never computes a flag. `medkit-utils` gains the `LabResult` record, `LabRange`, `LabPanel`,
  `LabFlag`, `LabFlagStatus`, `labFlagLabel`, `labFlagStatus`, `LabResultStatus`,
  `labResultStatusLabel`, `formatLabRange`, `formatLabValue`, `formatLabDelta`,
  `groupLabResults` and the opt-in `flagLabResult(value, range)` helper.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `MedicationListTable`: the table design of the medication list for MAR-style screens,
  reconciliation and pharmacy review, on the same `Medication` record as `MedicationList`.
  Columns Medication (name, "High alert" badge with icon in the critical tone, note under the
  name), Dose, Route, Frequency, Indication, Prescriber, Started, Stopped (via `formatDate`) and
  Status ("Held" with icon in the abnormal tone, "Discontinued" muted); missing values are a
  labelled dash. `groupBy` (`status`: one row group per status in `medicationStatusOrder` with a
  heading row "Active (4)"; `none`), `sortable` on Medication, Started, Stopped and Status inside
  each group with `defaultSort`/`onSortChange` (missing dates last, Status by
  `medicationStatusOrder`), `selectedId`/`onSelect` rows (click, Enter, Space), `renderActions`
  column that never selects, `columns` to hide columns (Medication and Status always show;
  Indication off by default when `dense`), `status` (`known` | `none` | `unknown` → "No current
  medications" / "Medications not reconciled"), `loading`/`loadingRows`, `emptyMessage`,
  `caption`, `now`, `variant` (`default`, `plain`, `striped`, `grid`) via
  `medicationListTableVariants` and `dense`. Also exported: `MedicationTableColumn`,
  `medicationTableColumns`, `medicationTableColumnLabel`, `MedicationListTableSort`,
  `MedicationListTableSortKey`, `sortMedications`, `MedicationListTableStatus`,
  `medicationListTableStatusMessage`, `MedicationListTableVariant`, `MedicationListTableProps`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `MedicationList`: the current medications on a chart, grouped by status (active, as
  needed, held, discontinued) with name, dose, route and frequency per row, then indication,
  prescriber and start/stop dates; "High alert" and "Held" in words. `variant` (`default`,
  `plain`, `outline`) via `medicationListVariants`, `dense`, `max` with "Show N more", `onSelect`,
  `loading` and an explicit empty state; `MedicationItem` and `medicationSig` exported.
  `medkit-utils` gains the `Medication` record, `MedicationStatus`, `medicationStatusLabel`,
  `medicationStatusOrder` and `groupMedications`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `OrderList`: a patient's orders grouped by kind (medication, lab, imaging, procedure,
  diet, nursing, consult, other) or by status, each row with a kind icon, name and detail, the
  priority as a word (Urgent, STAT in the abnormal and critical tones), the status word (Active,
  Pending, Held, Completed, Cancelled), who ordered it and when, the due time and a note; STAT
  orders first in their group. `variant` (`default`, `plain`, `outline`) via `orderListVariants`,
  `dense`, `max`, `onSelect`, `timeZone`, `loading` and an empty state; `OrderItem` and
  `summarizeOrdersLine` exported. `medkit-utils` gains the `Order` record, `OrderKind`,
  `OrderPriority`, `OrderStatus`, their word tables and `groupOrders`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `PatientCard`: a compact patient summary for lists, dashboards, search results and side
  panels. Identity row (avatar, name, sex, MRN, date of birth and age), flags in words with the
  theme status colours (allergies summary, code status, isolation precautions, alerts), optional
  facts (PCP, payer, contact), `onSelect` for a clickable card, an `actions` slot, `variant`
  (`default`, `plain`, `outline`) via `patientCardVariants`, `dense` and `loading`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `PatientSearch`: a controlled patient lookup box for the registration desk, the chart
  switcher and worklists, built on the shadcn `command` primitive (cmdk). The consumer owns the
  `query` (`onQueryChange`, or uncontrolled from `defaultQuery`) and the `results`; the box never
  filters (`shouldFilter` off) so a server search with MRN and phonetic matching stays in charge.
  Each row shows the avatar, name, sex word and age, MRN in mono, date of birth and the record's
  status word, with the matched stretch of the name or MRN wrapped in a `mark` (literal,
  case-insensitive; `highlight={false}` turns it off). Arrow keys move through the rows, Enter or
  a click calls `onSelect(patient)`; rows are keyed by the patient id so duplicate names stay
  apart. States in words: "Type at least N characters" below `minLength` (2), loading placeholders
  with a busy marker, `emptyMessage` ("No patients match"), "N more, refine your search" beyond
  `maxResults` (8), and `recent` patients under a "Recent" heading while the query is empty.
  `label` ("Search patients"), `placeholder` ("Search by name or MRN"), `now`, `renderResult`,
  `variant` (`default`, `plain`, `inline` which shows the input alone until there is a query) via
  `patientSearchVariants`, and `dense` one-line rows without the avatar. `PatientSearchResult`,
  `patientSearchText` and `patientSearchSexLabel` exported. `medkit-utils` gains
  `matchPatients(patients, query, { minLength })` (case-insensitive substring on name and MRN,
  MRN prefix matches first, stable) and `MatchPatientsOptions`. The package now depends on
  `cmdk`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `PatientTableCards`: the cards design of the patient table, a responsive grid of patient
  cards with selection, actions, `variant` (`default`, `plain`) and `dense`. The patient record is
  now shared: `Patient`, `PatientSex`, `PatientStatus` and `patientStatusLabel` live in
  `medkit-utils` (`@/lib/medkit`); `PatientBannerPatient` and `PatientTablePatient` are built on
  it. Breaking: `PatientSex` is no longer exported from `patient-banner`; import it from
  `@/lib/medkit` (or from the package root, unchanged).

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `ProblemList`: a patient's conditions and diagnoses grouped by status (active, chronic,
  inactive, resolved) with a count per group; each row shows the name, the code verbatim with its
  system ("ICD-10 E11.9"), the onset (date with "N ago", or free text) and the severity in words
  ("Severe" in the abnormal tone), then recorded-by and note. Explicit "No active problems" (with
  recorded line) and "Problems not assessed" states. `variant` (`default`, `plain`, `striped`)
  via `problemListVariants`, `dense`, `groupBy`, `max` with "Show N more", `onSelect`, `loading`,
  `now`; `ProblemItem`, `problemCode` and `formatProblemOnset` exported. `medkit-utils` gains the
  `Problem` record, `ProblemStatus`, `ProblemSeverity`, `problemStatusLabel`,
  `problemStatusOrder`, `problemSeverityLabel`, `problemOnsetDate` and `sortProblems`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `TaskList`: nursing and ward tasks grouped by when they are due (overdue, due now, later,
  done, cancelled) against a `now` you control, each row with title, kind, patient and bed, due
  time, priority as a word (Urgent, STAT in the abnormal and critical tones), assignee and note,
  and a checkbox (`onToggle`) to mark it done. `variant` (`default`, `plain`, `outline`) via
  `taskListVariants`, `dense`, `max`, `onSelect`, `dueWindowMinutes`, `timeZone`, `loading` and
  an empty state; `TaskItem`, `formatDue` and `summarizeTasksLine` exported. `medkit-utils` gains
  the `Task` record, `TaskPriority`, `TaskStatus`, `TaskKind`, `TaskBucket`, their word tables,
  `taskBucketOf` and `groupTasks`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `TriageBadge`: an acuity badge for ED boards, triage queues and worklists. Shows the triage
  level 1-5 as its number and word (ESI wording by default, any five-level scale through `scale`),
  never colour alone; levels 1-2 use the critical tone, 3 abnormal, 4-5 normal. `variant`
  (`default`, `solid`, `outline`) via `triageBadgeVariants`, `dense` and `showLabel`.
  `medkit-utils` gains `TriageLevel`, `TriageStatus`, `triageLevels`, `triageLevelLabel` and
  `triageLevelStatus`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `VitalsChart`: the trend of one vital over time on the shadcn `chart` primitive
  (recharts). A 2px line with a point per reading, the reference range as a band, the critical
  bounds as dashed lines, and flagged readings drawn in the status colour with the word (Low, High,
  Critical high) in the tooltip, the header and a readings table that is always present for screen
  readers (`showTable` makes it visible). Labels, units, ranges and digits come from
  `vitalDefinitions` in `vitals-card` or your own props; a point can carry a `status` override.
  `variant` (`default`, `plain`, `outline`) via `vitalsChartVariants`, `dense`, `timeZone`,
  `actions`, `loading`; `assessPoints`, `valueDomain`, `describePoint` and `vitalStatusColor`
  exported. The package now depends on `recharts`.

## 0.3.0

### Minor Changes

- [#3](https://github.com/joemark0008/medical-ui-kit/pull/3) [`06c4d0d`](https://github.com/joemark0008/medical-ui-kit/commit/06c4d0d625276df8d6d075cc70010cce7e1b4db4) Thanks [@joemark0008](https://github.com/joemark0008)! - `PatientTable` gains a `variant` prop (`default`, `plain`, `striped`, `grid`) and a `dense`
  boolean. The classes are exported as `patientTableVariants`; the root carries `data-variant`
  and `data-dense`. Columns and behaviour are the same in every look.

## 0.2.0

### Minor Changes

- [`96a4cbe`](https://github.com/joemark0008/medical-ui-kit/commit/96a4cbe7b05d0b6892bcc224d277381510fa8f58) Thanks [@joemark0008](https://github.com/joemark0008)! - New `AllergyList`: a patient's allergies and intolerances sorted by severity, with
  life-threatening and severe entries made prominent in words and colour, explicit "no known
  allergies" and "not assessed" states, a dense banner mode, `max` with "Show N more", and
  `onSelect`. Also exports `AllergyItem`, `sortAllergies`, `summarizeAllergies` and the
  vocabulary tables.

## 0.1.0

### Minor Changes

- [`2c61ae9`](https://github.com/joemark0008/medical-ui-kit/commit/2c61ae9e4a09bbf49e875d9d5baa3f898ba022b7) Thanks [@joemark0008](https://github.com/joemark0008)! - First release: `PatientBanner`, `PatientTable`, `VitalsCard`, the `medkit` helpers, and the
  compiled `styles.css` and `theme.css`.

- [`77dad25`](https://github.com/joemark0008/medical-ui-kit/commit/77dad256e2b6d1a59d241d083fe43f11e7d1973b) Thanks [@joemark0008](https://github.com/joemark0008)! - `VitalsCard` redesigned as a ruled observation chart: each reading shows a reference-range bar
  with the normal band and a marker in status colour, the reference text, a signed change from
  `previous`, and a sparkline from `history`. Critical readings get a tinted cell; the header
  summarises what is out of range. Exports `RangeBar`, `Sparkline`, `rangeDomain`,
  `rangePosition`, `formatRange`, `formatDelta` and `summarizeVitals`.
