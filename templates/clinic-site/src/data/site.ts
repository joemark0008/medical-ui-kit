// Everything the site says about the clinic lives here. Replace it with your own content or
// serve it from a CMS through src/api/site.ts. All of it is fictional.
import {
  Baby,
  FlaskConical,
  HeartPulse,
  ScanLine,
  Stethoscope,
  Syringe,
  UserRound,
  Video,
} from 'lucide-react'
import type {
  Accreditation,
  FaqEntry,
  HealthArticle,
  Insurer,
  Location,
  NavGroup,
  NavItem,
  OpeningHours,
  Practitioner,
  Service,
  SiteBrand,
  Testimonial,
} from '@/lib/medkit'

export const brand: SiteBrand = {
  name: 'Sampaguita Family Clinic',
  tagline: 'Care for every family',
  icon: HeartPulse,
  href: '/',
}

export const phone = '+63 900 000 0100'
export const emergencyPhone = '+63 900 000 0911'
export const email = 'hello@example.org'

export const navigation: NavItem[] = [
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'doctors', label: 'Doctors', href: '/doctors' },
  {
    id: 'patients',
    label: 'For patients',
    items: [
      { id: 'locations', label: 'Hours and locations', href: '/locations' },
      { id: 'insurance', label: 'Insurance', href: '/insurance' },
      { id: 'faq', label: 'Questions', href: '/faq' },
    ],
  },
  { id: 'articles', label: 'Health articles', href: '/articles' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]

export const footerGroups: NavGroup[] = [
  {
    id: 'services',
    label: 'Services',
    items: [
      { id: 'family', label: 'Family medicine', href: '/services' },
      { id: 'paediatrics', label: 'Paediatrics', href: '/services' },
      { id: 'laboratory', label: 'Laboratory', href: '/services' },
      { id: 'telehealth', label: 'Telehealth', href: '/services' },
    ],
  },
  {
    id: 'patients',
    label: 'For patients',
    items: [
      { id: 'book', label: 'Book an appointment', href: '/book' },
      { id: 'insurance', label: 'Insurance accepted', href: '/insurance' },
      { id: 'faq', label: 'Questions', href: '/faq' },
      { id: 'articles', label: 'Health articles', href: '/articles' },
    ],
  },
]

export const legalLinks: NavItem[] = [
  { id: 'privacy', label: 'Privacy', href: '/faq' },
  { id: 'accessibility', label: 'Accessibility', href: '/contact' },
]

const weekdayHours: OpeningHours['regular'] = [
  { day: 1, ranges: [{ open: '08:00', close: '17:00' }] },
  { day: 2, ranges: [{ open: '08:00', close: '17:00' }] },
  { day: 3, ranges: [{ open: '08:00', close: '17:00' }] },
  { day: 4, ranges: [{ open: '08:00', close: '17:00' }] },
  { day: 5, ranges: [{ open: '08:00', close: '17:00' }] },
  { day: 6, ranges: [{ open: '09:00', close: '12:00' }] },
]

export const mainHours: OpeningHours = {
  timeZone: 'Asia/Manila',
  regular: weekdayHours,
  exceptions: [
    { date: '2026-12-25', label: 'Christmas Day', ranges: [] },
    { date: '2027-01-01', label: "New Year's Day", ranges: [] },
  ],
  emergency: 'For emergencies call the emergency line, open 24 hours.',
}

