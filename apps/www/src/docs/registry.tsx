import type { ComponentType } from 'react'
import patientBannerSource from '@registry/medkit/patient-banner/patient-banner.tsx?raw'
import patientBannerDemoSource from '@/demos/patient-banner.tsx?raw'
import { PatientBannerDemo } from '@/demos/patient-banner'
import { PatientBannerBarDemo } from '@/demos/patient-banner-bar'
import patientBannerBarDemoSource from '@/demos/patient-banner-bar.tsx?raw'
import patientBannerBarSource from '@registry/medkit/patient-banner-bar/patient-banner-bar.tsx?raw'
import { PatientCardDemo } from '@/demos/patient-card'
import patientCardDemoSource from '@/demos/patient-card?raw'
import patientCardSource from '@registry/medkit/patient-card/patient-card.tsx?raw'
import { PatientCardWristbandDemo } from '@/demos/patient-card-wristband'
import patientCardWristbandDemoSource from '@/demos/patient-card-wristband.tsx?raw'
import patientCardWristbandSource from '@registry/medkit/patient-card-wristband/patient-card-wristband.tsx?raw'
import patientTableSource from '@registry/medkit/patient-table/patient-table.tsx?raw'
import patientTableDemoSource from '@/demos/patient-table.tsx?raw'
import { PatientTableDemo } from '@/demos/patient-table'
import patientTableCardsSource from '@registry/medkit/patient-table-cards/patient-table-cards.tsx?raw'
import patientTableCardsDemoSource from '@/demos/patient-table-cards.tsx?raw'
import { PatientTableCardsDemo } from '@/demos/patient-table-cards'
import vitalsCardSource from '@registry/medkit/vitals-card/vitals-card.tsx?raw'
import vitalsCardDemoSource from '@/demos/vitals-card.tsx?raw'
import { VitalsCardDemo } from '@/demos/vitals-card'
import { VitalsCardListDemo } from '@/demos/vitals-card-list'
import vitalsCardListDemoSource from '@/demos/vitals-card-list.tsx?raw'
import vitalsCardListSource from '@registry/medkit/vitals-card-list/vitals-card-list.tsx?raw'
import { TriageBadgeDemo } from '@/demos/triage-badge'
import triageBadgeDemoSource from '@/demos/triage-badge.tsx?raw'
import triageBadgeSource from '@registry/medkit/triage-badge/triage-badge.tsx?raw'
import { AllergyListDemo } from '@/demos/allergy-list'
import { MedicationListDemo } from '@/demos/medication-list'
import medicationListDemoSource from '@/demos/medication-list.tsx?raw'
import medicationListSource from '@registry/medkit/medication-list/medication-list.tsx?raw'
import { MedicationListTableDemo } from '@/demos/medication-list-table'
import medicationListTableDemoSource from '@/demos/medication-list-table.tsx?raw'
import medicationListTableSource from '@registry/medkit/medication-list-table/medication-list-table.tsx?raw'
import allergyListDemoSource from '@/demos/allergy-list?raw'
import { ProblemListDemo } from '@/demos/problem-list'
import problemListDemoSource from '@/demos/problem-list.tsx?raw'
import problemListSource from '@registry/medkit/problem-list/problem-list.tsx?raw'
import allergyListSource from '@registry/medkit/allergy-list/allergy-list.tsx?raw'
import { LabResultTableDemo } from '@/demos/lab-result-table'
import labResultTableDemoSource from '@/demos/lab-result-table.tsx?raw'
import labResultTableSource from '@registry/medkit/lab-result-table/lab-result-table.tsx?raw'
import { LabResultTableCardsDemo } from '@/demos/lab-result-table-cards'
import labResultTableCardsDemoSource from '@/demos/lab-result-table-cards.tsx?raw'
import labResultTableCardsSource from '@registry/medkit/lab-result-table-cards/lab-result-table-cards.tsx?raw'
import { AppointmentCardDemo } from '@/demos/appointment-card'
import { BedBoardDemo } from '@/demos/bed-board'
import { VitalsChartDemo } from '@/demos/vitals-chart'
import vitalsChartDemoSource from '@/demos/vitals-chart.tsx?raw'
import vitalsChartSource from '@registry/medkit/vitals-chart/vitals-chart.tsx?raw'
import { ClinicalNoteDemo } from '@/demos/clinical-note'
import clinicalNoteDemoSource from '@/demos/clinical-note.tsx?raw'
import clinicalNoteSource from '@registry/medkit/clinical-note/clinical-note.tsx?raw'
import { OrderListDemo } from '@/demos/order-list'
import orderListDemoSource from '@/demos/order-list.tsx?raw'
import orderListSource from '@registry/medkit/order-list/order-list.tsx?raw'
import { CareTeamCardDemo } from '@/demos/care-team-card'
import careTeamCardDemoSource from '@/demos/care-team-card.tsx?raw'
import careTeamCardSource from '@registry/medkit/care-team-card/care-team-card.tsx?raw'
import { TaskListDemo } from '@/demos/task-list'
import taskListDemoSource from '@/demos/task-list.tsx?raw'
import taskListSource from '@registry/medkit/task-list/task-list.tsx?raw'
import bedBoardDemoSource from '@/demos/bed-board.tsx?raw'
import bedBoardSource from '@registry/medkit/bed-board/bed-board.tsx?raw'
import appointmentCardDemoSource from '@/demos/appointment-card.tsx?raw'
import appointmentCardSource from '@registry/medkit/appointment-card/appointment-card.tsx?raw'
import { EncounterTimelineDemo } from '@/demos/encounter-timeline'
import encounterTimelineDemoSource from '@/demos/encounter-timeline.tsx?raw'
import encounterTimelineSource from '@registry/medkit/encounter-timeline/encounter-timeline.tsx?raw'
import { ImmunizationListDemo } from '@/demos/immunization-list'
import { PatientSearchDemo } from '@/demos/patient-search'
import patientSearchDemoSource from '@/demos/patient-search.tsx?raw'
import patientSearchSource from '@registry/medkit/patient-search/patient-search.tsx?raw'
import immunizationListDemoSource from '@/demos/immunization-list.tsx?raw'
import immunizationListSource from '@registry/medkit/immunization-list/immunization-list.tsx?raw'

import { AppSidebarDemo } from '@/demos/app-sidebar'
import appSidebarDemoSource from '@/demos/app-sidebar.tsx?raw'
import appSidebarSource from '@registry/medkit/app-sidebar/app-sidebar.tsx?raw'
import { AppSidebarRailDemo } from '@/demos/app-sidebar-rail'
import appSidebarRailDemoSource from '@/demos/app-sidebar-rail.tsx?raw'
import appSidebarRailSource from '@registry/medkit/app-sidebar-rail/app-sidebar-rail.tsx?raw'
import { AppSidebarPatientDemo } from '@/demos/app-sidebar-patient'
import appSidebarPatientDemoSource from '@/demos/app-sidebar-patient.tsx?raw'
import appSidebarPatientSource from '@registry/medkit/app-sidebar-patient/app-sidebar-patient.tsx?raw'
import { DashboardShellDemo } from '@/demos/dashboard-shell'
import dashboardShellDemoSource from '@/demos/dashboard-shell.tsx?raw'
import dashboardShellSource from '@registry/medkit/dashboard-shell/dashboard-shell.tsx?raw'
import { DashboardShellTopnavDemo } from '@/demos/dashboard-shell-topnav'
import dashboardShellTopnavDemoSource from '@/demos/dashboard-shell-topnav.tsx?raw'
import dashboardShellTopnavSource from '@registry/medkit/dashboard-shell-topnav/dashboard-shell-topnav.tsx?raw'
import { DashboardShellSplitDemo } from '@/demos/dashboard-shell-split'
import dashboardShellSplitDemoSource from '@/demos/dashboard-shell-split.tsx?raw'
import dashboardShellSplitSource from '@registry/medkit/dashboard-shell-split/dashboard-shell-split.tsx?raw'
import { StatCardDemo } from '@/demos/stat-card'
import statCardDemoSource from '@/demos/stat-card.tsx?raw'
import statCardSource from '@registry/medkit/stat-card/stat-card.tsx?raw'
import { StatCardStripDemo } from '@/demos/stat-card-strip'
import statCardStripDemoSource from '@/demos/stat-card-strip.tsx?raw'
import statCardStripSource from '@registry/medkit/stat-card-strip/stat-card-strip.tsx?raw'
import { ThemeTealDemo } from '@/demos/theme-teal'
import themeTealDemoSource from '@/demos/theme-teal.tsx?raw'
import { ThemeNavyDemo } from '@/demos/theme-navy'
import themeNavyDemoSource from '@/demos/theme-navy.tsx?raw'
import { ThemeWarmDemo } from '@/demos/theme-warm'
import themeWarmDemoSource from '@/demos/theme-warm.tsx?raw'
import { ThemeSlateDemo } from '@/demos/theme-slate'
import themeSlateDemoSource from '@/demos/theme-slate.tsx?raw'
import { SiteHeaderDemo } from '@/demos/site-header'
import siteHeaderDemoSource from '@/demos/site-header.tsx?raw'
import siteHeaderSource from '@registry/medkit/site-header/site-header.tsx?raw'
import { ClinicHeroDemo } from '@/demos/clinic-hero'
import clinicHeroDemoSource from '@/demos/clinic-hero.tsx?raw'
import clinicHeroSource from '@registry/medkit/clinic-hero/clinic-hero.tsx?raw'
import { SiteFooterDemo } from '@/demos/site-footer'
import siteFooterDemoSource from '@/demos/site-footer.tsx?raw'
import siteFooterSource from '@registry/medkit/site-footer/site-footer.tsx?raw'
import { ServiceGridDemo } from '@/demos/service-grid'
import serviceGridDemoSource from '@/demos/service-grid.tsx?raw'
import serviceGridSource from '@registry/medkit/service-grid/service-grid.tsx?raw'
import { DoctorCardDemo } from '@/demos/doctor-card'
import doctorCardDemoSource from '@/demos/doctor-card.tsx?raw'
import doctorCardSource from '@registry/medkit/doctor-card/doctor-card.tsx?raw'
import { DoctorDirectoryDemo } from '@/demos/doctor-directory'
import doctorDirectoryDemoSource from '@/demos/doctor-directory.tsx?raw'
import doctorDirectorySource from '@registry/medkit/doctor-directory/doctor-directory.tsx?raw'
import { OpeningHoursDemo } from '@/demos/opening-hours'
import openingHoursDemoSource from '@/demos/opening-hours.tsx?raw'
import openingHoursSource from '@registry/medkit/opening-hours/opening-hours.tsx?raw'
import { LocationCardDemo } from '@/demos/location-card'
import locationCardDemoSource from '@/demos/location-card.tsx?raw'
import locationCardSource from '@registry/medkit/location-card/location-card.tsx?raw'
import { AppointmentRequestDemo } from '@/demos/appointment-request'
import appointmentRequestDemoSource from '@/demos/appointment-request.tsx?raw'
import appointmentRequestSource from '@registry/medkit/appointment-request/appointment-request.tsx?raw'
import { InsuranceListDemo } from '@/demos/insurance-list'
import insuranceListDemoSource from '@/demos/insurance-list.tsx?raw'
import insuranceListSource from '@registry/medkit/insurance-list/insurance-list.tsx?raw'
import { TestimonialListDemo } from '@/demos/testimonial-list'
import testimonialListDemoSource from '@/demos/testimonial-list.tsx?raw'
import testimonialListSource from '@registry/medkit/testimonial-list/testimonial-list.tsx?raw'
import { FaqListDemo } from '@/demos/faq-list'
import faqListDemoSource from '@/demos/faq-list.tsx?raw'
import faqListSource from '@registry/medkit/faq-list/faq-list.tsx?raw'
import { HealthArticleCardDemo } from '@/demos/health-article-card'
import healthArticleCardDemoSource from '@/demos/health-article-card.tsx?raw'
import healthArticleCardSource from '@registry/medkit/health-article-card/health-article-card.tsx?raw'
import { ScheduleGridDemo } from '@/demos/schedule-grid'
import scheduleGridDemoSource from '@/demos/schedule-grid.tsx?raw'
import scheduleGridSource from '@registry/medkit/schedule-grid/schedule-grid.tsx?raw'
import { DischargeSummaryDemo } from '@/demos/discharge-summary'
import dischargeSummaryDemoSource from '@/demos/discharge-summary.tsx?raw'
import dischargeSummarySource from '@registry/medkit/discharge-summary/discharge-summary.tsx?raw'
import { FluidBalanceDemo } from '@/demos/fluid-balance'
import fluidBalanceDemoSource from '@/demos/fluid-balance.tsx?raw'
import fluidBalanceSource from '@registry/medkit/fluid-balance/fluid-balance.tsx?raw'
import { GrowthChartDemo } from '@/demos/growth-chart'
import growthChartDemoSource from '@/demos/growth-chart.tsx?raw'
import growthChartSource from '@registry/medkit/growth-chart/growth-chart.tsx?raw'
import { VitalsEntryDemo } from '@/demos/vitals-entry'
import vitalsEntryDemoSource from '@/demos/vitals-entry.tsx?raw'
import vitalsEntrySource from '@registry/medkit/vitals-entry/vitals-entry.tsx?raw'
import { IntakeFormDemo } from '@/demos/intake-form'
import intakeFormDemoSource from '@/demos/intake-form.tsx?raw'
import intakeFormSource from '@registry/medkit/intake-form/intake-form.tsx?raw'
import { ConsentFormDemo } from '@/demos/consent-form'
import consentFormDemoSource from '@/demos/consent-form.tsx?raw'
import consentFormSource from '@registry/medkit/consent-form/consent-form.tsx?raw'
import { PatientRegistrationFormDemo } from '@/demos/patient-registration-form'
import patientRegistrationFormDemoSource from '@/demos/patient-registration-form.tsx?raw'
import patientRegistrationFormSource from '@registry/medkit/patient-registration-form/patient-registration-form.tsx?raw'
import { EmergencyContactCardDemo } from '@/demos/emergency-contact-card'
import emergencyContactCardDemoSource from '@/demos/emergency-contact-card.tsx?raw'
import emergencyContactCardSource from '@registry/medkit/emergency-contact-card/emergency-contact-card.tsx?raw'
import { InsuranceCardDemo } from '@/demos/insurance-card'
import insuranceCardDemoSource from '@/demos/insurance-card.tsx?raw'
import insuranceCardSource from '@registry/medkit/insurance-card/insurance-card.tsx?raw'
import { LoginFormDemo } from '@/demos/login-form'
import loginFormDemoSource from '@/demos/login-form.tsx?raw'
import loginFormSource from '@registry/medkit/login-form/login-form.tsx?raw'
import { LoginFormSplitDemo } from '@/demos/login-form-split'
import loginFormSplitDemoSource from '@/demos/login-form-split.tsx?raw'
import loginFormSplitSource from '@registry/medkit/login-form-split/login-form-split.tsx?raw'
import { ForgotPasswordFormDemo } from '@/demos/forgot-password-form'
import forgotPasswordFormDemoSource from '@/demos/forgot-password-form.tsx?raw'
import forgotPasswordFormSource from '@registry/medkit/forgot-password-form/forgot-password-form.tsx?raw'
import { ResetPasswordFormDemo } from '@/demos/reset-password-form'
import resetPasswordFormDemoSource from '@/demos/reset-password-form.tsx?raw'
import resetPasswordFormSource from '@registry/medkit/reset-password-form/reset-password-form.tsx?raw'
import { OtpFormDemo } from '@/demos/otp-form'
import otpFormDemoSource from '@/demos/otp-form.tsx?raw'
import otpFormSource from '@registry/medkit/otp-form/otp-form.tsx?raw'
import { TwoFactorSetupDemo } from '@/demos/two-factor-setup'
import twoFactorSetupDemoSource from '@/demos/two-factor-setup.tsx?raw'
import twoFactorSetupSource from '@registry/medkit/two-factor-setup/two-factor-setup.tsx?raw'
import { AccountSetupFormDemo } from '@/demos/account-setup-form'
import accountSetupFormDemoSource from '@/demos/account-setup-form.tsx?raw'
import accountSetupFormSource from '@registry/medkit/account-setup-form/account-setup-form.tsx?raw'
import { SessionTimeoutDialogDemo } from '@/demos/session-timeout-dialog'
import sessionTimeoutDialogDemoSource from '@/demos/session-timeout-dialog.tsx?raw'
import sessionTimeoutDialogSource from '@registry/medkit/session-timeout-dialog/session-timeout-dialog.tsx?raw'
import { QuestionnaireDemo } from '@/demos/questionnaire'
import questionnaireDemoSource from '@/demos/questionnaire.tsx?raw'
import questionnaireSource from '@registry/medkit/questionnaire/questionnaire.tsx?raw'
import { ReferralFormDemo } from '@/demos/referral-form'
import referralFormDemoSource from '@/demos/referral-form.tsx?raw'
import referralFormSource from '@registry/medkit/referral-form/referral-form.tsx?raw'
import { PrescriptionFormDemo } from '@/demos/prescription-form'
import prescriptionFormDemoSource from '@/demos/prescription-form.tsx?raw'
import prescriptionFormSource from '@registry/medkit/prescription-form/prescription-form.tsx?raw'
import { MessageThreadDemo } from '@/demos/message-thread'
import messageThreadDemoSource from '@/demos/message-thread.tsx?raw'
import messageThreadSource from '@registry/medkit/message-thread/message-thread.tsx?raw'
import { QueueBoardDemo } from '@/demos/queue-board'
import queueBoardDemoSource from '@/demos/queue-board.tsx?raw'
import queueBoardSource from '@registry/medkit/queue-board/queue-board.tsx?raw'
import { InvoiceSummaryDemo } from '@/demos/invoice-summary'
import invoiceSummaryDemoSource from '@/demos/invoice-summary.tsx?raw'
import invoiceSummarySource from '@registry/medkit/invoice-summary/invoice-summary.tsx?raw'
import { AuditLogTableDemo } from '@/demos/audit-log-table'
import auditLogTableDemoSource from '@/demos/audit-log-table.tsx?raw'
import auditLogTableSource from '@registry/medkit/audit-log-table/audit-log-table.tsx?raw'
import { presetCss } from '@/lib/preset-css'
import { findPreset, type PresetName } from '@/lib/presets'
import { AppointmentCardRowDemo } from '@/demos/appointment-card-row'
import appointmentCardRowDemoSource from '@/demos/appointment-card-row.tsx?raw'
import appointmentCardRowSource from '@registry/medkit/appointment-card-row/appointment-card-row.tsx?raw'
import { CareTeamCardListDemo } from '@/demos/care-team-card-list'
import careTeamCardListDemoSource from '@/demos/care-team-card-list.tsx?raw'
import careTeamCardListSource from '@registry/medkit/care-team-card-list/care-team-card-list.tsx?raw'
import { EmergencyContactCardListDemo } from '@/demos/emergency-contact-card-list'
import emergencyContactCardListDemoSource from '@/demos/emergency-contact-card-list.tsx?raw'
import emergencyContactCardListSource from '@registry/medkit/emergency-contact-card-list/emergency-contact-card-list.tsx?raw'
import { AllergyListTableDemo } from '@/demos/allergy-list-table'
import allergyListTableDemoSource from '@/demos/allergy-list-table.tsx?raw'
import allergyListTableSource from '@registry/medkit/allergy-list-table/allergy-list-table.tsx?raw'
import { ProblemListTableDemo } from '@/demos/problem-list-table'
import problemListTableDemoSource from '@/demos/problem-list-table.tsx?raw'
import problemListTableSource from '@registry/medkit/problem-list-table/problem-list-table.tsx?raw'
import { OrderListTableDemo } from '@/demos/order-list-table'
import orderListTableDemoSource from '@/demos/order-list-table.tsx?raw'
import orderListTableSource from '@registry/medkit/order-list-table/order-list-table.tsx?raw'
import { ImmunizationListGridDemo } from '@/demos/immunization-list-grid'
import immunizationListGridDemoSource from '@/demos/immunization-list-grid.tsx?raw'
import immunizationListGridSource from '@registry/medkit/immunization-list-grid/immunization-list-grid.tsx?raw'
import { TriageBadgeScaleDemo } from '@/demos/triage-badge-scale'
import triageBadgeScaleDemoSource from '@/demos/triage-badge-scale.tsx?raw'
import triageBadgeScaleSource from '@registry/medkit/triage-badge-scale/triage-badge-scale.tsx?raw'
import { EncounterTimelineTableDemo } from '@/demos/encounter-timeline-table'
import encounterTimelineTableDemoSource from '@/demos/encounter-timeline-table.tsx?raw'
import encounterTimelineTableSource from '@registry/medkit/encounter-timeline-table/encounter-timeline-table.tsx?raw'
import { TaskListBoardDemo } from '@/demos/task-list-board'
import taskListBoardDemoSource from '@/demos/task-list-board.tsx?raw'
import taskListBoardSource from '@registry/medkit/task-list-board/task-list-board.tsx?raw'
import { BedBoardTableDemo } from '@/demos/bed-board-table'
import bedBoardTableDemoSource from '@/demos/bed-board-table.tsx?raw'
import bedBoardTableSource from '@registry/medkit/bed-board-table/bed-board-table.tsx?raw'
import { QueueBoardListDemo } from '@/demos/queue-board-list'
import queueBoardListDemoSource from '@/demos/queue-board-list.tsx?raw'
import queueBoardListSource from '@registry/medkit/queue-board-list/queue-board-list.tsx?raw'
import { ServiceGridListDemo } from '@/demos/service-grid-list'
import serviceGridListDemoSource from '@/demos/service-grid-list.tsx?raw'
import serviceGridListSource from '@registry/medkit/service-grid-list/service-grid-list.tsx?raw'
import { DoctorCardRowDemo } from '@/demos/doctor-card-row'
import doctorCardRowDemoSource from '@/demos/doctor-card-row.tsx?raw'
import doctorCardRowSource from '@registry/medkit/doctor-card-row/doctor-card-row.tsx?raw'
import { DoctorDirectorySidebarDemo } from '@/demos/doctor-directory-sidebar'
import doctorDirectorySidebarDemoSource from '@/demos/doctor-directory-sidebar.tsx?raw'
import doctorDirectorySidebarSource from '@registry/medkit/doctor-directory-sidebar/doctor-directory-sidebar.tsx?raw'
import { SiteHeaderCenteredDemo } from '@/demos/site-header-centered'
import siteHeaderCenteredDemoSource from '@/demos/site-header-centered.tsx?raw'
import siteHeaderCenteredSource from '@registry/medkit/site-header-centered/site-header-centered.tsx?raw'
import { ClinicHeroCenteredDemo } from '@/demos/clinic-hero-centered'
import clinicHeroCenteredDemoSource from '@/demos/clinic-hero-centered.tsx?raw'
import clinicHeroCenteredSource from '@registry/medkit/clinic-hero-centered/clinic-hero-centered.tsx?raw'
import { SiteFooterCompactDemo } from '@/demos/site-footer-compact'
import siteFooterCompactDemoSource from '@/demos/site-footer-compact.tsx?raw'
import siteFooterCompactSource from '@registry/medkit/site-footer-compact/site-footer-compact.tsx?raw'
import { OpeningHoursCompactDemo } from '@/demos/opening-hours-compact'
import openingHoursCompactDemoSource from '@/demos/opening-hours-compact.tsx?raw'
import openingHoursCompactSource from '@registry/medkit/opening-hours-compact/opening-hours-compact.tsx?raw'
import { LocationCardCompactDemo } from '@/demos/location-card-compact'
import locationCardCompactDemoSource from '@/demos/location-card-compact.tsx?raw'
import locationCardCompactSource from '@registry/medkit/location-card-compact/location-card-compact.tsx?raw'
import { InsuranceListGridDemo } from '@/demos/insurance-list-grid'
import insuranceListGridDemoSource from '@/demos/insurance-list-grid.tsx?raw'
import insuranceListGridSource from '@registry/medkit/insurance-list-grid/insurance-list-grid.tsx?raw'
import { TestimonialListCarouselDemo } from '@/demos/testimonial-list-carousel'
import testimonialListCarouselDemoSource from '@/demos/testimonial-list-carousel.tsx?raw'
import testimonialListCarouselSource from '@registry/medkit/testimonial-list-carousel/testimonial-list-carousel.tsx?raw'
import { FaqListTabsDemo } from '@/demos/faq-list-tabs'
import faqListTabsDemoSource from '@/demos/faq-list-tabs.tsx?raw'
import faqListTabsSource from '@registry/medkit/faq-list-tabs/faq-list-tabs.tsx?raw'
import { HealthArticleCardFeaturedDemo } from '@/demos/health-article-card-featured'
import healthArticleCardFeaturedDemoSource from '@/demos/health-article-card-featured.tsx?raw'
import healthArticleCardFeaturedSource from '@registry/medkit/health-article-card-featured/health-article-card-featured.tsx?raw'
import { DischargeSummaryPatientDemo } from '@/demos/discharge-summary-patient'
import dischargeSummaryPatientDemoSource from '@/demos/discharge-summary-patient.tsx?raw'
import dischargeSummaryPatientSource from '@registry/medkit/discharge-summary-patient/discharge-summary-patient.tsx?raw'
import { InvoiceSummaryReceiptDemo } from '@/demos/invoice-summary-receipt'
import invoiceSummaryReceiptDemoSource from '@/demos/invoice-summary-receipt.tsx?raw'
import invoiceSummaryReceiptSource from '@registry/medkit/invoice-summary-receipt/invoice-summary-receipt.tsx?raw'
import { AuditLogTableTimelineDemo } from '@/demos/audit-log-table-timeline'
import auditLogTableTimelineDemoSource from '@/demos/audit-log-table-timeline.tsx?raw'
import auditLogTableTimelineSource from '@registry/medkit/audit-log-table-timeline/audit-log-table-timeline.tsx?raw'
import { PermissionMatrixDemo } from '@/demos/permission-matrix'
import permissionMatrixDemoSource from '@/demos/permission-matrix.tsx?raw'
import permissionMatrixSource from '@registry/medkit/permission-matrix/permission-matrix.tsx?raw'
import { PermissionMatrixBoardDemo } from '@/demos/permission-matrix-board'
import permissionMatrixBoardDemoSource from '@/demos/permission-matrix-board.tsx?raw'
import permissionMatrixBoardSource from '@registry/medkit/permission-matrix-board/permission-matrix-board.tsx?raw'
import { UserListDemo } from '@/demos/user-list'
import userListDemoSource from '@/demos/user-list.tsx?raw'
import userListSource from '@registry/medkit/user-list/user-list.tsx?raw'
import { UserListCardsDemo } from '@/demos/user-list-cards'
import userListCardsDemoSource from '@/demos/user-list-cards.tsx?raw'
import userListCardsSource from '@registry/medkit/user-list-cards/user-list-cards.tsx?raw'
import { ScheduleGridAgendaDemo } from '@/demos/schedule-grid-agenda'
import scheduleGridAgendaDemoSource from '@/demos/schedule-grid-agenda.tsx?raw'
import scheduleGridAgendaSource from '@registry/medkit/schedule-grid-agenda/schedule-grid-agenda.tsx?raw'
import { FluidBalanceChartDemo } from '@/demos/fluid-balance-chart'
import fluidBalanceChartDemoSource from '@/demos/fluid-balance-chart.tsx?raw'
import fluidBalanceChartSource from '@registry/medkit/fluid-balance-chart/fluid-balance-chart.tsx?raw'
import { VitalsChartCompactDemo } from '@/demos/vitals-chart-compact'
import vitalsChartCompactDemoSource from '@/demos/vitals-chart-compact.tsx?raw'
import vitalsChartCompactSource from '@registry/medkit/vitals-chart-compact/vitals-chart-compact.tsx?raw'
import { IntakeFormStepsDemo } from '@/demos/intake-form-steps'
import intakeFormStepsDemoSource from '@/demos/intake-form-steps.tsx?raw'
import intakeFormStepsSource from '@registry/medkit/intake-form-steps/intake-form-steps.tsx?raw'
import { PatientRegistrationFormStepsDemo } from '@/demos/patient-registration-form-steps'
import patientRegistrationFormStepsDemoSource from '@/demos/patient-registration-form-steps.tsx?raw'
import patientRegistrationFormStepsSource from '@registry/medkit/patient-registration-form-steps/patient-registration-form-steps.tsx?raw'
import { AppointmentRequestStepsDemo } from '@/demos/appointment-request-steps'
import appointmentRequestStepsDemoSource from '@/demos/appointment-request-steps.tsx?raw'
import appointmentRequestStepsSource from '@registry/medkit/appointment-request-steps/appointment-request-steps.tsx?raw'
import { ForgotPasswordFormSplitDemo } from '@/demos/forgot-password-form-split'
import forgotPasswordFormSplitDemoSource from '@/demos/forgot-password-form-split.tsx?raw'
import forgotPasswordFormSplitSource from '@registry/medkit/forgot-password-form-split/forgot-password-form-split.tsx?raw'
import { ResetPasswordFormSplitDemo } from '@/demos/reset-password-form-split'
import resetPasswordFormSplitDemoSource from '@/demos/reset-password-form-split.tsx?raw'
import resetPasswordFormSplitSource from '@registry/medkit/reset-password-form-split/reset-password-form-split.tsx?raw'
import { OtpFormSplitDemo } from '@/demos/otp-form-split'
import otpFormSplitDemoSource from '@/demos/otp-form-split.tsx?raw'
import otpFormSplitSource from '@registry/medkit/otp-form-split/otp-form-split.tsx?raw'
import { AccountSetupFormSplitDemo } from '@/demos/account-setup-form-split'
import accountSetupFormSplitDemoSource from '@/demos/account-setup-form-split.tsx?raw'
import accountSetupFormSplitSource from '@registry/medkit/account-setup-form-split/account-setup-form-split.tsx?raw'
import { TwoFactorSetupWizardDemo } from '@/demos/two-factor-setup-wizard'
import twoFactorSetupWizardDemoSource from '@/demos/two-factor-setup-wizard.tsx?raw'
import twoFactorSetupWizardSource from '@registry/medkit/two-factor-setup-wizard/two-factor-setup-wizard.tsx?raw'
import { ConsentFormDocumentDemo } from '@/demos/consent-form-document'
import consentFormDocumentDemoSource from '@/demos/consent-form-document.tsx?raw'
import consentFormDocumentSource from '@registry/medkit/consent-form-document/consent-form-document.tsx?raw'
import { QuestionnaireStepperDemo } from '@/demos/questionnaire-stepper'
import questionnaireStepperDemoSource from '@/demos/questionnaire-stepper.tsx?raw'
import questionnaireStepperSource from '@registry/medkit/questionnaire-stepper/questionnaire-stepper.tsx?raw'
import { ReferralFormCompactDemo } from '@/demos/referral-form-compact'
import referralFormCompactDemoSource from '@/demos/referral-form-compact.tsx?raw'
import referralFormCompactSource from '@registry/medkit/referral-form-compact/referral-form-compact.tsx?raw'
import { PrescriptionFormSigDemo } from '@/demos/prescription-form-sig'
import prescriptionFormSigDemoSource from '@/demos/prescription-form-sig.tsx?raw'
import prescriptionFormSigSource from '@registry/medkit/prescription-form-sig/prescription-form-sig.tsx?raw'
import { ClinicalNoteCompactDemo } from '@/demos/clinical-note-compact'
import clinicalNoteCompactDemoSource from '@/demos/clinical-note-compact.tsx?raw'
import clinicalNoteCompactSource from '@registry/medkit/clinical-note-compact/clinical-note-compact.tsx?raw'
import { MessageThreadCompactDemo } from '@/demos/message-thread-compact'
import messageThreadCompactDemoSource from '@/demos/message-thread-compact.tsx?raw'
import messageThreadCompactSource from '@registry/medkit/message-thread-compact/message-thread-compact.tsx?raw'
import { InsuranceCardMemberDemo } from '@/demos/insurance-card-member'
import insuranceCardMemberDemoSource from '@/demos/insurance-card-member.tsx?raw'
import insuranceCardMemberSource from '@registry/medkit/insurance-card-member/insurance-card-member.tsx?raw'
import { SessionTimeoutDialogBannerDemo } from '@/demos/session-timeout-dialog-banner'
import sessionTimeoutDialogBannerDemoSource from '@/demos/session-timeout-dialog-banner.tsx?raw'
import sessionTimeoutDialogBannerSource from '@registry/medkit/session-timeout-dialog-banner/session-timeout-dialog-banner.tsx?raw'
import { VitalsEntryCompactDemo } from '@/demos/vitals-entry-compact'
import vitalsEntryCompactDemoSource from '@/demos/vitals-entry-compact.tsx?raw'
import vitalsEntryCompactSource from '@registry/medkit/vitals-entry-compact/vitals-entry-compact.tsx?raw'
import { GrowthChartCompactDemo } from '@/demos/growth-chart-compact'
import growthChartCompactDemoSource from '@/demos/growth-chart-compact.tsx?raw'
import growthChartCompactSource from '@registry/medkit/growth-chart-compact/growth-chart-compact.tsx?raw'
import { PatientSearchDialogDemo } from '@/demos/patient-search-dialog'
import patientSearchDialogDemoSource from '@/demos/patient-search-dialog.tsx?raw'
import patientSearchDialogSource from '@registry/medkit/patient-search-dialog/patient-search-dialog.tsx?raw'

export interface DocsProp {
  name: string
  type: string
  description: string
  required?: boolean
}

export interface DocsCategory {
  id: string
  title: string
}

/** Sidebar groups, in display order. Items name one of these by id. */
export const docsCategories: DocsCategory[] = [
  { id: 'shell', title: 'App shell' },
  { id: 'patient', title: 'Patient' },
  { id: 'clinical', title: 'Clinical data' },
  { id: 'workflow', title: 'Workflow' },
  { id: 'site', title: 'Website' },
  { id: 'account', title: 'Accounts' },
  { id: 'billing', title: 'Billing and admin' },
  { id: 'foundation', title: 'Foundation' },
  { id: 'theme', title: 'Themes' },
]

export interface DocsItem {
  /** Registry item name, as in registry.json. */
  name: string
  /** Named export in @joemark0008/medkit and in the installed file. */
  exportName: string
  title: string
  type: 'component' | 'lib' | 'theme'
  category: DocsCategory['id']
  description: string
  /** Human-readable names of what `shadcn add` pulls in alongside it. */
  dependsOn: string[]
  demo: ComponentType
  demoSource: string
  source: string
  usage: string
  props: DocsProp[]
  /**
   * Fixed preview height in px for full-page demos (shells, sidebars): the frame no longer
   * grows with the content and the preview page drops its padding.
   */
  previewHeight?: number
  /** Name of the base item this item is an alternative design of. */
  designOf?: string
  /** Short label in the Designs switcher ("Table", "Cards"). */
  design?: string
}

export const docsItems: DocsItem[] = [
  {
    name: 'patient-banner',
    exportName: 'PatientBanner',
    title: 'Patient Banner',
    design: 'Header',
    type: 'component',
    category: 'patient',
    description:
      'Patient identity header: photo, name, sex, MRN, date of birth with age, and allergy badges.',
    dependsOn: ['avatar', 'badge', 'medkit-utils'],
    demo: PatientBannerDemo,
    demoSource: patientBannerDemoSource,
    source: patientBannerSource,
    usage: `import { PatientBanner } from '@/components/patient-banner'

<PatientBanner
  patient={{
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex'],
  }}
  actions={<Button variant="outline">Edit</Button>}
/>`,
    props: [
      {
        name: 'patient',
        type: 'PatientBannerPatient (the shared Patient record)',
        description: 'Name, MRN, date of birth, optional sex, photo and allergies.',
        required: true,
      },
      { name: 'now', type: 'Date', description: 'Reference date for the age. Defaults to today.' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the banner.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'patient-banner-bar',
    exportName: 'PatientBannerBar',
    title: 'Patient Banner (bar)',
    designOf: 'patient-banner',
    design: 'Bar',
    type: 'component',
    category: 'patient',
    description:
      'The patient banner as one slim line for the top of a chart or a sticky header: name, sex and age, date of birth, MRN and status left to right, the allergies in one labelled chip, actions at the end. Wraps under the name on narrow containers.',
    dependsOn: ['avatar', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: PatientBannerBarDemo,
    demoSource: patientBannerBarDemoSource,
    source: patientBannerBarSource,
    usage: `import { PatientBannerBar } from '@/components/patient-banner-bar'

<PatientBannerBar
  variant="header"
  className="sticky top-0 z-10"
  patient={{
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex'],
  }}
  actions={<Button variant="outline" size="sm">Open chart</Button>}
/>`,
    props: [
      {
        name: 'patient',
        type: 'Patient (the shared record)',
        description: 'Name, MRN, date of birth, optional sex, photo, status and allergies.',
        required: true,
      },
      { name: 'now', type: 'Date', description: 'Reference date for the age. Defaults to today.' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the bar.' },
      {
        name: 'variant',
        type: "'default' | 'header' | 'muted'",
        description: 'Framed bar, full-bleed header with a bottom rule, or a quiet muted band.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller avatar.' },
      {
        name: 'showAvatar',
        type: 'boolean',
        description: 'Show the photo or initials. Default true.',
      },
      { name: 'loading', type: 'boolean', description: 'Show placeholder shapes.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'allergy-list',
    exportName: 'AllergyList',
    title: 'Allergy List',
    design: 'List',
    type: 'component',
    category: 'patient',
    description:
      'A patient\'s allergies and intolerances sorted by severity. Life-threatening and severe entries are prominent in words and colour; "no known allergies" and "not assessed" are explicit, distinct states.',
    dependsOn: ['badge', 'button', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: AllergyListDemo,
    demoSource: allergyListDemoSource,
    source: allergyListSource,
    usage: `import { AllergyList } from '@/components/allergy-list'

<AllergyList
  allergies={[
    { allergen: 'Penicillin', category: 'drug', severity: 'life-threatening', reactions: ['Anaphylaxis'] },
    { allergen: 'Lactose', category: 'food', type: 'intolerance', severity: 'mild', reactions: ['Bloating'] },
  ]}
  onSelect={(entry) => openAllergy(entry)}
/>

// in a banner: one line each, three shown
<AllergyList allergies={allergies} dense max={3} />

// asked and none
<AllergyList allergies={[]} status="none" recordedAt="2026-02-10" recordedBy="Dr. A. Reyes" />`,
    props: [
      {
        name: 'allergies',
        type: 'AllergyEntry[]',
        description:
          'Entries: allergen, category (drug | food | environmental | other), type (allergy | intolerance), severity (mild | moderate | severe | life-threatening), reactions, onset, note, verification (confirmed | unconfirmed | refuted), recordedAt, recordedBy, id.',
        required: true,
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'Defaults to known with entries, otherwise unknown ("not assessed"). Pass none for "no known allergies".',
      },
      {
        name: 'sort',
        type: "'severity' | 'none'",
        description: 'Defaults to severity (highest first, refuted last).',
      },
      { name: 'dense', type: 'boolean', description: 'One line per entry, no card; for banners.' },
      { name: 'max', type: 'number', description: 'Entries shown before a "Show N more" control.' },
      {
        name: 'onSelect',
        type: '(entry: AllergyEntry) => void',
        description: 'Makes rows buttons that report the entry.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Defaults to "Allergies"; omitted in dense mode unless given.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      { name: 'loading', type: 'boolean', description: 'Placeholder rows and a busy marker.' },
      {
        name: 'loadingRows',
        type: 'number',
        description: 'Placeholder rows while loading. Defaults to 3.',
      },
      {
        name: 'recordedAt / recordedBy',
        type: 'string | Date / string',
        description: 'Shown with the "no known allergies" statement.',
      },
      {
        name: '...props',
        type: 'ComponentProps<Card>',
        description: 'Forwarded to the card (or the wrapper in dense mode).',
      },
    ],
  },
  {
    name: 'allergy-list-table',
    exportName: 'AllergyListTable',
    title: 'Allergy List (table)',
    type: 'component',
    category: 'patient',
    designOf: 'allergy-list',
    design: 'Table',
    description:
      'Table design of the allergy list for reconciliation screens. The same AllergyEntry record as the list, one row per entry in the same order (highest severity first, refuted last): Allergen (with the note), Type ("Drug allergy", "Food intolerance"), Reaction, Severity in words, Recorded (onset and who recorded it, when) and Status (Confirmed, Unconfirmed, Refuted). Life-threatening rows are tinted in the critical tone and severe rows edged in the abnormal tone; refuted entries are struck through and muted. On a narrow container Type and Recorded fold under the allergen. "No known allergies" and "Allergy status not assessed" stay explicit, distinct states.',
    dependsOn: ['skeleton', 'table', 'allergy-list', 'medkit-utils', 'medkit-theme'],
    demo: AllergyListTableDemo,
    demoSource: allergyListTableDemoSource,
    source: allergyListTableSource,
    usage: `import { AllergyListTable } from '@/components/allergy-list-table'

  <AllergyListTable
    allergies={[
      { id: 'a1', allergen: 'Penicillin', category: 'drug', severity: 'life-threatening', reactions: ['Anaphylaxis'], verification: 'confirmed', onset: '2019-03-02' },
      { id: 'a2', allergen: 'Lactose', category: 'food', type: 'intolerance', severity: 'mild', verification: 'unconfirmed' },
    ]}
    selectedId={selectedId}
    onSelect={(entry) => setSelectedId(entry.id)}
    renderActions={(entry) => <Button size="sm" variant="outline">Review</Button>}
  />

  // asked, nothing known
  <AllergyListTable allergies={[]} status="none" recordedBy="Dr Reyes" />`,
    props: [
      {
        name: 'allergies',
        type: 'AllergyEntry[]',
        description:
          'The same record as allergy-list: allergen, category, type, severity, reactions, onset, note, verification, recordedAt, recordedBy. id is used for keys and selection.',
        required: true,
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'known when there are entries, otherwise unknown ("Allergy status not assessed"). none shows "No known allergies" with recordedAt/recordedBy.',
      },
      {
        name: 'sort',
        type: "'severity' | 'none'",
        description:
          'severity (default): highest first, refuted last, as in the list. none: input order.',
      },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(entry: AllergyEntry) => void',
        description: 'Makes rows interactive: click, Enter or Space.',
      },
      {
        name: 'renderActions',
        type: '(entry: AllergyEntry) => ReactNode',
        description: 'Adds an Actions column; clicks and keys inside it do not select the row.',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'recordedAt / recordedBy',
        type: 'string | Date / string',
        description: 'When and by whom "No known allergies" was recorded.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Look: framed (default), no frame for embedding, or zebra rows. Classes are exported as allergyListTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller type, tighter cells, no note, Recorded on one line.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholder rows and aria-busy.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Defaults to 4.' },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root; className is merged.',
      },
    ],
  },
  {
    name: 'patient-card',
    exportName: 'PatientCard',
    title: 'Patient Card',
    type: 'component',
    category: 'patient',
    design: 'Card',
    description:
      'Compact patient summary for lists, dashboards, search results and side panels: identity, safety flags in words (allergies, code status, precautions, alerts) and a few facts. Clickable as a whole, with an actions slot.',
    dependsOn: ['avatar', 'badge', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: PatientCardDemo,
    demoSource: patientCardDemoSource,
    source: patientCardSource,
    usage: `import { PatientCard } from '@/components/patient-card'

<PatientCard
  patient={{
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex'],
    codeStatus: 'dnr',
    precautions: ['airborne'],
    alerts: ['Falls risk'],
    primaryCareProvider: 'Dr. A. Reyes',
  }}
  onSelect={(patient) => openChart(patient)}
  actions={<Button variant="outline" size="sm">Open</Button>}
/>

// in a long list: tighter, no facts
<PatientCard patient={patient} variant="outline" dense onSelect={openChart} />`,
    props: [
      {
        name: 'patient',
        type: 'PatientCardPatient',
        description:
          'The shared Patient record plus codeStatus, precautions, alerts, primaryCareProvider, payer and contact.',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look of the card, from patientCardVariants. Default: framed card.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter spacing, smaller avatar, no date of birth line and no facts.',
      },
      {
        name: 'onSelect',
        type: '(patient) => void',
        description: 'Makes the whole card a button (click, Enter, Space).',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered at the end of the identity row; never triggers onSelect.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder shapes instead of the patient.',
      },
      {
        name: 'maxAllergies',
        type: 'number',
        description: 'Allergen names shown before "+N". Default 3.',
      },
      { name: 'now', type: 'Date', description: 'Reference date for the age. Defaults to today.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'patient-card-wristband',
    exportName: 'PatientCardWristband',
    title: 'Patient Card (wristband)',
    type: 'component',
    category: 'patient',
    designOf: 'patient-card',
    design: 'Wristband',
    description:
      'Wristband design of the patient card for positive identification at the bedside, in worklists and on label previews: the same PatientCardPatient record laid out like a hospital ID band. The name large, then MRN, date of birth with age, sex, and the neutral facts (Full code, No known allergies) on one line; the safety flags as coloured end segments, each with an icon, a one-word heading and the value (CODE DNR, ALLERGY Penicillin +2, ISOLATION Airborne, ALERT Falls risk), critical or abnormal in words and colour, in the same order and vocabulary as the card. On a narrow container the segments move under the identity. It draws no barcode: pass your own scannable one in barcode. Clickable as a whole with an actions slot.',
    dependsOn: ['avatar', 'skeleton', 'patient-card', 'medkit-utils', 'medkit-theme'],
    demo: PatientCardWristbandDemo,
    demoSource: patientCardWristbandDemoSource,
    source: patientCardWristbandSource,
    usage: `import { PatientCardWristband } from '@/components/patient-card-wristband'

<PatientCardWristband
  patient={{
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex'],
    codeStatus: 'dnr',
    precautions: ['airborne'],
    alerts: ['Falls risk'],
  }}
  barcode={<YourBarcode value="MRN-00042" />}
  actions={<Button variant="ghost" size="icon-sm" aria-label="Print label"><Printer /></Button>}
  onSelect={(patient) => openChart(patient)}
/>`,
    props: [
      {
        name: 'patient',
        type: 'PatientCardPatient',
        description:
          'The same record as patient-card: name, mrn, dateOfBirth, sex, photoUrl (shown when given), allergies, codeStatus, precautions, alerts.',
        required: true,
      },
      {
        name: 'barcode',
        type: 'ReactNode',
        description:
          'Your own scannable barcode or QR code, shown beside the identity on wide bands. The band never draws one.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered after the identity; clicks inside it do not select the band.',
      },
      {
        name: 'onSelect',
        type: '(patient) => void',
        description: 'Makes the whole band a button (click, Enter, Space).',
      },
      {
        name: 'maxAllergies',
        type: 'number',
        description: 'Allergen names in the allergy segment before "+N". Defaults to 3.',
      },
      { name: 'now', type: 'Date', description: 'Reference date for the age. Defaults to today.' },
      {
        name: 'variant',
        type: "'default' | 'plain'",
        description:
          'Look: a framed band (default) or no frame (plain). Classes are exported as patientCardWristbandVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and a smaller name.' },
      { name: 'loading', type: 'boolean', description: 'Placeholder shapes; marks the band busy.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'patient-search',
    exportName: 'PatientSearch',
    title: 'Patient Search',
    design: 'Inline',
    type: 'component',
    category: 'patient',
    description:
      'A controlled patient lookup box for the registration desk, the chart switcher and worklists, built on the shadcn command primitive. You own the query and the results (a server search with MRN and phonetic matching, or matchPatients over a client-side list); the box never filters. Each row shows the avatar, name, sex and age, MRN, date of birth and the record\'s status word, with the matched stretch of the name or MRN marked. Arrow keys move through the rows, Enter or a click picks. States are words: "Type at least 2 characters", loading placeholders, "No patients match", "N more, refine your search", and recent patients under a "Recent" heading while the query is empty. It is not a dialog or popover: compose that yourself, as the demo does.',
    dependsOn: ['avatar', 'badge', 'command', 'skeleton', 'medkit-utils'],
    demo: PatientSearchDemo,
    demoSource: patientSearchDemoSource,
    source: patientSearchSource,
    usage: `import { PatientSearch } from '@/components/patient-search'
import { matchPatients } from '@/lib/medkit'

const [query, setQuery] = useState('')
const results = useSearch(query) // your server search, or matchPatients(directory, query)

<PatientSearch
  query={query}
  onQueryChange={setQuery}
  results={results.data ?? []}
  loading={results.isLoading}
  recent={recentPatients}
  onSelect={(patient) => openChart(patient)}
/>

// inside your own dialog: no frame
<DialogContent>
  <DialogTitle className="sr-only">Switch patient</DialogTitle>
  <PatientSearch variant="plain" query={query} onQueryChange={setQuery} results={results} onSelect={pick} />
</DialogContent>

// a page header: input only until something is typed, one-line rows
<PatientSearch variant="inline" dense query={query} onQueryChange={setQuery} results={results} onSelect={pick} />`,
    props: [
      {
        name: 'results',
        type: 'Patient[]',
        description:
          'The matches you computed for the query, rendered as given: the box never filters, sorts or de-duplicates.',
        required: true,
      },
      {
        name: 'query / onQueryChange',
        type: 'string / (query: string) => void',
        description:
          'Controlled query. Omit query to let the box keep its own, starting from defaultQuery; onQueryChange still fires.',
      },
      {
        name: 'onSelect',
        type: '(patient: Patient) => void',
        description: 'Called with the picked patient on click or Enter.',
      },
      {
        name: 'recent',
        type: 'Patient[]',
        description:
          'Shown under a "Recent" heading while the query is empty (not in the inline look).',
      },
      {
        name: 'loading',
        type: 'boolean',
        description:
          'Placeholder rows (loadingRows, default 3) and aria-busy; hides the hint and the empty message.',
      },
      {
        name: 'minLength',
        type: 'number',
        description:
          'Shortest trimmed query that shows results; below it the list says "Type at least N characters". Default 2; 0 disables.',
      },
      {
        name: 'maxResults',
        type: 'number',
        description: 'Rows shown before "N more, refine your search". Default 8.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when a long-enough query has no results. Default "No patients match".',
      },
      {
        name: 'label / placeholder',
        type: 'string',
        description:
          'Accessible name of the input and list ("Search patients") and the input placeholder ("Search by name or MRN").',
      },
      {
        name: 'highlight',
        type: 'boolean',
        description:
          'Wrap the matched stretch of the name and MRN in a mark (literal, case-insensitive). Default true.',
      },
      {
        name: 'renderResult',
        type: '(patient: Patient) => ReactNode',
        description:
          'Replaces the row body; the row stays a selectable option. PatientSearchResult is the default body.',
      },
      {
        name: 'now',
        type: 'DateInput',
        description: 'Reference date for the ages. Defaults to today.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'inline'",
        description:
          'Framed box (default), no frame for your own dialog or popover, or inline: the input alone until there is a query, then the list drops below it. Classes are exported as patientSearchVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'One line per row, no avatar, no date of birth.',
      },
      {
        name: '...props',
        type: 'ComponentProps<Command>',
        description: 'Forwarded to the command root; className is merged.',
      },
    ],
  },
  {
    name: 'patient-search-dialog',
    exportName: 'PatientSearchDialog',
    title: 'Patient Search (dialog)',
    type: 'component',
    category: 'patient',
    designOf: 'patient-search',
    design: 'Dialog',
    description:
      'Command-palette design of the patient lookup: a trigger button in the header naming the selected patient (or "Search patients") with a Ctrl/⌘ K hint opens the shadcn command dialog with the search input focused. The same controlled contract as Patient Search: you own the query and the results, the rows show name, MRN, sex and age and the status word, and recent patients show on an empty query. Enter or a click picks, the dialog closes and focus returns to the trigger.',
    dependsOn: ['button', 'command', 'kbd', 'patient-search', 'medkit-utils'],
    demo: PatientSearchDialogDemo,
    demoSource: patientSearchDialogDemoSource,
    source: patientSearchDialogSource,
    usage: `import { PatientSearchDialog } from '@/components/patient-search-dialog'
  import { matchPatients } from '@/lib/medkit'

  const [query, setQuery] = useState('')
  const results = useSearch(query) // your server search, or matchPatients(directory, query)

  <PatientSearchDialog
    query={query}
    onQueryChange={setQuery}
    results={results.data ?? []}
    loading={results.isLoading}
    recent={recentPatients}
    selected={current}
    onSelect={(patient) => openChart(patient)}
    onOpenChange={(open) => !open && setQuery('')}
  />

  // a second trigger on the same page: no shortcut
  <PatientSearchDialog variant="ghost" dense shortcut={false} results={results} query={q} onQueryChange={setQ} />`,
    props: [
      {
        name: 'results',
        type: 'Patient[]',
        description: 'The matches you computed for the query, rendered as given.',
        required: true,
      },
      {
        name: 'query / defaultQuery / onQueryChange',
        type: 'string / string / (query: string) => void',
        description: 'Controlled or uncontrolled query, as in Patient Search.',
      },
      {
        name: 'onSelect',
        type: '(patient: Patient) => void',
        description:
          'Called on Enter or click; the dialog then closes and focus returns to the trigger.',
      },
      {
        name: 'selected',
        type: 'Patient | null',
        description:
          'The patient the trigger names. Omit to show the last one picked here; null shows the label.',
      },
      {
        name: 'open / defaultOpen / onOpenChange',
        type: 'boolean / boolean / (open: boolean) => void',
        description: 'Controlled or uncontrolled dialog state.',
      },
      {
        name: 'shortcut',
        type: 'string | false',
        description:
          'Letter that toggles the dialog with Ctrl (⌘ on a Mac), shown as a hint. Defaults to k; false turns it off.',
      },
      {
        name: 'recent / loading / loadingRows / emptyMessage / minLength / maxResults',
        type: 'Patient[] / boolean / number / ReactNode / number / number',
        description: 'Passed to Patient Search unchanged.',
      },
      {
        name: 'label / placeholder / highlight / now / renderResult',
        type: 'string / string / boolean / DateInput / (patient: Patient) => ReactNode',
        description:
          'Passed to Patient Search; label ("Search patients") is also the trigger text and the dialog title.',
      },
      {
        name: 'variant',
        type: "'default' | 'secondary' | 'ghost'",
        description:
          'Trigger look: outlined field (default), muted fill or ghost. Classes are exported as patientSearchDialogVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller trigger and one-line rows.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof Button>',
        description: 'Forwarded to the trigger button (the root); className is merged.',
      },
    ],
  },
  {
    name: 'patient-table',
    exportName: 'PatientTable',
    title: 'Patient Table',
    type: 'component',
    category: 'patient',
    design: 'Table',
    description:
      'Sortable patient list with identity, age, allergies, last visit and status; keyboard-accessible row selection, an optional actions column, and framed, plain, striped or grid looks with a dense mode.',
    dependsOn: ['avatar', 'badge', 'button', 'skeleton', 'table', 'medkit-utils'],
    demo: PatientTableDemo,
    demoSource: patientTableDemoSource,
    source: patientTableSource,
    usage: `import { PatientTable } from '@/components/patient-table'

<PatientTable
  patients={patients}
  selectedId={selectedId}
  onSelect={(patient) => setSelectedId(patient.id)}
  defaultSort={{ key: 'name', direction: 'asc' }}
  renderActions={(patient) => <Button size="sm" variant="outline">Open</Button>}
/>

// a long worklist: zebra rows, one line each
<PatientTable patients={patients} variant="striped" dense />

// inside your own Card: no frame
<PatientTable patients={patients} variant="plain" />`,
    props: [
      {
        name: 'patients',
        type: 'PatientTablePatient[]',
        description:
          'Rows to show: id, name, mrn, dateOfBirth, optional sex, photoUrl, allergies, lastVisit, status.',
        required: true,
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows placeholder rows and marks the table busy.',
      },
      {
        name: 'loadingRows',
        type: 'number',
        description: 'Placeholder rows while loading. Defaults to 5.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no patients. Defaults to "No patients".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped' | 'grid'",
        description:
          'Look of the table: framed card (default), no frame for embedding, zebra rows, or a shaded header with column rules. Columns and behaviour are the same in all four. Classes are exported as patientTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'One line per row: smaller type, tighter cells, no avatar, sex or date of birth. Combines with any variant.',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(patient) => void',
        description: 'Makes rows interactive: click, Enter or Space.',
      },
      {
        name: 'renderActions',
        type: '(patient) => ReactNode',
        description: 'Adds an actions column; clicks inside do not select the row.',
      },
      {
        name: 'sortable',
        type: 'boolean',
        description: 'Client-side sorting on Patient, MRN, Age and Last visit. Defaults to true.',
      },
      {
        name: 'defaultSort',
        type: 'PatientTableSort',
        description: 'Initial sort: { key, direction }.',
      },
      {
        name: 'onSortChange',
        type: '(sort) => void',
        description: 'Called when the user changes the sort.',
      },
      { name: 'now', type: 'Date', description: 'Reference date for ages. Defaults to today.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the wrapper.' },
    ],
  },
  {
    name: 'patient-table-cards',
    exportName: 'PatientTableCards',
    title: 'Patient Table (cards)',
    type: 'component',
    category: 'patient',
    designOf: 'patient-table',
    design: 'Cards',
    description:
      'Cards design of the patient table: the same patient list as a responsive grid of cards for touch screens, dashboards and narrow panels. Same Patient record as the table, so you can swap one for the other.',
    dependsOn: ['avatar', 'badge', 'skeleton', 'medkit-utils'],
    demo: PatientTableCardsDemo,
    demoSource: patientTableCardsDemoSource,
    source: patientTableCardsSource,
    usage: `import { PatientTableCards } from '@/components/patient-table-cards'

<PatientTableCards
  patients={patients}
  selectedId={selectedId}
  onSelect={(patient) => setSelectedId(patient.id)}
  renderActions={(patient) => <Button size="sm" variant="outline">Open</Button>}
/>

// a dashboard: flat tiles, small
<PatientTableCards patients={patients} variant="plain" dense />`,
    props: [
      {
        name: 'patients',
        type: 'PatientTableCardsPatient[]',
        description:
          'Cards to show: the shared Patient record (id, name, mrn, dateOfBirth, optional sex, photoUrl, allergies, lastVisit, status).',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain'",
        description:
          'Look of the cards: framed (default) or flat tiles. Classes are exported as patientTableCardsVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller cards: no avatar or detail list, allergies inline.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows placeholder cards and marks the list busy.',
      },
      {
        name: 'loadingCards',
        type: 'number',
        description: 'Placeholder cards while loading. Defaults to 6.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no patients. Defaults to "No patients".',
      },
      {
        name: 'label',
        type: 'string',
        description: 'Accessible name of the list. Defaults to "Patients".',
      },
      { name: 'selectedId', type: 'string', description: 'Card marked as selected.' },
      {
        name: 'onSelect',
        type: '(patient) => void',
        description: 'Makes cards interactive: the name becomes a button covering the card.',
      },
      {
        name: 'renderActions',
        type: '(patient) => ReactNode',
        description: 'Actions at the foot of each card; clicks inside do not select it.',
      },
      { name: 'now', type: 'Date', description: 'Reference date for ages. Defaults to today.' },
      { name: '...props', type: "ComponentProps<'ul'>", description: 'Forwarded to the list.' },
    ],
  },
  {
    name: 'vitals-card',
    exportName: 'VitalsCard',
    title: 'Vitals Card',
    type: 'component',
    category: 'clinical',
    design: 'Tiles',
    description:
      'Latest vital signs as a ruled chart: value, unit, change from the previous reading, a reference-range bar with the normal band and its limits printed under it (Sys/Dia bars for blood pressure), sparkline, and a Normal/Low/High/Critical word against overridable ranges.',
    dependsOn: ['card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: VitalsCardDemo,
    demoSource: vitalsCardDemoSource,
    source: vitalsCardSource,
    usage: `import { VitalsCard } from '@/components/vitals-card'

<VitalsCard
  takenAt="2026-12-12T08:30:00Z"
  vitals={[
    { kind: 'bloodPressure', value: { systolic: 148, diastolic: 92 } },
    { kind: 'heartRate', value: 104, previous: 92, history: [78, 82, 88, 92, 104] },
    { kind: 'spo2', value: 89, previous: 93 },
    { kind: 'temperature', value: 38.4 },
  ]}
  // paediatric or local ranges: override per card...
  definitions={{ heartRate: { range: { low: 70, high: 120 } } }}
  // ...or per reading, or pass status from your own rules
/>`,
    props: [
      {
        name: 'vitals',
        type: 'VitalReading[]',
        description:
          'Readings: kind (built-in or custom), value (number or { systolic, diastolic }), optional label, unit, takenAt, range, status, previous (shown as a signed change) and history (numbers, oldest first, drawn as a sparkline).',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Card title. Defaults to "Vital signs".' },
      {
        name: 'takenAt',
        type: 'string | Date',
        description: 'When the set was taken; shown under the title.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'definitions',
        type: 'Partial<Record<kind, Partial<VitalDefinition>>>',
        description:
          'Per-kind overrides (label, unit, range, fractionDigits) merged over the adult defaults.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows placeholder tiles and marks the card busy.',
      },
      {
        name: 'loadingTiles',
        type: 'number',
        description: 'Placeholder cells while loading. Defaults to 6.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown with no readings. Defaults to "No vitals recorded".',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone for timestamps. Defaults to the viewer's.",
      },
      { name: '...props', type: 'ComponentProps<Card>', description: 'Forwarded to the card.' },
    ],
  },
  {
    name: 'vitals-card-list',
    exportName: 'VitalsCardList',
    title: 'Vitals Card (list)',
    type: 'component',
    category: 'clinical',
    designOf: 'vitals-card',
    design: 'List',
    description:
      'List design of the vitals card for patient sidebars, chart side panels and handover lists: the same VitalReading[] as the tile card, one compact row per vital. Each row shows the label and the time taken, the value with its unit, a reference-range bar with the normal band and its limits printed under it (Sys and Dia bars for blood pressure), the signed change, a sparkline when history is given, and the status as a word (Normal, Low, High, Critical low/high) from the same assessment and overridable ranges as vitals-card, so both designs always agree. Out-of-range rows get an edge in the status tone and critical rows a soft critical surface; the word carries the meaning. On a narrow container a row wraps into three short lines. Same props as VitalsCard, so the designs swap by name.',
    dependsOn: ['card', 'skeleton', 'vitals-card', 'medkit-utils', 'medkit-theme'],
    demo: VitalsCardListDemo,
    demoSource: vitalsCardListDemoSource,
    source: vitalsCardListSource,
    usage: `import { VitalsCardList } from '@/components/vitals-card-list'

<VitalsCardList
  takenAt="2026-12-12T08:30:00Z"
  vitals={[
    { kind: 'bloodPressure', value: { systolic: 148, diastolic: 92 } },
    { kind: 'heartRate', value: 104, previous: 92, history: [78, 82, 88, 92, 104] },
    { kind: 'spo2', value: 89, previous: 93 },
    { kind: 'temperature', value: 38.4 },
  ]}
  definitions={{ heartRate: { range: { low: 70, high: 120 } } }}
/>

// inside a sidebar that already has a frame: no card chrome, tight rows
<VitalsCardList vitals={vitals} variant="flush" dense />`,
    props: [
      {
        name: 'vitals',
        type: 'VitalReading[]',
        description:
          'Readings, the same record as vitals-card: kind (built-in or custom), value (number or { systolic, diastolic }), optional label, unit, takenAt, range, status, previous (shown as a signed change) and history (numbers, oldest first, drawn as a sparkline). Input order is kept.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Card title. Defaults to "Vital signs".' },
      {
        name: 'takenAt',
        type: 'string | Date',
        description: 'When the set was taken; shown under the title.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'definitions',
        type: 'Partial<Record<kind, Partial<VitalDefinition>>>',
        description:
          'Per-kind overrides (label, unit, range, fractionDigits) merged over the adult defaults.',
      },
      {
        name: 'variant',
        type: "'default' | 'flush'",
        description:
          'Look: a framed card (default) or no card chrome for embedding in a panel (flush). Rows and behaviour are the same in both. Classes are exported as vitalsCardListVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter rows and a smaller value, no sparkline. The words and changes stay.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows placeholder rows and marks the card busy.',
      },
      {
        name: 'loadingTiles',
        type: 'number',
        description:
          'Placeholder rows while loading. Defaults to 6 (named as on VitalsCard so the designs swap).',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown with no readings. Defaults to "No vitals recorded".',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone for timestamps. Defaults to the viewer's.",
      },
      { name: '...props', type: 'ComponentProps<Card>', description: 'Forwarded to the card.' },
    ],
  },
  {
    name: 'triage-badge',
    exportName: 'TriageBadge',
    title: 'Triage Badge',
    design: 'Badge',
    type: 'component',
    category: 'workflow',
    description:
      'Acuity at a glance on ED boards, triage queues and worklists: the triage level as its number and word ("3 Urgent"), never colour alone. ESI words by default; any five-level scale by override. Levels 1-2 read as critical, 3 as abnormal, 4-5 as normal.',
    dependsOn: ['badge', 'medkit-utils', 'medkit-theme'],
    demo: TriageBadgeDemo,
    demoSource: triageBadgeDemoSource,
    source: triageBadgeSource,
    usage: `import { TriageBadge } from '@/components/triage-badge'

<TriageBadge level={3} />

// a wall board: filled
<TriageBadge level={1} variant="solid" />

// a table cell under an "Acuity" header: small, word for screen readers only
<TriageBadge level={4} dense showLabel={false} />

// a local scale
<TriageBadge
  level={2}
  scale={{ name: 'MTS', labels: { 1: 'Immediate', 2: 'Very urgent', 4: 'Standard' } }}
/>`,
    props: [
      {
        name: 'level',
        type: 'TriageLevel (1 | 2 | 3 | 4 | 5)',
        description:
          'The triage level. Words and tone come from triageLevelLabel and triageLevelStatus in medkit-utils.',
        required: true,
      },
      {
        name: 'scale',
        type: 'TriageScale',
        description:
          'Local words per level and a scale name for the tooltip. Missing words fall back to ESI; the name defaults to "ESI".',
      },
      {
        name: 'showLabel',
        type: 'boolean',
        description:
          'Show the word next to the number. When false it stays as hidden text for screen readers. Default true.',
      },
      {
        name: 'variant',
        type: "'default' | 'solid' | 'outline'",
        description:
          'Look of the badge: soft tint (default), filled with the status colour, or border and text only. Classes are exported as triageBadgeVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller badge for table cells.' },
      {
        name: '...props',
        type: "ComponentProps<'span'>",
        description: 'Forwarded to the root badge; className is merged.',
      },
    ],
  },
  {
    name: 'triage-badge-scale',
    exportName: 'TriageBadgeScale',
    title: 'Triage Badge (scale)',
    designOf: 'triage-badge',
    design: 'Scale',
    type: 'component',
    category: 'workflow',
    description:
      'The triage level shown on the whole five-level scale: the current segment filled in its tone with its number, the other levels muted, the word alongside. One image named "Triage level 3 of 5, Urgent" for assistive technology. ESI words by default; any five-level scale by override.',
    dependsOn: ['triage-badge', 'medkit-utils', 'medkit-theme'],
    demo: TriageBadgeScaleDemo,
    demoSource: triageBadgeScaleDemoSource,
    source: triageBadgeScaleSource,
    usage: `import { TriageBadgeScale } from '@/components/triage-badge-scale'

  <TriageBadgeScale level={3} />

  // a worklist cell under an "Acuity" header
  <TriageBadgeScale level={2} dense showLabel={false} />

  // a local scale
  <TriageBadgeScale
    level={2}
    variant="soft"
    scale={{ name: 'MTS', labels: { 1: 'Immediate', 2: 'Very urgent', 4: 'Standard' } }}
  />`,
    props: [
      {
        name: 'level',
        type: 'TriageLevel (1 | 2 | 3 | 4 | 5)',
        description:
          'The triage level. Words and tone come from triageLevelLabel and triageLevelStatus in medkit-utils.',
        required: true,
      },
      {
        name: 'scale',
        type: 'TriageScale',
        description:
          'Local words per level and a scale name for the tooltip. Missing words fall back to ESI; the name defaults to "ESI".',
      },
      {
        name: 'showLabel',
        type: 'boolean',
        description:
          'Show the word after the scale. When false the accessible name still states it. Default true.',
      },
      {
        name: 'variant',
        type: "'default' | 'soft' | 'outline'",
        description:
          'Joined segments with the current one filled (default), tinted with a coloured rule, or separate outlined steps. Classes are exported as triageBadgeScaleVariants and triageBadgeScaleSegmentVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller segments for table cells.' },
      {
        name: '...props',
        type: "ComponentProps<'span'>",
        description: 'Forwarded to the root span (role img); className is merged.',
      },
    ],
  },
  {
    name: 'medication-list',
    exportName: 'MedicationList',
    title: 'Medication List',
    type: 'component',
    category: 'clinical',
    design: 'List',
    description:
      'The current medications on a chart, grouped by status (active, as needed, held, discontinued). Each row shows name, dose, route and frequency, then indication, prescriber and start/stop dates. "High alert" and "Held" are words, never colour alone.',
    dependsOn: ['badge', 'button', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: MedicationListDemo,
    demoSource: medicationListDemoSource,
    source: medicationListSource,
    usage: `import { MedicationList } from '@/components/medication-list'

<MedicationList
  medications={[
    { name: 'Metformin', dose: '500 mg', route: 'PO', frequency: 'twice daily' },
    { name: 'Insulin glargine', dose: '12 units', route: 'Subcut', frequency: 'at bedtime', highAlert: true },
    { name: 'Warfarin', dose: '3 mg', route: 'PO', frequency: 'daily', status: 'held', note: 'Held before procedure' },
  ]}
  max={5}
  onSelect={(medication) => openOrder(medication)}
/>

// inside a sheet: no frame, one line per order
<MedicationList medications={medications} variant="plain" dense />`,
    props: [
      {
        name: 'medications',
        type: 'Medication[]',
        description:
          'The orders, from medkit-utils: name, dose, route, frequency, indication, prescriber, startDate, stopDate, status (active | prn | held | discontinued, default active), highAlert, note.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'status' | 'none'",
        description:
          'status (default): one labelled group per status in medicationStatusOrder, empty groups hidden. none: the input order in one list.',
      },
      {
        name: 'max',
        type: 'number',
        description:
          'Show at most this many rows, counted across groups in display order, behind a "Show N more" control.',
      },
      {
        name: 'onSelect',
        type: '(medication: Medication) => void',
        description: 'When given, each row is a button that reports its medication.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "Medications".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame for sheets and sections, or ring only. Classes are exported as medicationListVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'One line per row (name, sig, status word) and tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'medication-list-table',
    exportName: 'MedicationListTable',
    title: 'Medication List (table)',
    type: 'component',
    category: 'clinical',
    designOf: 'medication-list',
    design: 'Table',
    description:
      'Table design of the medication list for MAR-style screens, reconciliation and pharmacy review. The same Medication record as the list, in columns: Medication (with "High alert" in words and the note), Dose, Route, Frequency, Indication, Prescriber, Started, Stopped and Status ("Held" in the abnormal tone with an icon, "Discontinued" muted). One row group per status with a heading row that counts it; sortable inside groups; selectable rows; an actions column; a columns prop to hide what the screen has no room for.',
    dependsOn: ['badge', 'button', 'skeleton', 'table', 'medkit-utils', 'medkit-theme'],
    demo: MedicationListTableDemo,
    demoSource: medicationListTableDemoSource,
    source: medicationListTableSource,
    usage: `import { MedicationListTable } from '@/components/medication-list-table'

<MedicationListTable
  medications={[
    { id: 'm1', name: 'Metformin', dose: '500 mg', route: 'PO', frequency: 'twice daily', indication: 'Type 2 diabetes', prescriber: 'Dr Reyes', startDate: '2025-11-03' },
    { id: 'm2', name: 'Insulin glargine', dose: '12 units', route: 'Subcut', frequency: 'at bedtime', highAlert: true },
    { id: 'm3', name: 'Warfarin', dose: '3 mg', route: 'PO', frequency: 'daily', status: 'held', note: 'Held before procedure' },
  ]}
  selectedId={selectedId}
  onSelect={(medication) => setSelectedId(medication.id)}
  defaultSort={{ key: 'name', direction: 'asc' }}
  renderActions={(medication) => <Button size="sm" variant="outline">Open</Button>}
/>

// a side panel: no frame, one line per order, only the columns that fit
<MedicationListTable medications={medications} variant="plain" dense columns={['dose', 'route', 'frequency']} />

// an empty chart that has not been reconciled
<MedicationListTable medications={[]} status="unknown" />`,
    props: [
      {
        name: 'medications',
        type: 'Medication[]',
        description:
          'The orders, from medkit-utils (the same record as medication-list): name, dose, route, frequency, indication, prescriber, startDate, stopDate, status (active | prn | held | discontinued, default active), highAlert, note. id is used for keys and selection.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'status' | 'none'",
        description:
          'status (default): one row group per status in medicationStatusOrder, each with a heading row showing the word and the count ("Active (4)"); empty groups hidden. none: one list without heading rows.',
      },
      {
        name: 'columns',
        type: 'MedicationTableColumn[]',
        description:
          'Columns to show, rendered in the fixed order (medication, dose, route, frequency, indication, prescriber, startDate, stopDate, status). Medication and Status always show. Default: all, minus Indication when dense.',
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'Describes an empty list: known (default) shows emptyMessage; none shows "No current medications"; unknown shows "Medications not reconciled" in the abnormal tone with an icon. Rows always win over it.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped' | 'grid'",
        description:
          'Look of the table: framed card (default), no frame for embedding, zebra rows, or a shaded header with column rules. Columns and behaviour are the same in all four. Classes are exported as medicationListTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'One line per row: smaller type, tighter cells, no note, and the Indication column off unless columns names it. The High alert and status words stay.',
      },
      {
        name: 'sortable',
        type: 'boolean',
        description:
          'Client-side sorting on Medication, Started, Stopped and Status, inside each group; missing dates sort last; Status follows medicationStatusOrder. Defaults to true.',
      },
      {
        name: 'defaultSort',
        type: 'MedicationListTableSort',
        description: 'Initial sort: { key: name | startDate | stopDate | status, direction }.',
      },
      {
        name: 'onSortChange',
        type: '(sort) => void',
        description: 'Called when the user changes the sort.',
      },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(medication: Medication) => void',
        description:
          'Makes medication rows interactive: click, Enter or Space. Heading rows never are.',
      },
      {
        name: 'renderActions',
        type: '(medication: Medication) => ReactNode',
        description: 'Adds an Actions column; clicks and keys inside it do not select the row.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows placeholder rows and marks the table busy.',
      },
      {
        name: 'loadingRows',
        type: 'number',
        description: 'Placeholder rows while loading. Defaults to 5.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description:
          'Shown when there are no medications and status is known. Defaults to "No medications".',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'now',
        type: 'Date',
        description:
          'Accepted for parity with the other items; the table computes nothing from today.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the wrapper; className is merged.',
      },
    ],
  },
  {
    name: 'problem-list',
    exportName: 'ProblemList',
    title: 'Problem List',
    design: 'List',
    type: 'component',
    category: 'clinical',
    description:
      'A patient\'s conditions and diagnoses grouped by status (active, chronic, inactive, resolved) with a count per group. Each row shows the name, the code verbatim with its system ("ICD-10 E11.9"), the onset (a date or free text such as "childhood") and the severity in words. "No active problems" and "Problems not assessed" are explicit, distinct states.',
    dependsOn: ['badge', 'button', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: ProblemListDemo,
    demoSource: problemListDemoSource,
    source: problemListSource,
    usage: `import { ProblemList } from '@/components/problem-list'

<ProblemList
  problems={[
    { name: 'Type 2 diabetes', code: { system: 'ICD-10', value: 'E11.9' }, onset: '2024-06-20', status: 'chronic' },
    { name: 'Community-acquired pneumonia', onset: '2026-11-30', severity: 'severe' },
    { name: 'Fractured left radius', onset: '2025-02-14', status: 'resolved' },
  ]}
  max={5}
  onSelect={(problem) => openProblem(problem)}
/>

// assessed, nothing active
<ProblemList problems={[]} status="none" recordedAt="2026-02-10" recordedBy="Dr Reyes" />

// inside a sheet: no frame, one line per problem
<ProblemList problems={problems} dense />`,
    props: [
      {
        name: 'problems',
        type: 'Problem[]',
        description:
          'The conditions, from medkit-utils: name, code { system, value }, onset (date or free text), status (active | chronic | inactive | resolved, default active), severity (mild | moderate | severe), recordedBy, note.',
        required: true,
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'none: "No active problems" (with recordedAt / recordedBy). unknown: "Problems not assessed". Defaults to known with entries and unknown without; never to none.',
      },
      {
        name: 'groupBy',
        type: "'status' | 'none'",
        description:
          'status (default): one labelled group per status in problemStatusOrder with a count, empty groups hidden. none: one list, still sorted by status then onset.',
      },
      {
        name: 'max',
        type: 'number',
        description:
          'Show at most this many rows, counted across groups in display order, behind a "Show N more" control.',
      },
      {
        name: 'onSelect',
        type: '(problem: Problem) => void',
        description: 'When given, each row is a button that reports its problem.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "Problems".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'recordedAt / recordedBy',
        type: 'DateInput / string',
        description: 'When and by whom "No active problems" was recorded (status none).',
      },
      {
        name: 'now',
        type: 'DateInput',
        description: 'Reference date for the "N ago" after a dated onset. Defaults to today.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card (default), no frame for sheets and sections, or zebra rows for long histories. Classes are exported as problemListVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'One line per row (name, code, onset, severity word), no frame, tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'problem-list-table',
    exportName: 'ProblemListTable',
    title: 'Problem List (table)',
    type: 'component',
    category: 'clinical',
    designOf: 'problem-list',
    design: 'Table',
    description:
      'Table design of the problem list for admission, handover and coding review. The same Problem record as the list in columns: Problem (with the severity in words, "Severe" in the abnormal tone), Code (the system and value verbatim, "ICD-10 E11.9"), Status, Onset (a date with "N ago", or free text such as "childhood") and Recorded / note. One row group per status (active, chronic, inactive, resolved) with a heading row that names and counts it; newest onset first inside a group. On a narrow container Code and Recorded / note fold under the name. "No active problems" and "Problems not assessed" stay explicit, distinct states.',
    dependsOn: ['skeleton', 'table', 'problem-list', 'medkit-utils', 'medkit-theme'],
    demo: ProblemListTableDemo,
    demoSource: problemListTableDemoSource,
    source: problemListTableSource,
    usage: `import { ProblemListTable } from '@/components/problem-list-table'

  <ProblemListTable
    problems={[
      { id: 'p1', name: 'Type 2 diabetes mellitus', code: { system: 'ICD-10', value: 'E11.9' }, onset: '2018-05-10', status: 'chronic', recordedBy: 'Dr Reyes' },
      { id: 'p2', name: 'Acute kidney injury', onset: '2026-12-01', severity: 'severe', note: 'Creatinine trending down' },
      { id: 'p3', name: 'Asthma', onset: 'childhood', status: 'chronic' },
    ]}
    selectedId={selectedId}
    onSelect={(problem) => setSelectedId(problem.id)}
  />

  // assessed, nothing active
  <ProblemListTable problems={[]} status="none" recordedBy="Dr Reyes" />`,
    props: [
      {
        name: 'problems',
        type: 'Problem[]',
        description:
          'The same record as problem-list, from medkit-utils: name, code { system, value }, onset (date or free text), status (active | chronic | inactive | resolved, default active), severity, recordedBy, note. id is used for keys and selection.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'status' | 'none'",
        description:
          'status (default): one row group per status in problemStatusOrder, each with a heading row showing the word and the count ("Chronic (2)"). none: one list without heading rows.',
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'known when there are problems, otherwise unknown ("Problems not assessed"). none shows "No active problems" with recordedAt/recordedBy.',
      },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(problem: Problem) => void',
        description:
          'Makes problem rows interactive: click, Enter or Space. Heading rows never are.',
      },
      {
        name: 'renderActions',
        type: '(problem: Problem) => ReactNode',
        description: 'Adds an Actions column; clicks and keys inside it do not select the row.',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'recordedAt / recordedBy',
        type: 'DateInput / string',
        description: 'When and by whom "No active problems" was recorded.',
      },
      {
        name: 'now',
        type: 'DateInput',
        description: 'Reference date for "N ago". Defaults to today.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'grid'",
        description:
          'Look: framed (default), no frame for embedding, or a shaded header with column rules. Classes are exported as problemListTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller type, tighter cells, no note and no "N ago".',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholder rows and aria-busy.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Defaults to 4.' },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root; className is merged.',
      },
    ],
  },
  {
    name: 'immunization-list',
    exportName: 'ImmunizationList',
    title: 'Immunization List',
    design: 'List',
    type: 'component',
    category: 'clinical',
    description:
      'A patient\'s vaccination record for the chart summary, school and travel clinics and the patient portal. Doses are grouped by vaccine under a heading that counts them ("2 of 3", "2 doses", "None given"), oldest first with pending doses last; each row shows the dose label ("Dose 2 of 3", or free text such as "Booster"), the date given or "Due <date>", the record\'s status word (Given, Due, Overdue in the abnormal tone with an icon, Refused, Contraindicated and Not given muted), the site, route, lot verbatim in a monospace face, manufacturer, who gave it and the note. The header counts the statuses ("12 given · 1 due · 1 overdue"). The list never decides that a dose is overdue: the status is the record\'s own. "No immunizations recorded" and "Immunization history not available" are explicit, distinct states.',
    dependsOn: ['badge', 'button', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: ImmunizationListDemo,
    demoSource: immunizationListDemoSource,
    source: immunizationListSource,
    usage: `import { ImmunizationList } from '@/components/immunization-list'

<ImmunizationList
  immunizations={[
    { vaccine: 'Hepatitis B', date: '2023-12-01', series: { dose: 1, of: 3 }, site: 'Left deltoid', route: 'IM', lot: 'HB-2311A' },
    { vaccine: 'Hepatitis B', date: '2024-01-05', series: { dose: 2, of: 3 } },
    { vaccine: 'MMR', status: 'overdue', dueDate: '2026-02-14', series: { dose: 2, of: 2 } },
    { vaccine: 'Influenza', status: 'refused', date: '2026-10-05', doseLabel: '2026–27 season', note: 'Patient declined' },
  ]}
  max={6}
  onSelect={(dose) => openDose(dose)}
/>

// reviewed, nothing recorded
<ImmunizationList immunizations={[]} status="none" recordedAt="2026-02-10" recordedBy="Dr Reyes" />

// a side panel: one flat list, newest first, one line per dose
<ImmunizationList immunizations={record} groupBy="none" dense />`,
    props: [
      {
        name: 'immunizations',
        type: 'Immunization[]',
        description:
          'The doses, from medkit-utils: vaccine, date, dueDate, status (given | due | overdue | refused | contraindicated | not-given, default given), series { dose, of }, doseLabel, site, route, lot, manufacturer, administeredBy, note.',
        required: true,
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'none: "No immunizations recorded" (with recordedAt / recordedBy). unknown: "Immunization history not available". Defaults to known with entries and unknown without; never to none.',
      },
      {
        name: 'groupBy',
        type: "'vaccine' | 'none'",
        description:
          'vaccine (default): one labelled group per vaccine in order of first appearance, doses oldest first, pending last, with a dose count. none: one list, newest first, each row led by the vaccine name.',
      },
      {
        name: 'max',
        type: 'number',
        description:
          'Show at most this many rows, counted across groups in display order, behind a "Show N more" control.',
      },
      {
        name: 'onSelect',
        type: '(immunization: Immunization) => void',
        description: 'When given, each row is a button that reports its dose.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "Immunizations".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'recordedAt / recordedBy',
        type: 'DateInput / string',
        description: 'When and by whom "No immunizations recorded" was recorded (status none).',
      },
      {
        name: 'now',
        type: 'DateInput',
        description:
          'Reference date for the "N ago" after a given date. Defaults to today. Never turns a due dose into an overdue one.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card (default), no frame for sheets and sections, or zebra rows for long records. Classes are exported as immunizationListVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'One line per row (dose label, date, status word with icon), no frame, tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'immunization-list-grid',
    exportName: 'ImmunizationListGrid',
    title: 'Immunization List (grid)',
    designOf: 'immunization-list',
    design: 'Grid',
    type: 'component',
    category: 'clinical',
    description:
      "The vaccination record laid out like a printed vaccination card: one row per vaccine, one column per dose plus Booster. Each cell holds the date given, or the record's own word (Due, Overdue, Refused, Contraindicated, Not given) with its date, so gaps in a series stand out. Never computes that a dose is overdue.",
    dependsOn: [
      'badge',
      'button',
      'card',
      'skeleton',
      'table',
      'immunization-list',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: ImmunizationListGridDemo,
    demoSource: immunizationListGridDemoSource,
    source: immunizationListGridSource,
    usage: `import { ImmunizationListGrid } from '@/components/immunization-list-grid'

  <ImmunizationListGrid
    variant="ledger"
    title="Vaccination record"
    immunizations={[
      { vaccine: 'Hepatitis B', date: '2023-12-01', series: { dose: 1, of: 3 }, lot: 'HB-2311A' },
      { vaccine: 'Hepatitis B', date: '2024-01-05', series: { dose: 2, of: 3 } },
      { vaccine: 'MMR', status: 'overdue', dueDate: '2026-02-14', series: { dose: 2, of: 2 } },
      { vaccine: 'Tdap', status: 'due', dueDate: '2027-01-15', doseLabel: 'Booster' },
    ]}
    onSelect={(dose) => openDose(dose)}
  />`,
    props: [
      {
        name: 'immunizations',
        type: 'Immunization[] (the shared record)',
        description:
          'The doses. series.dose picks the column; a "Booster" doseLabel goes to the Booster column; other doses fill the first free column of their vaccine.',
        required: true,
      },
      {
        name: 'status',
        type: "'known' | 'none' | 'unknown'",
        description:
          'none: "No immunizations recorded" (with recordedAt / recordedBy). unknown: "Immunization history not available". Defaults to known with entries, unknown without.',
      },
      {
        name: 'minColumns',
        type: 'number',
        description: 'Show at least this many Dose columns (a blank card). Default 1.',
      },
      {
        name: 'onSelect',
        type: '(immunization: Immunization) => void',
        description:
          'When given, each dose in a cell is a button named "<vaccine>, <column>: <status>".',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the name of the region and table. Default "Immunizations".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'recordedAt / recordedBy',
        type: 'DateInput / string',
        description: 'When and by whom "No immunizations recorded" was recorded (status none).',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'ledger'",
        description:
          'Framed card with ruled rows, no frame, or every cell ruled like a printed card. Classes are exported as immunizationListGridVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter cells, no frame; lot and note move to the cell tooltip.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'lab-result-table',
    exportName: 'LabResultTable',
    title: 'Lab Result Table',
    type: 'component',
    category: 'clinical',
    design: 'Table',
    description:
      'Laboratory results for a results-review screen, grouped by panel with the collected time, specimen and lab in the heading row. Each row shows the test and its code, the value with unit (numbers right aligned, strings such as "See note" verbatim), the reference text, the record\'s flag as a word (Low/High in the abnormal tone, Critical low/high in the critical tone with an icon and a spoken "Critical result"), a status word when not final, the note and the signed change from the previous result. The table never computes a flag: flagLabResult in medkit-utils is there for consumers with validated ranges.',
    dependsOn: ['badge', 'button', 'skeleton', 'table', 'medkit-utils', 'medkit-theme'],
    demo: LabResultTableDemo,
    demoSource: labResultTableDemoSource,
    source: labResultTableSource,
    usage: `import { LabResultTable } from '@/components/lab-result-table'

<LabResultTable
  results={[
    { id: 'k', test: 'Potassium', code: 'K', value: 6.4, unit: 'mmol/L', range: { low: 3.5, high: 5.1 }, flag: 'critical-high', previous: 4.9, collectedAt: '2026-12-12T08:35:00Z', panel: 'Basic metabolic panel', specimen: 'Serum' },
    { id: 'glu', test: 'Glucose', value: 48, unit: 'mg/dL', range: { text: '70–99 fasting' }, flag: 'critical-low', collectedAt: '2026-12-12T08:35:00Z', panel: 'Basic metabolic panel' },
    { id: 'film', test: 'Blood film', value: 'See note', flag: 'abnormal', note: 'Occasional atypical lymphocytes', panel: 'Complete blood count' },
  ]}
  selectedId={selectedId}
  onSelect={(result) => setSelectedId(result.id)}
  defaultSort={{ key: 'test', direction: 'asc' }}
  timeZone="Asia/Manila"
/>

// a long report: zebra rows, one line each
<LabResultTable results={results} variant="striped" dense />

// your own validated ranges: fill the flag before rendering (opt-in)
import { flagLabResult } from '@/lib/medkit'
const flagged = results.map((r) => ({ ...r, flag: r.flag ?? flagLabResult(r.value, r.range) }))`,
    props: [
      {
        name: 'results',
        type: 'LabResult[]',
        description:
          'Rows to show, from medkit-utils: id, test, code, value (number | string), unit, range { low, high, text }, flag (normal | low | high | critical-low | critical-high | abnormal), status (final | preliminary | corrected | cancelled), collectedAt, resultedAt, previous, note, panel, specimen, lab.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'panel' | 'none'",
        description:
          'panel (default): a heading row per panel in order of first appearance, results without a panel under "Other results". none: one list without headings.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped' | 'grid'",
        description:
          'Look of the table: framed card (default), no frame for embedding, zebra rows, or a shaded header with column rules. Columns and behaviour are the same in all four. Classes are exported as labResultTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'One line per row: smaller type, tighter cells, no note or resulted time. The flag, status and change words stay. Combines with any variant.',
      },
      {
        name: 'sortable',
        type: 'boolean',
        description:
          'Client-side sorting on Test, Value and Collected, inside each panel; strings and missing times sort last. Defaults to true.',
      },
      {
        name: 'defaultSort',
        type: 'LabResultTableSort',
        description: 'Initial sort: { key: test | value | collectedAt, direction }.',
      },
      {
        name: 'onSortChange',
        type: '(sort) => void',
        description: 'Called when the user changes the sort.',
      },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(result: LabResult) => void',
        description:
          'Makes result rows interactive: click, Enter or Space. Heading rows never are.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows placeholder rows and marks the table busy.',
      },
      {
        name: 'loadingRows',
        type: 'number',
        description: 'Placeholder rows while loading. Defaults to 5.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no results. Defaults to "No results".',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone for the collected and resulted times. Defaults to the viewer's.",
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the wrapper (the native results attribute is not).',
      },
    ],
  },
  {
    name: 'lab-result-table-cards',
    exportName: 'LabResultTableCards',
    title: 'Lab Result Table (cards)',
    type: 'component',
    category: 'clinical',
    designOf: 'lab-result-table',
    design: 'Cards',
    description:
      'Cards design of the lab result table for phones, patient portals and side panels: the same LabResult record as the table, one card per test in a responsive grid (one column on phones, two from the small breakpoint, three from the large one) grouped under a heading per panel with the collected time, specimen and lab. Each card shows the test and code, a status word when not final, the value large with its unit and the signed change, the record\'s flag as a word (Low/High in the abnormal tone, Critical low/high in the critical tone with an icon, a spoken "Critical result" and a tinted card), a small reference bar with the normal band and a marker at the value when the value and both bounds are numbers (decorative: the words carry the meaning), the reference text and the note. No sorting: cards keep input order. The cards never compute a flag.',
    dependsOn: ['badge', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: LabResultTableCardsDemo,
    demoSource: labResultTableCardsDemoSource,
    source: labResultTableCardsSource,
    usage: `import { LabResultTableCards } from '@/components/lab-result-table-cards'

<LabResultTableCards
  results={[
    { id: 'k', test: 'Potassium', code: 'K', value: 6.4, unit: 'mmol/L', range: { low: 3.5, high: 5.1 }, flag: 'critical-high', previous: 4.9, collectedAt: '2026-12-12T08:35:00Z', panel: 'Basic metabolic panel', specimen: 'Serum' },
    { id: 'glu', test: 'Glucose', value: 48, unit: 'mg/dL', range: { text: '70–99 fasting' }, flag: 'critical-low', collectedAt: '2026-12-12T08:35:00Z', panel: 'Basic metabolic panel' },
    { id: 'film', test: 'Blood film', value: 'See note', flag: 'abnormal', note: 'Occasional atypical lymphocytes', panel: 'Complete blood count' },
  ]}
  selectedId={selectedId}
  onSelect={(result) => setSelectedId(result.id)}
  renderActions={(result) => <Button size="sm" variant="outline">Trend</Button>}
  timeZone="Asia/Manila"
/>

// a side panel: flat tiles, one grid, small cards
<LabResultTableCards results={results} variant="plain" dense groupBy="none" />`,
    props: [
      {
        name: 'results',
        type: 'LabResult[]',
        description:
          'Cards to show, from medkit-utils (the same record as lab-result-table): id, test, code, value (number | string), unit, range { low, high, text }, flag, status, collectedAt, previous, note, panel, specimen, lab. Input order is kept.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'panel' | 'none'",
        description:
          'panel (default): a section with a heading per panel in order of first appearance, results without a panel last under "Other results". none: one grid without headings.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain'",
        description:
          'Look of the cards: framed (default) or flat tiles with a hairline. Content and behaviour are the same in both. Classes are exported as labResultTableCardsVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'Smaller cards: the value and the flag on one line, no reference bar, no note. The reference text, change, status and critical words stay.',
      },
      { name: 'selectedId', type: 'string', description: 'Card marked as selected.' },
      {
        name: 'onSelect',
        type: '(result: LabResult) => void',
        description:
          'Makes cards interactive: the test name becomes a button that covers the card (click, Enter, Space). Headings never select.',
      },
      {
        name: 'renderActions',
        type: '(result: LabResult) => ReactNode',
        description: 'Actions at the foot of each card. Clicks inside never select the card.',
      },
      {
        name: 'label',
        type: 'string',
        description:
          'Accessible name of the grid; grouped grids add the panel name ("Lab results: Complete blood count"). Defaults to "Lab results".',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows placeholder cards and marks the root busy.',
      },
      {
        name: 'loadingCards',
        type: 'number',
        description: 'Placeholder cards while loading. Defaults to 6.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no results. Defaults to "No results".',
      },
      {
        name: 'timeZone',
        type: 'string',
        description:
          "IANA zone for the collected time in panel headings. Defaults to the viewer's.",
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description:
          'Forwarded to the root (the native results attribute is not); className is merged.',
      },
    ],
  },
  {
    name: 'appointment-card',
    exportName: 'AppointmentCard',
    title: 'Appointment Card',
    design: 'Card',
    type: 'component',
    category: 'workflow',
    description:
      "One appointment for clinic schedules, patient portals, check-in desks and provider worklists: the start, the end time and duration, the schedule's status as a word (Scheduled, Confirmed, Checked in, In progress, Completed, Cancelled, No-show; never inferred from the clock), the modality as an icon and word, the type, reason, location and provider, and the patient as a compact identity line (initials, name, MRN, age, sex) with the triage badge when the record carries an acuity. hidePatient for patient-facing screens. Clickable as a whole, with an actions slot for Check in, Reschedule or Join.",
    dependsOn: [
      'avatar',
      'badge',
      'button',
      'skeleton',
      'triage-badge',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AppointmentCardDemo,
    demoSource: appointmentCardDemoSource,
    source: appointmentCardSource,
    usage: `import { AppointmentCard } from '@/components/appointment-card'

<AppointmentCard
  appointment={{
    id: 'a3',
    start: '2026-12-12T01:00:00Z',
    end: '2026-12-12T01:15:00Z',
    status: 'checked-in',
    modality: 'in-person',
    type: 'Urgent visit',
    reason: 'Abdominal pain since last night',
    location: 'Cardiology clinic, room 4',
    provider: { name: 'L. Villanueva', role: 'Nurse practitioner' },
    patient: { name: 'Gabriela Silang', mrn: 'MRN-00088', dateOfBirth: '1963-03-19', sex: 'female', triageLevel: 3 },
  }}
  timeZone="Asia/Manila"
  onSelect={(appointment) => openAppointment(appointment)}
  actions={<Button variant="outline" size="sm">Start</Button>}
/>

// a schedule list: one row each
<AppointmentCard appointment={appointment} variant="outline" dense onSelect={openAppointment} />

// a patient portal: the patient is implicit, the join link rides in actions
<AppointmentCard
  appointment={{ start, end, status: 'confirmed', modality: 'video', type: 'Results review', provider }}
  hidePatient
  actions={<Button size="sm" asChild><a href={joinUrl}>Join video visit</a></Button>}
/>`,
    props: [
      {
        name: 'appointment',
        type: 'Appointment',
        description:
          'The shared Appointment record from medkit-utils: id, start, end, status (defaults to scheduled), modality (in-person | video | phone), type, reason, location, provider { name, role }, patient (the shared Patient plus triageLevel), note.',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look of the card, from appointmentCardVariants. Default: framed card.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'One row: start and end time of day, the patient name (or the type when hidden), the modality icon with its word for screen readers, the status word and the actions. No facts, MRN, age or sex.',
      },
      {
        name: 'hidePatient',
        type: 'boolean',
        description:
          'Leaves the patient line out and names the card by its type, for patient-facing screens.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone for the start and end times. Defaults to the viewer's.",
      },
      {
        name: 'now',
        type: 'Date',
        description:
          "Reference date for the patient's age only; never used to judge the status. Defaults to today.",
      },
      {
        name: 'onSelect',
        type: '(appointment) => void',
        description: 'Makes the whole card a button (click, Enter, Space).',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered at the end of the header row; never triggers onSelect.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder shapes instead of the appointment; actions stay.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section; className is merged.',
      },
    ],
  },
  {
    name: 'appointment-card-row',
    exportName: 'AppointmentCardRow',
    title: 'Appointment Card (row)',
    designOf: 'appointment-card',
    design: 'Row',
    type: 'component',
    category: 'workflow',
    description:
      "The appointment as one ticket-like row for dense worklists: a bold time column (start, end, duration) on the left, the patient, type, modality, location, provider and reason on one line to the right that wraps on narrow containers, and the schedule's status word and actions at the end.",
    dependsOn: [
      'badge',
      'skeleton',
      'appointment-card',
      'triage-badge',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AppointmentCardRowDemo,
    demoSource: appointmentCardRowDemoSource,
    source: appointmentCardRowSource,
    usage: `import { AppointmentCardRow } from '@/components/appointment-card-row'

  {appointments.map((appointment) => (
    <AppointmentCardRow
      key={appointment.id}
      appointment={appointment}
      variant="plain"
      timeZone="Asia/Manila"
      onSelect={openAppointment}
      actions={<Button variant="outline" size="sm">Check in</Button>}
    />
  ))}`,
    props: [
      {
        name: 'appointment',
        type: 'Appointment (the shared record)',
        description:
          'Start, end, status, modality, type, reason, location, provider, patient (with triageLevel) and note.',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Framed ticket with a tinted time stub, a plain ruled row, or border only.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter padding and a smaller time; leaves out the reason and note.',
      },
      {
        name: 'hidePatient',
        type: 'boolean',
        description: 'Leaves the patient out and names the row by its type.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone for the times. Defaults to the viewer's.",
      },
      {
        name: 'onSelect',
        type: '(appointment: Appointment) => void',
        description: 'Makes the whole row a button (click, Enter, Space).',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered at the end of the row; clicks inside do not select the row.',
      },
      { name: 'loading', type: 'boolean', description: 'Show placeholder shapes.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'encounter-timeline',
    exportName: 'EncounterTimeline',
    title: 'Encounter Timeline',
    design: 'Timeline',
    type: 'component',
    category: 'workflow',
    description:
      'A patient\'s history as a vertical timeline for the chart overview and the encounter history screen. Events are grouped by calendar day in the display zone with a sticky day heading ("12 Dec 2026"), newest first by default; each row shows the time of day, the kind as a marker icon with its word (Visit, Admission, Discharge, Procedure, Result, Note, Medication, Imaging, Referral, Other), the title, a summary clamped to two lines, the location, the clinician, the record\'s status word (Planned, In progress, Completed, Cancelled muted), a "Needs attention" badge when the record is flagged (never inferred) and tags. Rows are selectable, a kind filter and an event cap with "Show N more" shorten long histories, and the kind words and icons are exported so a screen can build its own filter.',
    dependsOn: ['badge', 'button', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: EncounterTimelineDemo,
    demoSource: encounterTimelineDemoSource,
    source: encounterTimelineSource,
    usage: `import { EncounterTimeline } from '@/components/encounter-timeline'

<EncounterTimeline
  encounters={[
    { kind: 'visit', at: '2026-12-08T01:30:00Z', title: 'Outpatient visit · Cardiology', clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' }, status: 'completed' },
    { kind: 'result', at: '2026-12-08T06:15:00Z', title: 'Troponin I', flagged: true },
    { kind: 'admission', at: '2026-12-09T00:05:00Z', title: 'Admitted · Cardiac ward', location: 'Ward 4B, bed 12' },
  ]}
  timeZone="Asia/Manila"
  onSelect={(encounter) => openEncounter(encounter)}
/>

// chart overview: the latest four events, the rest behind "Show N more"
<EncounterTimeline encounters={history} max={4} title="Recent history" />

// a side panel: no frame, one line per event, only results and imaging
<EncounterTimeline encounters={history} variant="plain" dense filter={['result', 'imaging']} />`,
    props: [
      {
        name: 'encounters',
        type: 'Encounter[]',
        description:
          'The events, from medkit-utils: kind (visit | admission | discharge | procedure | result | note | medication | imaging | referral | other), at, title, summary, location, clinician { name, role }, status (planned | in-progress | completed | cancelled), flagged, tags.',
        required: true,
      },
      {
        name: 'order',
        type: "'desc' | 'asc'",
        description:
          'desc (default): newest day first and newest event first within a day. asc: oldest first. Reported as data-order on the root.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description:
          "IANA zone for the day grouping and the times of day. Defaults to the viewer's.",
      },
      {
        name: 'filter',
        type: 'EncounterKind[]',
        description:
          'Show only these kinds; omit for all. An empty list shows nothing and reads "No encounters match the filter". Build the control from encounterKinds, encounterKindLabel and encounterKindIcon.',
      },
      {
        name: 'max',
        type: 'number',
        description:
          'Show at most this many events, counted across days in display order, behind a "Show N more" control.',
      },
      {
        name: 'onSelect',
        type: '(encounter: Encounter) => void',
        description: 'When given, each row is a button that reports its encounter.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "History".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no encounters at all. Default "No encounters recorded".',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain'",
        description:
          'Framed card (default) or no frame for sheets and page sections. Classes are exported as encounterTimelineVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'One line per event (time, kind icon with its hidden word, title, flag badge and status word) and smaller day headings.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'encounter-timeline-table',
    exportName: 'EncounterTimelineTable',
    title: 'Encounter Timeline (table)',
    designOf: 'encounter-timeline',
    design: 'Table',
    type: 'component',
    category: 'clinical',
    description:
      'The encounter history as a compact ruled table for audit-heavy review: one row per event with the time, the kind (icon and word), the title, the clinician and location and the status in words, grouped under a row header per day, newest or oldest first. The "Needs attention" flag and the statuses are the record\'s own.',
    dependsOn: [
      'badge',
      'button',
      'card',
      'skeleton',
      'table',
      'encounter-timeline',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: EncounterTimelineTableDemo,
    demoSource: encounterTimelineTableDemoSource,
    source: encounterTimelineTableSource,
    usage: `import { EncounterTimelineTable } from '@/components/encounter-timeline-table'

  <EncounterTimelineTable
    title="Audit trail"
    timeZone="Asia/Manila"
    encounters={[
      { kind: 'visit', at: '2026-12-08T01:30:00Z', title: 'Outpatient visit · Cardiology', clinician: { name: 'Dr. A. Reyes', role: 'Cardiologist' }, status: 'completed' },
      { kind: 'result', at: '2026-12-08T06:15:00Z', title: 'Troponin I', flagged: true },
    ]}
    onSelect={(encounter) => openEncounter(encounter)}
  />

  // oldest first, one tight line per event, zebra rows
  <EncounterTimelineTable encounters={history} order="asc" variant="striped" dense max={20} />`,
    props: [
      {
        name: 'encounters',
        type: 'Encounter[] (the shared record)',
        description:
          'Events from medkit-utils: kind, at, title, summary, location, clinician { name, role }, status, flagged, tags.',
        required: true,
      },
      {
        name: 'order',
        type: "'desc' | 'asc'",
        description: 'desc (default): newest day and event first. asc: oldest first.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone for the day grouping and times. Defaults to the viewer's.",
      },
      {
        name: 'filter',
        type: 'EncounterKind[]',
        description: 'Show only these kinds; omit for all.',
      },
      {
        name: 'max',
        type: 'number',
        description: 'Show at most this many events across days behind a "Show N more" control.',
      },
      {
        name: 'onSelect',
        type: '(encounter: Encounter) => void',
        description: 'When given, each event title is a button that reports the encounter.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the name of the region and table. Default "History".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown for an empty record. Default "No encounters recorded".',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card, no frame, or zebra event rows. Classes are exported as encounterTimelineTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description:
          'Tighter rows; summary and tags drop out (summary stays as the title tooltip).',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'bed-board',
    exportName: 'BedBoard',
    title: 'Bed Board',
    design: 'Grid',
    type: 'component',
    category: 'workflow',
    description:
      "A unit's beds as a grid grouped by bay. Each tile shows the bed label, its status as an icon and a word (occupied, empty, cleaning, blocked, reserved), the patient with sex and age, a triage badge, the length of stay and flags. The header counts beds per status; tiles can be selectable.",
    dependsOn: ['badge', 'card', 'skeleton', 'triage-badge', 'medkit-utils', 'medkit-theme'],
    demo: BedBoardDemo,
    demoSource: bedBoardDemoSource,
    source: bedBoardSource,
    usage: `import { BedBoard } from '@/components/bed-board'

<BedBoard
  title="Ward 3 West"
  beds={[
    {
      label: 'A1',
      bay: 'Bay A',
      patient: { name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12', sex: 'female' },
      triageLevel: 2,
      admittedAt: '2026-12-09T08:10:00Z',
      flags: ['Isolation'],
    },
    { label: 'A2', bay: 'Bay A' },
    { label: 'B1', bay: 'Bay B', status: 'cleaning' },
  ]}
  onSelect={(bed) => openBed(bed)}
/>

// a wall board: no frame, small tiles
<BedBoard beds={beds} variant="plain" dense />`,
    props: [
      {
        name: 'beds',
        type: 'Bed[]',
        description:
          'The beds, from medkit-utils: label, bay, status (occupied | empty | cleaning | blocked | reserved; defaults from the patient), patient (Patient), triageLevel, admittedAt, flags, note.',
        required: true,
      },
      {
        name: 'bays',
        type: 'string[]',
        description:
          'Bay order. Bays not listed follow in first-seen order; beds without a bay are listed last under the title.',
      },
      {
        name: 'now',
        type: 'Date',
        description:
          'Reference time for lengths of stay and ages. Defaults to now; fix it in tests.',
      },
      {
        name: 'onSelect',
        type: '(bed: Bed) => void',
        description: 'When given, each tile is a button that reports its bed.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Board title and the accessible name of the region. Default "Beds".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder tiles (loadingTiles, default 6) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame for a page that is the board, or ring only. Classes are exported as bedBoardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller tiles with a one-line patient; MRN, flags and notes are dropped.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'bed-board-table',
    exportName: 'BedBoardTable',
    title: 'Bed Board (table)',
    designOf: 'bed-board',
    design: 'Table',
    type: 'component',
    category: 'workflow',
    description:
      "The bed board as a table for a nurse station on desktop: one row per bed under bay row headers with each bay's counts. Bed, status as an icon and a word, the patient with sex, age and MRN, triage, length of stay, flags and note.",
    dependsOn: [
      'badge',
      'button',
      'card',
      'skeleton',
      'table',
      'bed-board',
      'triage-badge',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: BedBoardTableDemo,
    demoSource: bedBoardTableDemoSource,
    source: bedBoardTableSource,
    usage: `import { BedBoardTable } from '@/components/bed-board-table'

  <BedBoardTable
    title="Ward 3 West"
    beds={beds}
    bays={['Bay A', 'Bay B', 'Side rooms']}
    onSelect={(bed) => openBed(bed)}
  />

  // a full-screen station list: zebra rows, tighter
  <BedBoardTable beds={beds} variant="striped" dense />`,
    props: [
      {
        name: 'beds',
        type: 'Bed[]',
        description:
          'The same records as Bed Board, from medkit-utils: label, bay, status, patient, triageLevel, admittedAt, flags, note.',
        required: true,
      },
      {
        name: 'bays',
        type: 'readonly string[]',
        description: 'Bay order; bays not listed follow in first-seen order.',
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference time for ages and lengths of stay. Fix it in tests.',
      },
      {
        name: 'onSelect',
        type: '(bed: Bed) => void',
        description: 'When given, each bed label is a button named "Bed <label>".',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the name of the region and table. Default "Beds".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingTiles, default 6) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card (default), no frame, or no frame with zebra rows. Classes are exported as bedBoardTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter rows, the patient on one line without the MRN.',
      },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the root card.',
      },
    ],
  },
  {
    name: 'task-list',
    exportName: 'TaskList',
    title: 'Task List',
    design: 'List',
    type: 'component',
    category: 'workflow',
    description:
      'Nursing and ward tasks grouped by when they are due: overdue, due now, later, done, cancelled. Each row shows the title, kind, patient and bed, the due time, the priority as a word (Urgent, STAT) and the assignee, with a checkbox to mark it done. "Overdue" and "Due now" come from the due time and a clock you control.',
    dependsOn: ['badge', 'button', 'card', 'checkbox', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: TaskListDemo,
    demoSource: taskListDemoSource,
    source: taskListSource,
    usage: `import { TaskList } from '@/components/task-list'

<TaskList
  tasks={[
    { id: 't1', title: 'Blood cultures', kind: 'lab', patient, bed: 'A1', due: '2026-12-12T11:15:00Z', priority: 'urgent' },
    { id: 't2', title: 'Observations', kind: 'vitals', patient, bed: 'A1', due: '2026-12-12T12:45:00Z' },
    { id: 't3', title: 'Handover note', status: 'done', completedBy: 'RN Reyes' },
  ]}
  onToggle={(task, done) => markTask(task, done)}
  onSelect={(task) => openTask(task)}
/>

// a worklist in a side panel: no frame, one line per task, two hours count as "Due now"
<TaskList tasks={tasks} variant="plain" dense dueWindowMinutes={120} />`,
    props: [
      {
        name: 'tasks',
        type: 'Task[]',
        description:
          'The tasks, from medkit-utils: title, kind, patient (Patient), bed, due, priority (routine | urgent | stat), status (pending | done | cancelled), assignee, note, completedAt, completedBy.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description:
          'The clock the groups and due words are computed against. Defaults to now; fix it in tests.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Time zone for the due times. Defaults to the browser's.",
      },
      {
        name: 'dueWindowMinutes',
        type: 'number',
        description: 'How far ahead a task counts as "Due now". Default 60.',
      },
      {
        name: 'groupBy',
        type: "'bucket' | 'none'",
        description:
          'bucket (default): overdue, due now, later, done, cancelled, pending ones sorted by due time. none: the input order in one list.',
      },
      {
        name: 'max',
        type: 'number',
        description: 'Show at most this many rows behind a "Show N more" control.',
      },
      {
        name: 'onToggle',
        type: '(task: Task, done: boolean) => void',
        description:
          'When given, each row has a checkbox labelled "Mark <title> done" that reports the new state. Cancelled tasks are disabled.',
      },
      {
        name: 'onSelect',
        type: '(task: Task) => void',
        description: 'When given, each title is a button that reports its task.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "Tasks".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or ring only. Classes are exported as taskListVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'One line per task; notes and assignee are dropped.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'task-list-board',
    exportName: 'TaskListBoard',
    title: 'Task List (board)',
    designOf: 'task-list',
    design: 'Board',
    type: 'component',
    category: 'workflow',
    description:
      'The task list as a board: overdue, due now and later (then done and cancelled when they hold tasks) as columns side by side, each task a small card with the title, kind, patient and bed, the priority and due time in words, the assignee and a done checkbox. Columns stack on a narrow container and scroll sideways on a wide one.',
    dependsOn: [
      'badge',
      'button',
      'card',
      'checkbox',
      'skeleton',
      'task-list',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: TaskListBoardDemo,
    demoSource: taskListBoardDemoSource,
    source: taskListBoardSource,
    usage: `import { TaskListBoard } from '@/components/task-list-board'

  <TaskListBoard
    tasks={tasks}
    title="Ward 3 West · day shift"
    onToggle={(task, done) => markTask(task, done)}
    onSelect={(task) => openTask(task)}
  />

  // a station screen: no frame, small cards, three per column
  <TaskListBoard tasks={tasks} variant="plain" dense max={3} />`,
    props: [
      {
        name: 'tasks',
        type: 'Task[]',
        description:
          'The same records as Task List, from medkit-utils: title, kind, patient, bed, due, priority, status, assignee, note, completedAt, completedBy.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: 'The clock the columns and due words are computed against. Fix it in tests.',
      },
      { name: 'timeZone', type: 'string', description: 'Time zone for the due times.' },
      {
        name: 'dueWindowMinutes',
        type: 'number',
        description: 'How far ahead a task counts as "Due now". Default 60.',
      },
      {
        name: 'groupBy',
        type: "'bucket' | 'none'",
        description:
          'bucket (default): one column per group; overdue, due now and later always shown. none: one "All tasks" column in input order.',
      },
      {
        name: 'max',
        type: 'number',
        description: 'Show at most this many cards per column behind a "Show N more" control.',
      },
      {
        name: 'onToggle',
        type: '(task: Task, done: boolean) => void',
        description:
          'When given, each card has a checkbox labelled "Mark <title> done". Cancelled tasks are disabled.',
      },
      {
        name: 'onSelect',
        type: '(task: Task) => void',
        description: 'When given, each title is a button that reports its task.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "Tasks".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder columns (loadingRows cards each, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or ring only. Classes are exported as taskListBoardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller cards: title, patient and the due words only.',
      },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the root card.',
      },
    ],
  },
  {
    name: 'care-team-card',
    exportName: 'CareTeamCard',
    title: 'Care Team Card',
    design: 'Card',
    type: 'component',
    category: 'workflow',
    description:
      'The patient\'s care team: each member with name, role and specialty, service, phone, pager and email, and when they joined; "Primary" and "On call" as words. Primary members are listed first.',
    dependsOn: ['avatar', 'badge', 'button', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: CareTeamCardDemo,
    demoSource: careTeamCardDemoSource,
    source: careTeamCardSource,
    usage: `import { CareTeamCard } from '@/components/care-team-card'

<CareTeamCard
  members={[
    { name: 'Dr Rosa Reyes', role: 'Attending physician', specialty: 'Cardiology', contact: { pager: '4471' } },
    { name: 'Nurse Ana Bonifacio', role: 'Primary nurse', primary: true, onCall: true, contact: { phone: '+63 917 555 0100' } },
  ]}
  onSelect={(member) => openProfile(member)}
/>

// in a side panel: no frame, one line per member
<CareTeamCard members={team} variant="plain" dense />`,
    props: [
      {
        name: 'members',
        type: 'CareTeamMember[]',
        description:
          'The team, from medkit-utils: name, role, specialty, service, primary, onCall, contact { phone, pager, email }, since, photoUrl.',
        required: true,
      },
      {
        name: 'sort',
        type: "'primary' | 'none'",
        description: 'primary (default): primary members first. none: the input order.',
      },
      {
        name: 'max',
        type: 'number',
        description: 'Show at most this many members behind a "Show N more" control.',
      },
      {
        name: 'onSelect',
        type: '(member: CareTeamMember) => void',
        description: 'When given, each name is a button that reports its member.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "Care team".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or ring only. Classes are exported as careTeamCardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'One line per member with a smaller avatar; contact lines are dropped.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'care-team-card-list',
    exportName: 'CareTeamCardList',
    title: 'Care Team Card (list)',
    designOf: 'care-team-card',
    design: 'List',
    type: 'component',
    category: 'workflow',
    description:
      'The care team as a compact avatar list for side panels: name, role and service, Primary and On call in words, and an inline call link and page action on each row.',
    dependsOn: ['avatar', 'button', 'skeleton', 'care-team-card', 'medkit-utils', 'medkit-theme'],
    demo: CareTeamCardListDemo,
    demoSource: careTeamCardListDemoSource,
    source: careTeamCardListSource,
    usage: `import { CareTeamCardList } from '@/components/care-team-card-list'

  <CareTeamCardList
    members={[
      { name: 'Dr. Ana Reyes', role: 'Attending physician', specialty: 'Cardiology', primary: true, contact: { phone: '0917 555 0101' } },
      { name: 'Jose Bautista, RN', role: 'Primary nurse', onCall: true, contact: { pager: '4471' } },
    ]}
    variant="plain"
    max={4}
    onPage={(member) => sendPage(member)}
  />`,
    props: [
      {
        name: 'members',
        type: 'CareTeamMember[] (the shared record)',
        description:
          'Name, role, specialty, service, primary, onCall, contact (phone, pager), photo.',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description: 'Framed panel, a plain list, or a quiet muted band.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller avatars and tighter rows.' },
      {
        name: 'sort',
        type: "'primary' | 'none'",
        description: 'Primary members first (default), or the input order.',
      },
      { name: 'max', type: 'number', description: 'Show at most this many behind "Show N more".' },
      {
        name: 'onSelect',
        type: '(member: CareTeamMember) => void',
        description: 'Makes each name a button that reports the member.',
      },
      {
        name: 'onPage',
        type: '(member: CareTeamMember) => void',
        description:
          'Members with a pager get a Page button that reports them; without it the pager number shows as text.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading. Defaults to "Care team".' },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered at the end of the heading row.',
      },
      { name: 'loading', type: 'boolean', description: 'Show placeholder rows.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Default 3.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'order-list',
    exportName: 'OrderList',
    title: 'Order List',
    design: 'List',
    type: 'component',
    category: 'clinical',
    description:
      "A patient's orders grouped by kind (medication, lab, imaging, procedure, diet, nursing, consult) or by status. Each row shows the name and detail, the priority as a word (Urgent, STAT), the status word (Active, Pending, Held, Completed, Cancelled), who ordered it and when, and the due time. STAT orders sort first in their group.",
    dependsOn: ['badge', 'button', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: OrderListDemo,
    demoSource: orderListDemoSource,
    source: orderListSource,
    usage: `import { OrderList } from '@/components/order-list'

<OrderList
  orders={[
    { kind: 'medication', name: 'Insulin glargine 12 units', detail: 'Subcut at bedtime', priority: 'stat', status: 'active', orderedBy: 'Dr Reyes' },
    { kind: 'lab', name: 'Troponin', priority: 'urgent', status: 'active', dueAt: '2026-12-12T14:10:00Z' },
    { kind: 'imaging', name: 'Chest X-ray PA', status: 'completed' },
  ]}
  onSelect={(order) => openOrder(order)}
/>

// grouped by status, one line per order
<OrderList orders={orders} groupBy="status" variant="plain" dense />`,
    props: [
      {
        name: 'orders',
        type: 'Order[]',
        description:
          'The orders, from medkit-utils: kind, name, detail, priority (routine | urgent | stat), status (active | pending | held | completed | cancelled, default pending), orderedBy, orderedAt, dueAt, note.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'kind' | 'status' | 'none'",
        description:
          'kind (default): one group per kind in orderKinds order, the kind word hidden on rows. status: one per status. none: the input order in one list. STAT, then urgent, sort first inside a group.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Time zone for the ordered and due times. Defaults to the browser's.",
      },
      {
        name: 'max',
        type: 'number',
        description: 'Show at most this many rows behind a "Show N more" control.',
      },
      {
        name: 'onSelect',
        type: '(order: Order) => void',
        description: 'When given, each row is a button that reports its order.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "Orders".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder rows (loadingRows, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or ring only. Classes are exported as orderListVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'One line per order; the ordered-by line and notes are dropped.',
      },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'order-list-table',
    exportName: 'OrderListTable',
    title: 'Order List (table)',
    type: 'component',
    category: 'clinical',
    designOf: 'order-list',
    design: 'Table',
    description:
      'Table design of the order list for order review on rounds, at handover and in pharmacy verification. The same Order record as the list in columns: Order (name, detail and note), Kind (with its icon), Priority as a word (STAT in the critical tone, Urgent in the abnormal tone, Routine muted), Status as a word (Active, Pending, Held with an icon, Completed, Cancelled struck through), Ordered (when and by whom) and Due. Grouped by status by default, by kind or not at all, each group under a heading row that names and counts it, STAT first. On a narrow container Kind and Ordered fold under the name.',
    dependsOn: ['badge', 'skeleton', 'table', 'order-list', 'medkit-utils', 'medkit-theme'],
    demo: OrderListTableDemo,
    demoSource: orderListTableDemoSource,
    source: orderListTableSource,
    usage: `import { OrderListTable } from '@/components/order-list-table'

  <OrderListTable
    orders={[
      { id: 'o1', kind: 'imaging', name: 'Chest X-ray PA', priority: 'stat', status: 'active', orderedBy: 'Dr Santos' },
      { id: 'o2', kind: 'lab', name: 'CBC with differential', status: 'active', dueAt: '2026-12-13T06:00:00+08:00' },
      { id: 'o3', kind: 'medication', name: 'Enoxaparin 40 mg SC', detail: 'Daily', status: 'held' },
    ]}
    timeZone="Asia/Manila"
    selectedId={selectedId}
    onSelect={(order) => setSelectedId(order.id)}
    renderActions={(order) => <Button size="sm" variant="outline">Verify</Button>}
  />`,
    props: [
      {
        name: 'orders',
        type: 'Order[]',
        description:
          'The same record as order-list, from medkit-utils: kind, name, detail, priority (routine | urgent | stat, default routine), status (active | pending | held | completed | cancelled, default pending), orderedBy, orderedAt, dueAt, note. id is used for keys and selection.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'status' | 'kind' | 'none'",
        description:
          'status (default): a heading row per status in orderStatusOrder with the count ("Held (1)"). kind: one per kind. none: the input order without heading rows. STAT first inside a group.',
      },
      { name: 'timeZone', type: 'string', description: 'Time zone for the ordered and due times.' },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(order: Order) => void',
        description: 'Makes order rows interactive: click, Enter or Space. Heading rows never are.',
      },
      {
        name: 'renderActions',
        type: '(order: Order) => ReactNode',
        description: 'Adds an Actions column; clicks and keys inside it do not select the row.',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no orders. Defaults to "No orders".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Look: framed (default), no frame for embedding, or zebra rows. Classes are exported as orderListTableVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller type, tighter cells, no detail or note, Ordered on one line.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholder rows and aria-busy.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Defaults to 4.' },
      {
        name: '...props',
        type: "ComponentProps<'div'>",
        description: 'Forwarded to the root; className is merged.',
      },
    ],
  },
  {
    name: 'clinical-note',
    exportName: 'ClinicalNote',
    title: 'Clinical Note',
    design: 'Document',
    type: 'component',
    category: 'clinical',
    description:
      'One note as a document: title or kind (progress, admission, discharge, consult, procedure, nursing), author and role, time, the status as a word (Draft, Signed, Amended) with signing and cosigning lines, tags, and the sections (SOAP or any headings) with paragraphs and line breaks kept. Optionally collapsible.',
    dependsOn: ['badge', 'button', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: ClinicalNoteDemo,
    demoSource: clinicalNoteDemoSource,
    source: clinicalNoteSource,
    usage: `import { ClinicalNote } from '@/components/clinical-note'
import { soapSections } from '@/lib/medkit'

<ClinicalNote
  note={{
    kind: 'progress',
    author: 'Dr Rosa Reyes',
    authorRole: 'Attending physician',
    authoredAt: '2026-12-12T08:30:00Z',
    status: 'signed',
    signedAt: '2026-12-12T09:05:00Z',
    sections: soapSections({
      subjective: 'Feels better. Slept through the night.',
      objective: 'Afebrile, HR 72, BP 118/76.',
      assessment: 'Improving.',
      plan: 'Continue current treatment.\\nReview tomorrow.',
    }),
  }}
/>

// in a note list: no frame, compact, collapsed until opened
<ClinicalNote note={note} variant="plain" dense collapsible defaultCollapsed />`,
    props: [
      {
        name: 'note',
        type: 'ClinicalNoteRecord',
        description:
          'The note, from medkit-utils: title, kind, author, authorRole, authoredAt, status (draft | signed | amended; nothing shown when omitted), signedAt, cosigner, cosignedAt, amendedAt, tags, sections [{ heading, body }]. soapSections() builds the four SOAP sections.',
        required: true,
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Time zone for the times. Defaults to the browser's.",
      },
      {
        name: 'collapsible',
        type: 'boolean',
        description:
          'Adds a "Show note" / "Show less" control that hides the sections; the header stays.',
      },
      {
        name: 'defaultCollapsed',
        type: 'boolean',
        description: 'Start collapsed (with collapsible).',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      { name: 'loading', type: 'boolean', description: 'Placeholder shapes and aria-busy.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame for sheets and print, or ring only. Classes are exported as clinicalNoteVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter spacing and smaller text; signing lines and tags are dropped.',
      },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article; className is merged.',
      },
    ],
  },
  {
    name: 'clinical-note-compact',
    exportName: 'ClinicalNoteCompact',
    title: 'Clinical Note (compact)',
    designOf: 'clinical-note',
    design: 'Compact',
    type: 'component',
    category: 'clinical',
    description:
      'The note for lists and side panels: one header line (title or kind, author and role, time, status in words), the sections as a summary with each heading and its first line, "Show full note" to expand in place, and the signing lines at the end.',
    dependsOn: ['badge', 'button', 'skeleton', 'clinical-note', 'medkit-utils', 'medkit-theme'],
    demo: ClinicalNoteCompactDemo,
    demoSource: clinicalNoteCompactDemoSource,
    source: clinicalNoteCompactSource,
    usage: `import { ClinicalNoteCompact } from '@/components/clinical-note-compact'
  import { soapSections } from '@/lib/medkit'

  <ClinicalNoteCompact
    variant="plain"
    note={{
      kind: 'progress',
      author: 'Dr Rosa Reyes',
      authorRole: 'Attending physician',
      authoredAt: '2026-12-12T08:30:00Z',
      status: 'signed',
      signedAt: '2026-12-12T09:05:00Z',
      sections: soapSections({
        subjective: 'Feels better.\\nSlept through the night.',
        objective: 'Afebrile, HR 72, BP 118/76.',
        assessment: 'Improving.',
        plan: 'Continue current treatment.\\nReview tomorrow.',
      }),
    }}
  />`,
    props: [
      {
        name: 'note',
        type: 'ClinicalNoteRecord',
        description:
          'The same record as clinical-note: title, kind, author, authorRole, authoredAt, status, signedAt, cosigner, cosignedAt, amendedAt, tags, sections.',
        required: true,
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Time zone for the times. Defaults to the browser's.",
      },
      {
        name: 'collapsible',
        type: 'boolean',
        description:
          'Offer "Show full note" / "Show summary". Default true; false always shows the full note.',
      },
      {
        name: 'defaultCollapsed',
        type: 'boolean',
        description: 'Start on the summary. Default true.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered at the end of the header line.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholder shapes and aria-busy.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description:
          'Framed card, a plain list row or a muted side-panel surface, from clinicalNoteCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller text.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article; className is merged.',
      },
    ],
  },
  {
    name: 'vitals-chart',
    exportName: 'VitalsChart',
    title: 'Vitals Chart',
    design: 'Chart',
    type: 'component',
    category: 'clinical',
    description:
      'The trend of one vital over time on the shadcn chart primitive: a line with a point per reading, the reference range as a band, the critical bounds as dashed lines, and flagged readings in the status colour with the word (Low, High, Critical high) in the tooltip, the header and a readings table that screen readers always get. Labels, units and ranges come from the vitals-card definitions or your own.',
    dependsOn: ['chart', 'skeleton', 'table', 'vitals-card', 'medkit-utils', 'medkit-theme'],
    demo: VitalsChartDemo,
    demoSource: vitalsChartDemoSource,
    source: vitalsChartSource,
    usage: `import { VitalsChart } from '@/components/vitals-chart'

<VitalsChart
  kind="heartRate"
  points={[
    { at: '2026-12-12T08:00:00Z', value: 72 },
    { at: '2026-12-12T12:00:00Z', value: 88 },
    { at: '2026-12-12T16:00:00Z', value: 104 },
  ]}
/>

// a custom vital with its own reference range, and the readings table shown
<VitalsChart
  kind="lactate"
  label="Lactate"
  unit="mmol/L"
  range={{ high: 2, criticalHigh: 4 }}
  fractionDigits={1}
  points={lactate}
  showTable
/>

// a dashboard tile: no frame, shorter plot
<VitalsChart kind="spo2" points={spo2} variant="plain" dense />`,
    props: [
      {
        name: 'kind',
        type: 'VitalKind | string',
        description:
          'A built-in kind (label, unit, range and digits from vitalDefinitions in vitals-card) or any string for a custom vital with label, unit and range.',
        required: true,
      },
      {
        name: 'points',
        type: 'VitalPoint[]',
        description:
          'Readings { at, value, status? } in any order; sorted by time. Blood pressure is two charts (systolic and diastolic).',
        required: true,
      },
      { name: 'label', type: 'string', description: "Vital name; defaults to the definition's." },
      {
        name: 'unit',
        type: 'string',
        description: "Unit shown after values; defaults to the definition's.",
      },
      {
        name: 'range',
        type: 'VitalRange',
        description:
          "Reference range { low, high, criticalLow, criticalHigh }; the band and bounds are drawn from it. Defaults to the definition's.",
      },
      {
        name: 'fractionDigits',
        type: 'number',
        description: 'Decimal places for values and ticks.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Time zone for the axis and the table. Defaults to the browser's.",
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading and accessible name of the figure. Defaults to the label.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'showTable',
        type: 'boolean',
        description:
          'Show the readings table under the plot. It is always present for screen readers.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholder shapes and aria-busy.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame for a tile that is already framed, or ring only. Classes are exported as vitalsChartVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter plot and a one-line header.' },
      {
        name: '...props',
        type: "ComponentProps<'figure'>",
        description: 'Forwarded to the root figure; className is merged.',
      },
    ],
  },
  {
    name: 'vitals-chart-compact',
    exportName: 'VitalsChartCompact',
    title: 'Vitals Chart (compact)',
    designOf: 'vitals-chart',
    design: 'Compact',
    type: 'component',
    category: 'clinical',
    description:
      'A dashboard tile for one vital: the latest value large with its status in words and the change since the reading before, a small trend line on the reference band with flagged readings as dots, and the lowest and highest value of the period. A caption and a readings table carry the same for screen readers. Same props as Vitals Chart.',
    dependsOn: [
      'chart',
      'skeleton',
      'table',
      'vitals-chart',
      'vitals-card',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: VitalsChartCompactDemo,
    demoSource: vitalsChartCompactDemoSource,
    source: vitalsChartCompactSource,
    usage: `import { VitalsChartCompact } from '@/components/vitals-chart-compact'

  <VitalsChartCompact
    kind="heartRate"
    points={[
      { at: '2026-12-12T08:00:00Z', value: 72 },
      { at: '2026-12-12T12:00:00Z', value: 104 },
      { at: '2026-12-12T16:00:00Z', value: 96 },
    ]}
  />`,
    props: [
      {
        name: 'kind',
        type: 'VitalKind | string',
        description:
          'A built-in vital (label, unit, range from vitalDefinitions) or any string with label/unit.',
        required: true,
      },
      {
        name: 'points',
        type: 'VitalPoint[]',
        description: 'The same readings as Vitals Chart: at, value, optional status override.',
        required: true,
      },
      { name: 'label', type: 'string', description: 'Overrides the vital name.' },
      { name: 'unit', type: 'string', description: 'Overrides the unit.' },
      {
        name: 'range',
        type: 'VitalRange',
        description:
          'Overrides the reference range; the band, the statuses and "Ref" come from it.',
      },
      { name: 'fractionDigits', type: 'number', description: 'Digits after the decimal point.' },
      {
        name: 'timeZone',
        type: 'string',
        description: 'IANA zone of the times in words and the table.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: "Tile heading; the vital's label by default.",
      },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      {
        name: 'showTable',
        type: 'boolean',
        description:
          'Show the readings table under the tile (it is always there for screen readers).',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the tile.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed tile, no frame, or ring only. Classes are exported as vitalsChartCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller value and a shorter trend line.' },
      {
        name: '...props',
        type: "ComponentProps<'figure'>",
        description: 'Forwarded to the root figure.',
      },
    ],
  },
  {
    name: 'app-sidebar',
    exportName: 'AppSidebar',
    title: 'App Sidebar',
    type: 'component',
    category: 'shell',
    design: 'Sections',
    previewHeight: 560,
    description:
      "The application's primary navigation on the shadcn sidebar: grouped links with icons and counts, one level of collapsible sections, the product at the top and the signed-in user with a menu at the bottom. Collapses to icons on a desktop and opens as a drawer on a phone. Needs a SidebarProvider; the dashboard shells provide one.",
    dependsOn: ['sidebar', 'collapsible', 'dropdown-menu', 'avatar', 'tooltip', 'medkit-utils'],
    demo: AppSidebarDemo,
    demoSource: appSidebarDemoSource,
    source: appSidebarSource,
    usage: `import { AppSidebar } from '@/components/app-sidebar'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'

<SidebarProvider>
  <AppSidebar
    brand={{ name: 'MedKit Clinic', tagline: 'Ward 3', icon: Stethoscope }}
    groups={[
      {
        label: 'Clinical',
        items: [
          { id: 'patients', label: 'Patients', href: '/patients', icon: Users, badge: 28 },
          { id: 'results', label: 'Results', icon: FlaskConical, items: [
            { id: 'labs', label: 'Labs', href: '/results/labs' },
          ] },
        ],
      },
    ]}
    user={{ name: 'Dr. A. Reyes', role: 'Attending' }}
    userMenu={[{ id: 'signout', label: 'Sign out' }]}
    activeId="patients"
    onNavigate={(item, event) => { event.preventDefault(); navigate(item.href) }}
  />
  <SidebarInset>
    <SidebarTrigger />
    …
  </SidebarInset>
</SidebarProvider>

// floating card, small rows
<AppSidebar variant="floating" dense … />`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'Name, tagline, icon and optional href shown at the top.',
        required: true,
      },
      {
        name: 'groups',
        type: 'NavGroup[]',
        description:
          'Groups of NavItems: id, label, href, icon, badge, items (one level), disabled.',
        required: true,
      },
      {
        name: 'user',
        type: 'AppUser',
        description: 'Signed-in person in the footer, with a menu of userMenu items.',
      },
      { name: 'userMenu', type: 'NavItem[]', description: 'Items of the user menu.' },
      {
        name: 'activeId',
        type: 'string',
        description: 'Id of the current item: marked aria-current and highlighted.',
      },
      {
        name: 'onNavigate',
        type: '(item, event) => void',
        description:
          'Called on activation of any item; links keep their href, so call preventDefault for a router.',
      },
      {
        name: 'collapsible',
        type: "'icon' | 'offcanvas' | 'none'",
        description: 'How it collapses. Default: icon.',
      },
      {
        name: 'variant',
        type: "'default' | 'floating' | 'inset'",
        description: 'Look, from appSidebarVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and shorter rows.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof Sidebar>',
        description: 'Forwarded to the shadcn Sidebar (side, className).',
      },
    ],
  },
  {
    name: 'app-sidebar-rail',
    exportName: 'AppSidebarRail',
    title: 'App Sidebar (rail)',
    type: 'component',
    category: 'shell',
    designOf: 'app-sidebar',
    design: 'Rail',
    previewHeight: 560,
    description:
      'Rail design of the app sidebar: a narrow column of icon-only items that never expands, for monitor walls, kiosks and tablets. Labels live in tooltips and accessible names; groups are separated by rules; sub-items are not shown.',
    dependsOn: ['sidebar', 'dropdown-menu', 'avatar', 'tooltip', 'medkit-utils'],
    demo: AppSidebarRailDemo,
    demoSource: appSidebarRailDemoSource,
    source: appSidebarRailSource,
    usage: `import { AppSidebarRail } from '@/components/app-sidebar-rail'

<SidebarProvider>
  <AppSidebarRail brand={brand} groups={groups} user={user} activeId="patients" onNavigate={go} />
  <SidebarInset>…</SidebarInset>
</SidebarProvider>

// a floating rail
<AppSidebarRail variant="floating" … />`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'Icon tile at the top, named by brand.name.',
        required: true,
      },
      {
        name: 'groups',
        type: 'NavGroup[]',
        description: 'Top-level items of each group; sub-items are ignored.',
        required: true,
      },
      {
        name: 'user',
        type: 'AppUser',
        description: 'Avatar at the bottom with a menu of userMenu items.',
      },
      { name: 'userMenu', type: 'NavItem[]', description: 'Items of the user menu.' },
      {
        name: 'activeId',
        type: 'string',
        description: 'Id of the current item: marked aria-current and highlighted.',
      },
      {
        name: 'onNavigate',
        type: '(item, event) => void',
        description:
          'Called on activation of any item; links keep their href, so call preventDefault for a router.',
      },
      {
        name: 'variant',
        type: "'default' | 'floating' | 'plain'",
        description: 'Look, from appSidebarRailVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller buttons.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof Sidebar>',
        description: 'Forwarded to the shadcn Sidebar.',
      },
    ],
  },
  {
    name: 'app-sidebar-patient',
    exportName: 'AppSidebarPatient',
    title: 'App Sidebar (patient)',
    type: 'component',
    category: 'shell',
    designOf: 'app-sidebar',
    design: 'Patient',
    previewHeight: 560,
    description:
      "Patient design of the app sidebar for the chart: the patient at the top (avatar, name, MRN, age, sex and an explicit allergy line), the chart's sections with counts, a way back to the list and the signed-in user. Same Patient record as the other patient items.",
    dependsOn: ['sidebar', 'avatar', 'tooltip', 'app-sidebar', 'medkit-utils', 'medkit-theme'],
    demo: AppSidebarPatientDemo,
    demoSource: appSidebarPatientDemoSource,
    source: appSidebarPatientSource,
    usage: `import { AppSidebarPatient } from '@/components/app-sidebar-patient'

<SidebarProvider>
  <AppSidebarPatient
    patient={patient}
    sections={[
      { id: 'summary', label: 'Summary', href: '/chart/' + patient.id, icon: ClipboardList },
      { id: 'meds', label: 'Medications', href: '/chart/' + patient.id + '/meds', icon: Pill, badge: 6 },
    ]}
    activeId="summary"
    backHref="/patients"
    user={user}
  />
  <SidebarInset>…</SidebarInset>
</SidebarProvider>`,
    props: [
      {
        name: 'patient',
        type: 'Patient',
        description: 'The shared Patient record: name, mrn, dateOfBirth, sex, photoUrl, allergies.',
        required: true,
      },
      { name: 'sections', type: 'NavItem[]', description: 'Chart sections; badge is the count.' },
      {
        name: 'sectionsLabel',
        type: 'string',
        description: 'Heading of the sections. Default: Chart.',
      },
      {
        name: 'activeId',
        type: 'string',
        description: 'Id of the current item: marked aria-current and highlighted.',
      },
      {
        name: 'onNavigate',
        type: '(item, event) => void',
        description:
          'Called on activation of any item; links keep their href, so call preventDefault for a router.',
      },
      {
        name: 'onBack',
        type: '(event) => void',
        description: 'Back control handler; a button when no backHref.',
      },
      { name: 'backHref', type: 'string', description: 'Makes the back control a link.' },
      { name: 'backLabel', type: 'string', description: 'Default: Back to patients.' },
      {
        name: 'user',
        type: 'AppUser',
        description: 'Signed-in person with a menu of userMenu items.',
      },
      { name: 'now', type: 'Date', description: 'Reference date for the age. Defaults to today.' },
      {
        name: 'collapsible',
        type: "'icon' | 'offcanvas' | 'none'",
        description: 'How it collapses. Default: icon.',
      },
      {
        name: 'variant',
        type: "'default' | 'floating' | 'inset'",
        description: 'Look, from appSidebarPatientVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and shorter rows.' },
    ],
  },
  {
    name: 'dashboard-shell',
    exportName: 'DashboardShell',
    title: 'Dashboard Shell',
    type: 'component',
    category: 'shell',
    design: 'Sidebar',
    previewHeight: 560,
    description:
      'The page frame of an application: your sidebar on the left, a header with the sidebar toggle, breadcrumbs, the page title and page actions, and the content in main. Provides the SidebarProvider.',
    dependsOn: ['sidebar', 'breadcrumb', 'separator', 'medkit-utils'],
    demo: DashboardShellDemo,
    demoSource: dashboardShellDemoSource,
    source: dashboardShellSource,
    usage: `import { DashboardShell } from '@/components/dashboard-shell'
import { AppSidebar } from '@/components/app-sidebar'

<DashboardShell
  sidebar={<AppSidebar brand={brand} groups={groups} user={user} activeId="patients" />}
  crumbs={[{ label: 'Ward 3', href: '/ward-3' }, { label: 'Today' }]}
  title="Ward dashboard"
  actions={<Button size="sm">New patient</Button>}
>
  <StatCard stat={census} />
  <PatientTable patients={patients} />
</DashboardShell>

// content in a rounded panel, pair with an inset sidebar
<DashboardShell variant="inset" sidebar={<AppSidebar variant="inset" … />}>…</DashboardShell>`,
    props: [
      { name: 'sidebar', type: 'ReactNode', description: 'An AppSidebar or any shadcn Sidebar.' },
      {
        name: 'crumbs',
        type: 'Crumb[]',
        description: 'Breadcrumb trail; the last one is the current page.',
      },
      { name: 'title', type: 'ReactNode', description: 'Page heading (h1) in the header.' },
      { name: 'actions', type: 'ReactNode', description: 'Page actions at the end of the header.' },
      { name: 'children', type: 'ReactNode', description: 'Page content, inside main.' },
      {
        name: 'defaultOpen',
        type: 'boolean',
        description: 'Whether the sidebar starts open. Default: true.',
      },
      {
        name: 'variant',
        type: "'default' | 'inset' | 'contained'",
        description: 'Look, from dashboardShellVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter header and tighter padding.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof SidebarProvider>',
        description: 'Forwarded to the provider (open, onOpenChange, className).',
      },
    ],
  },
  {
    name: 'dashboard-shell-topnav',
    exportName: 'DashboardShellTopnav',
    title: 'Dashboard Shell (top nav)',
    type: 'component',
    category: 'shell',
    designOf: 'dashboard-shell',
    design: 'Top nav',
    previewHeight: 560,
    description:
      'Top-nav design of the dashboard shell: a horizontal navigation bar with brand, items and the user instead of a sidebar, for small applications and portals. Items move into a drawer on small screens; optional breadcrumbs, title and actions row; content in main.',
    dependsOn: ['sheet', 'dropdown-menu', 'avatar', 'button', 'dashboard-shell', 'medkit-utils'],
    demo: DashboardShellTopnavDemo,
    demoSource: dashboardShellTopnavDemoSource,
    source: dashboardShellTopnavSource,
    usage: `import { DashboardShellTopnav } from '@/components/dashboard-shell-topnav'

<DashboardShellTopnav
  brand={{ name: 'MedKit Clinic', href: '/', icon: Stethoscope }}
  items={[
    { id: 'patients', label: 'Patients', href: '/patients', icon: Users },
    { id: 'schedule', label: 'Schedule', href: '/schedule', icon: CalendarDays },
  ]}
  user={user}
  activeId="patients"
  crumbs={[{ label: 'Ward 3', href: '/ward-3' }, { label: 'Today' }]}
  title="Ward dashboard"
>
  …
</DashboardShellTopnav>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'Brand at the start of the bar; a link when it has an href.',
        required: true,
      },
      { name: 'items', type: 'NavItem[]', description: 'Navigation items (flat).', required: true },
      { name: 'user', type: 'AppUser', description: 'User menu at the end of the bar.' },
      { name: 'userMenu', type: 'NavItem[]', description: 'Items of the user menu.' },
      {
        name: 'activeId',
        type: 'string',
        description: 'Id of the current item: marked aria-current and highlighted.',
      },
      {
        name: 'onNavigate',
        type: '(item, event) => void',
        description:
          'Called on activation of any item; links keep their href, so call preventDefault for a router.',
      },
      { name: 'crumbs', type: 'Crumb[]', description: 'Breadcrumb trail in the page row.' },
      { name: 'title', type: 'ReactNode', description: 'Page heading (h1) in the page row.' },
      { name: 'actions', type: 'ReactNode', description: 'Page actions in the page row.' },
      { name: 'children', type: 'ReactNode', description: 'Page content, inside main.' },
      {
        name: 'variant',
        type: "'default' | 'inset' | 'contained'",
        description: 'Look, from dashboardShellTopnavVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter bars and tighter padding.' },
    ],
  },
  {
    name: 'dashboard-shell-split',
    exportName: 'DashboardShellSplit',
    title: 'Dashboard Shell (split)',
    type: 'component',
    category: 'shell',
    designOf: 'dashboard-shell',
    design: 'Split',
    previewHeight: 560,
    description:
      'Split design of the dashboard shell: sidebar, header, then a list pane beside a detail pane, the worklist-and-chart layout. The list stacks above the detail on narrow screens.',
    dependsOn: ['sidebar', 'separator', 'dashboard-shell', 'medkit-utils'],
    demo: DashboardShellSplitDemo,
    demoSource: dashboardShellSplitDemoSource,
    source: dashboardShellSplitSource,
    usage: `import { DashboardShellSplit } from '@/components/dashboard-shell-split'

<DashboardShellSplit
  sidebar={<AppSidebarRail brand={brand} groups={groups} activeId="patients" />}
  crumbs={[{ label: 'Ward 3', href: '/ward-3' }, { label: 'Worklist' }]}
  listTitle="Patients on the ward"
  list={<ul>{patients.map((p) => <li key={p.id}><PatientCard patient={p} variant="plain" dense onSelect={open} /></li>)}</ul>}
>
  {selected ? <PatientBanner patient={selected} /> : undefined}
</DashboardShellSplit>`,
    props: [
      { name: 'list', type: 'ReactNode', description: 'Content of the list pane.', required: true },
      {
        name: 'listTitle',
        type: 'string',
        description: 'Names and heads the list pane.',
        required: true,
      },
      { name: 'listActions', type: 'ReactNode', description: 'Controls in the list pane heading.' },
      {
        name: 'children',
        type: 'ReactNode',
        description: 'The detail; emptyDetail shows when absent.',
      },
      {
        name: 'emptyDetail',
        type: 'ReactNode',
        description: 'Placeholder text. Default: Select an item to see its details.',
      },
      {
        name: 'sidebar',
        type: 'ReactNode',
        description: 'An AppSidebar, a rail, or any shadcn Sidebar.',
      },
      { name: 'crumbs', type: 'Crumb[]', description: 'Breadcrumb trail in the header.' },
      { name: 'title', type: 'ReactNode', description: 'Page heading in the header.' },
      { name: 'actions', type: 'ReactNode', description: 'Page actions at the end of the header.' },
      {
        name: 'variant',
        type: "'default' | 'inset' | 'contained'",
        description: 'Look, from dashboardShellSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter header and tighter padding.' },
    ],
  },
  {
    name: 'stat-card',
    exportName: 'StatCard',
    title: 'Stat Card',
    type: 'component',
    category: 'shell',
    design: 'Tile',
    description:
      'One KPI figure for a dashboard tile, read against what it should be: the label and the tone as a word (Normal, Attention, Critical) on top, the figure large with its unit, the change as a chip with a trend icon and its period, and a meter that fills to the value against a capacity (24 of 28 beds) or marks a target (42 min against 30) with both in words underneath, and a hint. Tiles that need attention get a rule along the top edge in the tone colour. The whole tile is a button when onSelect is given.',
    dependsOn: ['card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: StatCardDemo,
    demoSource: statCardDemoSource,
    source: statCardSource,
    usage: `import { StatCard } from '@/components/stat-card'

// against a capacity: the meter fills to 24 of 28
<StatCard stat={{ label: 'Patients on the ward', value: 24, unit: 'beds', max: 28, delta: 2, deltaLabel: 'since 08:00' }} />

// against a target: a tick and "Target 30 min" on the meter
<StatCard
  stat={{ label: 'Mean ED wait', value: 42, unit: 'min', target: 30, delta: 6, deltaLabel: 'vs last week', tone: 'critical' }}
  onSelect={() => navigate('/ed')}
/>`,
    props: [
      {
        name: 'stat',
        type: 'Stat',
        description:
          'label, value (number or string), unit, delta, deltaLabel, trend, tone (neutral | normal | abnormal | critical), hint, max (capacity: draws a meter from 0 to max) and target (a labelled tick on the meter). The meter needs a numeric value.',
        required: true,
      },
      {
        name: 'onSelect',
        type: '(stat) => void',
        description: 'Makes the tile a button (click, Enter, Space).',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the figure.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from statCardVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter padding and a smaller figure.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the root card.',
      },
    ],
  },
  {
    name: 'stat-card-strip',
    exportName: 'StatCardStrip',
    title: 'Stat Card (strip)',
    type: 'component',
    category: 'shell',
    designOf: 'stat-card',
    design: 'Strip',
    description:
      "Strip design of the stat card for the top of ward and ED dashboards: several Stat figures in one card divided by hairline rules instead of separate tiles. One row on wide containers, three columns from medium, two on narrow ones. Each cell has the tile's content, built from the same parts: label and tone word, the figure, the change chip, the meter against capacity or target, and the hint. Cells can be selected (the label is a button covering the cell) and the selected one is marked.",
    dependsOn: ['card', 'skeleton', 'stat-card', 'medkit-utils', 'medkit-theme'],
    demo: StatCardStripDemo,
    demoSource: statCardStripDemoSource,
    source: statCardStripSource,
    usage: `import { StatCardStrip } from '@/components/stat-card-strip'

<StatCardStrip
  title="Ward 4B"
  stats={[
    { id: 'census', label: 'Patients on the ward', value: 24, unit: 'beds', max: 28, delta: 2, deltaLabel: 'since 08:00' },
    { id: 'free', label: 'Beds free', value: 4, delta: -2, tone: 'abnormal' },
    { id: 'wait', label: 'Mean ED wait', value: 42, unit: 'min', target: 30, tone: 'critical' },
  ]}
  selectedId={selectedId}
  onSelect={(stat) => setSelectedId(stat.id)}
/>`,
    props: [
      {
        name: 'stats',
        type: 'Stat[]',
        description: 'Figures, the same record as stat-card. Input order is kept.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Optional heading above the cells.' },
      {
        name: 'label',
        type: 'string',
        description: 'Accessible name of the list. Defaults to "Key figures".',
      },
      {
        name: 'onSelect',
        type: '(stat) => void',
        description: 'Makes cells selectable: the label becomes a button that covers the cell.',
      },
      {
        name: 'selectedId',
        type: 'string',
        description: 'Cell marked as current, matched on id (or label when there is no id).',
      },
      {
        name: 'variant',
        type: "'default' | 'plain'",
        description:
          'Look: a framed card (default) or no card chrome (plain). Classes are exported as statCardStripVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter cells and a smaller figure.' },
      { name: 'loading', type: 'boolean', description: 'Placeholder cells; marks the strip busy.' },
      {
        name: 'loadingStats',
        type: 'number',
        description: 'Placeholder cells while loading. Defaults to 4.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown with no stats. Defaults to "No figures to show".',
      },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the root card.',
      },
    ],
  },
  {
    name: 'site-header',
    exportName: 'SiteHeader',
    title: 'Site Header',
    design: 'Bar',
    type: 'component',
    category: 'site',
    description:
      'A clinic site\'s top bar: brand, main navigation with one level of dropdown sub-items, the phone as a call link, an emergency line in words and a "Book an appointment" call to action. Below the md breakpoint the navigation, phone and call to action move into a drawer behind an "Open menu" button.',
    dependsOn: ['button', 'navigation-menu', 'sheet', 'medkit-utils', 'medkit-theme'],
    demo: SiteHeaderDemo,
    demoSource: siteHeaderDemoSource,
    source: siteHeaderSource,
    usage: `import { SiteHeader } from '@/components/site-header'

<SiteHeader
  sticky
  brand={{ name: 'Sampaguita Medical Center', icon: HeartPulse, href: '/' }}
  items={[
    { id: 'services', label: 'Services', href: '/services' },
    { id: 'doctors', label: 'Doctors', href: '/doctors' },
    {
      id: 'patients',
      label: 'For patients',
      items: [
        { id: 'hours', label: 'Hours and locations', href: '/locations' },
        { id: 'insurance', label: 'Insurance', href: '/insurance' },
      ],
    },
  ]}
  phone="+63 900 000 0000"
  emergency={{ phone: '+63 900 000 0911' }}
  cta={{ label: 'Book an appointment', href: '/book' }}
  currentId="doctors"
/>`,
    props: [
      {
        name: 'brand',
        type: 'SiteBrand',
        description:
          'name, tagline, icon, href, logoUrl, logoAlt. A logo image replaces the icon and name.',
        required: true,
      },
      {
        name: 'items',
        type: 'NavItem[]',
        description: 'Main navigation; an item with items opens a dropdown of them.',
        required: true,
      },
      { name: 'phone', type: 'string', description: 'Main number, shown as a "Call" link.' },
      {
        name: 'emergency',
        type: '{ label?, phone }',
        description:
          'A separate emergency line, shown with the word "Emergency" (or label) in the critical tone.',
      },
      {
        name: 'cta',
        type: '{ label, href }',
        description: 'The call to action, a link styled as the primary button.',
      },
      {
        name: 'currentId',
        type: 'string',
        description: 'Id of the current page, marked with aria-current.',
      },
      {
        name: 'sticky',
        type: 'boolean',
        description: 'Keep the bar at the top while the page scrolls.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered before the call to action.' },
      {
        name: 'onNavigate',
        type: '(item, event) => void',
        description: 'Called when an item is chosen; preventDefault to route client-side.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from siteHeaderVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter bar, smaller brand.' },
      {
        name: '...props',
        type: "ComponentProps<'header'>",
        description: 'Forwarded to the root header.',
      },
    ],
  },
  {
    name: 'site-header-centered',
    exportName: 'SiteHeaderCentered',
    title: 'Site Header (centered)',
    designOf: 'site-header',
    design: 'Centered',
    type: 'component',
    category: 'site',
    description:
      'Centred design of the site header: the brand centred on its own row with the phone on one side and the emergency line and call to action on the other, the main navigation centred on a row below with the same dropdowns. Below the md breakpoint it collapses into the same drawer behind an "Open menu" button. Same props as Site Header.',
    dependsOn: ['button', 'navigation-menu', 'sheet', 'medkit-utils', 'medkit-theme'],
    demo: SiteHeaderCenteredDemo,
    demoSource: siteHeaderCenteredDemoSource,
    source: siteHeaderCenteredSource,
    usage: `import { SiteHeaderCentered } from '@/components/site-header-centered'

  <SiteHeaderCentered
    sticky
    brand={{ name: 'Sampaguita Medical Center', tagline: 'Care for every family', icon: HeartPulse, href: '/' }}
    items={[
      { id: 'services', label: 'Services', href: '/services' },
      { id: 'doctors', label: 'Doctors', href: '/doctors' },
      {
        id: 'patients',
        label: 'For patients',
        items: [
          { id: 'hours', label: 'Hours and locations', href: '/locations' },
          { id: 'insurance', label: 'Insurance', href: '/insurance' },
        ],
      },
    ]}
    phone="+63 900 000 0000"
    emergency={{ phone: '+63 900 000 0911' }}
    cta={{ label: 'Book an appointment', href: '/book' }}
    currentId="doctors"
  />`,
    props: [
      {
        name: 'brand',
        type: 'SiteBrand',
        description:
          'name, tagline, icon, href, logoUrl, logoAlt. Centred on the top row; a logo image replaces the icon and name.',
        required: true,
      },
      {
        name: 'items',
        type: 'NavItem[]',
        description:
          'Main navigation, centred below the brand; an item with items opens a dropdown.',
        required: true,
      },
      {
        name: 'phone',
        type: 'string',
        description: 'Main number, a "Call" link on the start side.',
      },
      {
        name: 'emergency',
        type: '{ label?, phone }',
        description:
          'A separate emergency line on the end side, with the word "Emergency" (or label) in the critical tone.',
      },
      {
        name: 'cta',
        type: '{ label, href }',
        description: 'The call to action, a link styled as the primary button.',
      },
      {
        name: 'currentId',
        type: 'string',
        description: 'Id of the current page, marked with aria-current.',
      },
      {
        name: 'sticky',
        type: 'boolean',
        description: 'Keep the header at the top while the page scrolls.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered before the call to action.' },
      {
        name: 'onNavigate',
        type: '(item, event) => void',
        description: 'Called when an item is chosen; preventDefault to route client-side.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Look, from siteHeaderCenteredVariants; plain also drops the rule between the rows.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter rows, smaller brand.' },
      {
        name: '...props',
        type: "ComponentProps<'header'>",
        description: 'Forwarded to the root header.',
      },
    ],
  },
  {
    name: 'clinic-hero',
    exportName: 'ClinicHero',
    title: 'Clinic Hero',
    design: 'Split',
    type: 'component',
    category: 'site',
    description:
      'The landing section of a clinic site: eyebrow, headline as the page h1, supporting copy, primary and secondary call-to-action links, a few facts, an image or any media, and a trust line of accreditations. The copy is yours; the block makes no claim of its own.',
    dependsOn: ['button', 'medkit-utils'],
    demo: ClinicHeroDemo,
    demoSource: clinicHeroDemoSource,
    source: clinicHeroSource,
    usage: `import { ClinicHero } from '@/components/clinic-hero'

<ClinicHero
  eyebrow="Family medicine in Quezon City"
  headline="Care for every family, close to home"
  copy="Same-week appointments, extended hours and doctors who take time to listen."
  primaryAction={{ label: 'Book an appointment', href: '/book', icon: CalendarCheck }}
  secondaryAction={{ label: 'See our services', href: '/services' }}
  facts={[{ label: 'Open today', value: '08:00–17:00' }]}
  accreditations={[{ label: 'DOH licensed' }, { label: 'PhilHealth accredited', logoUrl: '/philhealth.svg' }]}
  image={{ src: '/lobby.jpg', alt: 'The clinic lobby' }}
/>`,
    props: [
      {
        name: 'headline',
        type: 'string',
        description: 'The heading; labels the section.',
        required: true,
      },
      {
        name: 'headingLevel',
        type: '1 | 2',
        description: 'Heading level of the headline. Default 1.',
      },
      { name: 'eyebrow', type: 'string', description: 'Short line above the headline.' },
      { name: 'copy', type: 'string', description: 'Supporting paragraph.' },
      {
        name: 'primaryAction',
        type: '{ label, href, icon? }',
        description: 'Link styled as the primary button.',
      },
      {
        name: 'secondaryAction',
        type: '{ label, href, icon? }',
        description: 'Link styled as the outline button.',
      },
      {
        name: 'facts',
        type: '{ label, value }[]',
        description: 'Short facts as a description list.',
      },
      {
        name: 'accreditations',
        type: 'Accreditation[]',
        description: 'Trust line: label, href, logoUrl; logos when given, names otherwise.',
      },
      { name: 'image', type: '{ src, alt }', description: 'Image beside the text.' },
      { name: 'media', type: 'ReactNode', description: 'Anything in place of image.' },
      {
        name: 'align',
        type: "'start' | 'center'",
        description: 'Text alignment; centre is for heroes without media.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from clinicHeroVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and a smaller headline.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'clinic-hero-centered',
    exportName: 'ClinicHeroCentered',
    title: 'Clinic Hero (centered)',
    designOf: 'clinic-hero',
    design: 'Centered',
    type: 'component',
    category: 'site',
    description:
      'Centred, full-bleed design of the clinic hero: the copy, calls to action, facts and trust line in one centred column across the page. An image becomes the backdrop of the whole section behind a scrim in the surface colour; other media sits full width under the copy. Same props as Clinic Hero.',
    dependsOn: ['button', 'clinic-hero', 'medkit-utils'],
    demo: ClinicHeroCenteredDemo,
    demoSource: clinicHeroCenteredDemoSource,
    source: clinicHeroCenteredSource,
    usage: `import { ClinicHeroCentered } from '@/components/clinic-hero-centered'

  <ClinicHeroCentered
    eyebrow="Family medicine in Quezon City"
    headline="Care for every family, close to home"
    copy="Same-week appointments, extended hours and doctors who take time to listen."
    primaryAction={{ label: 'Book an appointment', href: '/book', icon: CalendarCheck }}
    secondaryAction={{ label: 'Call +63 900 000 0000', href: 'tel:+639000000000', icon: Phone }}
    facts={[{ label: 'Open today', value: '08:00–17:00' }, { label: 'Walk-ins', value: 'Welcome' }]}
    accreditations={[{ label: 'DOH licensed' }, { label: 'PhilHealth accredited' }]}
    image={{ src: '/lobby.jpg', alt: '' }}
  />`,
    props: [
      { name: 'headline', type: 'string', description: 'The heading.', required: true },
      {
        name: 'headingLevel',
        type: '1 | 2',
        description: 'h1 on a landing page (default), h2 further down.',
      },
      { name: 'eyebrow', type: 'string', description: 'Short line above the headline.' },
      { name: 'copy', type: 'string', description: 'Supporting paragraph.' },
      {
        name: 'primaryAction',
        type: '{ label, href, icon? }',
        description: 'Primary call to action, a link styled as the primary button.',
      },
      {
        name: 'secondaryAction',
        type: '{ label, href, icon? }',
        description: 'Secondary call to action, an outline button link.',
      },
      {
        name: 'facts',
        type: '{ label, value }[]',
        description: 'Short facts in a framed description list.',
      },
      {
        name: 'accreditations',
        type: 'Accreditation[]',
        description: 'Trust line: logos or names, linked when href is given.',
      },
      {
        name: 'image',
        type: '{ src, alt }',
        description:
          'Full-bleed backdrop behind a scrim; alt "" marks it decorative. Ignored when media is given.',
      },
      { name: 'media', type: 'ReactNode', description: 'Any media, full width under the copy.' },
      {
        name: 'align',
        type: "'center' | 'start'",
        description: 'Alignment of the column. Default: center.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Surface and scrim: page (default), muted band, or none with a lighter scrim. Classes are exported as clinicHeroCenteredVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and a smaller headline.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'site-footer',
    exportName: 'SiteFooter',
    title: 'Site Footer',
    design: 'Columns',
    type: 'component',
    category: 'site',
    description:
      'A clinic site\'s closing landmark: brand, link groups as named navigations, contact facts with call and mail links, an hours summary or the weekly hours, social links with accessible names, the legal links, a copyright line and a note such as "general information, not medical advice".',
    dependsOn: ['medkit-utils'],
    demo: SiteFooterDemo,
    demoSource: siteFooterDemoSource,
    source: siteFooterSource,
    usage: `import { SiteFooter } from '@/components/site-footer'

<SiteFooter
  brand={{ name: 'Sampaguita Medical Center', icon: HeartPulse, href: '/' }}
  groups={[
    { label: 'Services', items: [{ id: 'family', label: 'Family medicine', href: '/services/family' }] },
    { label: 'For patients', items: [{ id: 'book', label: 'Book an appointment', href: '/book' }] },
  ]}
  contact={{ phone: '+63 900 000 0000', emergencyPhone: '+63 900 000 0911', email: 'hello@example.org' }}
  hoursSummary="Mon–Fri 08:00–17:00, Sat 09:00–12:00"
  legal={[{ id: 'privacy', label: 'Privacy', href: '/privacy' }]}
  copyright="© 2026 Sampaguita Medical Center"
  note="This site provides general information, not medical advice."
/>`,
    props: [
      {
        name: 'brand',
        type: 'SiteBrand',
        description: 'name, tagline, icon, href, logoUrl, logoAlt.',
        required: true,
      },
      { name: 'description', type: 'string', description: 'Short line under the brand.' },
      {
        name: 'groups',
        type: 'NavGroup[]',
        description: 'Link columns; each a nav named by its label.',
      },
      {
        name: 'contact',
        type: '{ phone?, emergencyPhone?, email?, address?: Address }',
        description: 'Contact facts as a description list with tel: and mailto: links.',
      },
      { name: 'hoursSummary', type: 'string', description: 'One line of hours; wins over hours.' },
      {
        name: 'hours',
        type: 'OpeningHours',
        description: 'Weekly hours as compact lines, closed days named, plus the emergency line.',
      },
      {
        name: 'social',
        type: '{ label, href, icon? }[]',
        description: 'Social links; label is the accessible name.',
      },
      {
        name: 'legal',
        type: 'NavItem[]',
        description: 'Privacy, accessibility, notice of privacy practices, terms.',
      },
      { name: 'copyright', type: 'string', description: 'Copyright line.' },
      { name: 'note', type: 'string', description: 'Shown last, muted.' },
      { name: 'children', type: 'ReactNode', description: 'Rendered after the brand column.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'inverted'",
        description: 'Look, from siteFooterVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller type.' },
      {
        name: '...props',
        type: "ComponentProps<'footer'>",
        description: 'Forwarded to the root footer.',
      },
    ],
  },
  {
    name: 'site-footer-compact',
    exportName: 'SiteFooterCompact',
    title: 'Site Footer (compact)',
    designOf: 'site-footer',
    design: 'Compact',
    type: 'component',
    category: 'site',
    description:
      'Compact design of the site footer in two lines: the brand, every link group as one inline navigation and the social links; then contact as call and mail links with the emergency line in words, hours, copyright, the legal links and the note. Still the contentinfo landmark with named navigations. Same props as Site Footer.',
    dependsOn: ['medkit-utils', 'medkit-theme'],
    demo: SiteFooterCompactDemo,
    demoSource: siteFooterCompactDemoSource,
    source: siteFooterCompactSource,
    usage: `import { SiteFooterCompact } from '@/components/site-footer-compact'

  <SiteFooterCompact
    brand={{ name: 'Sampaguita Medical Center', icon: HeartPulse, href: '/' }}
    groups={[
      { label: 'Services', items: [{ id: 'family', label: 'Family medicine', href: '/services/family' }] },
      { label: 'About', items: [{ id: 'doctors', label: 'Our doctors', href: '/doctors' }] },
    ]}
    contact={{ phone: '+63 900 000 0000', emergencyPhone: '+63 900 000 0911', email: 'hello@example.org' }}
    hoursSummary="Mon–Fri 08:00–17:00, Sat 09:00–12:00"
    legal={[{ id: 'privacy', label: 'Privacy', href: '/privacy' }]}
    copyright="© 2026 Sampaguita Medical Center"
  />`,
    props: [
      {
        name: 'brand',
        type: 'SiteBrand',
        description: 'name, icon, href, logoUrl, logoAlt. The tagline is not shown in this design.',
        required: true,
      },
      {
        name: 'description',
        type: 'string',
        description: 'Accepted for parity with Site Footer; not shown in this design.',
      },
      {
        name: 'groups',
        type: 'NavGroup[]',
        description: 'Their items join one inline navigation named "Footer", each link once.',
      },
      {
        name: 'contact',
        type: '{ phone?, emergencyPhone?, email?, address? }',
        description:
          'Call and mail links, the emergency line in words and the address on one line.',
      },
      { name: 'hoursSummary', type: 'string', description: 'One line of hours; wins over hours.' },
      {
        name: 'hours',
        type: 'OpeningHours',
        description:
          'Weekly hours, summarised as runs of equal days ("Mon–Fri 08:00–17:00 · Sun Closed"), plus hours.emergency.',
      },
      {
        name: 'social',
        type: '{ label, href, icon? }[]',
        description: 'Icon links named by label.',
      },
      { name: 'legal', type: 'NavItem[]', description: 'Legal links, a navigation named "Legal".' },
      { name: 'copyright', type: 'string', description: 'Copyright line.' },
      { name: 'note', type: 'string', description: 'Shown last, muted.' },
      { name: 'children', type: 'ReactNode', description: 'Rendered after the social links.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'inverted'",
        description: 'Look, from siteFooterCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller type.' },
      {
        name: '...props',
        type: "ComponentProps<'footer'>",
        description: 'Forwarded to the root footer.',
      },
    ],
  },
  {
    name: 'service-grid',
    exportName: 'ServiceGrid',
    title: 'Service Grid',
    design: 'Cards',
    type: 'component',
    category: 'site',
    description:
      'Services and specialties as cards with an icon, summary and link, grouped by department when asked, with a department filter and a "Show all" cap. Cards become buttons when onSelect is given and they have no link.',
    dependsOn: ['badge', 'button', 'toggle-group', 'medkit-utils'],
    demo: ServiceGridDemo,
    demoSource: serviceGridDemoSource,
    source: serviceGridSource,
    usage: `import { ServiceGrid } from '@/components/service-grid'

<ServiceGrid
  intro="Care for the whole family, under one roof."
  services={[
    { id: 'cardio', name: 'Cardiology', summary: 'Heart and vascular care.', department: 'Specialist clinics', icon: HeartPulse, href: '/services/cardiology', featured: true },
    { id: 'lab', name: 'Laboratory', summary: 'Blood tests with same-day results.', department: 'Diagnostics', href: '/services/laboratory' },
  ]}
  grouped
  filterable
  max={6}
/>`,
    props: [
      {
        name: 'services',
        type: 'Service[]',
        description: 'id, name, summary, department, icon, href, featured.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Our services".' },
      {
        name: 'headingLevel',
        type: '2 | 3',
        description: 'Element of the heading; cards use the next level.',
      },
      { name: 'intro', type: 'ReactNode', description: 'One or two sentences under the heading.' },
      {
        name: 'grouped',
        type: 'boolean',
        description: 'Group the cards by department with a sub-heading per group.',
      },
      {
        name: 'filterable',
        type: 'boolean',
        description: 'Department toggle group above the cards ("All" first).',
      },
      {
        name: 'columns',
        type: '2 | 3 | 4',
        description: 'Columns on wide screens; one on phones.',
      },
      {
        name: 'onSelect',
        type: '(service) => void',
        description:
          'Makes cards without an href buttons (click, Enter, Space); cards with an href stay links.',
      },
      {
        name: 'max',
        type: 'number',
        description: 'Cards shown until "Show all N services" is pressed.',
      },
      { name: 'footer', type: 'ReactNode', description: 'Rendered after the cards.' },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from serviceGridVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing, no summaries.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'service-grid-list',
    exportName: 'ServiceGridList',
    title: 'Service Grid (list)',
    designOf: 'service-grid',
    design: 'List',
    type: 'component',
    category: 'site',
    description:
      'Services as a ruled list: icon, name, summary, "Featured" in words and a link arrow per row, grouped under department sub-headings when asked. Same props as Service Grid: department filter, "Show all" cap, rows as buttons with onSelect.',
    dependsOn: ['button', 'toggle-group', 'service-grid', 'medkit-utils'],
    demo: ServiceGridListDemo,
    demoSource: serviceGridListDemoSource,
    source: serviceGridListSource,
    usage: `import { ServiceGridList } from '@/components/service-grid-list'

  <ServiceGridList
    services={[
      { id: 'cardio', name: 'Cardiology', summary: 'Heart and vascular care.', department: 'Specialist clinics', icon: HeartPulse, href: '/services/cardiology', featured: true },
      { id: 'lab', name: 'Laboratory', summary: 'Blood tests with same-day results.', department: 'Diagnostics', href: '/services/laboratory' },
    ]}
    grouped
    filterable
  />`,
    props: [
      {
        name: 'services',
        type: 'Service[]',
        description:
          'The same records as Service Grid: id, name, summary, department, icon, href, featured.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Our services".' },
      {
        name: 'headingLevel',
        type: '2 | 3',
        description: 'Element of the heading; rows use the next level.',
      },
      { name: 'intro', type: 'ReactNode', description: 'One or two sentences under the heading.' },
      {
        name: 'grouped',
        type: 'boolean',
        description: 'One list per department with a sub-heading each.',
      },
      {
        name: 'filterable',
        type: 'boolean',
        description: 'Department toggle group above the list ("All" first).',
      },
      {
        name: 'onSelect',
        type: '(service) => void',
        description:
          'Makes rows without an href buttons (click, Enter, Space); rows with an href stay links.',
      },
      {
        name: 'max',
        type: 'number',
        description: 'Rows shown until "Show all N services" is pressed.',
      },
      { name: 'footer', type: 'ReactNode', description: 'Rendered after the list.' },
      {
        name: 'columns',
        type: '2 | 3 | 4',
        description: 'Accepted so the grid and list swap freely; the list is one column.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Framed list (default), muted band, or rules only. Classes are exported as serviceGridListVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows, no summaries.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'doctor-card',
    exportName: 'DoctorCard',
    title: 'Doctor Card',
    design: 'Card',
    type: 'component',
    category: 'site',
    description:
      'One practitioner for a clinic website: photo or initials, name with credentials, title, specialties, languages, sites, "Accepting new patients" and telehealth in words, a short bio and Book / View profile links. Vertical or horizontal; clickable as a whole with an actions slot.',
    dependsOn: ['avatar', 'badge', 'button', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: DoctorCardDemo,
    demoSource: doctorCardDemoSource,
    source: doctorCardSource,
    usage: `import { DoctorCard } from '@/components/doctor-card'

<DoctorCard
  practitioner={{
    id: 'd1',
    name: 'Dr. Ana Reyes',
    credentials: 'MD, FPCP',
    title: 'Consultant cardiologist',
    specialties: ['Cardiology'],
    languages: ['English', 'Filipino'],
    locationIds: ['main'],
    acceptingNewPatients: true,
    telehealth: true,
    bookHref: '/book/d1',
    profileHref: '/doctors/d1',
  }}
  locations={[{ id: 'main', name: 'Main clinic', address: { line1: '12 Rizal Ave', city: 'Quezon City' } }]}
/>`,
    props: [
      {
        name: 'practitioner',
        type: 'Practitioner',
        description:
          'id, name, credentials, title, specialties, languages, gender, locationIds, acceptingNewPatients, telehealth, photoUrl, bio, profileHref, bookHref.',
        required: true,
      },
      {
        name: 'locations',
        type: 'Location[]',
        description: 'Resolves locationIds to names; unknown ids are shown as given.',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Element of the name heading; 3 by default.',
      },
      {
        name: 'layout',
        type: "'vertical' | 'horizontal'",
        description: 'Avatar above the text, or beside it.',
      },
      {
        name: 'onSelect',
        type: '(practitioner) => void',
        description:
          'Makes the whole card a button (click, Enter, Space); links inside still work.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Replaces the default Book and View profile links.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholders instead of the practitioner.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from doctorCardVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller avatar, tighter spacing, no bio.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
  {
    name: 'doctor-card-row',
    exportName: 'DoctorCardRow',
    title: 'Doctor Card (row)',
    designOf: 'doctor-card',
    design: 'Row',
    type: 'component',
    category: 'site',
    description:
      'One practitioner as a horizontal row for directories and search results: photo left, name with credentials, title and availability in words, then specialties, languages and sites as labelled lines, Book / View profile at the end. Wraps under the name on narrow containers.',
    dependsOn: ['avatar', 'button', 'skeleton', 'doctor-card', 'medkit-utils', 'medkit-theme'],
    demo: DoctorCardRowDemo,
    demoSource: doctorCardRowDemoSource,
    source: doctorCardRowSource,
    usage: `import { DoctorCardRow } from '@/components/doctor-card-row'

  <DoctorCardRow
    practitioner={{
      id: 'd1',
      name: 'Dr. Ana Reyes',
      credentials: 'MD, FPCP',
      title: 'Consultant cardiologist',
      specialties: ['Cardiology'],
      languages: ['English', 'Filipino'],
      locationIds: ['main'],
      acceptingNewPatients: true,
      bookHref: '/book/d1',
      profileHref: '/doctors/d1',
    }}
    locations={[{ id: 'main', name: 'Main clinic', address: { line1: '12 Rizal Ave', city: 'Quezon City' } }]}
  />`,
    props: [
      {
        name: 'practitioner',
        type: 'Practitioner',
        description:
          'The same record as Doctor Card: id, name, credentials, title, specialties, languages, locationIds, acceptingNewPatients, telehealth, photoUrl, bio, profileHref, bookHref.',
        required: true,
      },
      {
        name: 'locations',
        type: 'Location[]',
        description: 'Resolves locationIds to names; unknown ids are shown as given.',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Element of the name heading; 3 by default.',
      },
      {
        name: 'onSelect',
        type: '(practitioner) => void',
        description: 'Makes the whole row a button (click, Enter, Space); links inside still work.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Replaces the default Book and View profile links at the end of the row.',
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholders instead of the practitioner.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed row (default), no frame, or border only. Classes are exported as doctorCardRowVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller photo, tighter spacing, no bio.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
  {
    name: 'doctor-directory',
    exportName: 'DoctorDirectory',
    title: 'Doctor Directory',
    design: 'Grid',
    type: 'component',
    category: 'site',
    description:
      'Searchable, filterable list of practitioners on Doctor Card: search text, specialty, location, language, gender and "Accepting new patients" filters, a live count, Clear filters and "Show more" paging.',
    dependsOn: ['button', 'checkbox', 'input', 'label', 'select', 'doctor-card', 'medkit-utils'],
    demo: DoctorDirectoryDemo,
    demoSource: doctorDirectoryDemoSource,
    source: doctorDirectorySource,
    usage: `import { DoctorDirectory } from '@/components/doctor-directory'

<DoctorDirectory
  practitioners={doctors}
  locations={locations}
  intro="Search by name, specialty or language, or narrow the list by site."
  pageSize={6}
/>

// only some filters, some in force at first
<DoctorDirectory
  practitioners={doctors}
  filters={['specialty', 'accepting']}
  initialFilters={{ acceptingNewPatients: true }}
  onSelect={(doctor) => navigate(\`/doctors/\${doctor.id}\`)}
/>`,
    props: [
      {
        name: 'practitioners',
        type: 'Practitioner[]',
        description: 'The directory.',
        required: true,
      },
      {
        name: 'locations',
        type: 'Location[]',
        description: 'Sites for the Location filter and the card facts.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Find a doctor".' },
      {
        name: 'headingLevel',
        type: '2 | 3',
        description: 'Element of the heading; cards use the next level.',
      },
      { name: 'intro', type: 'ReactNode', description: 'One or two sentences under the heading.' },
      {
        name: 'filters',
        type: "('specialty' | 'location' | 'language' | 'gender' | 'accepting')[]",
        description:
          'Which filters to offer, in this order. All by default; facets with no values are left out.',
      },
      {
        name: 'query',
        type: 'string',
        description: 'Controlled search text (with onQueryChange).',
      },
      {
        name: 'onQueryChange',
        type: '(query: string) => void',
        description: 'Called as the search text changes.',
      },
      {
        name: 'initialFilters',
        type: 'MatchPractitionersOptions',
        description:
          'Filters in force at first render (specialty, locationId, language, gender, acceptingNewPatients).',
      },
      {
        name: 'onSelect',
        type: '(practitioner) => void',
        description: 'Makes each card a button.',
      },
      {
        name: 'columns',
        type: '1 | 2 | 3',
        description: 'Card columns on wide screens; 2 by default.',
      },
      { name: 'layout', type: "'vertical' | 'horizontal'", description: 'Card layout.' },
      {
        name: 'pageSize',
        type: 'number',
        description: 'Cards before "Show N more"; omit to show all.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from doctorDirectoryVariants; cards follow.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing; cards go dense too.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'doctor-directory-sidebar',
    exportName: 'DoctorDirectorySidebar',
    title: 'Doctor Directory (sidebar)',
    designOf: 'doctor-directory',
    design: 'Sidebar',
    type: 'component',
    category: 'site',
    description:
      'The doctor directory as a results page: search and filters stacked in a left column (above on narrow containers), a live count and the matches as Doctor Card rows, with Clear filters and "Show more" paging. Same props and filtering as Doctor Directory.',
    dependsOn: [
      'button',
      'checkbox',
      'input',
      'label',
      'select',
      'doctor-directory',
      'doctor-card-row',
      'medkit-utils',
    ],
    demo: DoctorDirectorySidebarDemo,
    demoSource: doctorDirectorySidebarDemoSource,
    source: doctorDirectorySidebarSource,
    usage: `import { DoctorDirectorySidebar } from '@/components/doctor-directory-sidebar'

  <DoctorDirectorySidebar
    practitioners={doctors}
    locations={locations}
    intro="Search by name, specialty or language, or narrow the list by site."
    pageSize={6}
  />

  // the same filtering in your own layout
  import { useDoctorDirectory } from '@/components/doctor-directory'
  const directory = useDoctorDirectory({ practitioners: doctors, locations })`,
    props: [
      {
        name: 'practitioners',
        type: 'Practitioner[]',
        description: 'The directory; the same records as Doctor Directory.',
        required: true,
      },
      {
        name: 'locations',
        type: 'Location[]',
        description: 'Sites for the Location filter and the row facts.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Find a doctor".' },
      {
        name: 'headingLevel',
        type: '2 | 3',
        description: 'Element of the heading; rows use the next level.',
      },
      { name: 'intro', type: 'ReactNode', description: 'One or two sentences under the heading.' },
      {
        name: 'filters',
        type: "('specialty' | 'location' | 'language' | 'gender' | 'accepting')[]",
        description:
          'Which filters to offer in the sidebar, in this order. All by default; facets with no values are left out.',
      },
      {
        name: 'query',
        type: 'string',
        description: 'Controlled search text (with onQueryChange).',
      },
      {
        name: 'onQueryChange',
        type: '(query: string) => void',
        description: 'Called as the search text changes.',
      },
      {
        name: 'initialFilters',
        type: 'MatchPractitionersOptions',
        description:
          'Filters in force at first render (specialty, locationId, language, gender, acceptingNewPatients).',
      },
      { name: 'onSelect', type: '(practitioner) => void', description: 'Makes each row a button.' },
      {
        name: 'pageSize',
        type: 'number',
        description: 'Rows before "Show N more"; omit to show all.',
      },
      {
        name: 'columns / layout',
        type: '1 | 2 | 3 / DoctorCardLayout',
        description: 'Accepted so the designs swap freely; results are always one row each.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Framed filter panel and rows (default), muted band, or a rule and outlined rows. Classes are exported as doctorDirectorySidebarVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing; rows go dense too.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'opening-hours',
    exportName: 'OpeningHoursCard',
    title: 'Opening Hours',
    design: 'Table',
    type: 'component',
    category: 'site',
    description:
      "Weekly opening hours as a table with today's row marked, an open-now line with the closing time or the next opening, holiday and special hours, and the emergency line. Times are shown as the record gives them, in the site's time zone. OpeningHoursStatus is the status line alone, for footers and location cards.",
    dependsOn: ['table', 'medkit-utils', 'medkit-theme'],
    demo: OpeningHoursDemo,
    demoSource: openingHoursDemoSource,
    source: openingHoursSource,
    usage: `import { OpeningHours, OpeningHoursStatus } from '@/components/opening-hours'

<OpeningHours
  hours={{
    timeZone: 'Asia/Manila',
    regular: [
      { day: 1, ranges: [{ open: '08:00', close: '12:00' }, { open: '13:00', close: '17:00' }] },
      { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
      { day: 6, ranges: [{ open: '09:00', close: '12:00' }], note: 'Walk-in only' },
    ],
    exceptions: [{ date: '2026-12-25', label: 'Christmas Day', ranges: [] }],
    emergency: 'Emergency department open 24 hours',
  }}
/>

// the status line alone
<OpeningHoursStatus hours={hours} dense />`,
    props: [
      {
        name: 'hours',
        type: 'OpeningHours',
        description:
          'regular (day 0–6 with HH:MM ranges and a note), exceptions (date, label, ranges), timeZone, emergency, note.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference time for today and the status; defaults to now.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Opening hours".' },
      {
        name: 'showStatus',
        type: 'boolean',
        description: 'Open-now line above the table (default true).',
      },
      {
        name: 'showExceptions',
        type: 'boolean',
        description: 'List exceptions on or after today (default true).',
      },
      { name: 'weekStart', type: "'monday' | 'sunday'", description: 'First row of the table.' },
      { name: 'locale', type: 'string', description: 'Locale for times and dates.' },
      { name: 'closedLabel', type: 'string', description: 'Word for a day with no hours.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from openingHoursVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Short weekday names and tighter rows.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'opening-hours-compact',
    exportName: 'OpeningHoursCompact',
    title: 'Opening Hours (compact)',
    designOf: 'opening-hours',
    design: 'Compact',
    type: 'component',
    category: 'site',
    description:
      "Today's hours large with the open-now line, and the week as a small seven-day strip: the day initial and the hours, or Closed in words. Holiday and special hours, day notes, the emergency line and the note sit below. Same record, props and time-zone logic as the table design.",
    dependsOn: ['opening-hours', 'medkit-utils', 'medkit-theme'],
    demo: OpeningHoursCompactDemo,
    demoSource: openingHoursCompactDemoSource,
    source: openingHoursCompactSource,
    usage: `import { OpeningHoursCompact } from '@/components/opening-hours-compact'

  <OpeningHoursCompact
    hours={{
      timeZone: 'Asia/Manila',
      regular: [
        { day: 1, ranges: [{ open: '08:00', close: '12:00' }, { open: '13:00', close: '17:00' }] },
        { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
        { day: 6, ranges: [{ open: '09:00', close: '12:00' }], note: 'Walk-in only' },
      ],
      exceptions: [{ date: '2026-12-25', label: 'Christmas Day', ranges: [] }],
      emergency: 'Emergency department open 24 hours',
    }}
  />`,
    props: [
      {
        name: 'hours',
        type: 'OpeningHours',
        description:
          'regular (day 0–6 with HH:MM ranges and a note), exceptions (date, label, ranges), timeZone, emergency, note.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference time for today and the status; defaults to now.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Opening hours".' },
      {
        name: 'showStatus',
        type: 'boolean',
        description: "Open-now line under today's hours (default true).",
      },
      {
        name: 'showExceptions',
        type: 'boolean',
        description: 'List exceptions on or after today (default true).',
      },
      { name: 'weekStart', type: "'monday' | 'sunday'", description: 'First day of the strip.' },
      { name: 'locale', type: 'string', description: 'Locale for times and dates.' },
      { name: 'closedLabel', type: 'string', description: 'Word for a day with no hours.' },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'muted'",
        description: 'Look, from openingHoursCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller type.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'location-card',
    exportName: 'LocationCard',
    title: 'Location Card',
    design: 'Card',
    type: 'component',
    category: 'site',
    description:
      "One site of the organisation: address, directions, phone, fax and email, today's hours with the open state, parking, transport and accessibility notes, services, and a map embed when the record has one. LocationList renders every site with the main one first.",
    dependsOn: ['badge', 'skeleton', 'opening-hours', 'medkit-utils', 'medkit-theme'],
    demo: LocationCardDemo,
    demoSource: locationCardDemoSource,
    source: locationCardSource,
    usage: `import { LocationCard, LocationList } from '@/components/location-card'

<LocationCard
  location={{
    id: 'main',
    name: 'Rizal Avenue Clinic',
    primary: true,
    address: { line1: '12 Rizal Ave', city: 'Quezon City', postalCode: '1100' },
    phone: '+63 900 000 0100',
    mapUrl: 'https://maps.example.org/rizal',
    hours: { timeZone: 'Asia/Manila', regular: [{ day: 1, ranges: [{ open: '08:00', close: '17:00' }] }] },
    parking: 'Free parking behind the building',
    services: ['Family medicine', 'Laboratory'],
  }}
/>

// every site, main one first
<LocationList locations={locations} onSelect={(l) => navigate(l.id)} />`,
    props: [
      {
        name: 'location',
        type: 'Location',
        description:
          'id, name, address, phone, fax, email, mapUrl, mapEmbedUrl, hours, parking, transit, accessibility, services, primary.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: "Reference time for today's hours; defaults to now.",
      },
      {
        name: 'showHours',
        type: 'boolean',
        description: "Today's hours and the open state (default true).",
      },
      {
        name: 'showMap',
        type: 'boolean',
        description: 'Embed the map when mapEmbedUrl is given (default true).',
      },
      {
        name: 'layout',
        type: "'vertical' | 'horizontal'",
        description: 'Map below or beside the details.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered after the name; clicks inside do not select.',
      },
      {
        name: 'onSelect',
        type: '(location) => void',
        description: 'Makes the card a button (click, Enter, Space).',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the location.' },
      { name: 'locale', type: 'string', description: 'Locale for times.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from locationCardVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Inline address, no notes, fax or services.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
      {
        name: 'LocationList',
        type: '{ locations, emptyMessage, ...card props }',
        description:
          'A list of cards sorted with the main location first; "No locations listed" when empty.',
      },
    ],
  },
  {
    name: 'location-card-compact',
    exportName: 'LocationCardCompact',
    title: 'Location Card (compact)',
    designOf: 'location-card',
    design: 'Compact',
    type: 'component',
    category: 'site',
    description:
      "One row per site for lists of many locations: the name with the main-location word, the address on one line, the open state in words with today's hours, and Call and Directions buttons. Wraps under the name on narrow containers. LocationListCompact lists every site with the main one first.",
    dependsOn: [
      'badge',
      'button',
      'skeleton',
      'location-card',
      'opening-hours',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: LocationCardCompactDemo,
    demoSource: locationCardCompactDemoSource,
    source: locationCardCompactSource,
    usage: `import { LocationCardCompact, LocationListCompact } from '@/components/location-card-compact'

  <LocationCardCompact
    location={{
      id: 'main',
      name: 'Rizal Avenue Clinic',
      primary: true,
      address: { line1: '12 Rizal Ave', city: 'Quezon City', postalCode: '1100' },
      phone: '+63 900 000 0100',
      mapUrl: 'https://maps.example.org/rizal',
      hours: { timeZone: 'Asia/Manila', regular: [{ day: 1, ranges: [{ open: '08:00', close: '17:00' }] }] },
    }}
  />

  // every site, main one first
  <LocationListCompact locations={locations} onSelect={(l) => navigate(l.id)} />`,
    props: [
      {
        name: 'location',
        type: 'Location',
        description:
          'id, name, address, phone, mapUrl, hours, primary (the other fields are kept for the card design).',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: "Reference time for today's hours; defaults to now.",
      },
      {
        name: 'showHours',
        type: 'boolean',
        description: "Open state and today's hours (default true).",
      },
      {
        name: 'showMap / layout',
        type: 'boolean / string',
        description: 'Accepted so the designs swap without changes; the row has no map.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered after the Call and Directions buttons.',
      },
      {
        name: 'onSelect',
        type: '(location) => void',
        description: 'Makes the site name a button (click, Enter, Space).',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the location.' },
      { name: 'locale', type: 'string', description: 'Locale for times.' },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'flush'",
        description: 'Framed row, border only, or a bottom rule for edge-to-edge lists.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
      {
        name: 'LocationListCompact',
        type: '{ locations, emptyMessage, ...row props }',
        description: 'Every site as a row, main location first; "No locations listed" when empty.',
      },
    ],
  },
  {
    name: 'appointment-request',
    exportName: 'AppointmentRequestForm',
    title: 'Appointment Request',
    design: 'Single page',
    type: 'component',
    category: 'site',
    description:
      'Appointment request form for a public site: contact, new or returning, reason, optional service, doctor, location, date and time, and consent. Validates on submit, moves focus to the first problem and reports sent or failed in words. A request, not a booking: the clinic confirms.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'select',
      'textarea',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AppointmentRequestDemo,
    demoSource: appointmentRequestDemoSource,
    source: appointmentRequestSource,
    usage: `import { AppointmentRequest } from '@/components/appointment-request'

<AppointmentRequest
  services={services}
  practitioners={practitioners}
  locations={locations}
  emergencyPhone="+63 900 911 0000"
  privacyHref="/privacy"
  now={new Date()}
  onSubmit={async (request) => {
    await fetch('/api/appointment-requests', { method: 'POST', body: JSON.stringify(request) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(request: AppointmentRequest) => void | Promise<void>',
        description:
          'Receives the validated request; a promise drives the sending and sent states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'services',
        type: 'Service[]',
        description: 'Service choices; the select is omitted when empty.',
      },
      {
        name: 'practitioners',
        type: 'Practitioner[]',
        description: 'Doctor choices; omitted when empty.',
      },
      {
        name: 'locations',
        type: 'Location[]',
        description: 'Location choices; omitted when empty.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Request an appointment".',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Send request".',
      },
      {
        name: 'privacyHref',
        type: 'string',
        description: 'Link target of "privacy notice" in the consent line.',
      },
      {
        name: 'emergencyPhone',
        type: 'string',
        description: 'Shown as "For emergencies call …" under the title.',
      },
      {
        name: 'initial',
        type: 'Partial<AppointmentRequest>',
        description: 'Pre-filled values, such as a chosen doctor.',
      },
      { name: 'now', type: 'Date', description: 'Preferred dates before this day are refused.' },
      {
        name: 'maxReasonLength',
        type: 'number',
        description: 'Longest reason accepted (default 500).',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from appointmentRequestVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Short fields two to a row, tighter spacing.',
      },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'appointment-request-steps',
    exportName: 'AppointmentRequestSteps',
    title: 'Appointment Request (steps)',
    designOf: 'appointment-request',
    design: 'Steps',
    type: 'component',
    category: 'site',
    description:
      'The appointment request as a mobile-first wizard: who, when and why, then a review with the consent. Each step is validated before moving on (focus on the first problem); the review has Edit per step. Same AppointmentRequest, rules and onSubmit as Appointment Request.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'select',
      'textarea',
      'appointment-request',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AppointmentRequestStepsDemo,
    demoSource: appointmentRequestStepsDemoSource,
    source: appointmentRequestStepsSource,
    usage: `import { AppointmentRequestSteps } from '@/components/appointment-request-steps'

  <AppointmentRequestSteps
    services={[{ id: 'fm', name: 'Family medicine' }]}
    practitioners={[{ id: 'd1', name: 'Dr. Ana Reyes', specialties: ['Family medicine'] }]}
    emergencyPhone="+63 900 911 0000"
    privacyHref="/privacy"
    now={new Date()}
    onSubmit={async (request) => {
      await fetch('/api/appointment-requests', { method: 'POST', body: JSON.stringify(request) })
    }}
  />`,
    props: [
      {
        name: 'onSubmit',
        type: '(request: AppointmentRequest) => void | Promise<void>',
        description:
          'Called from the review step with the validated request (the same as Appointment Request). Return a promise to show the sending and sent states; a rejection shows the failure line.',
        required: true,
      },
      {
        name: 'services',
        type: 'Service[]',
        description: 'Offered on the Why step; omitted when empty.',
      },
      {
        name: 'practitioners',
        type: 'Practitioner[]',
        description: 'Offered on the When step; omitted when empty.',
      },
      {
        name: 'locations',
        type: 'Location[]',
        description: 'Offered on the When step; omitted when empty.',
      },
      {
        name: 'initial',
        type: 'Partial<AppointmentRequest>',
        description: 'Pre-filled values (a chosen doctor from a profile page, for instance).',
      },
      {
        name: 'onStepChange',
        type: "(step: 'who' | 'when' | 'why' | 'review') => void",
        description: 'Called with the step shown after every move.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Request an appointment".',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Words of the send button on the review step.',
      },
      {
        name: 'privacyHref',
        type: 'string',
        description: 'Link target of "privacy notice" in the consent.',
      },
      {
        name: 'emergencyPhone',
        type: 'string',
        description: 'Number shown in the "For emergencies call" line.',
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference date: preferred dates before it are refused.',
      },
      {
        name: 'maxReasonLength',
        type: 'number',
        description: 'Longest reason accepted. Default 500.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or border only. Classes are exported as appointmentRequestStepsVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Short fields two to a row and tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'form'>",
        description: 'Forwarded to the root form.',
      },
    ],
  },
  {
    name: 'insurance-list',
    exportName: 'InsuranceList',
    title: 'Insurance List',
    design: 'List',
    type: 'component',
    category: 'site',
    description:
      'Accepted insurers and payment options for a clinic website: insurers grouped by scheme with plans, notes and links, a live search, a payment options list and a note. Says "No insurers listed" when empty.',
    dependsOn: ['badge', 'input', 'medkit-utils'],
    demo: InsuranceListDemo,
    demoSource: insuranceListDemoSource,
    source: insuranceListSource,
    usage: `import { InsuranceList } from '@/components/insurance-list'

<InsuranceList
  insurers={[
    { id: 'i1', name: 'Lakambini HealthPlan', group: 'HMO', plans: ['Gold', 'Silver'] },
    { id: 'i2', name: 'National health scheme', group: 'Government', note: 'Bring your member ID.' },
  ]}
  paymentOptions={['Cash', 'Cards', 'GCash']}
  note="Coverage depends on your plan."
  searchable
/>`,
    props: [
      {
        name: 'insurers',
        type: 'Insurer[]',
        description:
          'id, name, group, plans, note, href. Grouped with groupInsurers, searched with matchInsurers.',
        required: true,
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Insurance and payment".',
      },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'paymentOptions',
        type: 'string[]',
        description: 'Ways to pay, listed after the insurers.',
      },
      {
        name: 'searchable',
        type: 'boolean',
        description:
          'Search box that filters live; a status line reads "N insurers" or "No insurers match".',
      },
      {
        name: 'grouped',
        type: 'boolean',
        description: 'Group under the insurer group heading. Default true.',
      },
      { name: 'columns', type: '1 | 2 | 3', description: 'Columns on wide viewports. Default 2.' },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title; groups are one below. Default 2.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from insuranceListVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows; insurer notes hidden.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'insurance-list-grid',
    exportName: 'InsuranceListGrid',
    title: 'Insurance List (grid)',
    designOf: 'insurance-list',
    design: 'Grid',
    type: 'component',
    category: 'site',
    description:
      'Accepted insurers as tiles grouped by scheme: the logo or the initials, the name, the scheme and a plans summary. The same live search, payment options and note as the list design. Says "No insurers listed" when empty.',
    dependsOn: ['avatar', 'badge', 'input', 'insurance-list', 'medkit-utils'],
    demo: InsuranceListGridDemo,
    demoSource: insuranceListGridDemoSource,
    source: insuranceListGridSource,
    usage: `import { InsuranceListGrid } from '@/components/insurance-list-grid'

  <InsuranceListGrid
    insurers={[
      { id: 'i1', name: 'Lakambini HealthPlan', group: 'HMO', plans: ['Gold', 'Silver'] },
      { id: 'i2', name: 'National health scheme', group: 'Government', note: 'Bring your member ID.' },
    ]}
    logos={{ i1: '/logos/lakambini.svg' }}
    paymentOptions={['Cash', 'Cards', 'GCash']}
    searchable
  />`,
    props: [
      {
        name: 'insurers',
        type: 'Insurer[]',
        description:
          'id, name, group, plans, note, href. Grouped with groupInsurers, searched with matchInsurers.',
        required: true,
      },
      {
        name: 'logos',
        type: 'Record<string, string>',
        description: "Logo image URLs keyed by insurer id; others show the insurer's initials.",
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Insurance and payment".',
      },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'paymentOptions',
        type: 'string[]',
        description: 'Ways to pay, listed after the insurers.',
      },
      { name: 'searchable', type: 'boolean', description: 'Adds a live search box.' },
      {
        name: 'grouped',
        type: 'boolean',
        description: 'Group tiles under their scheme heading (default true).',
      },
      {
        name: 'columns',
        type: '1 | 2 | 3',
        description: 'Tile density on wide containers: up to 2, 3 or 4 tiles a row (default 2).',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Level of the title; scheme headings are one below.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from insuranceListGridVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller tiles, no notes.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'testimonial-list',
    exportName: 'TestimonialList',
    title: 'Testimonial List',
    design: 'Grid',
    type: 'component',
    category: 'site',
    description:
      'Patient reviews for a clinic website: each a quote with its author, what it is about, the rating in words, source and date, in a grid or a carousel. Says "No reviews yet" when empty.',
    dependsOn: ['carousel', 'medkit-utils'],
    demo: TestimonialListDemo,
    demoSource: testimonialListDemoSource,
    source: testimonialListSource,
    usage: `import { TestimonialList } from '@/components/testimonial-list'

<TestimonialList
  testimonials={[
    { id: 't1', quote: 'Friendly staff and a short wait.', author: 'M. S., Quezon City', rating: 5, source: 'Google', date: '2026-11-02', context: 'Cardiology' },
    { id: 't2', quote: 'Easy to book online.', author: 'Verified patient', rating: 4 },
  ]}
  layout="carousel"
/>`,
    props: [
      {
        name: 'testimonials',
        type: 'Testimonial[]',
        description: 'id, quote, author, rating (1–5), source, date, context, href.',
        required: true,
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "What patients say".',
      },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'layout',
        type: "'grid' | 'carousel'",
        description:
          'Columns, or one slide at a time with previous/next buttons (none for a single review). Default grid.',
      },
      {
        name: 'columns',
        type: '1 | 2 | 3',
        description: 'Grid columns on wide viewports. Default 3.',
      },
      { name: 'max', type: 'number', description: 'Show at most this many reviews.' },
      {
        name: 'showRating',
        type: 'boolean',
        description: 'Stars (decorative) with the rating in words. Default true.',
      },
      {
        name: 'showSource',
        type: 'boolean',
        description: 'The source and date line. Default true.',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title. Default 2.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description: 'Look, from testimonialListVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter cards and smaller quotes.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'testimonial-list-carousel',
    exportName: 'TestimonialListCarousel',
    title: 'Testimonial List (carousel)',
    designOf: 'testimonial-list',
    design: 'Carousel',
    type: 'component',
    category: 'site',
    description:
      'Patient reviews one to three per view on the shadcn carousel, with previous/next buttons and a dot per position. It never moves on its own; the arrow keys move it and a polite line says which reviews are showing. Same Testimonial records, rating in words.',
    dependsOn: ['carousel', 'button', 'testimonial-list', 'medkit-utils'],
    demo: TestimonialListCarouselDemo,
    demoSource: testimonialListCarouselDemoSource,
    source: testimonialListCarouselSource,
    usage: `import { TestimonialListCarousel } from '@/components/testimonial-list-carousel'

  <TestimonialListCarousel
    testimonials={[
      { id: 't1', quote: 'Friendly staff and a short wait.', author: 'M. S., Quezon City', rating: 5, source: 'Google', date: '2026-11-02', context: 'Cardiology' },
      { id: 't2', quote: 'Easy to book online.', author: 'Verified patient', rating: 4 },
      { id: 't3', quote: 'Parking was easy to find.', author: 'R. D., Pasig', rating: 5 },
    ]}
    columns={2}
  />`,
    props: [
      {
        name: 'testimonials',
        type: 'Testimonial[]',
        description:
          'The same records as Testimonial List: id, quote, author, rating (1–5), source, date, context, href.',
        required: true,
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "What patients say".',
      },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'columns',
        type: '1 | 2 | 3',
        description: 'Reviews per view on wide containers (one on narrow ones). Default 3.',
      },
      { name: 'max', type: 'number', description: 'Show at most this many reviews.' },
      {
        name: 'showRating',
        type: 'boolean',
        description: 'Stars (decorative) with the rating in words. Default true.',
      },
      {
        name: 'showSource',
        type: 'boolean',
        description: 'The source and date line. Default true.',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title. Default 2.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Reviews on cards (default), a muted band, or plain quotes. Classes are exported as testimonialListCarouselVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter padding and a smaller heading.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'faq-list',
    exportName: 'FaqList',
    title: 'FAQ List',
    design: 'Accordion',
    type: 'component',
    category: 'site',
    description:
      'Questions and answers on the shadcn accordion, grouped by topic, searchable and deep-linkable: each entry carries its id, so #id in the address or defaultOpenId opens it. Says "No questions yet" when empty.',
    dependsOn: ['accordion', 'input', 'medkit-utils'],
    demo: FaqListDemo,
    demoSource: faqListDemoSource,
    source: faqListSource,
    usage: `import { FaqList } from '@/components/faq-list'

<FaqList
  entries={[
    { id: 'book', question: 'How do I book?', answer: 'Call reception or use the form.', topic: 'Appointments' },
    { id: 'parking', question: 'Is there parking?', answer: 'Yes, on Mabini Street.' },
  ]}
  defaultOpenId={location.hash.slice(1) || undefined}
  searchable
/>`,
    props: [
      {
        name: 'entries',
        type: 'FaqEntry[]',
        description: 'id, question, answer, topic. Grouped with groupFaq.',
        required: true,
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Frequently asked questions".',
      },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'grouped',
        type: 'boolean',
        description: 'Group under topic headings. Defaults to true when any entry has a topic.',
      },
      {
        name: 'type',
        type: "'single' | 'multiple'",
        description: 'One answer open at a time (collapsible), or several. Default single.',
      },
      { name: 'defaultOpenId', type: 'string', description: 'Entry open at first render.' },
      { name: 'openId', type: 'string', description: 'Controlled open entry (single).' },
      {
        name: 'onOpenChange',
        type: '(id: string | undefined) => void',
        description: 'Called with the open entry, or undefined when all are closed.',
      },
      {
        name: 'searchable',
        type: 'boolean',
        description:
          'Search box over questions and answers; a status line reads "N questions" or "No questions match".',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title; topics are one below. Default 2.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'card'",
        description: 'Look, from faqListVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows and smaller text.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'faq-list-tabs',
    exportName: 'FaqListTabs',
    title: 'FAQ List (tabs)',
    designOf: 'faq-list',
    design: 'Tabs',
    type: 'component',
    category: 'site',
    description:
      'The FAQ with its topics as tabs (or a side list) and the chosen topic’s questions as an accordion. A #id link opens the entry in its topic; the search covers every topic and each tab says how many questions match. Same FaqEntry records.',
    dependsOn: ['tabs', 'accordion', 'input', 'faq-list', 'medkit-utils'],
    demo: FaqListTabsDemo,
    demoSource: faqListTabsDemoSource,
    source: faqListTabsSource,
    usage: `import { FaqListTabs } from '@/components/faq-list-tabs'

  <FaqListTabs
    entries={[
      { id: 'book', question: 'How do I book?', answer: 'Call reception or use the form.', topic: 'Appointments' },
      { id: 'pay', question: 'How can I pay?', answer: 'Cash, cards and GCash.', topic: 'Billing' },
      { id: 'parking', question: 'Is there parking?', answer: 'Yes, on Mabini Street.' },
    ]}
    orientation="vertical"
    searchable
  />

  // /faq#pay opens "How can I pay?" under Billing`,
    props: [
      {
        name: 'entries',
        type: 'FaqEntry[]',
        description:
          'The same records as FAQ List: id, question, answer, topic. Grouped with groupFaq.',
        required: true,
      },
      {
        name: 'orientation',
        type: "'horizontal' | 'vertical'",
        description:
          'Topics as tabs above the answers (default), or a side list on wide containers (stacked on narrow ones; Up/Down move).',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Frequently asked questions".',
      },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      {
        name: 'grouped',
        type: 'boolean',
        description:
          'Topics as tabs. Defaults to true when any entry has a topic; false gives one accordion.',
      },
      {
        name: 'type',
        type: "'single' | 'multiple'",
        description: 'One answer open at a time (collapsible), or several. Default single.',
      },
      {
        name: 'defaultOpenId',
        type: 'string',
        description:
          'Entry open at first render, in its topic. A matching #id in the address wins.',
      },
      { name: 'openId', type: 'string', description: 'Controlled open entry (single).' },
      {
        name: 'onOpenChange',
        type: '(id: string | undefined) => void',
        description: 'Called with the open entry, or undefined when all are closed.',
      },
      {
        name: 'searchable',
        type: 'boolean',
        description:
          'Search box over every topic; topics without matches drop out and the status line reads "N questions" or "No questions match".',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title. Default 2.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'card'",
        description:
          'Pill tabs with rules (default), underlined tabs without rules, or a framed card. Classes are exported as faqListTabsVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter questions and a smaller heading.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'health-article-card',
    exportName: 'HealthArticleCard',
    title: 'Health Article Card',
    design: 'Teaser',
    type: 'component',
    category: 'site',
    description:
      'Article teaser for health-information pages: image, topic, linked title, summary, and a meta line with the author, the "medically reviewed by" line, the updated date and the reading time. HealthArticleList lays cards out in a grid with a cap, placeholders and "No articles yet".',
    dependsOn: ['badge', 'skeleton', 'medkit-utils'],
    demo: HealthArticleCardDemo,
    demoSource: healthArticleCardDemoSource,
    source: healthArticleCardSource,
    usage: `import { HealthArticleCard, HealthArticleList } from '@/components/health-article-card'

<HealthArticleCard
  article={{
    id: 'a1',
    title: 'Preparing for a fasting blood test',
    summary: 'What fasting means and what you can still drink.',
    href: '/health/fasting-blood-test',
    reviewedBy: 'Dr. A. Reyes',
    reviewedAt: '2026-11-02',
    publishedAt: '2026-10-20',
    readingMinutes: 4,
    topic: 'Tests and results',
  }}
/>

<HealthArticleList articles={articles} columns={3} max={6} />`,
    props: [
      {
        name: 'article',
        type: 'HealthArticle',
        description:
          'id, title, summary, href, author, reviewedBy, reviewedAt, publishedAt, readingMinutes (see readingMinutes()), imageUrl, imageAlt, topic.',
        required: true,
      },
      {
        name: 'layout',
        type: "'vertical' | 'horizontal'",
        description: 'Image above the text, or beside it. Default vertical.',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title. Default 3.',
      },
      {
        name: 'showImage',
        type: 'boolean',
        description: 'Show imageUrl when given. Default true.',
      },
      {
        name: 'onSelect',
        type: '(article) => void',
        description:
          'Makes the whole card interactive (click, Enter, Space); the title link still works on its own.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the article.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from healthArticleCardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter padding, smaller title, no summary.',
      },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
      {
        name: 'HealthArticleList',
        type: '{ articles, columns?, max?, loadingCount?, ...card props }',
        description: 'A ul grid of cards; "No articles yet" when empty.',
      },
    ],
  },
  {
    name: 'health-article-card-featured',
    exportName: 'HealthArticleCardFeatured',
    title: 'Health Article Card (featured)',
    designOf: 'health-article-card',
    design: 'Featured',
    type: 'component',
    category: 'site',
    description:
      'The lead story of a health-information page: a large image with the topic, linked title, summary and the "medically reviewed by" meta on a scrim of the card’s own surface token, so the text stays readable over any photo; a solid surface without an image. HealthArticleListFeatured puts a wide lead above a grid.',
    dependsOn: ['badge', 'skeleton', 'health-article-card', 'medkit-utils'],
    demo: HealthArticleCardFeaturedDemo,
    demoSource: healthArticleCardFeaturedDemoSource,
    source: healthArticleCardFeaturedSource,
    usage: `import {
    HealthArticleCardFeatured,
    HealthArticleListFeatured,
  } from '@/components/health-article-card-featured'

  <HealthArticleCardFeatured
    layout="horizontal"
    article={{
      id: 'a1',
      title: 'Preparing for a fasting blood test',
      summary: 'What fasting means and what you can still drink.',
      href: '/health/fasting-blood-test',
      reviewedBy: 'Dr. A. Reyes',
      reviewedAt: '2026-11-02',
      readingMinutes: 4,
      imageUrl: '/images/lab.jpg',
      topic: 'Tests and results',
    }}
  />

  <HealthArticleListFeatured articles={articles} columns={3} max={7} />`,
    props: [
      {
        name: 'article',
        type: 'HealthArticle',
        description:
          'The same record as Health Article Card: id, title, summary, href, author, reviewedBy, reviewedAt, publishedAt, readingMinutes, imageUrl, imageAlt, topic.',
        required: true,
      },
      {
        name: 'layout',
        type: "'vertical' | 'horizontal'",
        description: 'A tall card (default) or a wide banner from sm up. Long text grows the card.',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title. Default 3.',
      },
      {
        name: 'showImage',
        type: 'boolean',
        description:
          'Show imageUrl when given; without it the card is a solid surface. Default true.',
      },
      {
        name: 'onSelect',
        type: '(article) => void',
        description:
          'Makes the whole card the control (click, Enter, Space); the title link then covers only the title.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the article.' },
      {
        name: 'variant',
        type: "'default' | 'inverse' | 'plain'",
        description:
          'Card surface (default), inverted surface, or page background; the scrim always uses the same surface token. Classes are exported as healthArticleCardFeaturedVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding, a smaller title, no summary.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description:
          'Forwarded to the root article. HealthArticleListFeatured takes articles, columns, max, loadingCount and the card props.',
      },
    ],
  },
  {
    name: 'schedule-grid',
    exportName: 'ScheduleGrid',
    title: 'Schedule Grid',
    design: 'Grid',
    type: 'component',
    category: 'workflow',
    description:
      'A day on a CSS grid: a time axis and one column per clinician, room or device, appointments as blocks named by patient, type, time range and status word, overlapping blocks in lanes, free slots bookable, a Now line. Cancelled and no-show blocks are muted and say so; nothing is inferred from the clock.',
    dependsOn: ['skeleton', 'medkit-utils', 'medkit-theme'],
    demo: ScheduleGridDemo,
    demoSource: scheduleGridDemoSource,
    source: scheduleGridSource,
    usage: `import { ScheduleGrid } from '@/components/schedule-grid'

<ScheduleGrid
  date="2026-12-12"
  timeZone="Asia/Manila"
  dayStart="08:00"
  dayEnd="17:00"
  resources={[
    { id: 'reyes', name: 'Dr. A. Reyes', kind: 'Cardiologist' },
    { id: 'echo', name: 'Echo room', kind: 'Room' },
  ]}
  appointments={appointments}
  now={new Date()}
  onSelect={(appointment) => open(appointment)}
  onSlotSelect={(resource, start) => book(resource, start)}
/>`,
    props: [
      {
        name: 'appointments',
        type: 'Appointment[]',
        description: 'Appointments on the shown day are placed; others are left out.',
        required: true,
      },
      {
        name: 'date',
        type: 'DateInput',
        description: 'The day shown, read in timeZone.',
        required: true,
      },
      {
        name: 'resources',
        type: 'ScheduleResource[]',
        description:
          'The columns (id, name, kind). Omitted: one column per provider name, plus "Unassigned" when needed, or a single "Schedule" column.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone the day and the times are read in; the viewer's by default.",
      },
      {
        name: 'title',
        type: 'string',
        description:
          'Heading; "Schedule" by default. The section is named by the title and the day.',
      },
      {
        name: 'dayStart',
        type: 'string',
        description: 'First hour shown as "HH:MM"; "08:00" by default.',
      },
      {
        name: 'dayEnd',
        type: 'string',
        description: 'Last hour shown as "HH:MM"; "18:00" by default.',
      },
      {
        name: 'slotMinutes',
        type: 'number',
        description: 'Minutes per grid row; 30, or 15 when dense.',
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Draws a "Now <time>" line when it falls on the shown day within the hours.',
      },
      {
        name: 'onSelect',
        type: '(appointment) => void',
        description: 'Makes every block a button (click, Enter, Space).',
      },
      {
        name: 'onSlotSelect',
        type: '(resource, start: string) => void',
        description:
          'Makes every free slot a button named "Book <resource> at <time>"; start is an ISO instant.',
      },
      {
        name: 'resourceOf',
        type: '(appointment) => string | undefined',
        description:
          'Column id for an appointment; by default the provider name matched against a column id or name. Unmatched appointments are left out.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the schedule.' },
      {
        name: 'emptyMessage',
        type: 'string',
        description: 'Replaces "No appointments on <date>".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description: 'Look, from scheduleGridVariants; striped tints alternate hours.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Shorter rows, 15-minute slots, one-line blocks.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'schedule-grid-agenda',
    exportName: 'ScheduleGridAgenda',
    title: 'Schedule Grid (agenda)',
    designOf: 'schedule-grid',
    design: 'Agenda',
    type: 'component',
    category: 'workflow',
    description:
      'The day as a list: appointments under time-slot headings (or under each clinician, room or device), one ruled row each with time range, patient, visit type, column, modality and the status in words. Same props as Schedule Grid; rows stack on a phone.',
    dependsOn: ['button', 'skeleton', 'schedule-grid', 'medkit-utils', 'medkit-theme'],
    demo: ScheduleGridAgendaDemo,
    demoSource: scheduleGridAgendaDemoSource,
    source: scheduleGridAgendaSource,
    usage: `import { ScheduleGridAgenda } from '@/components/schedule-grid-agenda'

  <ScheduleGridAgenda
    date="2026-12-12"
    timeZone="Asia/Manila"
    dayStart="08:00"
    dayEnd="17:00"
    resources={[
      { id: 'reyes', name: 'Dr. A. Reyes', kind: 'Cardiologist' },
      { id: 'echo', name: 'Echo room', kind: 'Room' },
    ]}
    appointments={appointments}
    groupBy="time"
    now={new Date()}
    onSelect={(appointment) => open(appointment)}
  />`,
    props: [
      {
        name: 'appointments',
        type: 'Appointment[]',
        description: 'Appointments on the shown day are listed; others are left out.',
        required: true,
      },
      {
        name: 'date',
        type: 'DateInput',
        description: 'The day shown, read in timeZone.',
        required: true,
      },
      {
        name: 'groupBy',
        type: "'time' | 'resource'",
        description: 'Group rows by time slot (default) or by column.',
      },
      {
        name: 'resources',
        type: 'ScheduleResource[]',
        description:
          'The columns (id, name, kind). Omitted: one per provider name, plus "Unassigned" when needed, or a single "Schedule".',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone the day and the times are read in; the viewer's by default.",
      },
      {
        name: 'title',
        type: 'string',
        description:
          'Heading; "Schedule" by default. The section is named by the title and the day.',
      },
      {
        name: 'dayStart',
        type: 'string',
        description:
          'First hour as "HH:MM"; "08:00" by default. Earlier appointments are left out.',
      },
      {
        name: 'dayEnd',
        type: 'string',
        description: 'Last hour as "HH:MM"; "18:00" by default.',
      },
      {
        name: 'slotMinutes',
        type: 'number',
        description: 'Minutes per time group and per bookable slot; 60 by default.',
      },
      {
        name: 'now',
        type: 'Date',
        description:
          'Puts a "Now <time>" marker before the next row when it falls on the shown day.',
      },
      {
        name: 'onSelect',
        type: '(appointment) => void',
        description: 'Makes every row a button (click, Enter, Space).',
      },
      {
        name: 'onSlotSelect',
        type: '(resource, start: string) => void',
        description:
          'Lists every slot and offers free ones as buttons named "Book <resource> at <time>"; start is an ISO instant.',
      },
      {
        name: 'resourceOf',
        type: '(appointment) => string | undefined',
        description:
          'Column id for an appointment; by default the provider name matched against a column id or name.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the agenda.' },
      {
        name: 'emptyMessage',
        type: 'string',
        description: 'Replaces "No appointments on <date>".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card, no frame, or framed with alternate rows tinted. Classes are exported as scheduleGridAgendaVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter rows; the type joins the patient line.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'discharge-summary',
    exportName: 'DischargeSummary',
    title: 'Discharge Summary',
    design: 'Clinical',
    type: 'component',
    category: 'clinical',
    description:
      'A discharge document: admission facts with the length of stay and the disposition in words, diagnoses, procedures, hospital course, condition at discharge, medications grouped by change, follow-up, instructions, pending results, return precautions as "Seek care if ..." and the signature with the status word. Sections can collapse; a Print button is optional.',
    dependsOn: ['badge', 'button', 'collapsible', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: DischargeSummaryDemo,
    demoSource: dischargeSummaryDemoSource,
    source: dischargeSummarySource,
    usage: `import { DischargeSummary } from '@/components/discharge-summary'

<DischargeSummary
  showPatient
  printable
  summary={{
    patient: { name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' },
    admittedAt: '2026-12-09T14:20:00Z',
    dischargedAt: '2026-12-12T10:00:00Z',
    attending: 'Dr Rosa Reyes',
    service: 'Cardiology',
    disposition: 'home-with-services',
    primaryDiagnosis: 'Decompensated heart failure',
    hospitalCourse: 'Treated with intravenous diuretics; weight fell 2.4 kg over three days.',
    medications: [{ name: 'Furosemide', instructions: '40 mg once daily', change: 'new' }],
    followUp: [{ with: 'Cardiology clinic', when: '2026-12-26' }],
    returnPrecautions: ['you are breathless at rest'],
    status: 'signed',
    signedAt: '2026-12-12T11:30:00Z',
  }}
/>`,
    props: [
      {
        name: 'summary',
        type: 'DischargeSummaryRecord',
        description:
          'patient, admittedAt, dischargedAt, attending, service, disposition, primaryDiagnosis, secondaryDiagnoses, procedures, hospitalCourse, conditionAtDischarge, medications, followUp, instructions, pendingResults, returnPrecautions, status, signedAt, cosigner.',
        required: true,
      },
      {
        name: 'title',
        type: 'string',
        description: 'Heading and accessible name; "Discharge summary" by default.',
      },
      {
        name: 'now',
        type: 'Date',
        description: "Reference date for the patient's age; today by default.",
      },
      {
        name: 'timeZone',
        type: 'string',
        description: 'IANA zone for the admission, discharge and signing times.',
      },
      {
        name: 'showPatient',
        type: 'boolean',
        description: 'Adds a Patient section with name, MRN and date of birth with age.',
      },
      {
        name: 'collapsible',
        type: 'boolean',
        description: 'Every section heading becomes a trigger that hides its body; open at first.',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'printable',
        type: 'boolean',
        description: 'Adds a Print button that calls window.print().',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the summary.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from dischargeSummaryVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller type.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
  {
    name: 'discharge-summary-patient',
    exportName: 'DischargeSummaryPatient',
    title: 'Discharge Summary (patient)',
    designOf: 'discharge-summary',
    design: 'Patient',
    type: 'component',
    category: 'clinical',
    description:
      'The discharge record for the patient and family: large plain-language cards with "Come back or get help if" first, then what happened, your medicines (start, change, keep, stop taking), follow-up appointments, things to do at home, results still to come and who looked after you. Only the record\'s own words under friendly headings; prints card after card.',
    dependsOn: ['button', 'card', 'skeleton', 'discharge-summary', 'medkit-utils', 'medkit-theme'],
    demo: DischargeSummaryPatientDemo,
    demoSource: dischargeSummaryPatientDemoSource,
    source: dischargeSummaryPatientSource,
    usage: `import { DischargeSummaryPatient } from '@/components/discharge-summary-patient'

  <DischargeSummaryPatient
    printable
    contact={<p>Ward 4B: (02) 8123 4567, any time of day</p>}
    summary={{
      patient: { name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' },
      admittedAt: '2026-12-09T14:20:00Z',
      dischargedAt: '2026-12-12T10:00:00Z',
      attending: 'Dr Rosa Reyes',
      service: 'Cardiology',
      disposition: 'home-with-services',
      primaryDiagnosis: 'Decompensated heart failure',
      hospitalCourse: 'Treated with intravenous diuretics; weight fell 2.4 kg over three days.',
      medications: [{ name: 'Furosemide', instructions: '40 mg once daily', change: 'new' }],
      followUp: [{ with: 'Cardiology clinic', when: '2026-12-26' }],
      returnPrecautions: ['you are breathless at rest'],
      status: 'signed',
    }}
  />`,
    props: [
      {
        name: 'summary',
        type: 'DischargeSummaryRecord',
        description: 'The same record as the clinical design; every sentence shown comes from it.',
        required: true,
      },
      {
        name: 'title',
        type: 'string',
        description: 'Heading and accessible name; "Your hospital stay" by default.',
      },
      {
        name: 'contact',
        type: 'ReactNode',
        description: 'Phone numbers and the like, in the "Who looked after you" card.',
      },
      {
        name: 'printable',
        type: 'boolean',
        description: 'Adds a Print button that calls window.print().',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the summary.' },
      {
        name: 'variant',
        type: "'default' | 'soft' | 'plain'",
        description:
          'Framed cards, soft muted panels or no surfaces, from dischargeSummaryPatientVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and spacing.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
  {
    name: 'fluid-balance',
    exportName: 'FluidBalance',
    title: 'Fluid Balance',
    design: 'Table',
    type: 'component',
    category: 'clinical',
    description:
      'Intake and output chart: every recorded volume in time order, optionally grouped by shift with subtotals, the intake, output and balance totals (the balance is intake minus output, a number with a sign and the word positive, negative or even), totals per kind, and an inline form to add an entry. Entries outside the period are ignored.',
    dependsOn: [
      'button',
      'field',
      'input',
      'radio-group',
      'select',
      'skeleton',
      'table',
      'medkit-utils',
    ],
    demo: FluidBalanceDemo,
    demoSource: fluidBalanceDemoSource,
    source: fluidBalanceSource,
    usage: `import { FluidBalance } from '@/components/fluid-balance'

<FluidBalance
  entries={[
    { at: '2026-12-12T08:00:00Z', kind: 'oral', volumeMl: 200, recordedBy: 'RN Cruz' },
    { at: '2026-12-12T08:00:00Z', kind: 'iv', label: '0.9% NaCl', volumeMl: 500 },
    { at: '2026-12-12T12:00:00Z', kind: 'urine', volumeMl: 350 },
  ]}
  periodStart="2026-12-12T07:00:00Z"
  periodEnd="2026-12-13T07:00:00Z"
  timeZone="Asia/Manila"
  groupBy="shift"
  onAdd={(entry) => save(entry)}
/>`,
    props: [
      {
        name: 'entries',
        type: 'FluidEntry[]',
        description:
          'at, kind (oral, iv, enteral, blood, urine, stool, emesis, drain, blood-loss, other-intake, other-output, or any string with direction), direction, label, volumeMl, route, recordedBy, note.',
        required: true,
      },
      { name: 'periodStart', type: 'DateInput', description: 'Entries before it are ignored.' },
      { name: 'periodEnd', type: 'DateInput', description: 'Entries at or after it are ignored.' },
      {
        name: 'timeZone',
        type: 'string',
        description: "Zone for times and shift boundaries; defaults to the viewer's.",
      },
      { name: 'locale', type: 'string', description: 'Locale for times and volumes.' },
      {
        name: 'groupBy',
        type: "'none' | 'shift'",
        description: 'Group rows by shift with a subtotal per group.',
      },
      {
        name: 'shifts',
        type: 'string[]',
        description:
          "Shift boundaries as HH:MM; the last wraps past midnight (default ['07:00', '19:00']).",
      },
      {
        name: 'shiftNames',
        type: 'string[]',
        description: "Names of the shifts (default ['Day', 'Night']).",
      },
      {
        name: 'onAdd',
        type: '(entry: FluidEntry) => void',
        description: 'Shows the add form; receives a valid entry (volume above 0).',
      },
      {
        name: 'onSelect',
        type: '(entry: FluidEntry) => void',
        description: 'Rows become selectable by click, Enter or Space.',
      },
      {
        name: 'showTotalsByKind',
        type: 'boolean',
        description: 'Totals per kind under the table (default true).',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Fluid balance".' },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      { name: 'now', type: 'Date', description: 'Default time of the add form; defaults to now.' },
      { name: 'loading', type: 'boolean', description: 'Busy skeleton.' },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown with no entries in the period.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description: 'Look, from fluidBalanceVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Tighter rows, smaller type, no note column.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'fluid-balance-chart',
    exportName: 'FluidBalanceChart',
    title: 'Fluid Balance (chart)',
    designOf: 'fluid-balance',
    design: 'Chart',
    type: 'component',
    category: 'clinical',
    description:
      'Intake and output on the shadcn chart: intake per hour (or per shift) as bars above zero, output below, and a running-balance line. The intake and output totals and the balance as a signed number and a word sit above; a table of every bucket is there for screen readers. Same props as Fluid Balance.',
    dependsOn: ['chart', 'skeleton', 'table', 'fluid-balance', 'medkit-utils', 'medkit-theme'],
    demo: FluidBalanceChartDemo,
    demoSource: fluidBalanceChartDemoSource,
    source: fluidBalanceChartSource,
    usage: `import { FluidBalanceChart } from '@/components/fluid-balance-chart'

  <FluidBalanceChart
    entries={[
      { at: '2026-12-12T08:00:00Z', kind: 'iv', label: '0.9% NaCl', volumeMl: 500 },
      { at: '2026-12-12T10:00:00Z', kind: 'urine', volumeMl: 300 },
    ]}
    periodStart="2026-12-12T07:00:00Z"
    periodEnd="2026-12-13T07:00:00Z"
    groupBy="none"
  />`,
    props: [
      {
        name: 'entries',
        type: 'FluidEntry[]',
        description:
          'The same records as Fluid Balance: at, kind, direction, label, route, volumeMl.',
        required: true,
      },
      {
        name: 'periodStart',
        type: 'DateInput',
        description: 'Entries before it are ignored; the hourly axis starts at its hour.',
      },
      {
        name: 'periodEnd',
        type: 'DateInput',
        description: 'Entries at or after it are ignored; the hourly axis ends there.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone of the hours and shifts; the viewer's by default.",
      },
      { name: 'locale', type: 'string', description: 'Locale for times and volumes.' },
      {
        name: 'groupBy',
        type: "'none' | 'shift'",
        description: 'One bar position per hour (default) or per shift.',
      },
      {
        name: 'shifts',
        type: 'string[]',
        description: 'Shift boundaries as HH:MM; ["07:00", "19:00"] by default.',
      },
      { name: 'shiftNames', type: 'string[]', description: 'Names of the shifts, in order.' },
      {
        name: 'onAdd',
        type: '(entry: FluidEntry) => void',
        description: 'Shows the add form under the chart; receives the new entry once valid.',
      },
      {
        name: 'onSelect',
        type: '(entry: FluidEntry) => void',
        description: 'Accepted so the designs swap freely; the chart has no entry rows.',
      },
      {
        name: 'showTotalsByKind',
        type: 'boolean',
        description: 'Totals per kind under the chart (default true).',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Fluid balance".' },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      { name: 'now', type: 'Date', description: 'Default time of the add form; defaults to now.' },
      { name: 'loading', type: 'boolean', description: 'Busy skeleton.' },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown instead of the plot when nothing is recorded.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card, no frame, or framed with tinted value bands. Classes are exported as fluidBalanceChartVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter plot, smaller totals.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'growth-chart',
    exportName: 'GrowthChart',
    title: 'Growth Chart',
    design: 'Chart',
    type: 'component',
    category: 'clinical',
    description:
      'A child\'s measurements plotted over the percentile curves of a reference the application supplies (WHO, CDC or local tables), with a Measure switch when several references are given, every reading in a table with its estimated percentile, and the latest reading in words: "Latest: 8.2 kg at 9 m, about the 55th percentile of <source>." The percentile is interpolated between the curves, a display aid rather than a clinical calculation. MedKit ships no reference data; the demo draws illustrative curves.',
    dependsOn: ['chart', 'skeleton', 'table', 'toggle-group', 'medkit-utils'],
    demo: GrowthChartDemo,
    demoSource: growthChartDemoSource,
    source: growthChartSource,
    usage: `import { GrowthChart } from '@/components/growth-chart'

<GrowthChart
  measurements={[
    { ageMonths: 0, value: 3.4, takenAt: '2026-03-01' },
    { ageMonths: 6, value: 6.9, takenAt: '2026-09-01' },
    { ageMonths: 9, value: 8.2, takenAt: '2026-12-01' },
  ]}
  reference={{
    measure: 'weight',
    sex: 'female',
    source: 'WHO 2006',
    curves: [
      { percentile: 3, points: [{ ageMonths: 0, value: 2.4 }, { ageMonths: 12, value: 7.0 }] },
      { percentile: 50, points: [{ ageMonths: 0, value: 3.2 }, { ageMonths: 12, value: 8.9 }] },
      { percentile: 97, points: [{ ageMonths: 0, value: 4.2 }, { ageMonths: 12, value: 11.5 }] },
    ],
    ageRange: [0, 24],
  }}
/>

// several measures: one list per measure and a Measure switch
<GrowthChart measurements={{ weight, length }} references={[weightRef, lengthRef]} measure="weight" />`,
    props: [
      {
        name: 'measurements',
        type: 'GrowthMeasurement[] | Partial<Record<GrowthMeasure, GrowthMeasurement[]>>',
        description:
          'Readings (ageMonths, value, takenAt, note); or one list per measure with several references.',
        required: true,
      },
      {
        name: 'reference',
        type: 'GrowthReference',
        description: 'measure, sex, source, curves (percentile, points by age), ageRange.',
      },
      {
        name: 'references',
        type: 'GrowthReference[]',
        description: 'Several references: a Measure switch picks one.',
      },
      {
        name: 'measure',
        type: "'weight' | 'length' | 'headCircumference' | 'bmi'",
        description: "The measure shown first; defaults to the first reference's.",
      },
      {
        name: 'ageRange',
        type: '[number, number]',
        description: "Age span to draw in months; defaults to the reference's.",
      },
      { name: 'locale', type: 'string', description: 'Locale for dates in the table.' },
      {
        name: 'height',
        type: 'number',
        description: "Plot height in pixels; defaults to the variant's.",
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "<measure> for age".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      {
        name: 'onSelect',
        type: '(measurement: GrowthMeasurement) => void',
        description: 'Called from a table row (click, Enter, Space) or a point on the plot.',
      },
      {
        name: 'showPercentileTable',
        type: 'boolean',
        description:
          'Readings table under the plot; default shown unless dense (always there for screen readers).',
      },
      { name: 'loading', type: 'boolean', description: 'Busy skeleton.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from growthChartVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Shorter plot, tighter spacing, table on request.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'growth-chart-compact',
    exportName: 'GrowthChartCompact',
    title: 'Growth Chart (compact)',
    type: 'component',
    category: 'clinical',
    designOf: 'growth-chart',
    design: 'Compact',
    description:
      'Summary design of the growth chart: one tile per measure the references cover with the latest value and age, the percentile in words ("55th percentile"), the change since the previous visit ("+1.3 kg since 6 m (was 62nd percentile)") and a small sparkline of the percentile over time. Every reading is in a table for screen readers, shown on request. Same props and reference data as the chart; the percentile is an interpolated display aid, not a clinical calculation.',
    dependsOn: [
      'button',
      'chart',
      'skeleton',
      'table',
      'growth-chart',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: GrowthChartCompactDemo,
    demoSource: growthChartCompactDemoSource,
    source: growthChartCompactSource,
    usage: `import { GrowthChartCompact } from '@/components/growth-chart-compact'

  <GrowthChartCompact
    measurements={{ weight: weightReadings, length: lengthReadings, headCircumference: headReadings }}
    references={[weightForAge, lengthForAge, headForAge]}
    measure="weight"
    onSelect={(m) => openGrowthChart(m)}
  />`,
    props: [
      {
        name: 'measurements',
        type: 'GrowthMeasurement[] | Partial<Record<GrowthMeasure, GrowthMeasurement[]>>',
        description:
          'Readings (ageMonths, value, takenAt, note); or one list per measure with several references.',
        required: true,
      },
      {
        name: 'reference',
        type: 'GrowthReference',
        description: 'measure, sex, source, curves (percentile, points by age), ageRange.',
      },
      {
        name: 'references',
        type: 'GrowthReference[]',
        description: 'Several references: one tile per measure.',
      },
      {
        name: 'measure',
        type: "'weight' | 'length' | 'headCircumference' | 'bmi'",
        description: 'The measure whose tile comes first.',
      },
      {
        name: 'ageRange',
        type: '[number, number]',
        description: "Age span of the sparklines in months; defaults to the reference's.",
      },
      { name: 'locale', type: 'string', description: 'Locale for dates in the table.' },
      {
        name: 'height',
        type: 'number',
        description: "Sparkline height in pixels; defaults to the variant's.",
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Growth summary".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      {
        name: 'onSelect',
        type: '(measurement: GrowthMeasurement) => void',
        description: 'Adds a View button to each tile that hands back its latest reading.',
      },
      {
        name: 'showPercentileTable',
        type: 'boolean',
        description: 'Show the readings table under the tiles (always there for screen readers).',
      },
      { name: 'loading', type: 'boolean', description: 'Busy skeleton tiles.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Look: framed card (default), plain tiles, or ring only. Classes are exported as growthChartCompactVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller tiles and sparklines, tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section; className is merged.',
      },
    ],
  },
  {
    name: 'vitals-entry',
    exportName: 'VitalsEntryForm',
    title: 'Vitals Entry',
    design: 'Form',
    type: 'component',
    category: 'clinical',
    description:
      'Form for recording a set of vital signs: one input per vital with its unit and usual range, blood pressure as a systolic and diastolic pair, when they were taken and a note. Checks numbers and limits on submit, moves focus to the first problem, warns in words about a value outside the usual range without blocking it, and reports saved or failed.',
    dependsOn: [
      'button',
      'field',
      'input',
      'textarea',
      'vitals-card',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: VitalsEntryDemo,
    demoSource: vitalsEntryDemoSource,
    source: vitalsEntrySource,
    usage: `import { VitalsEntryForm } from '@/components/vitals-entry'

<VitalsEntryForm
  kinds={['bloodPressure', 'heartRate', 'temperature', 'spo2']}
  onSubmit={async (readings, { takenAt, note }) => {
    await fetch('/api/vitals', { method: 'POST', body: JSON.stringify({ readings, takenAt, note }) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(readings: VitalReading[], meta: { takenAt: string; note?: string }) => void | Promise<void>',
        description:
          'Receives the readings entered (each with takenAt); a promise drives the saving and recorded states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'kinds',
        type: 'VitalKind[]',
        description:
          'Vitals asked for, in order; defaults to blood pressure, heart rate, respiratory rate, temperature, SpO₂ and pain score.',
      },
      {
        name: 'definitions',
        type: 'Partial<Record<VitalKind, Partial<VitalDefinition>>>',
        description: 'Overrides merged over vitalDefinitions: labels, units, usual ranges.',
      },
      {
        name: 'initial',
        type: 'Partial<Record<VitalKind, number | BloodPressureValue>>',
        description: 'Pre-filled values.',
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Default of "Taken at"; defaults to the time of rendering.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Record vital signs".',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Record vitals".',
      },
      {
        name: 'requireAll',
        type: 'boolean',
        description: 'Every vital must be entered; by default one value is enough.',
      },
      { name: 'withNote', type: 'boolean', description: 'Offer a free-text note (default true).' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from vitalsEntryVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Three vitals to a row, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'vitals-entry-compact',
    exportName: 'VitalsEntryCompact',
    title: 'Vitals Entry (compact)',
    type: 'component',
    category: 'clinical',
    designOf: 'vitals-entry',
    design: 'Compact',
    description:
      'Compact one-row design of the vitals entry for a bedside or a flowsheet: every vital as a small labelled input in a single wrapping row, the unit as a suffix and the usual range on hover (and as the description for screen readers). A value outside the usual range is flagged inline in words ("High", "Critical low") without blocking. Same props, values, validation and onSubmit as the form; one Save button.',
    dependsOn: [
      'button',
      'field',
      'input',
      'input-group',
      'tooltip',
      'vitals-entry',
      'vitals-card',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: VitalsEntryCompactDemo,
    demoSource: vitalsEntryCompactDemoSource,
    source: vitalsEntryCompactSource,
    usage: `import { VitalsEntryCompact } from '@/components/vitals-entry-compact'

  <VitalsEntryCompact
    title="Bed 4 · 08:00 round"
    kinds={['bloodPressure', 'heartRate', 'temperature', 'spo2']}
    onSubmit={async (readings, { takenAt, note }) => {
      await fetch('/api/vitals', { method: 'POST', body: JSON.stringify({ readings, takenAt, note }) })
    }}
  />`,
    props: [
      {
        name: 'onSubmit',
        type: '(readings: VitalReading[], meta: { takenAt: string; note?: string }) => void | Promise<void>',
        description:
          'Receives the readings entered (each with takenAt); a promise drives the saving and recorded states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'kinds',
        type: 'VitalKind[]',
        description:
          'Vitals asked for, in order; defaults to blood pressure, heart rate, respiratory rate, temperature, SpO₂ and pain score.',
      },
      {
        name: 'definitions',
        type: 'Partial<Record<VitalKind, Partial<VitalDefinition>>>',
        description:
          'Overrides merged over vitalDefinitions: labels, units, usual ranges and flags.',
      },
      {
        name: 'initial',
        type: 'Partial<Record<VitalKind, number | BloodPressureValue>>',
        description: 'Pre-filled values.',
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Default of "Taken at"; defaults to the time of rendering.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Small heading that names the form; defaults to "Record vital signs".',
      },
      { name: 'submitLabel', type: 'ReactNode', description: 'Defaults to "Save".' },
      {
        name: 'requireAll',
        type: 'boolean',
        description: 'Every vital must be entered. By default one value is enough.',
      },
      {
        name: 'withNote',
        type: 'boolean',
        description: 'Offer a one-line note at the end of the row. Default true.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description:
          'Look: framed strip (default), no frame for a flowsheet row, or a muted band. Classes are exported as vitalsEntryCompactVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Shorter inputs, smaller type, tighter gaps.',
      },
      {
        name: '...props',
        type: "ComponentProps<'form'>",
        description: 'Forwarded to the form; className is merged.',
      },
    ],
  },
  {
    name: 'intake-form',
    exportName: 'IntakeForm',
    title: 'Intake Form',
    design: 'Single page',
    type: 'component',
    category: 'workflow',
    description:
      'New patient intake form: about you, contact, emergency contact, insurance, the visit with allergies, medicines and conditions, and the agreements. Validates on submit, moves focus to the first problem, lets sections be left out and reports sent or failed in words. Submits an IntakeFormValues record.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'textarea',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: IntakeFormDemo,
    demoSource: intakeFormDemoSource,
    source: intakeFormSource,
    usage: `import { IntakeForm } from '@/components/intake-form'

<IntakeForm
  privacyHref="/privacy"
  now={new Date()}
  onSubmit={async (values) => {
    await fetch('/api/intake', { method: 'POST', body: JSON.stringify(values) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: IntakeFormValues) => void | Promise<void>',
        description:
          'Receives the validated values; a promise drives the sending and sent states, a rejection the failed one.',
        required: true,
      },
      { name: 'initial', type: 'Partial<IntakeFormValues>', description: 'Pre-filled values.' },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "New patient intake".',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Submit intake form".',
      },
      {
        name: 'privacyHref',
        type: 'string',
        description: 'Link target of "privacy notice" in the agreements.',
      },
      {
        name: 'sections',
        type: "('about' | 'contact' | 'emergency' | 'insurance' | 'visit' | 'agreements')[]",
        description:
          'Sections shown, in order; defaults to all. Fields of a hidden section are not required.',
      },
      { name: 'now', type: 'Date', description: 'A date of birth after this day is refused.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from intakeFormVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Short fields two to a row, tighter spacing.',
      },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'intake-form-steps',
    exportName: 'IntakeFormSteps',
    title: 'Intake Form (steps)',
    designOf: 'intake-form',
    design: 'Steps',
    type: 'component',
    category: 'workflow',
    description:
      'The intake form as a wizard: one section per step under a step indicator, Back and Next with each step validated before moving on (focus on the first problem), and a review of every answer with Edit links before sending. Same IntakeFormValues, rules and onSubmit as Intake Form.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'textarea',
      'intake-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: IntakeFormStepsDemo,
    demoSource: intakeFormStepsDemoSource,
    source: intakeFormStepsSource,
    usage: `import { IntakeFormSteps } from '@/components/intake-form-steps'

  <IntakeFormSteps
    privacyHref="/privacy"
    now={new Date()}
    onStepChange={(step) => console.log('Now on', step)}
    onSubmit={async (values) => {
      await fetch('/api/intake', { method: 'POST', body: JSON.stringify(values) })
    }}
  />`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: IntakeFormValues) => void | Promise<void>',
        description:
          'Called from the review step with the validated values (the same record as Intake Form). Return a promise to show the sending and sent states; a rejection shows the failure line.',
        required: true,
      },
      { name: 'initial', type: 'Partial<IntakeFormValues>', description: 'Pre-filled values.' },
      {
        name: 'sections',
        type: 'IntakeFormSection[]',
        description:
          'Sections asked, one per step, in this order; the review step comes last. Defaults to all six.',
      },
      {
        name: 'onStepChange',
        type: "(step: IntakeFormSection | 'review') => void",
        description: 'Called with the step shown after every move.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "New patient intake".',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Words of the send button on the review step.',
      },
      { name: 'privacyHref', type: 'string', description: 'Link target of "privacy notice".' },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference date: a date of birth after it is refused.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or border only. Classes are exported as intakeFormStepsVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Short fields two to a row and tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'form'>",
        description: 'Forwarded to the root form.',
      },
    ],
  },
  {
    name: 'consent-form',
    exportName: 'ConsentForm',
    title: 'Consent Form',
    design: 'Form',
    type: 'component',
    category: 'workflow',
    description:
      'Consent form: what the consent is for, the statements to acknowledge, consent or decline, and a typed signature with the date. Required statements must be acknowledged to consent; declining needs only the signature. Validates on submit, moves focus to the first problem and reports saved or failed in words. The wording of the statements and description comes from the application.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'textarea',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: ConsentFormDemo,
    demoSource: consentFormDemoSource,
    source: consentFormSource,
    usage: `import { ConsentForm } from '@/components/consent-form'

<ConsentForm
  title="Consent to procedure"
  procedure="Removal of a skin lesion"
  clinician="Dr. Ana Reyes"
  description="This consent covers the procedure named above and the local anaesthetic used for it."
  statements={[
    { id: 'explained', text: 'The procedure, its benefits and risks have been explained to me.' },
    { id: 'photos', text: 'Photographs may be used for teaching.', required: false },
  ]}
  showWitness
  onSubmit={async (values) => {
    await fetch('/api/consents', { method: 'POST', body: JSON.stringify(values) })
  }}
/>`,
    props: [
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading, for instance "Consent to procedure".',
        required: true,
      },
      {
        name: 'onSubmit',
        type: '(values: ConsentFormValues) => void | Promise<void>',
        description:
          'Receives the decision, the acknowledged statement ids and the signature; a promise drives the saving and saved states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'statements',
        type: 'ConsentStatement[]',
        description:
          'Statements to acknowledge; required ones (the default) must be ticked to consent.',
        required: true,
      },
      { name: 'procedure', type: 'string', description: 'Shown as "Procedure: …".' },
      { name: 'clinician', type: 'string', description: 'Shown as "Clinician: …".' },
      {
        name: 'description',
        type: 'ReactNode',
        description: 'What the consent covers; a string becomes a paragraph.',
      },
      {
        name: 'allowDecline',
        type: 'boolean',
        description:
          'Offer "I decline" besides "I consent" (default true). Declining skips the statements and labels the button "Record decision".',
      },
      { name: 'showWitness', type: 'boolean', description: 'Ask for a witness name.' },
      { name: 'showInterpreter', type: 'boolean', description: 'Ask for an interpreter name.' },
      { name: 'initial', type: 'Partial<ConsentFormValues>', description: 'Pre-filled values.' },
      {
        name: 'now',
        type: 'Date',
        description: 'Default of the date field; defaults to the day of rendering.',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Sign and submit" or "Record decision".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from consentFormVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Signer fields two to a row, tighter spacing.',
      },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'consent-form-document',
    exportName: 'ConsentFormDocument',
    title: 'Consent Form (document)',
    designOf: 'consent-form',
    design: 'Document',
    type: 'component',
    category: 'workflow',
    description:
      'The consent form laid out like a printed document: a title block, the procedure and clinician, the description as body text, each statement as a numbered paragraph with its own acknowledgement box, the decision, and the signature block with name and date on lines at the end. Same values, validation and onSubmit as the form design; prints without its buttons.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'separator',
      'textarea',
      'consent-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: ConsentFormDocumentDemo,
    demoSource: consentFormDocumentDemoSource,
    source: consentFormDocumentSource,
    usage: `import { ConsentFormDocument } from '@/components/consent-form-document'

  <ConsentFormDocument
    printable
    title="Consent to procedure"
    procedure="Removal of a skin lesion"
    clinician="Dr. Ana Reyes"
    description="This consent covers the procedure named above and the local anaesthetic used for it."
    statements={[
      { id: 'explained', text: 'The procedure, its benefits and risks have been explained to me.' },
      { id: 'photos', text: 'Photographs may be used for teaching.', required: false },
    ]}
    showWitness
    onSubmit={async (values) => {
      await fetch('/api/consents', { method: 'POST', body: JSON.stringify(values) })
    }}
  />`,
    props: [
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Document title, for instance "Consent to procedure".',
        required: true,
      },
      {
        name: 'onSubmit',
        type: '(values: ConsentFormValues) => void | Promise<void>',
        description:
          'Receives the same record as ConsentForm; a promise drives the saving and saved states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'statements',
        type: 'ConsentStatement[]',
        description:
          'Numbered paragraphs, each with an acknowledgement box; required ones (the default) must be ticked to consent.',
        required: true,
      },
      { name: 'procedure', type: 'string', description: 'Shown in the title block.' },
      { name: 'clinician', type: 'string', description: 'Shown in the title block.' },
      {
        name: 'description',
        type: 'ReactNode',
        description: 'Body text of the document; a string becomes a paragraph.',
      },
      {
        name: 'allowDecline',
        type: 'boolean',
        description: 'Offer "I decline" besides "I consent" (default true).',
      },
      { name: 'showWitness', type: 'boolean', description: 'Add a witness line.' },
      { name: 'showInterpreter', type: 'boolean', description: 'Add an interpreter line.' },
      { name: 'initial', type: 'Partial<ConsentFormValues>', description: 'Pre-filled values.' },
      {
        name: 'now',
        type: 'Date',
        description: 'Default of the date line; defaults to the day of rendering.',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Sign and submit" or "Record decision".',
      },
      {
        name: 'printable',
        type: 'boolean',
        description: 'Adds a Print button that calls window.print(); buttons hide on paper.',
      },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'plain'",
        description: 'Paper sheet, border only or no frame, from consentFormDocumentVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller body text.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'patient-registration-form',
    exportName: 'PatientRegistrationForm',
    title: 'Patient Registration Form',
    design: 'Single page',
    type: 'component',
    category: 'patient',
    description:
      'Front-desk registration of a new patient: identity, contact with the preferred method, address, emergency contact, insurance, care team and language, and consents. Validates on submit, moves focus to the first problem, lets sections be left out and reports saved or failed in words. Submits a PatientRegistration record; clinical history belongs to the intake form.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: PatientRegistrationFormDemo,
    demoSource: patientRegistrationFormDemoSource,
    source: patientRegistrationFormSource,
    usage: `import { PatientRegistrationForm } from '@/components/patient-registration-form'

<PatientRegistrationForm
  privacyHref="/privacy"
  now={new Date()}
  onSubmit={async (registration) => {
    await fetch('/api/patients', { method: 'POST', body: JSON.stringify(registration) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: PatientRegistration) => void | Promise<void>',
        description:
          'Receives the validated record; a promise drives the saving and saved states, a rejection the failed one.',
        required: true,
      },
      { name: 'initial', type: 'Partial<PatientRegistration>', description: 'Pre-filled values.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Register patient".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text.' },
      {
        name: 'privacyHref',
        type: 'string',
        description: 'Link target of "privacy notice" in the consents.',
      },
      {
        name: 'sections',
        type: "('identity' | 'contact' | 'address' | 'emergency' | 'insurance' | 'care' | 'consents')[]",
        description:
          'Sections shown, in order; defaults to all. Fields of a hidden section are not required.',
      },
      {
        name: 'mrnField',
        type: 'boolean',
        description: 'Show an optional "Record number" field for registrars who assign it by hand.',
      },
      { name: 'now', type: 'Date', description: 'A date of birth after this day is refused.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from patientRegistrationFormVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Short fields two to a row, tighter spacing.',
      },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'patient-registration-form-steps',
    exportName: 'PatientRegistrationFormSteps',
    title: 'Patient Registration Form (steps)',
    designOf: 'patient-registration-form',
    design: 'Steps',
    type: 'component',
    category: 'patient',
    description:
      'Patient registration as a wizard: one section per step under a step indicator, Back and Next with each step validated before moving on (focus on the first problem), and a review of the record with Edit links before saving. Same PatientRegistration, rules and onSubmit as Patient Registration Form.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'patient-registration-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: PatientRegistrationFormStepsDemo,
    demoSource: patientRegistrationFormStepsDemoSource,
    source: patientRegistrationFormStepsSource,
    usage: `import { PatientRegistrationFormSteps } from '@/components/patient-registration-form-steps'

  <PatientRegistrationFormSteps
    mrnField
    privacyHref="/privacy"
    now={new Date()}
    onSubmit={async (registration) => {
      await fetch('/api/patients', { method: 'POST', body: JSON.stringify(registration) })
    }}
  />`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: PatientRegistration) => void | Promise<void>',
        description:
          'Called from the review step with the validated record (the same as Patient Registration Form). Return a promise to show the saving and saved states; a rejection shows the failure line.',
        required: true,
      },
      { name: 'initial', type: 'Partial<PatientRegistration>', description: 'Pre-filled values.' },
      {
        name: 'sections',
        type: 'PatientRegistrationSection[]',
        description:
          'Sections asked, one per step, in this order; the review step comes last. Defaults to all seven.',
      },
      {
        name: 'mrnField',
        type: 'boolean',
        description:
          'Adds an optional "Record number" field to Identity for registrars who assign it by hand.',
      },
      {
        name: 'onStepChange',
        type: "(step: PatientRegistrationSection | 'review') => void",
        description: 'Called with the step shown after every move.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Register patient".' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Words of the save button on the review step.',
      },
      { name: 'privacyHref', type: 'string', description: 'Link target of "privacy notice".' },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference date: a date of birth after it is refused.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or border only. Classes are exported as patientRegistrationFormStepsVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Short fields two to a row and tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'form'>",
        description: 'Forwarded to the root form.',
      },
    ],
  },
  {
    name: 'emergency-contact-card',
    exportName: 'EmergencyContactCard',
    title: 'Emergency Contact Card',
    design: 'Card',
    type: 'component',
    category: 'patient',
    description:
      "The patient's emergency contacts: primary first and marked in words, relationship, phones as call links, email, address, language and note. Empty and loading states, an actions slot and selectable names.",
    dependsOn: ['badge', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: EmergencyContactCardDemo,
    demoSource: emergencyContactCardDemoSource,
    source: emergencyContactCardSource,
    usage: `import { EmergencyContactCard } from '@/components/emergency-contact-card'

<EmergencyContactCard
  contacts={[
    { name: 'Jose Santos', relationship: 'Spouse', phone: '+63 900 111 1111', primary: true },
    { name: 'Ana Reyes', relationship: 'Sister', phone: '+63 900 222 2222' },
  ]}
  actions={<Button variant="outline" size="sm">Edit</Button>}
/>`,
    props: [
      {
        name: 'contacts',
        type: 'EmergencyContact[]',
        description: 'The contacts, from medkit-utils.',
        required: true,
      },
      {
        name: 'sort',
        type: "'primary' | 'none'",
        description: 'primary (default): the primary contact first. none: the order given.',
      },
      {
        name: 'onSelect',
        type: '(contact: EmergencyContact) => void',
        description: 'Makes each name a button that reports the contact.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title; defaults to "Emergency contacts".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered in the card header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows skeleton rows instead of the contacts.',
      },
      { name: 'loadingRows', type: 'number', description: 'Skeleton rows while loading.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from emergencyContactCardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'One line per contact: name, relationship and the first phone.',
      },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the card.',
      },
    ],
  },
  {
    name: 'emergency-contact-card-list',
    exportName: 'EmergencyContactCardList',
    title: 'Emergency Contact Card (list)',
    designOf: 'emergency-contact-card',
    design: 'List',
    type: 'component',
    category: 'patient',
    description:
      'The emergency contacts as one ruled row each: name and relationship, the call link prominent with the number in full, "Call first" in words on the primary, alternate phone and language under the name.',
    dependsOn: ['button', 'skeleton', 'emergency-contact-card', 'medkit-utils', 'medkit-theme'],
    demo: EmergencyContactCardListDemo,
    demoSource: emergencyContactCardListDemoSource,
    source: emergencyContactCardListSource,
    usage: `import { EmergencyContactCardList } from '@/components/emergency-contact-card-list'

  <EmergencyContactCardList
    contacts={[
      { name: 'Rosa Santos', relationship: 'Mother', phone: '0917 555 0133', primary: true },
      { name: 'Pedro Santos', relationship: 'Brother', phone: '0917 555 0144' },
    ]}
    variant="plain"
    dense
  />`,
    props: [
      {
        name: 'contacts',
        type: 'EmergencyContact[] (the shared record)',
        description:
          'Name, relationship, phone, alternatePhone, language and primary. Email, address and note stay on the card design.',
        required: true,
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description: 'Framed panel, a plain list, or a quiet muted band.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows and a smaller call button.' },
      {
        name: 'sort',
        type: "'primary' | 'none'",
        description: 'The primary contact first (default), or the input order.',
      },
      {
        name: 'onSelect',
        type: '(contact: EmergencyContact) => void',
        description: 'Makes each name a button that reports the contact.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading. Defaults to "Emergency contacts".',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered at the end of the heading row.',
      },
      { name: 'loading', type: 'boolean', description: 'Show placeholder rows.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder rows. Default 2.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'insurance-card',
    exportName: 'InsuranceCard',
    title: 'Insurance Card',
    design: 'List',
    type: 'component',
    category: 'patient',
    description:
      'Coverage on file: payer, plan, member and group numbers, policy holder, priority and status in words with an icon, effective period, copay and payer phone. Primary first; empty, loading and selectable states and an actions slot.',
    dependsOn: ['badge', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: InsuranceCardDemo,
    demoSource: insuranceCardDemoSource,
    source: insuranceCardSource,
    usage: `import { InsuranceCard } from '@/components/insurance-card'

<InsuranceCard
  coverage={[
    { payer: 'Example Health Plan', planName: 'Gold', memberId: 'EHP-000123', status: 'active' },
    { payer: 'Second Mutual', memberId: 'SM-42', priority: 'secondary', status: 'pending' },
  ]}
/>`,
    props: [
      {
        name: 'coverage',
        type: 'InsuranceCoverage[]',
        description: 'The plans, from medkit-utils.',
        required: true,
      },
      {
        name: 'sort',
        type: "'priority' | 'none'",
        description: 'priority (default): primary, secondary, tertiary. none: the order given.',
      },
      {
        name: 'onSelect',
        type: '(coverage: InsuranceCoverage) => void',
        description: 'Makes each payer a button that reports the plan.',
      },
      { name: 'title', type: 'ReactNode', description: 'Card title; defaults to "Insurance".' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered in the card header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows skeleton rows instead of the plans.',
      },
      { name: 'loadingRows', type: 'number', description: 'Skeleton rows while loading.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from insuranceCardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'One line per plan: payer, member number, priority and status.',
      },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the card.',
      },
    ],
  },
  {
    name: 'insurance-card-member',
    exportName: 'InsuranceCardMember',
    title: 'Insurance Card (member card)',
    designOf: 'insurance-card',
    design: 'Member card',
    type: 'component',
    category: 'patient',
    description:
      "Each plan drawn like the card in the patient's wallet: payer and plan on a header band, the member's name, member and group numbers in mono, policy holder and relationship, the effective period, then copay, the payer phone as a call link and the status in words. Primary first; two cards per row on wide containers.",
    dependsOn: [
      'badge',
      'button',
      'card',
      'skeleton',
      'insurance-card',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: InsuranceCardMemberDemo,
    demoSource: insuranceCardMemberDemoSource,
    source: insuranceCardMemberSource,
    usage: `import { InsuranceCardMember } from '@/components/insurance-card-member'

  <InsuranceCardMember
    memberName="Maria Clara Santos"
    coverage={[
      {
        payer: 'Bayanihan Health',
        planName: 'Silver Plus',
        memberId: 'BH-0042-7781',
        groupNumber: 'GRP-2210',
        policyHolderName: 'Maria Clara Santos',
        policyHolderRelationship: 'Self',
        effectiveFrom: '2026-01-01',
        effectiveTo: '2026-12-31',
        copay: '₱300 consultation',
        payerPhone: '+63 2 8000 1234',
      },
    ]}
  />`,
    props: [
      {
        name: 'coverage',
        type: 'InsuranceCoverage[]',
        description:
          'payer, planName, memberId, groupNumber, policyHolderName, policyHolderRelationship, status, priority, effectiveFrom, effectiveTo, copay, payerPhone, note.',
        required: true,
      },
      {
        name: 'memberName',
        type: 'string',
        description:
          'Covered person printed on every card. Defaults to the policy holder when the relationship is "Self" or not given.',
      },
      {
        name: 'sort',
        type: "'priority' | 'none'",
        description: 'Primary, secondary, tertiary (default) or the input order.',
      },
      {
        name: 'onSelect',
        type: '(coverage: InsuranceCoverage) => void',
        description: 'Makes the payer on each card a button.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading. Default "Insurance".' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered beside the heading.' },
      { name: 'loading', type: 'boolean', description: 'Card-shaped placeholders and aria-busy.' },
      { name: 'loadingRows', type: 'number', description: 'Placeholder cards. Default 2.' },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'outline'",
        description:
          'Primary-colour band, muted band or an unfilled card with a ruled band, from insuranceCardMemberVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller cards and type.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'login-form',
    exportName: 'LoginForm',
    title: 'Login Form',
    type: 'component',
    category: 'account',
    description:
      'Sign-in form: brand, email or username, password with show and hide, keep me signed in, forgot-password link, validation with focus to the first problem, busy state, failure in words that never says whether the account exists, and a slot for single sign-on buttons. Submits a LoginValues record.',
    dependsOn: ['button', 'checkbox', 'field', 'input', 'input-group', 'separator', 'medkit-utils'],
    demo: LoginFormDemo,
    demoSource: loginFormDemoSource,
    source: loginFormSource,
    usage: `import { LoginForm } from '@/components/login-form'

<LoginForm
  brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope }}
  remember
  hrefs={{ forgotPassword: '/forgot-password' }}
  onSubmit={async (values) => {
    const res = await fetch('/api/auth/sign-in', { method: 'POST', body: JSON.stringify(values) })
    if (!res.ok) throw new Error('sign-in failed')
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: LoginValues) => void | Promise<void>',
        description:
          'Receives identifier, password and remember; a promise drives the busy state, a rejection the failure message.',
        required: true,
      },
      { name: 'brand', type: 'AppBrand', description: 'Icon and name at the top.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Sign in".' },
      {
        name: 'intro',
        type: 'ReactNode | null',
        description: 'Line under the title; null hides it.',
      },
      { name: 'error', type: 'ReactNode', description: 'A server error shown above the fields.' },
      {
        name: 'showErrorMessage',
        type: 'boolean',
        description: "Show the rejected error's own message instead of the generic copy.",
      },
      {
        name: 'identifierLabel',
        type: 'ReactNode',
        description: 'Label of the first field; defaults to "Email or username".',
      },
      {
        name: 'identifierType',
        type: "'email' | 'text'",
        description: 'Makes the identifier an email field. Defaults to text.',
      },
      {
        name: 'initial',
        type: "Partial<Pick<LoginValues, 'identifier' | 'remember'>>",
        description: 'Pre-filled identifier and remember choice.',
      },
      { name: 'remember', type: 'boolean', description: 'Show the "keep me signed in" checkbox.' },
      {
        name: 'hrefs',
        type: '{ forgotPassword?: string; register?: string }',
        description:
          'Targets of the forgot-password and create-account links; each hidden when absent.',
      },
      {
        name: 'providers',
        type: 'ReactNode',
        description: 'Single sign-on buttons under an "or continue with" line.',
      },
      { name: 'footer', type: 'ReactNode', description: 'Anything under the form.' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Sign in".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from loginFormVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'login-form-split',
    exportName: 'LoginFormSplit',
    title: 'Login Form Split',
    type: 'component',
    category: 'account',
    designOf: 'login-form',
    design: 'Split',
    previewHeight: 560,
    description:
      'Split design of the sign-in page: the product in a full-height brand panel with its tagline and an optional image beside the login form, which keeps the same fields, states and LoginValues. The panel hides on small screens.',
    dependsOn: ['login-form', 'medkit-utils'],
    demo: LoginFormSplitDemo,
    demoSource: loginFormSplitDemoSource,
    source: loginFormSplitSource,
    usage: `import { LoginFormSplit } from '@/components/login-form-split'

<LoginFormSplit
  brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'Your patients in one place.' }}
  form={{ remember: true, hrefs: { forgotPassword: '/forgot-password' }, onSubmit: signIn }}
>
  Sign in with the account your administrator gave you.
</LoginFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<LoginFormProps, 'variant' | 'dense' | 'brand'>",
        description: 'Props of the login form (onSubmit at least).',
        required: true,
      },
      { name: 'image', type: 'string', description: 'Decorative image behind the panel.' },
      { name: 'children', type: 'ReactNode', description: 'Content under the tagline.' },
      {
        name: 'aside',
        type: 'ReactNode',
        description: 'Bottom line of the panel (legal links, a version).',
      },
      {
        name: 'panel',
        type: "'start' | 'end'",
        description: 'Side of the panel on wide screens. Defaults to start.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from loginFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
  {
    name: 'forgot-password-form',
    exportName: 'ForgotPasswordForm',
    title: 'Forgot Password Form',
    design: 'Card',
    type: 'component',
    category: 'account',
    description:
      'Forgot-password form: email in, a neutral "if an account exists we sent a link" out that never reveals whether the account exists, a way to try another address, failure in words and a back-to-sign-in link.',
    dependsOn: ['button', 'field', 'input', 'medkit-utils', 'medkit-theme'],
    demo: ForgotPasswordFormDemo,
    demoSource: forgotPasswordFormDemoSource,
    source: forgotPasswordFormSource,
    usage: `import { ForgotPasswordForm } from '@/components/forgot-password-form'

<ForgotPasswordForm
  hrefs={{ signIn: '/sign-in' }}
  onSubmit={(email) => fetch('/api/auth/forgot', { method: 'POST', body: JSON.stringify({ email }) })}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(email: string) => void | Promise<void>',
        description:
          'Receives the email; a promise drives the sending and sent states, a rejection the failed one.',
        required: true,
      },
      { name: 'brand', type: 'AppBrand', description: 'Icon and name at the top.' },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Reset your password".',
      },
      {
        name: 'intro',
        type: 'ReactNode | null',
        description: 'Line under the title; null hides it.',
      },
      { name: 'initial', type: '{ email?: string }', description: 'Pre-filled email.' },
      {
        name: 'hrefs',
        type: '{ signIn?: string }',
        description: 'Target of "Back to sign in"; hidden when absent.',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Send reset link".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from forgotPasswordFormVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'forgot-password-form-split',
    exportName: 'ForgotPasswordFormSplit',
    title: 'Forgot Password Form (split)',
    type: 'component',
    category: 'account',
    designOf: 'forgot-password-form',
    design: 'Split',
    previewHeight: 600,
    description:
      'Split design of the forgot-password page: the product in a full-height brand panel with its tagline and an optional image beside the forgot-password form, which keeps the same fields, states and values. The panel hides on small screens.',
    dependsOn: ['forgot-password-form', 'login-form-split', 'medkit-utils'],
    demo: ForgotPasswordFormSplitDemo,
    demoSource: forgotPasswordFormSplitDemoSource,
    source: forgotPasswordFormSplitSource,
    usage: `import { ForgotPasswordFormSplit } from '@/components/forgot-password-form-split'

  <ForgotPasswordFormSplit
    brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'Back to your patients in a minute.' }}
    form={{ hrefs: { signIn: '/sign-in' }, onSubmit: sendLink }}
  >
    We send the link to the address your administrator registered.
  </ForgotPasswordFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<ForgotPasswordFormProps, 'variant' | 'dense' | 'brand'>",
        description:
          'Props of the forgot-password-form (onSubmit at least), passed through unchanged.',
        required: true,
      },
      { name: 'image', type: 'string', description: 'Decorative image behind the panel.' },
      { name: 'children', type: 'ReactNode', description: 'Content under the tagline.' },
      {
        name: 'aside',
        type: 'ReactNode',
        description: 'Bottom line of the panel (legal links, a version).',
      },
      {
        name: 'panel',
        type: "'start' | 'end'",
        description: 'Side of the panel on wide screens. Defaults to start.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from forgotPasswordFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
  {
    name: 'reset-password-form',
    exportName: 'ResetPasswordForm',
    title: 'Reset Password Form',
    design: 'Card',
    type: 'component',
    category: 'account',
    description:
      'Reset-password form: new password and confirmation with show and hide, the rules listed in words and ticked as they are met, validation with focus to the first problem, failure in words and a done state with a sign-in link. Rules are presentation defaults the application replaces.',
    dependsOn: ['button', 'field', 'input-group', 'medkit-utils', 'medkit-theme'],
    demo: ResetPasswordFormDemo,
    demoSource: resetPasswordFormDemoSource,
    source: resetPasswordFormSource,
    usage: `import { ResetPasswordForm } from '@/components/reset-password-form'

<ResetPasswordForm
  hrefs={{ signIn: '/sign-in' }}
  onSubmit={(password) =>
    fetch('/api/auth/reset', { method: 'POST', body: JSON.stringify({ token, password }) })
  }
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(password: string) => void | Promise<void>',
        description:
          'Receives the new password; a promise drives the busy and done states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'rules',
        type: 'PasswordRule[]',
        description: 'Rules shown and checked; defaults to defaultPasswordRules.',
      },
      { name: 'brand', type: 'AppBrand', description: 'Icon and name at the top.' },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Choose a new password".',
      },
      {
        name: 'intro',
        type: 'ReactNode | null',
        description: 'Line under the title; null hides it.',
      },
      {
        name: 'hrefs',
        type: '{ signIn?: string }',
        description: 'Target of "Go to sign in" in the done state.',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Change password".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from resetPasswordFormVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'reset-password-form-split',
    exportName: 'ResetPasswordFormSplit',
    title: 'Reset Password Form (split)',
    type: 'component',
    category: 'account',
    designOf: 'reset-password-form',
    design: 'Split',
    previewHeight: 600,
    description:
      'Split design of the reset-password page: the product in a full-height brand panel with its tagline and an optional image beside the reset-password form, which keeps the same fields, states and values. The panel hides on small screens.',
    dependsOn: ['reset-password-form', 'login-form-split', 'medkit-utils'],
    demo: ResetPasswordFormSplitDemo,
    demoSource: resetPasswordFormSplitDemoSource,
    source: resetPasswordFormSplitSource,
    usage: `import { ResetPasswordFormSplit } from '@/components/reset-password-form-split'

  <ResetPasswordFormSplit
    brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'A strong password keeps patient records safe.' }}
    form={{ hrefs: { signIn: '/sign-in' }, onSubmit: changePassword }}
  >
    Use a password you do not use for any other service.
  </ResetPasswordFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<ResetPasswordFormProps, 'variant' | 'dense' | 'brand'>",
        description:
          'Props of the reset-password-form (onSubmit at least), passed through unchanged.',
        required: true,
      },
      { name: 'image', type: 'string', description: 'Decorative image behind the panel.' },
      { name: 'children', type: 'ReactNode', description: 'Content under the tagline.' },
      {
        name: 'aside',
        type: 'ReactNode',
        description: 'Bottom line of the panel (legal links, a version).',
      },
      {
        name: 'panel',
        type: "'start' | 'end'",
        description: 'Side of the panel on wide screens. Defaults to start.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from resetPasswordFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
  {
    name: 'otp-form',
    exportName: 'OtpForm',
    title: 'OTP Form',
    design: 'Card',
    type: 'component',
    category: 'account',
    description:
      'Verification code form on the shadcn input-otp primitive: one slot per digit, the masked destination of the code, auto-submit on the last digit or a Verify button, resend behind a countdown, and the wrong-code and verified states in words.',
    dependsOn: ['button', 'field', 'input-otp', 'medkit-utils', 'medkit-theme'],
    demo: OtpFormDemo,
    demoSource: otpFormDemoSource,
    source: otpFormSource,
    usage: `import { OtpForm } from '@/components/otp-form'

<OtpForm
  sentTo="maria@example.com"
  hrefs={{ other: '/sign-in/methods' }}
  onSubmit={async (code) => {
    const res = await fetch('/api/auth/verify', { method: 'POST', body: JSON.stringify({ code }) })
    if (!res.ok) throw new Error('wrong code')
  }}
  onResend={() => fetch('/api/auth/resend', { method: 'POST' })}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(code: string) => void | Promise<void>',
        description:
          'Receives the complete code; a rejected promise means it was wrong (the code is cleared and focus returns).',
        required: true,
      },
      { name: 'length', type: 'number', description: 'Digits in the code. Defaults to 6.' },
      {
        name: 'sentTo',
        type: 'string',
        description: 'Where the code went, shown masked through maskContact.',
      },
      {
        name: 'submitOnComplete',
        type: 'boolean',
        description: 'Submit as soon as every digit is in. Defaults to true.',
      },
      {
        name: 'onResend',
        type: '() => void | Promise<void>',
        description: 'Shows the resend button; enabled once the countdown ends.',
      },
      {
        name: 'resendAfter',
        type: 'number',
        description:
          'Seconds before resend is enabled, on mount and after each resend. Defaults to 30.',
      },
      {
        name: 'hrefs',
        type: '{ other?: string }',
        description: 'Link target of "Use another method".',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Enter the verification code".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from otpFormVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller slots and tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'otp-form-split',
    exportName: 'OtpFormSplit',
    title: 'OTP Form (split)',
    type: 'component',
    category: 'account',
    designOf: 'otp-form',
    design: 'Split',
    previewHeight: 600,
    description:
      'Split design of the verification-code page: the product in a full-height brand panel with its tagline and an optional image beside the verification-code form, which keeps the same fields, states and values. The panel hides on small screens.',
    dependsOn: ['otp-form', 'login-form-split', 'medkit-utils'],
    demo: OtpFormSplitDemo,
    demoSource: otpFormSplitDemoSource,
    source: otpFormSplitSource,
    usage: `import { OtpFormSplit } from '@/components/otp-form-split'

  <OtpFormSplit
    brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'One more step to keep the ward safe.' }}
    form={{ sentTo: 'maria@example.com', onResend: resend, onSubmit: verify }}
  >
    The code expires after ten minutes.
  </OtpFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<OtpFormProps, 'variant' | 'dense'>",
        description: 'Props of the otp-form (onSubmit at least), passed through unchanged.',
        required: true,
      },
      { name: 'image', type: 'string', description: 'Decorative image behind the panel.' },
      { name: 'children', type: 'ReactNode', description: 'Content under the tagline.' },
      {
        name: 'aside',
        type: 'ReactNode',
        description: 'Bottom line of the panel (legal links, a version).',
      },
      {
        name: 'panel',
        type: "'start' | 'end'",
        description: 'Side of the panel on wide screens. Defaults to start.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from otpFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
  {
    name: 'two-factor-setup',
    exportName: 'TwoFactorSetupForm',
    title: 'Two-Factor Setup',
    design: 'Stepper',
    type: 'component',
    category: 'account',
    description:
      'Authenticator setup in three steps: the QR code and the key for manual entry with copy, a code to verify on the input-otp primitive, and the recovery codes shown once with copy all and download. The application generates the secret, the QR code and the codes.',
    dependsOn: ['button', 'field', 'input-otp', 'medkit-utils', 'medkit-theme'],
    demo: TwoFactorSetupDemo,
    demoSource: twoFactorSetupDemoSource,
    source: twoFactorSetupSource,
    usage: `import { TwoFactorSetupForm } from '@/components/two-factor-setup'

<TwoFactorSetupForm
  setup={{
    secret: enrolment.secret,
    qrCodeUrl: enrolment.qrCodeDataUrl,
    account: 'Clinic (dr.santos)',
    recoveryCodes: enrolment.recoveryCodes,
  }}
  onVerify={async (code) => {
    const res = await fetch('/api/2fa/verify', { method: 'POST', body: JSON.stringify({ code }) })
    if (!res.ok) throw new Error('wrong code')
  }}
  onDone={() => navigate('/settings/security')}
/>`,
    props: [
      {
        name: 'setup',
        type: 'TwoFactorSetup (secret, qrCodeUrl?, account?, recoveryCodes)',
        description:
          'What the authenticator app needs and the recovery codes, as the application generated them.',
        required: true,
      },
      {
        name: 'onVerify',
        type: '(code: string) => void | Promise<void>',
        description: 'Checks a code from the app; a rejected promise means it was wrong.',
        required: true,
      },
      {
        name: 'onDone',
        type: '() => void',
        description: 'Called when the person confirms they saved the recovery codes.',
      },
      {
        name: 'onCopy',
        type: '(text: string) => void',
        description: 'Called with what was copied; a fallback when the clipboard is blocked.',
      },
      { name: 'codeLength', type: 'number', description: 'Digits in a code. Defaults to 6.' },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Turn on two-step sign-in".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from twoFactorSetupVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller QR code and slots, tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section (except onCopy).',
      },
    ],
  },
  {
    name: 'two-factor-setup-wizard',
    exportName: 'TwoFactorSetupWizard',
    title: 'Two-Factor Setup (wizard)',
    type: 'component',
    category: 'account',
    designOf: 'two-factor-setup',
    design: 'Wizard',
    description:
      'The two-step sign-in setup one step at a time: "Step 2 of 3" and a progress bar above the current step only, Back and Continue (Verify, Done) in a footer. Same steps, QR code and key, code check, recovery codes and callbacks as Two-Factor Setup.',
    dependsOn: ['button', 'progress', 'two-factor-setup', 'medkit-utils', 'medkit-theme'],
    demo: TwoFactorSetupWizardDemo,
    demoSource: twoFactorSetupWizardDemoSource,
    source: twoFactorSetupWizardSource,
    usage: `import { TwoFactorSetupWizard } from '@/components/two-factor-setup-wizard'

  <TwoFactorSetupWizard
    setup={{
      secret: enrolment.secret,
      qrCodeUrl: enrolment.qrCodeDataUrl,
      account: 'Clinic (dr.santos)',
      recoveryCodes: enrolment.recoveryCodes,
    }}
    onVerify={async (code) => {
      const res = await fetch('/api/2fa/verify', { method: 'POST', body: JSON.stringify({ code }) })
      if (!res.ok) throw new Error('wrong code')
    }}
    onDone={() => navigate('/settings/security')}
  />`,
    props: [
      {
        name: 'setup',
        type: 'TwoFactorSetup (secret, qrCodeUrl?, account?, recoveryCodes)',
        description:
          'What the authenticator app needs and the recovery codes, as the application generated them.',
        required: true,
      },
      {
        name: 'onVerify',
        type: '(code: string) => void | Promise<void>',
        description: 'Checks a code from the app; a rejected promise means it was wrong.',
        required: true,
      },
      {
        name: 'onDone',
        type: '() => void',
        description: 'Called when the person confirms they saved the recovery codes.',
      },
      {
        name: 'onCopy',
        type: '(text: string) => void',
        description: 'Called with what was copied; a fallback when the clipboard is blocked.',
      },
      { name: 'codeLength', type: 'number', description: 'Digits in a code. Defaults to 6.' },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Turn on two-step sign-in".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from twoFactorSetupWizardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller QR code and slots, tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section (except onCopy).',
      },
    ],
  },
  {
    name: 'account-setup-form',
    exportName: 'AccountSetupForm',
    title: 'Account Setup Form',
    design: 'Card',
    type: 'component',
    category: 'account',
    description:
      'Invitation acceptance: full name, the invited email read-only, a password with its rules listed in words and ticked as they are met, confirmation, an optional role and the terms. Validates on submit, moves focus to the first problem and reports ready or failed in words. Submits an AccountSetupValues record.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'input-group',
      'radio-group',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AccountSetupFormDemo,
    demoSource: accountSetupFormDemoSource,
    source: accountSetupFormSource,
    usage: `import { AccountSetupForm } from '@/components/account-setup-form'

<AccountSetupForm
  initial={{ name: invite.name, email: invite.email }}
  roles={[
    { value: 'nurse', label: 'Nurse' },
    { value: 'physician', label: 'Physician' },
  ]}
  hrefs={{ terms: '/terms', signIn: '/sign-in' }}
  onSubmit={async (values) => {
    const res = await fetch(\`/api/invites/\${token}\`, { method: 'POST', body: JSON.stringify(values) })
    if (!res.ok) throw new Error('setup failed')
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: AccountSetupValues) => void | Promise<void>',
        description:
          'Receives the validated values; a promise drives the creating and ready states, a rejection the failed one.',
        required: true,
      },
      {
        name: 'initial',
        type: "Partial<Pick<AccountSetupValues, 'name' | 'email' | 'role'>>",
        description: 'Pre-filled values; email is the invited address and is read-only.',
      },
      {
        name: 'roles',
        type: '{ value: string; label: string }[]',
        description: 'Roles to choose from; when given, one is required.',
      },
      {
        name: 'rules',
        type: 'PasswordRule[]',
        description: 'Password rules shown and checked; defaults to defaultPasswordRules.',
      },
      { name: 'brand', type: 'AppBrand', description: 'Icon and name above the title.' },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Set up your account".',
      },
      {
        name: 'intro',
        type: 'ReactNode | null',
        description: 'Line under the title; null hides it.',
      },
      {
        name: 'hrefs',
        type: '{ terms?: string; signIn?: string }',
        description: 'Link targets of "terms of use" and, in the ready state, "Go to sign in".',
      },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Create account".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from accountSetupFormVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Name and email side by side, roles two to a row, tighter spacing.',
      },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'account-setup-form-split',
    exportName: 'AccountSetupFormSplit',
    title: 'Account Setup Form (split)',
    type: 'component',
    category: 'account',
    designOf: 'account-setup-form',
    design: 'Split',
    previewHeight: 600,
    description:
      'Split design of the invitation (account setup) page: the product in a full-height brand panel with its tagline and an optional image beside the account-setup form, which keeps the same fields, states and values. The panel hides on small screens.',
    dependsOn: ['account-setup-form', 'login-form-split', 'medkit-utils'],
    demo: AccountSetupFormSplitDemo,
    demoSource: accountSetupFormSplitDemoSource,
    source: accountSetupFormSplitSource,
    usage: `import { AccountSetupFormSplit } from '@/components/account-setup-form-split'

  <AccountSetupFormSplit
    brand={{ name: 'San Lorenzo Clinic', icon: Stethoscope, tagline: 'Welcome to the team.' }}
    form={{ initial: { email: 'l.magsaysay@example.com' }, roles, hrefs: { terms: '/terms' }, onSubmit: createAccount }}
  >
    Your administrator invited you. It takes a minute.
  </AccountSetupFormSplit>`,
    props: [
      {
        name: 'brand',
        type: 'AppBrand',
        description: 'The product, large in the panel (with its tagline) and small above the form.',
        required: true,
      },
      {
        name: 'form',
        type: "Omit<AccountSetupFormProps, 'variant' | 'dense' | 'brand'>",
        description:
          'Props of the account-setup-form (onSubmit at least), passed through unchanged.',
        required: true,
      },
      { name: 'image', type: 'string', description: 'Decorative image behind the panel.' },
      { name: 'children', type: 'ReactNode', description: 'Content under the tagline.' },
      {
        name: 'aside',
        type: 'ReactNode',
        description: 'Bottom line of the panel (legal links, a version).',
      },
      {
        name: 'panel',
        type: "'start' | 'end'",
        description: 'Side of the panel on wide screens. Defaults to start.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from accountSetupFormSplitVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding and a smaller tagline.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the root.' },
    ],
  },
  {
    name: 'session-timeout-dialog',
    exportName: 'SessionTimeoutDialog',
    title: 'Session Timeout Dialog',
    design: 'Dialog',
    type: 'component',
    category: 'account',
    description:
      'Auto-logout warning: the time left in words, updated live, with "Stay signed in" focused and "Sign out now". Dismissing counts as staying; onExpire fires once at zero.',
    dependsOn: ['button', 'dialog', 'medkit-theme'],
    demo: SessionTimeoutDialogDemo,
    demoSource: sessionTimeoutDialogDemoSource,
    source: sessionTimeoutDialogSource,
    usage: `import { SessionTimeoutDialog } from '@/components/session-timeout-dialog'

<SessionTimeoutDialog
  open={warning}
  expiresAt={session.expiresAt}
  onStay={() => refreshSession()}
  onSignOut={() => signOut()}
  onExpire={() => signOut({ reason: 'timeout' })}
/>`,
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the warning is shown.',
        required: true,
      },
      {
        name: 'expiresAt',
        type: 'Date | string',
        description: 'When the session ends.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference time. Without it the dialog ticks its own clock every second.',
      },
      {
        name: 'onStay',
        type: '() => void',
        description: 'The person wants to continue; also called when the dialog is dismissed.',
        required: true,
      },
      { name: 'onSignOut', type: '() => void', description: '"Sign out now".', required: true },
      {
        name: 'onExpire',
        type: '() => void',
        description: 'Called once when the countdown reaches zero.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Defaults to "Your session is about to end".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look of the content, from sessionTimeoutDialogVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing, smaller buttons.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof DialogContent>',
        description: 'Forwarded to the dialog content.',
      },
    ],
  },
  {
    name: 'session-timeout-dialog-banner',
    exportName: 'SessionTimeoutDialogBanner',
    title: 'Session Timeout Dialog (banner)',
    type: 'component',
    category: 'account',
    designOf: 'session-timeout-dialog',
    design: 'Banner',
    description:
      'Non-modal banner design of the auto-logout warning: a sticky strip at the top of the page with the time left in words in a polite live region, "Stay signed in" and "Sign out". Focus stays where it was and the page stays usable. Same props and timing as the dialog (5-second steps over a minute, every second under); onExpire fires once at zero.',
    dependsOn: ['button', 'session-timeout-dialog', 'medkit-utils', 'medkit-theme'],
    demo: SessionTimeoutDialogBannerDemo,
    demoSource: sessionTimeoutDialogBannerDemoSource,
    source: sessionTimeoutDialogBannerSource,
    usage: `import { SessionTimeoutDialogBanner } from '@/components/session-timeout-dialog-banner'

  // first child of the scrolling page or app shell
  <SessionTimeoutDialogBanner
    open={warning}
    expiresAt={session.expiresAt}
    onStay={() => refreshSession()}
    onSignOut={() => signOut()}
    onExpire={() => signOut({ reason: 'timeout' })}
  />`,
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the warning is shown. Closed, nothing renders.',
        required: true,
      },
      {
        name: 'expiresAt',
        type: 'Date | string',
        description: 'When the session ends.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: 'Reference time. Without it the banner ticks its own clock every second.',
      },
      {
        name: 'onStay',
        type: '() => void',
        description: '"Stay signed in".',
        required: true,
      },
      { name: 'onSignOut', type: '() => void', description: '"Sign out".', required: true },
      {
        name: 'onExpire',
        type: '() => void',
        description: 'Called once when the countdown reaches zero.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Defaults to "Your session is about to end".',
      },
      {
        name: 'variant',
        type: "'default' | 'card' | 'plain'",
        description:
          'Look: soft warning band (default), card with a warning edge, or plain band. Classes are exported as sessionTimeoutDialogBannerVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding, smaller buttons.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section; className is merged (pass static to unpin).',
      },
    ],
  },
  {
    name: 'questionnaire',
    exportName: 'QuestionnaireForm',
    title: 'Questionnaire',
    design: 'Form',
    type: 'component',
    category: 'clinical',
    description:
      'A scored screening questionnaire the application defines: one radio group per question, a running score, unanswered questions marked on submit, and the score with its band in words. The export is QuestionnaireForm; MedKit ships no instrument, the bands and their words come from the application.',
    dependsOn: ['button', 'field', 'radio-group', 'medkit-utils', 'medkit-theme'],
    demo: QuestionnaireDemo,
    demoSource: questionnaireDemoSource,
    source: questionnaireSource,
    usage: `import { QuestionnaireForm } from '@/components/questionnaire'

<QuestionnaireForm
  questionnaire={myQuestionnaire}
  now={new Date()}
  onSubmit={async (response) => {
    await fetch('/api/responses', { method: 'POST', body: JSON.stringify(response) })
  }}
/>`,
    props: [
      {
        name: 'questionnaire',
        type: 'Questionnaire',
        description: 'Questions, answer choices, score bands and source, from the application.',
        required: true,
      },
      {
        name: 'onSubmit',
        type: '(response: QuestionnaireResponse) => void | Promise<void>',
        description:
          'Receives the answers with their score and band; a promise drives the sending and sent states.',
        required: true,
      },
      {
        name: 'initial',
        type: 'Record<string, number>',
        description: 'Answers already given, by question id.',
      },
      {
        name: 'showScore',
        type: 'boolean',
        description: 'Show the running and final score. Defaults to true.',
      },
      { name: 'now', type: 'Date', description: 'Stamped on the response as answeredAt.' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Submit answers".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from questionnaireVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Answer choices in a row, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'questionnaire-stepper',
    exportName: 'QuestionnaireStepper',
    title: 'Questionnaire (stepper)',
    designOf: 'questionnaire',
    design: 'Stepper',
    type: 'component',
    category: 'clinical',
    description:
      'The questionnaire one question at a time, for a phone or a waiting-room kiosk: large answer choices, "Question 3 of 9" with a progress bar, Back and Next, and the score out of the maximum with its band in words at the end, scored the same way as the form design. Same Questionnaire record and callbacks.',
    dependsOn: [
      'button',
      'field',
      'progress',
      'radio-group',
      'questionnaire',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: QuestionnaireStepperDemo,
    demoSource: questionnaireStepperDemoSource,
    source: questionnaireStepperSource,
    usage: `import { QuestionnaireStepper } from '@/components/questionnaire-stepper'

  <QuestionnaireStepper
    questionnaire={checkIn}
    onSubmit={async (response) => {
      await fetch('/api/questionnaires', { method: 'POST', body: JSON.stringify(response) })
    }}
  />`,
    props: [
      {
        name: 'questionnaire',
        type: 'Questionnaire',
        description:
          'The questions, shared or per-question answer choices, score bands and source, from the application.',
        required: true,
      },
      {
        name: 'onSubmit',
        type: '(response: QuestionnaireResponse) => void | Promise<void>',
        description:
          'Receives the answers with score and band, like QuestionnaireForm; a promise drives the sending and sent states.',
        required: true,
      },
      { name: 'initial', type: 'Record<string, number>', description: 'Answers already given.' },
      {
        name: 'showScore',
        type: 'boolean',
        description: 'Show the running score and the final score with its band. Default true.',
      },
      { name: 'now', type: 'Date', description: 'Stamped on the response as answeredAt.' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Text of the button on the last question; defaults to "Submit answers".',
      },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'plain'",
        description: 'Card, border only or no frame, from questionnaireStepperVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller choices, one column, tighter spacing.',
      },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'referral-form',
    exportName: 'ReferralForm',
    title: 'Referral Form',
    design: 'Form',
    type: 'component',
    category: 'workflow',
    description:
      'Referral to a specialty or service: recipient, priority in words, reason, clinical summary, the question to answer, a see-by date and the patient-informed confirmation. Validates on submit and reports sent or failed in words. Submits a ReferralValues record.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'radio-group',
      'select',
      'textarea',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: ReferralFormDemo,
    demoSource: referralFormDemoSource,
    source: referralFormSource,
    usage: `import { ReferralForm } from '@/components/referral-form'

<ReferralForm
  specialties={['Cardiology', 'Dermatology', 'Neurology']}
  now={new Date()}
  onSubmit={async (referral) => {
    await fetch('/api/referrals', { method: 'POST', body: JSON.stringify(referral) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: ReferralValues) => void | Promise<void>',
        description:
          'Receives the validated values; a promise drives the sending and sent states, a rejection the failed one.',
        required: true,
      },
      { name: 'initial', type: 'Partial<ReferralValues>', description: 'Pre-filled values.' },
      {
        name: 'specialties',
        type: 'string[]',
        description: 'Specialties to choose from; without them the specialty is typed.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Referral".' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text.' },
      { name: 'now', type: 'Date', description: 'A see-by date before this day is refused.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from referralFormVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Short fields two to a row, tighter spacing.',
      },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'referral-form-compact',
    exportName: 'ReferralFormCompact',
    title: 'Referral Form (compact)',
    designOf: 'referral-form',
    design: 'Compact',
    type: 'component',
    category: 'workflow',
    description:
      'The referral form packed for a side sheet: labels left of their inputs on wide containers and above them on narrow ones, the priority as a segmented Routine / Urgent / STAT toggle, and the send button in a footer row. Same values, validation and onSubmit as the form design.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'select',
      'separator',
      'textarea',
      'toggle-group',
      'referral-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: ReferralFormCompactDemo,
    demoSource: referralFormCompactDemoSource,
    source: referralFormCompactSource,
    usage: `import { ReferralFormCompact } from '@/components/referral-form-compact'

  <Sheet>
    <SheetContent>
      <ReferralFormCompact
        specialties={['Cardiology', 'Dermatology', 'Neurology']}
        onSubmit={async (values) => {
          await fetch('/api/referrals', { method: 'POST', body: JSON.stringify(values) })
        }}
      />
    </SheetContent>
  </Sheet>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: ReferralValues) => void | Promise<void>',
        description:
          'Receives the same record as ReferralForm; a promise drives the sending and sent states.',
        required: true,
      },
      { name: 'initial', type: 'Partial<ReferralValues>', description: 'Pre-filled values.' },
      {
        name: 'specialties',
        type: 'string[]',
        description: 'Specialties to choose from; without them the specialty is typed.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Referral".' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Send referral".',
      },
      { name: 'now', type: 'Date', description: 'A see-by date before it is refused.' },
      {
        name: 'variant',
        type: "'default' | 'card' | 'muted'",
        description:
          'No frame (for a sheet), card or muted panel, from referralFormCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows and shorter text areas.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'prescription-form',
    exportName: 'PrescriptionForm',
    title: 'Prescription Form',
    design: 'Form',
    type: 'component',
    category: 'clinical',
    description:
      'Prescription: medication, dose, route, frequency, as needed, duration, quantity, refills, substitution, instructions and indication, with the directions read back in one line as you type. No drug data and no interaction checks; the prescribing system owns those. Submits a PrescriptionValues record.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'select',
      'textarea',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: PrescriptionFormDemo,
    demoSource: prescriptionFormDemoSource,
    source: prescriptionFormSource,
    usage: `import { PrescriptionForm } from '@/components/prescription-form'

<PrescriptionForm
  maxRefills={5}
  onSubmit={async (prescription) => {
    await fetch('/api/prescriptions', { method: 'POST', body: JSON.stringify(prescription) })
  }}
/>`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: PrescriptionValues) => void | Promise<void>',
        description:
          'Receives the validated values; a promise drives the sending and sent states, a rejection the failed one.',
        required: true,
      },
      { name: 'initial', type: 'Partial<PrescriptionValues>', description: 'Pre-filled values.' },
      {
        name: 'routes',
        type: 'string[]',
        description: 'Routes offered; defaults to prescriptionRoutes.',
      },
      {
        name: 'maxRefills',
        type: 'number',
        description: 'Highest number of refills accepted; defaults to 11.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Prescription".' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Sign and send".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from prescriptionFormVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Short fields two to a row, tighter spacing.',
      },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'prescription-form-sig',
    exportName: 'PrescriptionFormSig',
    title: 'Prescription Form (sig)',
    designOf: 'prescription-form',
    design: 'Sig',
    type: 'component',
    category: 'clinical',
    description:
      'The prescription written as one sentence: "Take [1] [tablet] [by mouth] [twice daily] for [7] days, dispense [14], refills [0]", with the directions read back live in plain language. Same values, validation and onSubmit as the form design; no drug data and no interaction checks.',
    dependsOn: [
      'button',
      'checkbox',
      'field',
      'input',
      'select',
      'separator',
      'textarea',
      'prescription-form',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: PrescriptionFormSigDemo,
    demoSource: prescriptionFormSigDemoSource,
    source: prescriptionFormSigSource,
    usage: `import { PrescriptionFormSig } from '@/components/prescription-form-sig'

  <PrescriptionFormSig
    maxRefills={5}
    onSubmit={async (values) => {
      await fetch('/api/prescriptions', { method: 'POST', body: JSON.stringify(values) })
    }}
  />`,
    props: [
      {
        name: 'onSubmit',
        type: '(values: PrescriptionValues) => void | Promise<void>',
        description:
          'Receives the same record as PrescriptionForm, the dose amount and unit joined ("1 tablet"); a promise drives the sending and sent states.',
        required: true,
      },
      {
        name: 'initial',
        type: 'Partial<PrescriptionValues>',
        description: 'Pre-filled values; a dose like "500 mg" splits into amount and unit.',
      },
      {
        name: 'routes',
        type: 'string[]',
        description:
          'Routes offered; defaults to prescriptionRoutes. Each reads in the preview through prescriptionRoutePhrase.',
      },
      { name: 'maxRefills', type: 'number', description: 'Highest number of refills; default 11.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Prescription".' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Button text; defaults to "Sign and send".',
      },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'plain'",
        description: 'Card, border only or no frame, from prescriptionFormSigVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and smaller text.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
  {
    name: 'message-thread',
    exportName: 'MessageThread',
    title: 'Message Thread',
    design: 'Bubbles',
    type: 'component',
    category: 'workflow',
    description:
      "Secure messaging between a patient and the clinic: messages grouped by day, the viewer's own on the right with their status in words, attachments as links, and a composer where Enter sends. Takes Message records.",
    dependsOn: ['avatar', 'button', 'textarea', 'medkit-utils', 'medkit-theme'],
    demo: MessageThreadDemo,
    demoSource: messageThreadDemoSource,
    source: messageThreadSource,
    usage: `import { MessageThread } from '@/components/message-thread'

<MessageThread
  messages={messages}
  maxHeight={400}
  onSend={async (body) => {
    await fetch('/api/messages', { method: 'POST', body: JSON.stringify({ body }) })
  }}
/>`,
    props: [
      {
        name: 'messages',
        type: 'Message[]',
        description: 'The conversation, in any order; grouped by day and sorted by time.',
        required: true,
      },
      {
        name: 'onSend',
        type: '(body: string) => void | Promise<void>',
        description:
          'Shows the composer; a promise drives the sending state, a rejection the failed one.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Messages".' },
      {
        name: 'timeZone',
        type: 'string',
        description: "Zone of the day headings and times; defaults to the viewer's.",
      },
      { name: 'locale', type: 'string', description: 'Locale of the dates and times.' },
      {
        name: 'maxHeight',
        type: 'string | number',
        description: 'Height of the scrolling message area.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no messages; defaults to "No messages yet".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from messageThreadVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter bubbles.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'message-thread-compact',
    exportName: 'MessageThreadCompact',
    title: 'Message Thread (compact)',
    designOf: 'message-thread',
    design: 'Compact',
    type: 'component',
    category: 'workflow',
    description:
      'The thread read like an inbox: messages stacked full width and grouped by day, each with a header line of author, role, time and status in words and the body under it. Same composer and callbacks as the bubble thread.',
    dependsOn: ['avatar', 'button', 'textarea', 'message-thread', 'medkit-utils', 'medkit-theme'],
    demo: MessageThreadCompactDemo,
    demoSource: messageThreadCompactDemoSource,
    source: messageThreadCompactSource,
    usage: `import { MessageThreadCompact } from '@/components/message-thread-compact'

  <MessageThreadCompact
    title="Dr. Liwayway Magsaysay"
    maxHeight={420}
    onSend={(body) => api.sendMessage(threadId, body)}
    messages={[
      {
        id: 'm1',
        author: { name: 'Dr. Liwayway Magsaysay', role: 'Family medicine' },
        sentAt: '2026-12-12T09:15:00Z',
        body: 'Your results are back.\\nNothing to worry about.',
      },
      {
        id: 'm2',
        author: { name: 'Maria Clara Santos' },
        sentAt: '2026-12-12T10:02:00Z',
        body: 'Thank you, doctor.',
        mine: true,
        status: 'read',
      },
    ]}
  />`,
    props: [
      {
        name: 'messages',
        type: 'Message[]',
        description:
          'id, author (name, role, avatarUrl), sentAt, body, mine, status, attachments (name, href, detail).',
        required: true,
      },
      {
        name: 'onSend',
        type: '(body: string) => void | Promise<void>',
        description:
          'Shows the composer; a promise drives the sending state, a rejection the failed one.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading of the thread. Default "Messages".',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Zone the day headings and times are shown in; defaults to the viewer's.",
      },
      { name: 'locale', type: 'string', description: 'Locale for the day headings and times.' },
      {
        name: 'maxHeight',
        type: 'string | number',
        description: 'Height of the scrolling message area. Defaults to no limit.',
      },
      { name: 'emptyMessage', type: 'ReactNode', description: 'Shown when there are no messages.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'muted'",
        description: 'Framed card, no frame or a muted panel, from messageThreadCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter rows.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'queue-board',
    exportName: 'QueueBoard',
    title: 'Queue Board',
    design: 'Display',
    type: 'component',
    category: 'workflow',
    description:
      'Waiting-room display: now serving per station in large type with status and lane in words, the waiting numbers in order with a count, finished tickets on request. Numbers only, never names. Takes QueueTicket records.',
    dependsOn: ['medkit-utils', 'medkit-theme'],
    demo: QueueBoardDemo,
    demoSource: queueBoardDemoSource,
    source: queueBoardSource,
    usage: `import { QueueBoard } from '@/components/queue-board'

<QueueBoard
  title="Pharmacy"
  stations={['Window 1', 'Window 2']}
  tickets={[
    { number: 'A-041', status: 'called', station: 'Window 1', calledAt: '2026-12-14T09:10:00Z' },
    { number: 'A-042', status: 'waiting', issuedAt: '2026-12-14T09:01:00Z' },
  ]}
/>`,
    props: [
      {
        name: 'tickets',
        type: 'QueueTicket[]',
        description: 'The queue, in any order; sorted with sortQueue.',
        required: true,
      },
      {
        name: 'stations',
        type: 'string[]',
        description:
          'Stations to show a now-serving panel for, in order; defaults to those of the called tickets.',
      },
      { name: 'showDone', type: 'boolean', description: 'Also list done and skipped tickets.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Queue".' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from queueBoardVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller numbers and tighter spacing.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'queue-board-list',
    exportName: 'QueueBoardList',
    title: 'Queue Board (list)',
    designOf: 'queue-board',
    design: 'List',
    type: 'component',
    category: 'workflow',
    description:
      'The queue board for a reception desk monitor: a compact table of stations with the ticket now being served, its status and lane in words (announced politely), then the waiting tickets in order with their position and lane. Numbers only, never names. Takes QueueTicket records.',
    dependsOn: ['table', 'queue-board', 'medkit-utils', 'medkit-theme'],
    demo: QueueBoardListDemo,
    demoSource: queueBoardListDemoSource,
    source: queueBoardListSource,
    usage: `import { QueueBoardList } from '@/components/queue-board-list'

  <QueueBoardList
    title="Pharmacy"
    stations={['Window 1', 'Window 2']}
    tickets={[
      { id: 't1', number: 'A-041', status: 'called', station: 'Window 1' },
      { id: 't2', number: 'S-012', status: 'in-progress', station: 'Window 2', lane: 'Senior' },
      { id: 't3', number: 'A-042', status: 'waiting', issuedAt: '2026-12-14T09:01:00Z' },
    ]}
  />

  // a side panel next to the desk's own work
  <QueueBoardList tickets={tickets} variant="outline" dense showDone />`,
    props: [
      {
        name: 'tickets',
        type: 'QueueTicket[]',
        description:
          'The same records as Queue Board, from medkit-utils: number, status (waiting | called | in-progress | done | skipped), station, issuedAt, calledAt, lane.',
        required: true,
      },
      {
        name: 'stations',
        type: 'string[]',
        description:
          'Stations to list, in order; an idle one reads "No ticket is being called". Defaults to the stations of the called tickets.',
      },
      {
        name: 'showDone',
        type: 'boolean',
        description: 'Also list the done and skipped tickets.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading and region name. Default "Queue".',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or border only. Classes are exported as queueBoardListVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows and a smaller heading.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'invoice-summary',
    exportName: 'InvoiceSummary',
    title: 'Invoice Summary',
    design: 'Document',
    type: 'component',
    category: 'billing',
    description:
      'A bill as a document: number, status in words, dates, payer, charge lines with codes and amounts, and the totals with the balance due emphasised or "Nothing owed". Takes an InvoiceRecord; totals come from invoiceTotals.',
    dependsOn: ['badge', 'table', 'medkit-utils', 'medkit-theme'],
    demo: InvoiceSummaryDemo,
    demoSource: invoiceSummaryDemoSource,
    source: invoiceSummarySource,
    usage: `import { InvoiceSummary } from '@/components/invoice-summary'

<InvoiceSummary
  invoice={{
    number: 'INV-2026-0142',
    status: 'issued',
    currency: 'USD',
    issuedAt: '2026-12-10',
    dueAt: '2026-12-24',
    lines: [{ description: 'Office visit', code: '99213', quantity: 1, unitAmount: 120 }],
    payerShare: 100,
  }}
  actions={<Button variant="outline">Download PDF</Button>}
/>`,
    props: [
      {
        name: 'invoice',
        type: 'InvoiceRecord',
        description: 'Number, status, currency, dates, payer, lines, payer share and amount paid.',
        required: true,
      },
      {
        name: 'locale',
        type: 'string',
        description: 'Locale for amounts and dates; defaults to en-US for money, en-GB for dates.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered in the header after the status.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Look, from invoiceSummaryVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter rows.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
  {
    name: 'invoice-summary-receipt',
    exportName: 'InvoiceSummaryReceipt',
    title: 'Invoice Summary (receipt)',
    designOf: 'invoice-summary',
    design: 'Receipt',
    type: 'component',
    category: 'billing',
    description:
      'The bill as a narrow till receipt that prints at 80 mm: centred header, each charge as a two-column row with quantity × unit price under it, subtotal, covered by payer, patient share, payments and the balance due in monospaced figures, and the status spelled out at the foot.',
    dependsOn: ['button', 'invoice-summary', 'medkit-utils', 'medkit-theme'],
    demo: InvoiceSummaryReceiptDemo,
    demoSource: invoiceSummaryReceiptDemoSource,
    source: invoiceSummaryReceiptSource,
    usage: `import { InvoiceSummaryReceipt } from '@/components/invoice-summary-receipt'

  <InvoiceSummaryReceipt
    printable
    header={<span className="font-semibold">Bayanihan Family Clinic</span>}
    invoice={{
      number: 'INV-2026-0142',
      status: 'partially-paid',
      currency: 'USD',
      issuedAt: '2026-12-10',
      dueAt: '2026-12-24',
      payerName: 'Sampaguita Health Plan',
      lines: [
        { description: 'Office visit', code: '99213', quantity: 1, unitAmount: 120 },
        { description: 'Complete blood count', code: '85025', quantity: 2, unitAmount: 15.5 },
      ],
      payerShare: 100,
      paid: 20,
    }}
  />`,
    props: [
      {
        name: 'invoice',
        type: 'InvoiceRecord',
        description:
          'number, status, currency, issuedAt, dueAt, lines (description, code, quantity, unitAmount), payerShare, paid, payerName, note.',
        required: true,
      },
      { name: 'locale', type: 'string', description: 'Locale for the amounts and dates.' },
      {
        name: 'header',
        type: 'ReactNode',
        description: 'Clinic name, address or logo above the receipt title.',
      },
      {
        name: 'actions',
        type: 'ReactNode',
        description: 'Rendered under the receipt; hidden when printing.',
      },
      {
        name: 'printable',
        type: 'boolean',
        description: 'Adds a Print button that calls window.print().',
      },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'plain'",
        description:
          'Paper slip, dashed tear-off outline or no frame, from invoiceSummaryReceiptVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter rows.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description: 'Forwarded to the root article.',
      },
    ],
  },
  {
    name: 'audit-log-table',
    exportName: 'AuditLogTable',
    title: 'Audit Log Table',
    design: 'Table',
    type: 'component',
    category: 'billing',
    description:
      'Who viewed or changed a record, when: the access log with the action in words and an icon, access denied marked, an action filter and text search, sorting by time or person, and selectable rows. Takes AuditEvent records.',
    dependsOn: ['button', 'input', 'label', 'select', 'table', 'medkit-utils', 'medkit-theme'],
    demo: AuditLogTableDemo,
    demoSource: auditLogTableDemoSource,
    source: auditLogTableSource,
    usage: `import { AuditLogTable } from '@/components/audit-log-table'

<AuditLogTable
  events={events}
  timeZone="Asia/Manila"
  onSelect={(event) => openEvent(event.id)}
/>`,
    props: [
      {
        name: 'events',
        type: 'AuditEvent[]',
        description: 'The log entries, in any order.',
        required: true,
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Zone the times are shown in; defaults to the viewer's.",
      },
      { name: 'locale', type: 'string', description: 'Locale of the dates and times.' },
      {
        name: 'caption',
        type: 'ReactNode',
        description: 'Table caption; also names the region when a string.',
      },
      {
        name: 'onSelect',
        type: '(event: AuditEvent) => void',
        description: 'Makes rows interactive (click, Enter, Space).',
      },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'defaultSort',
        type: "{ key: 'at' | 'actor'; direction: 'asc' | 'desc' }",
        description: 'Initial sort; defaults to newest first.',
      },
      { name: 'defaultAction', type: 'AuditAction', description: 'Initial action filter.' },
      { name: 'hideToolbar', type: 'boolean', description: 'Hide the filter toolbar.' },
      {
        name: 'variant',
        type: "'default' | 'striped' | 'plain'",
        description: 'Look, from auditLogTableVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter cells.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'audit-log-table-timeline',
    exportName: 'AuditLogTableTimeline',
    title: 'Audit Log Table (timeline)',
    designOf: 'audit-log-table',
    design: 'Timeline',
    type: 'component',
    category: 'billing',
    description:
      'The access log as a vertical timeline grouped by day: time, the action in words with its icon, subject, who with role, detail and source, with access denied spelled out and marked. Same toolbar and filter logic as the table (action filter, search, live count) plus newest/oldest first; entries become buttons with onSelect.',
    dependsOn: [
      'button',
      'input',
      'label',
      'select',
      'audit-log-table',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: AuditLogTableTimelineDemo,
    demoSource: auditLogTableTimelineDemoSource,
    source: auditLogTableTimelineSource,
    usage: `import { AuditLogTableTimeline } from '@/components/audit-log-table-timeline'

  <AuditLogTableTimeline
    timeZone="Asia/Manila"
    onSelect={(event) => openEvent(event.id)}
    events={[
      {
        id: 'e1',
        at: '2026-12-14T08:00:00Z',
        actor: { name: 'Dr. Liwayway Magsaysay', role: 'Physician' },
        action: 'view',
        subject: 'Patient MRN-00042',
        source: '10.0.0.12',
      },
      {
        id: 'e2',
        at: '2026-12-14T09:12:00Z',
        actor: { name: 'Ben Cruz', role: 'Billing' },
        action: 'denied',
        subject: 'Clinical note 5120',
        detail: 'Not on the care team',
      },
    ]}
  />`,
    props: [
      {
        name: 'events',
        type: 'AuditEvent[]',
        description: 'id, at, actor (name, role), action, subject, detail, source.',
        required: true,
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Zone the days and times are shown in; defaults to the viewer's.",
      },
      { name: 'locale', type: 'string', description: 'Locale for the day headings and times.' },
      { name: 'caption', type: 'ReactNode', description: 'Names the log; shown above it.' },
      {
        name: 'onSelect',
        type: '(event: AuditEvent) => void',
        description: 'Makes entries buttons (click, Enter, Space).',
      },
      { name: 'selectedId', type: 'string', description: 'Entry marked as pressed.' },
      {
        name: 'defaultSort',
        type: 'AuditLogSort',
        description: 'Initial order; only the time direction applies.',
      },
      { name: 'defaultAction', type: 'AuditAction', description: 'Initial action filter.' },
      { name: 'hideToolbar', type: 'boolean', description: 'Hide the filter toolbar.' },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Framed card, a muted panel per day or no frame, from auditLogTableTimelineVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter entries.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'permission-matrix',
    exportName: 'PermissionMatrix',
    title: 'Permission Matrix',
    design: 'Checkbox grid',
    type: 'component',
    category: 'billing',
    description:
      'Decide what each role may do in the system: permissions are rows grouped by module (Patients, Orders, Billing), roles are columns, and every cell is a checkbox. A group row grants or revokes the whole module for a role and shows a mixed state when only part is granted; each column header counts what the role holds. Sensitive permissions carry a "Sensitive" badge with an icon, and locked system roles show their grants without allowing changes. You own the catalogue, the roles and saving.',
    dependsOn: ['card', 'table', 'checkbox', 'badge', 'skeleton', 'medkit-utils'],
    demo: PermissionMatrixDemo,
    demoSource: permissionMatrixDemoSource,
    source: permissionMatrixSource,
    usage: `import { PermissionMatrix } from '@/components/permission-matrix'
import type { Permission, PermissionGrants, PermissionRole } from '@/lib/medkit'

const permissions: Permission[] = [
  { id: 'patients.read', label: 'View patient charts', group: 'Patients' },
  { id: 'orders.sign', label: 'Sign orders', group: 'Orders' },
  { id: 'admin.export', label: 'Export records', group: 'Administration', sensitive: true },
]
const roles: PermissionRole[] = [
  { id: 'admin', name: 'Administrator', locked: true },
  { id: 'nurse', name: 'Nurse' },
]

const [grants, setGrants] = useState<PermissionGrants>(saved)

<PermissionMatrix
  permissions={permissions}
  roles={roles}
  value={grants}
  onValueChange={(next, change) => setGrants(next)}
  actions={<Button onClick={() => save(grants)}>Save</Button>}
/>`,
    props: [
      {
        name: 'permissions',
        type: 'Permission[]',
        description:
          'The catalogue in display order: id, label, optional description, group (the module) and sensitive.',
        required: true,
      },
      {
        name: 'roles',
        type: 'PermissionRole[]',
        description:
          'The roles: id, name, optional description and locked (shown, never editable).',
        required: true,
      },
      {
        name: 'value / defaultValue',
        type: 'PermissionGrants',
        description: 'Controlled or uncontrolled grants: role id → granted permission ids.',
      },
      {
        name: 'onValueChange',
        type: '(grants: PermissionGrants, change: PermissionChange) => void',
        description:
          'Called on every edit with the new grants and { roleId, permissionIds, granted }. Save and audit here.',
      },
      {
        name: 'readOnly',
        type: 'boolean',
        description: 'Show the grants without allowing changes.',
      },
      {
        name: 'title / description / actions',
        type: 'ReactNode',
        description: 'Header title ("Role permissions"), the line under it and header buttons.',
      },
      {
        name: 'loading / loadingRows',
        type: 'boolean / number',
        description: 'Skeleton while the catalogue or grants load.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card (default), no frame, or zebra permission rows. Classes are exported as permissionMatrixVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows; descriptions hidden.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'permission-matrix-board',
    exportName: 'PermissionMatrixBoard',
    title: 'Permission Matrix (board)',
    designOf: 'permission-matrix',
    design: 'Board',
    type: 'component',
    category: 'billing',
    description:
      'Drag-and-drop design of the permission matrix, one role at a time: tabs pick the role, and its permissions sit in two columns, Available and Granted, grouped by module. Drag a card across to grant or revoke it, or use the arrow button on the card (keyboard and touch); Grant all and Revoke all move a whole column. A live region says what changed. Same records, grants and onValueChange as the checkbox grid.',
    dependsOn: ['card', 'tabs', 'button', 'skeleton', 'permission-matrix', 'medkit-utils'],
    demo: PermissionMatrixBoardDemo,
    demoSource: permissionMatrixBoardDemoSource,
    source: permissionMatrixBoardSource,
    usage: `import { PermissionMatrixBoard } from '@/components/permission-matrix-board'

<PermissionMatrixBoard
  permissions={permissions}
  roles={roles}
  value={grants}
  onValueChange={setGrants}
  role={roleId}
  onRoleChange={setRoleId}
/>`,
    props: [
      {
        name: 'permissions',
        type: 'Permission[]',
        description:
          'The catalogue in display order: id, label, optional description, group (the module) and sensitive.',
        required: true,
      },
      {
        name: 'roles',
        type: 'PermissionRole[]',
        description:
          'The roles: id, name, optional description and locked (shown, never editable).',
        required: true,
      },
      {
        name: 'value / defaultValue',
        type: 'PermissionGrants',
        description: 'Controlled or uncontrolled grants: role id → granted permission ids.',
      },
      {
        name: 'onValueChange',
        type: '(grants: PermissionGrants, change: PermissionChange) => void',
        description:
          'Called on every edit with the new grants and { roleId, permissionIds, granted }. Save and audit here.',
      },
      {
        name: 'readOnly',
        type: 'boolean',
        description: 'Show the grants without allowing changes.',
      },
      {
        name: 'title / description / actions',
        type: 'ReactNode',
        description: 'Header title ("Role permissions"), the line under it and header buttons.',
      },
      {
        name: 'loading / loadingRows',
        type: 'boolean / number',
        description: 'Skeleton while the catalogue or grants load.',
      },
      {
        name: 'role / defaultRole / onRoleChange',
        type: 'string / string / (roleId: string) => void',
        description: 'Controlled or uncontrolled active role; defaults to the first.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or ring only. Classes are exported as permissionMatrixBoardVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller cards; descriptions hidden.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the root card; className is merged.',
      },
    ],
  },
  {
    name: 'user-list',
    exportName: 'UserList',
    title: 'User List',
    design: 'Table',
    type: 'component',
    category: 'billing',
    description:
      "The people who can sign in to the clinic system: name with username or email, role badges, account status in words with an icon (active, invited, suspended, locked, deactivated), two-factor on or off, and last sign-in. Search by name, username or email, filter by role and status, sort by name or last sign-in, and act on an account from its menu (edit, reset password, suspend). Roles are the permission matrix's PermissionRole records; you own inviting, saving and auditing.",
    dependsOn: [
      'avatar',
      'badge',
      'button',
      'dropdown-menu',
      'input',
      'label',
      'select',
      'skeleton',
      'table',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: UserListDemo,
    demoSource: userListDemoSource,
    source: userListSource,
    usage: `import { UserList } from '@/components/user-list'

<UserList
  title="Clinic users"
  roles={roles}
  actions={[
    { id: 'edit', label: 'Edit' },
    { id: 'reset-password', label: 'Reset password' },
    {
      id: 'suspend',
      label: 'Suspend',
      destructive: true,
      hidden: (user) => user.status !== 'active',
    },
  ]}
  onAction={(actionId, user) => runAction(actionId, user.id)}
  timeZone="Asia/Manila"
  users={[
    {
      id: 'u1',
      name: 'Ana Reyes',
      username: 'areyes',
      email: 'a.reyes@clinic.example',
      roleIds: ['nurse'],
      status: 'active',
      mfa: true,
      lastSignInAt: '2026-12-14T06:45:00Z',
    },
    { id: 'u2', name: 'Carla Dizon', roleIds: ['nurse'], status: 'invited' },
  ]}
/>`,
    props: [
      {
        name: 'users',
        type: 'SystemUser[]',
        description:
          'id, name, username, email, avatarUrl, roleIds, department, status, mfa, lastSignInAt.',
        required: true,
      },
      {
        name: 'roles',
        type: 'PermissionRole[]',
        description:
          "The roles users' roleIds point at (the permission matrix's records); also fill the role filter.",
      },
      {
        name: 'actions',
        type: 'UserListAction[]',
        description:
          'Menu items per user: id, label, icon, destructive, hidden(user), disabled(user).',
      },
      {
        name: 'onAction',
        type: '(actionId: string, user: SystemUser) => void',
        description: 'Called with the chosen menu item and its user.',
      },
      {
        name: 'onSelect',
        type: '(user: SystemUser) => void',
        description: 'Makes rows interactive (click, Enter, Space).',
      },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      { name: 'loading', type: 'boolean', description: 'Show skeletons instead of users.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; also names the region.' },
      { name: 'description', type: 'ReactNode', description: 'Line under the title.' },
      {
        name: 'headerActions',
        type: 'ReactNode',
        description: 'Buttons beside the title, e.g. "Invite user".',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Zone the sign-in times are shown in; defaults to the viewer's.",
      },
      { name: 'locale', type: 'string', description: 'Locale of the sign-in times.' },
      { name: 'hideToolbar', type: 'boolean', description: 'Hide the search and filters.' },
      { name: 'defaultStatus', type: 'SystemUserStatus', description: 'Initial status filter.' },
      { name: 'defaultRole', type: 'string', description: 'Initial role filter (a role id).' },
      {
        name: 'defaultSort',
        type: "{ key: 'name' | 'lastSignIn'; direction: 'asc' | 'desc' }",
        description: 'Initial sort; defaults to name A–Z.',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      {
        name: 'variant',
        type: "'default' | 'striped' | 'plain'",
        description: 'Look, from userListVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter cells.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
  {
    name: 'user-list-cards',
    exportName: 'UserListCards',
    title: 'User List (cards)',
    designOf: 'user-list',
    design: 'Cards',
    type: 'component',
    category: 'billing',
    description:
      'The user list as a grid of cards: avatar, name with username or email, status in words with an icon, department, role badges, two-factor and last sign-in, with the actions menu in the corner. Same records, toolbar, filters and actions as the table; with onSelect the name becomes a button that covers the card.',
    dependsOn: ['card', 'skeleton', 'user-list', 'medkit-utils', 'medkit-theme'],
    demo: UserListCardsDemo,
    demoSource: userListCardsDemoSource,
    source: userListCardsSource,
    usage: `import { UserListCards } from '@/components/user-list-cards'

<UserListCards
  roles={roles}
  actions={[
    { id: 'edit', label: 'Edit' },
    { id: 'reset-password', label: 'Reset password' },
    {
      id: 'suspend',
      label: 'Suspend',
      destructive: true,
      hidden: (user) => user.status !== 'active',
    },
  ]}
  onAction={(actionId, user) => runAction(actionId, user.id)}
  timeZone="Asia/Manila"
  users={[
    {
      id: 'u1',
      name: 'Ana Reyes',
      username: 'areyes',
      email: 'a.reyes@clinic.example',
      roleIds: ['nurse'],
      status: 'active',
      mfa: true,
      lastSignInAt: '2026-12-14T06:45:00Z',
    },
    { id: 'u2', name: 'Carla Dizon', roleIds: ['nurse'], status: 'invited' },
  ]}
/>`,
    props: [
      {
        name: 'users',
        type: 'SystemUser[]',
        description:
          'id, name, username, email, avatarUrl, roleIds, department, status, mfa, lastSignInAt.',
        required: true,
      },
      {
        name: 'roles',
        type: 'PermissionRole[]',
        description:
          "The roles users' roleIds point at (the permission matrix's records); also fill the role filter.",
      },
      {
        name: 'actions',
        type: 'UserListAction[]',
        description:
          'Menu items per user: id, label, icon, destructive, hidden(user), disabled(user).',
      },
      {
        name: 'onAction',
        type: '(actionId: string, user: SystemUser) => void',
        description: 'Called with the chosen menu item and its user.',
      },
      {
        name: 'onSelect',
        type: '(user: SystemUser) => void',
        description: 'Makes each name a button stretched over its card.',
      },
      {
        name: 'selectedId',
        type: 'string',
        description: 'Card marked as selected (aria-pressed).',
      },
      { name: 'loading', type: 'boolean', description: 'Show skeletons instead of users.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; also names the region.' },
      { name: 'description', type: 'ReactNode', description: 'Line under the title.' },
      {
        name: 'headerActions',
        type: 'ReactNode',
        description: 'Buttons beside the title, e.g. "Invite user".',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "Zone the sign-in times are shown in; defaults to the viewer's.",
      },
      { name: 'locale', type: 'string', description: 'Locale of the sign-in times.' },
      { name: 'hideToolbar', type: 'boolean', description: 'Hide the search and filters.' },
      { name: 'defaultStatus', type: 'SystemUserStatus', description: 'Initial status filter.' },
      { name: 'defaultRole', type: 'string', description: 'Initial role filter (a role id).' },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Cards, muted cards without shadow, or borders only, from userListCardsVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller type and tighter cards.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
]

/** A palette preset's docs entry: the card as demo, the npm stylesheet as source. */
function themeItem(
  name: PresetName,
  demo: ComponentType,
  demoSource: string,
  dependsOn: string[] = ['medkit-theme'],
): DocsItem {
  const preset = findPreset(name)
  return {
    name: `theme-${name}`,
    exportName: `themes/${name}.css`,
    title: preset.title,
    type: 'theme',
    category: 'theme',
    description: preset.description,
    dependsOn,
    demo,
    demoSource,
    source: presetCss(name, preset, 'npm'),
    usage: `/* app.css: after styles.css, instead of theme.css */
@import '@joemark0008/medkit/styles.css';
@import '@joemark0008/medkit/themes/${name}.css';`,
    props: [],
  }
}

docsItems.push(
  themeItem('teal', ThemeTealDemo, themeTealDemoSource),
  themeItem('navy', ThemeNavyDemo, themeNavyDemoSource),
  themeItem('warm', ThemeWarmDemo, themeWarmDemoSource),
  themeItem('slate', ThemeSlateDemo, themeSlateDemoSource),
)

export function findDocsItem(name: string): DocsItem | undefined {
  return docsItems.find((item) => item.name === name)
}

/** The base item and all its designs, base first; just the item itself when it has none. */
export function designFamily(name: string): DocsItem[] {
  const root = findDocsItem(name)?.designOf ?? name
  return docsItems.filter((item) => item.name === root || item.designOf === root)
}

/** Alternative designs of a base item. */
export function designsOf(name: string): DocsItem[] {
  return docsItems.filter((item) => item.designOf === name)
}

/**
 * Items that get a docs page of their own: every item that is not a design of another. A
 * design is shown on its base item's page (`/components/<base>?design=<name>`).
 */
export const pageItems: DocsItem[] = docsItems.filter((item) => !item.designOf)
