// Fictional hospital content. Everything here is invented: names, numbers, addresses,
// doctors, reviews. Replace it with your own content or load it from a CMS in src/api/site.ts.
import {
  Activity,
  Baby,
  Bone,
  Brain,
  Eye,
  FlaskConical,
  HeartPulse,
  Hospital,
  ScanLine,
  Stethoscope,
  Syringe,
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
  name: 'San Lorenzo General Hospital',
  tagline: 'Here for the whole city, day and night',
  icon: Hospital,
  href: '/',
}

export const phone = '+63 900 100 2000'
export const emergencyPhone = '+63 900 100 2911'
export const email = 'hello@example.org'

export const nav: NavItem[] = [
  { id: 'departments', label: 'Departments', href: '/departments' },
  { id: 'doctors', label: 'Find a doctor', href: '/doctors' },
  {
    id: 'patients',
    label: 'Patients & visitors',
    items: [
      { id: 'visiting', label: 'Visiting hours & admissions', href: '/patients-visitors' },
      { id: 'insurance', label: 'Insurance', href: '/insurance' },
      { id: 'faq', label: 'Questions', href: '/faq' },
      { id: 'emergency', label: 'Emergency', href: '/emergency' },
    ],
  },
  { id: 'locations', label: 'Locations', href: '/locations' },
  { id: 'news', label: 'News', href: '/news' },
]

export const footerGroups: NavGroup[] = [
  {
    label: 'Care',
    items: [
      { id: 'departments', label: 'Departments', href: '/departments' },
      { id: 'doctors', label: 'Find a doctor', href: '/doctors' },
      { id: 'emergency', label: 'Emergency', href: '/emergency' },
      { id: 'appointments', label: 'Request an appointment', href: '/appointments' },
    ],
  },
  {
    label: 'Patients & visitors',
    items: [
      { id: 'visiting', label: 'Visiting hours & admissions', href: '/patients-visitors' },
      { id: 'insurance', label: 'Insurance accepted', href: '/insurance' },
      { id: 'faq', label: 'Questions', href: '/faq' },
      { id: 'locations', label: 'Locations', href: '/locations' },
    ],
  },
  {
    label: 'About',
    items: [
      { id: 'news', label: 'News', href: '/news' },
      { id: 'contact', label: 'Contact', href: '/contact' },
    ],
  },
]

export const legal: NavItem[] = [
  { id: 'privacy', label: 'Privacy', href: '/privacy' },
  { id: 'accessibility', label: 'Accessibility', href: '/accessibility' },
]

const weekdayHours: OpeningHours['regular'] = [1, 2, 3, 4, 5].map((day) => ({
  day: day as 1 | 2 | 3 | 4 | 5,
  ranges: [{ open: '07:00', close: '19:00' }],
}))

/** Outpatient hours of the main campus; the emergency department never closes. */
export const campusHours: OpeningHours = {
  timeZone: 'Asia/Manila',
  regular: [...weekdayHours, { day: 6, ranges: [{ open: '08:00', close: '14:00' }] }],
  exceptions: [{ date: '2026-12-25', label: 'Christmas Day', ranges: [] }],
  emergency: 'Emergency department open 24 hours, every day',
}

/** The emergency department as an hours record: every day, all day. */
export const emergencyHours: OpeningHours = {
  timeZone: 'Asia/Manila',
  regular: [0, 1, 2, 3, 4, 5, 6].map((day) => ({
    day: day as 0 | 1 | 2 | 3 | 4 | 5 | 6,
    ranges: [{ open: '00:00', close: '24:00' }],
  })),
  note: 'Walk in or call the emergency line. Ambulance bay on Lopez Avenue.',
}