export const locations: Location[] = [
  {
    id: 'main',
    name: 'Rizal Avenue Clinic',
    primary: true,
    address: {
      line1: '12 Rizal Ave',
      city: 'Quezon City',
      region: 'Metro Manila',
      postalCode: '1100',
    },
    phone,
    email: 'rizal@example.org',
    mapUrl: 'https://www.openstreetmap.org/#map=17/14.6042/120.9822',
    hours: mainHours,
    parking: 'Free parking behind the building',
    transit: 'LRT-1 Doroteo Jose, 5 minutes on foot',
    accessibility: 'Step-free entrance and lift to every floor',
    services: ['Family medicine', 'Paediatrics', 'Laboratory', 'Imaging'],
  },
  {
    id: 'north',
    name: 'North Branch',
    address: {
      line1: '5 Katipunan Ave',
      line2: '2nd floor',
      city: 'Quezon City',
      postalCode: '1108',
    },
    phone: '+63 900 000 0200',
    email: 'north@example.org',
    mapUrl: 'https://www.openstreetmap.org/#map=17/14.6399/121.0742',
    hours: {
      timeZone: 'Asia/Manila',
      regular: [
        { day: 1, ranges: [{ open: '09:00', close: '18:00' }] },
        { day: 2, ranges: [{ open: '09:00', close: '18:00' }] },
        { day: 3, ranges: [{ open: '09:00', close: '18:00' }] },
        { day: 4, ranges: [{ open: '09:00', close: '18:00' }] },
        { day: 5, ranges: [{ open: '09:00', close: '18:00' }] },
      ],
    },
    parking: 'Street parking only',
    services: ['Family medicine', 'Paediatrics', 'Vaccinations'],
  },
]

export const services: Service[] = [
  {
    id: 'family-medicine',
    name: 'Family medicine',
    summary: 'Check-ups, common illnesses and long-term conditions for every age.',
    department: 'Primary care',
    icon: Stethoscope,
    href: '/book',
    featured: true,
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics',
    summary: 'Well-child visits, growth checks and care when your child is unwell.',
    department: 'Primary care',
    icon: Baby,
    href: '/book',
    featured: true,
  },
  {
    id: 'womens-health',
    name: "Women's health",
    summary: 'Routine screening, family planning advice and prenatal check-ups.',
    department: 'Primary care',
    icon: UserRound,
    href: '/book',
  },
  {
    id: 'vaccinations',
    name: 'Vaccinations',
    summary: 'Childhood schedules, travel vaccines and annual flu shots.',
    department: 'Prevention',
    icon: Syringe,
    href: '/book',
  },
  {
    id: 'annual-physical',
    name: 'Annual physical',
    summary: 'A yearly check-up with the tests that fit your age and history.',
    department: 'Prevention',
    icon: HeartPulse,
    href: '/book',
    featured: true,
  },
  {
    id: 'laboratory',
    name: 'Laboratory',
    summary: 'Blood tests and other samples, with results in your patient record.',
    department: 'Diagnostics',
    icon: FlaskConical,
  },
  {
    id: 'imaging',
    name: 'Imaging',
    summary: 'X-ray and ultrasound at the Rizal Avenue clinic.',
    department: 'Diagnostics',
    icon: ScanLine,
  },
  {
    id: 'telehealth',
    name: 'Telehealth',
    summary: 'Video consultations for follow-ups and simple concerns.',
    department: 'Primary care',
    icon: Video,
    href: '/book',
  },
]

