# Data model (in `apps/www/registry/medkit/lib/medkit.ts`, section "Website records")

| Record               | Fields                                                                                                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `SiteBrand`          | `AppBrand` (name, tagline, icon, href) + `logoUrl`, `logoAlt`                                                                                                                                                            |
| `Address`            | line1, line2?, city, region?, postalCode?, country?; `formatAddress(a, 'inline'\|'lines')`                                                                                                                               |
| `OpeningHours`       | regular: `DayHours[]` (day 0–6, ranges `HH:MM`, note), exceptions, timeZone, emergency, note                                                                                                                             |
| helpers              | `openState(hours, now)`, `hoursOn`, `localClock`, `formatHoursRanges`, `weekdays`, labels                                                                                                                                |
| `Location`           | id, name, address, phone, fax, email, mapUrl, mapEmbedUrl, hours, parking, transit, accessibility, services, primary; `sortLocations`                                                                                    |
| `Service`            | id, name, summary, department, icon, href, featured; `groupServices`, `ungroupedDepartment`                                                                                                                              |
| `Practitioner`       | id, name, credentials, title, specialties, languages, gender, locationIds, acceptingNewPatients, telehealth, photoUrl, bio, profileHref, bookHref; `matchPractitioners`, `practitionerFacets`, `practitionerGenderLabel` |
| `Insurer`            | id, name, group, plans, note, href; `groupInsurers`, `matchInsurers`                                                                                                                                                     |
| `Testimonial`        | id, quote, author, rating 1–5, source, date, context, href; `ratingLabel`                                                                                                                                                |
| `FaqEntry`           | id, question, answer, topic; `groupFaq`, `ungroupedFaqTopic`                                                                                                                                                             |
| `HealthArticle`      | id, title, summary, href, author, reviewedBy, reviewedAt, publishedAt, readingMinutes, imageUrl, imageAlt, topic; `readingMinutes(text)`                                                                                 |
| `Accreditation`      | label, href, logoUrl                                                                                                                                                                                                     |
| `AppointmentRequest` | name, phone, email, patientType (`new`\|`returning`), reason, serviceId, practitionerId, locationId, preferredDate, preferredTime (`morning`\|`afternoon`\|`evening`\|`any`), note, consent; label tables                |

Navigation reuses `NavItem` / `NavGroup`.