export const locations: Location[] = [
  {
    id: 'main',
    name: 'Main campus',
    primary: true,
    address: {
      line1: '1 Lopez Avenue',
      city: 'Quezon City',
      region: 'Metro Manila',
      postalCode: '1101',
    },
    phone,
    email,
    hours: campusHours,
    parking: 'Multi-level car park on Lopez Avenue, first hour free for outpatients',
    transit: 'MRT Kamuning station, 10 minutes on foot; jeepneys along EDSA stop at the gate',
    accessibility: 'Step-free entrances at the main lobby and the emergency department',
    services: ['Emergency', 'Inpatient wards', 'Surgery', 'Imaging', 'Laboratory', 'Pharmacy'],
    mapUrl: 'https://maps.example.org/san-lorenzo-main',
  },
  {
    id: 'north',
    name: 'North Satellite Center',
    address: { line1: '88 Congressional Avenue', city: 'Quezon City', postalCode: '1106' },
    phone: '+63 900 100 2100',
    hours: {
      timeZone: 'Asia/Manila',
      regular: [...weekdayHours, { day: 6, ranges: [{ open: '08:00', close: '12:00' }] }],
    },
    parking: 'Street parking and a small lot behind the building',
    services: ['Outpatient clinics', 'Laboratory', 'Imaging', 'Vaccinations'],
    mapUrl: 'https://maps.example.org/san-lorenzo-north',
  },
  {
    id: 'south',
    name: 'South Satellite Center',
    address: { line1: '210 Shaw Boulevard', city: 'Mandaluyong', postalCode: '1552' },
    phone: '+63 900 100 2200',
    hours: { timeZone: 'Asia/Manila', regular: weekdayHours },
    transit: 'MRT Shaw Boulevard station, 5 minutes on foot',
    services: ['Outpatient clinics', 'Laboratory', 'Physical therapy'],
    mapUrl: 'https://maps.example.org/san-lorenzo-south',
  },
]

export const services: Service[] = [
  // Emergency and critical care
  {
    id: 'ed',
    name: 'Emergency department',
    department: 'Emergency & critical care',
    icon: Activity,
    summary: 'Open 24 hours for injuries and sudden illness, with a dedicated area for children.',
    href: '/emergency',
    featured: true,
  },
  {
    id: 'icu',
    name: 'Intensive care',
    department: 'Emergency & critical care',
    icon: Activity,
    summary: 'Adult and neonatal intensive care units with round-the-clock specialist cover.',
  },
  // Heart
  {
    id: 'cardiology',
    name: 'Cardiology',
    department: 'Heart & vascular',
    icon: HeartPulse,
    summary: 'Consultations, ECG, echocardiography and stress testing.',
    featured: true,
  },
  {
    id: 'cath',
    name: 'Cardiac catheterisation',
    department: 'Heart & vascular',
    icon: HeartPulse,
    summary: 'Diagnostic angiography and interventional procedures.',
  },
  {
    id: 'vascular',
    name: 'Vascular surgery',
    department: 'Heart & vascular',
    icon: HeartPulse,
    summary: 'Treatment of conditions of the arteries and veins.',
  },
  // Children
  {
    id: 'paediatrics',
    name: 'Paediatrics',
    department: "Children's health",
    icon: Baby,
    summary: 'General paediatric clinics, well-child visits and vaccinations.',
    featured: true,
  },
  {
    id: 'nicu',
    name: 'Neonatal care',
    department: "Children's health",
    icon: Baby,
    summary: 'Care for newborns who need extra support after birth.',
  },
  {
    id: 'peds-surgery',
    name: 'Paediatric surgery',
    department: "Children's health",
    icon: Baby,
    summary: 'Surgical care for infants, children and adolescents.',
  },
  // Women
  {
    id: 'obgyn',
    name: 'Obstetrics & gynaecology',
    department: "Women's health",
    icon: Stethoscope,
    summary: 'Prenatal care, delivery suites and gynaecology clinics.',
    featured: true,
  },
  {
    id: 'breast',
    name: 'Breast clinic',
    department: "Women's health",
    icon: Stethoscope,
    summary: 'Screening, diagnosis and follow-up in one place.',
  },
  // Surgery
  {
    id: 'general-surgery',
    name: 'General surgery',
    department: 'Surgery',
    icon: Syringe,
    summary: 'Elective and emergency procedures, many done as day surgery.',
  },
  {
    id: 'ortho',
    name: 'Orthopaedics',
    department: 'Surgery',
    icon: Bone,
    summary: 'Fractures, joint replacement and sports injuries.',
    featured: true,
  },
  {
    id: 'ent',
    name: 'Ear, nose & throat',
    department: 'Surgery',
    icon: Stethoscope,
    summary: 'Hearing, sinus and throat conditions for adults and children.',
  },
  // Neuro
  {
    id: 'neurology',
    name: 'Neurology',
    department: 'Brain & nerves',
    icon: Brain,
    summary: 'Stroke care, epilepsy, headache and movement disorders.',
    featured: true,
  },
  {
    id: 'neurosurgery',
    name: 'Neurosurgery',
    department: 'Brain & nerves',
    icon: Brain,
    summary: 'Surgery of the brain and spine.',
  },
  // Diagnostics
  {
    id: 'imaging',
    name: 'Imaging',
    department: 'Diagnostics',
    icon: ScanLine,
    summary: 'X-ray, ultrasound, CT and MRI with same-week appointments.',
  },
  {
    id: 'laboratory',
    name: 'Laboratory',
    department: 'Diagnostics',
    icon: FlaskConical,
    summary: 'Blood tests and pathology; walk in at any site from 07:00.',
  },
  {
    id: 'endoscopy',
    name: 'Endoscopy',
    department: 'Diagnostics',
    icon: ScanLine,
    summary: 'Gastroscopy and colonoscopy in a dedicated day unit.',
  },
  // Medicine
  {
    id: 'internal',
    name: 'Internal medicine',
    department: 'Medicine',
    icon: Stethoscope,
    summary: 'Adult medicine clinics for long-term conditions.',
  },
  {
    id: 'oncology',
    name: 'Oncology',
    department: 'Medicine',
    icon: Stethoscope,
    summary: 'Cancer care with a day chemotherapy unit and support services.',
  },
  {
    id: 'nephrology',
    name: 'Nephrology & dialysis',
    department: 'Medicine',
    icon: Stethoscope,
    summary: 'Kidney clinics and a 20-station haemodialysis unit.',
  },
  // Eyes and rehab
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    department: 'Eyes, rehabilitation & therapy',
    icon: Eye,
    summary: 'Eye examinations, cataract and retinal care.',
  },
  {
    id: 'physio',
    name: 'Physical therapy',
    department: 'Eyes, rehabilitation & therapy',
    icon: Bone,
    summary: 'Rehabilitation after injury, surgery or stroke.',
  },
]