export const practitioners: Practitioner[] = [
  {
    id: 'reyes',
    name: 'Dr. Ana Reyes',
    credentials: 'MD, FPAFP',
    title: 'Family physician',
    specialties: ['Family medicine'],
    languages: ['English', 'Filipino'],
    gender: 'female',
    locationIds: ['main', 'north'],
    acceptingNewPatients: true,
    telehealth: true,
    bio: 'Dr. Reyes has looked after families at the clinic since it opened and leads the annual physical programme.',
    profileHref: '/doctors/reyes',
    bookHref: '/book?doctor=reyes',
  },
  {
    id: 'dizon',
    name: 'Dr. Carmen Dizon',
    credentials: 'MD, FPPS',
    title: 'Paediatrician',
    specialties: ['Paediatrics'],
    languages: ['English', 'Filipino', 'Ilocano'],
    gender: 'female',
    locationIds: ['main'],
    acceptingNewPatients: true,
    bio: 'Well-child visits, growth checks and vaccinations from birth to 18.',
    profileHref: '/doctors/dizon',
    bookHref: '/book?doctor=dizon',
  },
  {
    id: 'villanueva',
    name: 'Dr. Luis Villanueva',
    credentials: 'MD',
    title: 'Family physician',
    specialties: ['Family medicine', 'Telehealth'],
    languages: ['English', 'Cebuano'],
    gender: 'male',
    locationIds: ['north'],
    acceptingNewPatients: true,
    telehealth: true,
    bio: 'Sees adults and older people, in the clinic and by video.',
    profileHref: '/doctors/villanueva',
    bookHref: '/book?doctor=villanueva',
  },
  {
    id: 'santos',
    name: 'Dr. Miguel Santos',
    credentials: 'MD, FPOGS',
    title: "Women's health",
    specialties: ["Women's health"],
    languages: ['English', 'Filipino'],
    gender: 'male',
    locationIds: ['main'],
    acceptingNewPatients: false,
    bio: 'Routine screening and prenatal check-ups on Tuesdays and Thursdays.',
    profileHref: '/doctors/santos',
    bookHref: '/book?doctor=santos',
  },
  {
    id: 'lim',
    name: 'Dr. Grace Lim',
    credentials: 'MD',
    title: 'Paediatrician',
    specialties: ['Paediatrics', 'Vaccinations'],
    languages: ['English', 'Filipino', 'Hokkien'],
    gender: 'female',
    locationIds: ['north'],
    acceptingNewPatients: true,
    telehealth: true,
    bio: 'Runs the vaccination clinic at the North Branch on Saturdays.',
    profileHref: '/doctors/lim',
    bookHref: '/book?doctor=lim',
  },
  {
    id: 'bautista',
    name: 'Dr. Ramon Bautista',
    credentials: 'MD, FPCP',
    title: 'Internist',
    specialties: ['Internal medicine', 'Family medicine'],
    languages: ['English', 'Filipino'],
    gender: 'male',
    locationIds: ['main'],
    acceptingNewPatients: true,
    bio: 'Long-term conditions such as diabetes and high blood pressure.',
    profileHref: '/doctors/bautista',
    bookHref: '/book?doctor=bautista',
  },
]

export const insurers: Insurer[] = [
  { id: 'philhealth', name: 'PhilHealth', group: 'Government' },
  { id: 'maxicare', name: 'Maxicare', group: 'HMO', plans: ['Gold', 'Silver'] },
  { id: 'intellicare', name: 'Intellicare', group: 'HMO' },
  { id: 'medicard', name: 'Medicard', group: 'HMO', note: 'Pre-approval needed for imaging.' },
  { id: 'valucare', name: 'ValuCare', group: 'HMO' },
  { id: 'bupa', name: 'Bupa Global', group: 'International' },
  { id: 'cigna', name: 'Cigna', group: 'International' },
]

export const paymentOptions = ['Cash', 'Credit or debit card', 'GCash', 'Maya']

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: 'Friendly staff and a short wait. The doctor took time to explain the next steps.',
    author: 'M. S., Quezon City',
    rating: 5,
    source: 'Google',
    date: '2026-11-02',
    context: 'Family medicine',
  },
  {
    id: 't2',
    quote: 'Easy to book online and the clinic is well signposted from the station.',
    author: 'Verified patient',
    rating: 4,
    source: 'Patient survey',
    date: '2026-10-18',
  },
  {
    id: 't3',
    quote: 'The paediatric waiting area kept my two kids busy. Parking was easy to find.',
    author: 'R. D., Pasig',
    rating: 5,
    source: 'Google',
    date: '2026-09-30',
    context: 'Paediatrics',
  },
]

