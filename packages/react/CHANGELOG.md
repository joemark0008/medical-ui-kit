# @joemark0008/medkit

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