const doctors: Practitioner[] = [
  {
    id: 'ana-reyes',
    name: 'Dr. Ana Reyes',
    credentials: 'MD, FPCP, FPCC',
    title: 'Consultant cardiologist',
    specialties: ['Cardiology'],
    languages: ['English', 'Filipino'],
    gender: 'female',
    locationIds: ['main', 'north'],
    acceptingNewPatients: true,
    telehealth: true,
    bio: 'Dr. Reyes leads the heart clinic and sees adults for consultations, ECG and echocardiography.',
  },
  {
    id: 'luis-villanueva',
    name: 'Dr. Luis Villanueva',
    credentials: 'MD, FPCS',
    title: 'Vascular surgeon',
    specialties: ['Vascular surgery'],
    languages: ['English', 'Filipino', 'Cebuano'],
    gender: 'male',
    locationIds: ['main'],
    acceptingNewPatients: true,
    bio: 'Conditions of the arteries and veins, including varicose vein treatment.',
  },
  {
    id: 'carmen-dizon',
    name: 'Dr. Carmen Dizon',
    credentials: 'MD, FPPS',
    title: 'Paediatrician',
    specialties: ['Paediatrics'],
    languages: ['English', 'Filipino', 'Ilocano'],
    gender: 'female',
    locationIds: ['main', 'south'],
    acceptingNewPatients: true,
    telehealth: true,
    bio: 'Well-child visits, growth checks and vaccinations from birth to 18.',
  },
  {
    id: 'miguel-santos',
    name: 'Dr. Miguel Santos',
    credentials: 'MD',
    title: 'Neonatologist',
    specialties: ['Neonatal care', 'Paediatrics'],
    languages: ['English', 'Filipino'],
    gender: 'male',
    locationIds: ['main'],
    acceptingNewPatients: false,
    bio: 'Care for newborns in the neonatal unit and follow-up clinics after discharge.',
  },
  {
    id: 'teresa-lim',
    name: 'Dr. Teresa Lim',
    credentials: 'MD, FPOGS',
    title: 'Obstetrician-gynaecologist',
    specialties: ['Obstetrics & gynaecology'],
    languages: ['English', 'Filipino', 'Hokkien'],
    gender: 'female',
    locationIds: ['main', 'north'],
    acceptingNewPatients: true,
    bio: 'Prenatal care and delivery, with clinics at the main campus and the North center.',
  },
  {
    id: 'rosa-bautista',
    name: 'Dr. Rosa Bautista',
    credentials: 'MD, FPCS',
    title: 'Breast surgeon',
    specialties: ['Breast clinic', 'General surgery'],
    languages: ['English', 'Filipino'],
    gender: 'female',
    locationIds: ['main'],
    acceptingNewPatients: true,
    bio: 'Breast screening follow-up and surgery.',
  },
  {
    id: 'ramon-cruz',
    name: 'Dr. Ramon Cruz',
    credentials: 'MD, FPOA',
    title: 'Orthopaedic surgeon',
    specialties: ['Orthopaedics'],
    languages: ['English', 'Filipino'],
    gender: 'male',
    locationIds: ['main', 'south'],
    acceptingNewPatients: true,
    bio: 'Joint replacement and sports injuries; runs the Saturday fracture clinic.',
  },
  {
    id: 'jose-mendoza',
    name: 'Dr. Jose Mendoza',
    credentials: 'MD, FPSO-HNS',
    title: 'ENT surgeon',
    specialties: ['Ear, nose & throat'],
    languages: ['English', 'Filipino'],
    gender: 'male',
    locationIds: ['north'],
    acceptingNewPatients: true,
    telehealth: true,
  },
  {
    id: 'elena-garcia',
    name: 'Dr. Elena Garcia',
    credentials: 'MD, FPNA',
    title: 'Neurologist',
    specialties: ['Neurology'],
    languages: ['English', 'Filipino', 'Spanish'],
    gender: 'female',
    locationIds: ['main'],
    acceptingNewPatients: true,
    bio: 'Stroke follow-up, epilepsy and headache clinics.',
  },
  {
    id: 'paolo-ramos',
    name: 'Dr. Paolo Ramos',
    credentials: 'MD',
    title: 'Neurosurgeon',
    specialties: ['Neurosurgery'],
    languages: ['English', 'Filipino'],
    gender: 'male',
    locationIds: ['main'],
    acceptingNewPatients: false,
  },
  {
    id: 'grace-tan',
    name: 'Dr. Grace Tan',
    credentials: 'MD, FPCR',
    title: 'Radiologist',
    specialties: ['Imaging'],
    languages: ['English', 'Filipino', 'Hokkien'],
    gender: 'female',
    locationIds: ['main', 'north', 'south'],
  },
  {
    id: 'daniel-aquino',
    name: 'Dr. Daniel Aquino',
    credentials: 'MD, FPCP',
    title: 'Internist',
    specialties: ['Internal medicine'],
    languages: ['English', 'Filipino', 'Bicolano'],
    gender: 'male',
    locationIds: ['south'],
    acceptingNewPatients: true,
    telehealth: true,
    bio: 'Long-term conditions such as diabetes and high blood pressure.',
  },
  {
    id: 'isabel-navarro',
    name: 'Dr. Isabel Navarro',
    credentials: 'MD, FPSMO',
    title: 'Medical oncologist',
    specialties: ['Oncology'],
    languages: ['English', 'Filipino'],
    gender: 'female',
    locationIds: ['main'],
    acceptingNewPatients: true,
  },
  {
    id: 'victor-delacruz',
    name: 'Dr. Victor dela Cruz',
    credentials: 'MD, FPAO',
    title: 'Ophthalmologist',
    specialties: ['Ophthalmology'],
    languages: ['English', 'Filipino', 'Kapampangan'],
    gender: 'male',
    locationIds: ['north', 'south'],
    acceptingNewPatients: true,
    bio: 'Cataract surgery and diabetic eye checks.',
  },
]