export const faq: FaqEntry[] = [
  {
    id: 'book',
    topic: 'Appointments',
    question: 'How do I book an appointment?',
    answer:
      'Use the booking form on this site, call us, or walk in. We confirm by phone or text within one working day.',
  },
  {
    id: 'walk-in',
    topic: 'Appointments',
    question: 'Do you accept walk-ins?',
    answer:
      'Yes, during opening hours. Patients with an appointment are seen first, so a wait is possible.',
  },
  {
    id: 'bring',
    topic: 'Your visit',
    question: 'What should I bring to my first visit?',
    answer: 'A photo ID, your insurance or HMO card, and a list of the medicines you take.',
  },
  {
    id: 'results',
    topic: 'Your visit',
    question: 'How do I get my laboratory results?',
    answer: 'Results go into your patient record; we call you if anything needs a follow-up visit.',
  },
  {
    id: 'hmo',
    topic: 'Billing',
    question: 'Which HMOs do you accept?',
    answer:
      'See the Insurance page for the current list. Coverage depends on your plan, so bring your card.',
  },
  {
    id: 'records',
    topic: 'Billing',
    question: 'How do I request a copy of my records?',
    answer: 'Ask at reception or email us. Copies are ready within five working days.',
  },
]

export interface Article extends HealthArticle {
  slug: string
  /** Body paragraphs, plain text. */
  body: string[]
}

export const articles: Article[] = [
  {
    id: 'a1',
    slug: 'flu-season-checklist',
    title: 'A simple checklist for flu season',
    summary: 'Small habits that help your household through the rainy months.',
    href: '/articles/flu-season-checklist',
    author: 'Clinic staff',
    reviewedBy: 'Dr. Ana Reyes',
    reviewedAt: '2026-10-01',
    publishedAt: '2026-10-05',
    readingMinutes: 3,
    topic: 'Prevention',
    body: [
      'Wash hands often, especially after commuting and before meals. Soap and water for twenty seconds does the job.',
      'Keep a thermometer at home and note any fever with the time. It helps your doctor if you do need a visit.',
      'Ask us about the annual flu vaccine. It is available at both clinics from September.',
    ],
  },
  {
    id: 'a2',
    slug: 'well-child-visits',
    title: 'What happens at a well-child visit',
    summary: 'Growth, development and vaccinations, explained for first-time parents.',
    href: '/articles/well-child-visits',
    author: 'Dr. Carmen Dizon',
    reviewedBy: 'Dr. Grace Lim',
    reviewedAt: '2026-09-12',
    publishedAt: '2026-09-15',
    readingMinutes: 4,
    topic: 'Paediatrics',
    body: [
      'A well-child visit is a scheduled check when your child is not unwell. We measure growth, talk about feeding and sleep, and keep vaccinations on track.',
      'Bring your child’s health booklet and any questions you have written down. No question is too small.',
      'Visits are more frequent in the first year and then once a year.',
    ],
  },
  {
    id: 'a3',
    slug: 'blood-pressure-at-home',
    title: 'Checking your blood pressure at home',
    summary: 'How to take a reading your doctor can use.',
    href: '/articles/blood-pressure-at-home',
    author: 'Dr. Ramon Bautista',
    reviewedBy: 'Dr. Ana Reyes',
    reviewedAt: '2026-08-20',
    publishedAt: '2026-08-22',
    readingMinutes: 3,
    topic: 'Long-term conditions',
    body: [
      'Sit quietly for five minutes with your back supported and feet on the floor. Rest your arm at heart level.',
      'Take two readings a minute apart, morning and evening, and write both down with the date.',
      'Bring the log to your next visit. Your doctor interprets the numbers in the context of your history.',
    ],
  },
  {
    id: 'a4',
    slug: 'telehealth-how-it-works',
    title: 'How a telehealth visit works',
    summary: 'What you need, what we can help with by video, and when to come in.',
    href: '/articles/telehealth-how-it-works',
    author: 'Clinic staff',
    publishedAt: '2026-07-10',
    readingMinutes: 2,
    topic: 'Your visit',
    body: [
      'You need a phone or computer with a camera and a quiet place. We send a link by text before the visit.',
      'Video visits suit follow-ups, prescription renewals and questions about results. Anything that needs an examination is better in the clinic.',
    ],
  },
]

export const accreditations: Accreditation[] = [
  { label: 'DOH licensed' },
  { label: 'PhilHealth accredited' },
]