export const practitioners: Practitioner[] = doctors.map((practitioner) => ({
  ...practitioner,
  profileHref: `/doctors/${practitioner.id}`,
  bookHref: `/appointments?doctor=${practitioner.id}`,
}))

export const insurers: Insurer[] = [
  {
    id: 'philhealth',
    name: 'PhilHealth',
    group: 'Government',
    note: 'Bring your member data record or ID.',
  },
  { id: 'maxicare', name: 'Maxicare', group: 'HMO', plans: ['Gold', 'Platinum', 'Corporate'] },
  { id: 'intellicare', name: 'Intellicare', group: 'HMO' },
  { id: 'medicard', name: 'Medicard', group: 'HMO', plans: ['Standard', 'Premium'] },
  { id: 'philcare', name: 'PhilCare', group: 'HMO' },
  { id: 'cocolife', name: 'Cocolife', group: 'HMO' },
  {
    id: 'cigna',
    name: 'Cigna International',
    group: 'International',
    note: 'Direct billing on approval.',
  },
  { id: 'allianz', name: 'Allianz Care', group: 'International' },
  { id: 'bupa', name: 'Bupa Global', group: 'International' },
]

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: 'The emergency team saw my father within minutes and kept us informed the whole night.',
    author: 'R. M., Quezon City',
    rating: 5,
    source: 'Patient survey',
    date: '2026-11-02',
    context: 'Emergency department',
  },
  {
    id: 't2',
    quote:
      'Clear explanations before surgery and a quiet ward afterwards. Parking was easy to find.',
    author: 'Verified patient',
    rating: 5,
    source: 'Google',
    date: '2026-10-18',
    context: 'Orthopaedics',
  },
  {
    id: 't3',
    quote: 'The paediatric nurses made my daughter laugh through her vaccinations.',
    author: 'J. D., Mandaluyong',
    rating: 4,
    source: 'Patient survey',
    date: '2026-09-30',
    context: 'Paediatrics',
  },
  {
    id: 't4',
    quote: 'Booking online was simple and the dialysis unit runs on time.',
    author: 'Verified patient',
    rating: 4,
    source: 'Google',
    date: '2026-09-12',
    context: 'Nephrology & dialysis',
  },
]

export const faq: FaqEntry[] = [
  {
    id: 'visit-hours',
    topic: 'Visiting',
    question: 'When can I visit?',
    answer:
      'General wards: 10:00 to 12:00 and 16:00 to 20:00 every day. Intensive care: 11:00 to 12:00 and 17:00 to 18:00, two visitors at a time.',
  },
  {
    id: 'visit-children',
    topic: 'Visiting',
    question: 'Can children visit?',
    answer:
      'Children aged 12 and over may visit the general wards with an adult. Younger children can visit maternity and paediatrics if the nurse in charge agrees.',
  },
  {
    id: 'visit-flowers',
    topic: 'Visiting',
    question: 'Can I bring flowers or food?',
    answer:
      'Flowers are welcome on general wards but not in intensive care. Check with the nurses before bringing food, because some patients have dietary restrictions.',
  },
  {
    id: 'admit-what',
    topic: 'Admissions',
    question: 'What should I bring when I am admitted?',
    answer:
      'A valid ID, your insurance or HMO card, your current medicines in their packaging, nightwear, toiletries and any mobility aids you use.',
  },
  {
    id: 'admit-time',
    topic: 'Admissions',
    question: 'What time should I arrive for a planned admission?',
    answer:
      'Your admission letter gives a time, usually between 07:00 and 09:00. Go to Admissions on the ground floor of the main building.',
  },
  {
    id: 'admit-rooms',
    topic: 'Admissions',
    question: 'Can I choose a private room?',
    answer:
      'Private and semi-private rooms are available subject to availability. Ask at Admissions; rates are on the price list at the desk and on request by phone.',
  },
  {
    id: 'bill-estimate',
    topic: 'Billing',
    question: 'Can I get an estimate before a procedure?',
    answer:
      'Yes. The billing office can prepare a written estimate for planned procedures. Call the main number and ask for Billing.',
  },
  {
    id: 'bill-hmo',
    topic: 'Billing',
    question: 'How does HMO approval work?',
    answer:
      'Bring your card to the HMO desk at the main lobby. For planned admissions, ask your HMO for a letter of authorisation before you arrive.',
  },
  {
    id: 'bill-pay',
    topic: 'Billing',
    question: 'How can I pay?',
    answer:
      'Cash, debit and credit cards, bank transfer and GCash at the cashier on the ground floor, open 24 hours.',
  },
]

export interface NewsArticle extends HealthArticle {
  slug: string
  /** Plain text; blank lines separate paragraphs. */
  body: string
}

export const articles: NewsArticle[] = [
  {
    id: 'n1',
    slug: 'new-dialysis-unit-opens',
    title: 'New 20-station dialysis unit opens at the main campus',
    summary: 'More sessions each day and shorter waits for people who need regular haemodialysis.',
    href: '/news/new-dialysis-unit-opens',
    author: 'Communications office',
    publishedAt: '2026-11-20',
    topic: 'Hospital news',
    body: 'The new haemodialysis unit on the third floor of the main building opened this week with 20 stations, up from 12.\n\nSessions run from 06:00 to 22:00, six days a week. Patients who already attend will keep their current slot; new referrals can be booked through the nephrology clinic.',
  },
  {
    id: 'n2',
    slug: 'flu-vaccination-clinics-december',
    title: 'Flu vaccination clinics every Saturday in December',
    summary: 'Walk-in clinics at all three sites, no appointment needed.',
    href: '/news/flu-vaccination-clinics-december',
    author: 'Communications office',
    reviewedBy: 'Dr. Carmen Dizon',
    reviewedAt: '2026-11-28',
    publishedAt: '2026-11-30',
    topic: 'Community',
    body: 'Walk-in flu vaccination clinics run from 08:00 to 12:00 every Saturday in December at the main campus and both satellite centers.\n\nBring an ID. If you have questions about whether the vaccine is right for you, the clinic nurse can talk you through it or arrange a chat with a doctor.',
  },
  {
    id: 'n3',
    slug: 'visiting-hours-update',
    title: 'Visiting hours return to two sessions a day',
    summary: 'From 1 December, general wards welcome visitors in the morning and the evening.',
    href: '/news/visiting-hours-update',
    author: 'Nursing office',
    publishedAt: '2026-11-25',
    topic: 'Visitors',
    body: 'From 1 December, general wards are open to visitors from 10:00 to 12:00 and from 16:00 to 20:00 every day.\n\nIntensive care keeps its two shorter sessions. Please check the Patients & visitors page before you travel.',
  },
  {
    id: 'n4',
    slug: 'stroke-unit-recognised',
    title: 'Stroke unit recognised for rapid treatment times',
    summary: 'The neurology team reports faster door-to-treatment times over the past year.',
    href: '/news/stroke-unit-recognised',
    author: 'Communications office',
    reviewedBy: 'Dr. Elena Garcia',
    reviewedAt: '2026-10-10',
    publishedAt: '2026-10-12',
    topic: 'Hospital news',
    body: 'The stroke unit has been recognised by a national programme for its treatment times over the past year.\n\nIf you think someone is having a stroke, call the emergency line straight away. Every minute matters.',
  },
]

export const accreditations: Accreditation[] = [
  { label: 'DOH licensed Level 3 hospital' },
  { label: 'PhilHealth accredited' },
  { label: 'ISO 9001 certified' },
]

export interface VisitingHoursRow {
  area: string
  times: string
  note?: string
}

export const visitingHours: VisitingHoursRow[] = [
  { area: 'General wards', times: '10:00–12:00 and 16:00–20:00', note: 'Two visitors at a time' },
  {
    area: 'Intensive care',
    times: '11:00–12:00 and 17:00–18:00',
    note: 'Immediate family, two at a time',
  },
  { area: 'Maternity', times: '10:00–20:00', note: 'Partner may stay outside these hours' },
  { area: 'Paediatrics', times: 'Any time', note: 'One parent or guardian may stay overnight' },
]

export const admissionSteps: string[] = [
  'Bring your admission letter, a valid ID and your insurance or HMO card to Admissions on the ground floor.',
  'Admissions confirms your room and any HMO authorisation, and gives you a wristband.',
  'A nurse takes you to the ward, records your medicines and explains the daily routine.',
  'Your doctor visits on the ward each morning; ask the nurse in charge if you need to reach the team sooner.',
  'On discharge, the ward gives you a summary, your prescriptions and follow-up appointments.',
]

export const whatToBring: string[] = [
  'Valid ID and insurance or HMO card',
  'Your current medicines in their packaging',
  'Nightwear, slippers and toiletries',
  'Glasses, hearing aids or mobility aids you use',
  'A small amount of cash; leave valuables at home',
]
