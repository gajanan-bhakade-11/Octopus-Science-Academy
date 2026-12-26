import hostelPoster1Img from '../assets/hostel-poster-1.jpg';
import hostelPoster2Img from '../assets/hostel-poster-2.jpg';
import octopusHostelAdmissionImg from '../assets/octopus-hostel-admission.jpg';
import profRamAwacharImg from '../assets/prof-ram-awachar.jpg';
import profShwetaAwacharImg from '../assets/prof-shweta-awachar.jpg';
import type {
  ApproachStep,
  CourseItem,
  FacultySlot,
  FeatureItem,
  GallerySlot,
  NavItem,
  ResultSlot,
  TestimonialSlot,
} from '../types/academy';

/**
 * Centralized, academy-editable configuration file.
 * Replace placeholder entries (marked `isPlaceholder: true` or "To be confirmed")
 * only with verified details confirmed by Octupus Science Academy, Washim.
 */
export const ACADEMY_INFO = {
  name: 'Octupus Science Academy',
  logoText: 'OCTUPUS',
  logoSubtext: 'SCIENCE ACADEMY',
  tagline: 'Learn Today. Lead Tomorrow.',
  city: 'Washim',
  state: 'Maharashtra',
  pinCode: '444505',
  addressLine1: 'Bank of Baroda, Mauli Nagar',
  addressLine2: 'Washim, Maharashtra – 444505',
  fullAddress: 'Bank of Baroda, Mauli Nagar, Washim, Maharashtra – 444505',
  phoneDisplay: '+91 77092 04476',
  phoneHref: 'tel:+917709204476',
  whatsappNumber: '917709204476',
  defaultWhatsAppMessage:
    'Hello Octupus Science Academy, I would like to know more about your CET/JEE/NEET coaching programs and admission process.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Bank+of+Baroda,+Mauli+Nagar,+Washim,+Maharashtra+444505',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Bank+of+Baroda,+Mauli+Nagar,+Washim,+Maharashtra+444505&t=&z=16&ie=UTF8&iwloc=&output=embed',
  officeHoursNote: 'Visit or call to confirm counselling & batch timings.',
  socialLinks: [
    { label: 'Instagram', href: '', placeholderNote: 'Add official profile URL' },
    { label: 'Facebook', href: '', placeholderNote: 'Add official page URL' },
    { label: 'YouTube', href: '', placeholderNote: 'Add official channel URL' },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Results', href: '#results' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const TRUST_STRIP_ITEMS = [
  {
    id: 'mht-cet' as const,
    label: 'CET Preparation',
    detail: 'MHT-CET · PCM & PCB',
  },
  {
    id: 'jee' as const,
    label: 'JEE Preparation',
    detail: 'Main & Advanced',
  },
  {
    id: 'neet' as const,
    label: 'NEET Preparation',
    detail: 'NEET UG · NCERT Focus',
  },
  {
    id: 'concept' as const,
    label: 'Concept-Based Learning',
    detail: 'Depth Over Rote Study',
  },
];

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Conceptual Depth',
    text: 'Every chapter begins with core principles, enabling students to reason through unfamiliar questions calmly.',
  },
  {
    number: '02',
    title: 'Structured Discipline',
    text: 'Organized study routines, focused notes, and deliberate revision cycles aligned with board and entrance exams.',
  },
  {
    number: '03',
    title: 'Dedicated Mentorship',
    text: 'Student-centered guidance that tracks progress steadily and addresses doubts before gaps compound.',
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'mht-cet',
    code: 'PROGRAM 01 · STATE ENTRANCE',
    title: 'MHT-CET',
    shortLabel: 'MHT-CET',
    badge: 'PCM / PCB Streams',
    description:
      'Precision-built around the Maharashtra State Board foundation and MHT-CET examination rhythm — turning conceptual understanding into accurate, confident execution.',
    examFocus: 'Engineering, Pharmacy & Allied Science Admissions',
    subjects: ['Physics', 'Chemistry', 'Mathematics / Biology'],
    highlights: [
      'Concept-based state & entrance alignment',
      'Consistent MCQ practice & revision cycles',
      'Structured time-management discipline',
    ],
    duration: 'To be confirmed by Academy',
    eligibility: 'To be confirmed (typically Class 11 / 12 Science)',
    batchDetails: 'Contact Academy for current batch schedule',
    fees: 'Available on enquiry / counselling',
    imageAlt: 'Optical prism dispersion and molecular lattice artwork for MHT-CET Preparation',
  },
  {
    id: 'jee',
    code: 'PROGRAM 02 · ENGINEERING ENTRANCE',
    title: 'JEE Main & Advanced',
    shortLabel: 'JEE Main & Adv.',
    badge: 'National Flagship',
    description:
      'A rigorous, analytical program cultivating deep problem-solving stamina across Physics, Chemistry, and Mathematics for India’s premier engineering entrances.',
    examFocus: 'IITs, NITs, IIITs & Top Engineering Institutes',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    highlights: [
      'Multi-step analytical problem solving',
      'Progressive difficulty & exam-pattern tests',
      'Strong mathematical & physical intuition',
    ],
    duration: 'To be confirmed by Academy',
    eligibility: 'To be confirmed (typically Class 11 / 12 Science)',
    batchDetails: 'Contact Academy for current batch schedule',
    fees: 'Available on enquiry / counselling',
    imageAlt: 'Precision orbital gyroscope and trajectory vectors artwork for JEE Main and Advanced',
  },
  {
    id: 'neet',
    code: 'PROGRAM 03 · MEDICAL ENTRANCE',
    title: 'NEET UG',
    shortLabel: 'NEET UG',
    badge: 'NCERT Mastery',
    description:
      'Disciplined, NCERT-centered preparation designed for aspiring medical professionals — uniting Biology mastery with clear reasoning in Physics and Chemistry.',
    examFocus: 'MBBS, BDS & Allied Medical Entrances',
    subjects: ['Physics', 'Chemistry', 'Biology'],
    highlights: [
      'Line-by-line NCERT conceptual clarity',
      'Balanced PCB practice & error analysis',
      'Calm, methodical revision routines',
    ],
    duration: 'To be confirmed by Academy',
    eligibility: 'To be confirmed (typically Class 11 / 12 PCB)',
    batchDetails: 'Contact Academy for current batch schedule',
    fees: 'Available on enquiry / counselling',
    imageAlt: 'Translucent DNA double helix and molecular structure artwork for NEET UG',
  },
];

export const WHY_CHOOSE_FEATURES: FeatureItem[] = [
  {
    id: 'concept',
    title: 'Conceptual Clarity',
    description:
      'We build understanding from first principles so students tackle complex, multi-concept exam problems without relying on guesswork.',
    icon: 'compass',
  },
  {
    id: 'structured',
    title: 'Structured Preparation',
    description:
      'A deliberate, paced syllabus blueprint balancing board fundamentals with competitive examination milestones.',
    icon: 'layers',
  },
  {
    id: 'practice',
    title: 'Regular Practice',
    description:
      'Consistent problem-solving drills and planned revision sets reinforce retention and build exam-day fluency.',
    icon: 'repeat',
  },
  {
    id: 'doubts',
    title: 'Doubt-Clearing Support',
    description:
      'Dedicated academic space to ask questions openly and resolve conceptual hurdles before moving forward.',
    icon: 'messageCircle',
  },
  {
    id: 'guidance',
    title: 'Academic Guidance',
    description:
      'Steady mentorship cultivating focused study habits, balanced routines, and resilient exam temperament.',
    icon: 'target',
  },
  {
    id: 'improvement',
    title: 'Performance Improvement',
    description:
      'Thoughtful assessment reviews that identify weak zones early and convert effort into measurable progress.',
    icon: 'trendingUp',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    stepNumber: '01',
    title: 'LEARN',
    subtitle: 'Build strong concepts.',
    description: 'Master fundamental principles through clear explanations connecting theory with real scientific intuition.',
    focusTag: 'Foundation',
  },
  {
    stepNumber: '02',
    title: 'PRACTICE',
    subtitle: 'Strengthen problem-solving skills.',
    description: 'Apply concepts across curated, graded questions to sharpen analytical reasoning, speed, and precision.',
    focusTag: 'Application',
  },
  {
    stepNumber: '03',
    title: 'EVALUATE',
    subtitle: 'Understand your performance.',
    description: 'Measure readiness with periodic assessments and analyze mistakes with clarity instead of guesswork.',
    focusTag: 'Insight',
  },
  {
    stepNumber: '04',
    title: 'IMPROVE',
    subtitle: 'Work towards your academic goals.',
    description: 'Close weak areas with targeted revision cycles and step steadily toward confident exam execution.',
    focusTag: 'Growth',
  },
];

/**
 * Placeholder slots only. Do NOT populate with fabricated toppers, ranks, or percentages.
 * Set `isPlaceholder: false` only after entering verified, consent-backed student records.
 */
export const RESULT_SLOTS: ResultSlot[] = [
  {
    id: 'res-mht-cet',
    exam: 'MHT-CET',
    studentName: 'Student Name (Pending Verification)',
    achievementLabel: 'Verified Percentile / Rank Slot',
    academicYear: 'Academic Year YYYY',
    isPlaceholder: true,
    note: 'Reserved for confirmed MHT-CET achiever record & approved photograph.',
  },
  {
    id: 'res-jee',
    exam: 'JEE Main & Advanced',
    studentName: 'Student Name (Pending Verification)',
    achievementLabel: 'Verified Percentile / Rank Slot',
    academicYear: 'Academic Year YYYY',
    isPlaceholder: true,
    note: 'Reserved for confirmed JEE achiever record & approved photograph.',
  },
  {
    id: 'res-neet',
    exam: 'NEET UG',
    studentName: 'Student Name (Pending Verification)',
    achievementLabel: 'Verified Score / Rank Slot',
    academicYear: 'Academic Year YYYY',
    isPlaceholder: true,
    note: 'Reserved for confirmed NEET UG achiever record & approved photograph.',
  },
];

/**
 * Faculty profiles — verified entries have `isPlaceholder: false`.
 * Do NOT fabricate qualifications or experience details.
 */
export const FACULTY_SLOTS: FacultySlot[] = [
  {
    id: 'fac-physics-math',
    roleTitle: 'Physics & Mathematics',
    subject: 'Physics & Mathematics',
    namePlaceholder: 'Prof. Ram Awachar',
    qualificationPlaceholder: '',
    experiencePlaceholder: '',
    bio: 'Faculty for Physics and Mathematics, guiding students in strong conceptual clarity and structured problem solving for MHT-CET, JEE, and NEET preparation.',
    initials: 'RA',
    photoUrl: profRamAwacharImg,
    isPlaceholder: false,
  },
  {
    id: 'fac-chemistry',
    roleTitle: 'Chemistry',
    subject: 'Chemistry',
    namePlaceholder: 'Faculty Name — To Be Updated',
    qualificationPlaceholder: 'Qualification pending confirmation',
    experiencePlaceholder: 'Teaching experience editable',
    bio: 'Core educator profile for physical, organic, and inorganic chemistry.',
    initials: 'CH',
    isPlaceholder: true,
  },
  {
    id: 'fac-biology',
    roleTitle: 'Biology',
    subject: 'Biology',
    namePlaceholder: 'Prof. Miss. Shweta Awachar',
    qualificationPlaceholder: '',
    experiencePlaceholder: '',
    bio: 'Faculty for Biology, guiding students in NCERT mastery, conceptual clarity, and structured preparation for NEET UG and MHT-CET.',
    initials: 'SA',
    photoUrl: profShwetaAwacharImg,
    isPlaceholder: false,
  },
];

/**
 * Development placeholder review cards — clearly marked so no fabricated review is ever misrepresented.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'test-1',
    studentLabel: 'Sample Student Slot 01',
    courseLabel: 'MHT-CET Preparation · Placeholder',
    quote:
      'Reserved for a verified student reflection on conceptual clarity, steady revision, and calm exam readiness at Octupus Science Academy.',
    isPlaceholder: true,
  },
  {
    id: 'test-2',
    studentLabel: 'Sample Parent Slot 02',
    courseLabel: 'JEE Preparation · Placeholder',
    quote:
      'Reserved for genuine parent feedback regarding academic discipline, transparent guidance, and student focus throughout the year.',
    isPlaceholder: true,
  },
  {
    id: 'test-3',
    studentLabel: 'Sample Student Slot 03',
    courseLabel: 'NEET UG Preparation · Placeholder',
    quote:
      'Reserved for an authentic NEET aspirant story describing NCERT mastery, practice rhythm, and doubt-clearing support.',
    isPlaceholder: true,
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Hostel',
  'Classrooms',
  'Teaching Sessions',
  'Student Activities',
  'Infrastructure',
  'Events',
] as const;

/**
 * Placeholder gallery cards representing future verified photographs of the Washim campus.
 * Stock imagery is intentionally NOT misrepresented as actual academy photographs.
 */
export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: 'gal-hostel-admission',
    title: "Girl's Hostel & Residential Programme",
    category: 'Hostel',
    caption:
      "Residential Girl's Hostel and Admission Open details for Foundation (5th to 10th), 11th & 12th, Repeaters, NEET, IIT-JEE, and MHT-CET at Somani City, Washim.",
    statusNote: 'Hostel & Admissions',
    imageUrl: octopusHostelAdmissionImg,
    imageAlt:
      "Prof. Ram Awachar Sir's Octopus Science Academy Washim Girl's Hostel residential programme and admission open details for NEET, IIT-JEE, MHT-CET, and Foundation",
    isPlaceholder: false,
  },
  {
    id: 'gal-hostel-iitians',
    title: "Girl's Hostel — Residential Campus & IITians Faculty",
    category: 'Hostel',
    caption:
      "Octopus Science Academy Girl's Hostel and Residential Programme in Somani City, Washim with IITians faculty, Career Foundation (5th–10th), 11th & 12th NEET, IIT-JEE, MHT-CET, and Repeaters.",
    statusNote: 'Hostel & Residential',
    imageUrl: hostelPoster1Img,
    imageAlt:
      "Prof. Ram Awachar Sir's Octopus Science Academy Girl's Hostel residential programme with IITians faculty at Somani City, Washim",
    isPlaceholder: false,
  },
  {
    id: 'gal-hostel-campus-view',
    title: "Girl's Hostel Building & Admissions Open",
    category: 'Hostel',
    caption:
      "Dedicated Girl's Hostel facility behind HDFC Bank, Somani City, Washim for NEET, IIT-JEE, MHT-CET, Foundation, and Repeaters.",
    statusNote: 'Hostel Facility',
    imageUrl: hostelPoster2Img,
    imageAlt:
      "Octopus Science Academy Girl's Hostel building and residential programme admissions open in Washim",
    isPlaceholder: false,
  },
  {
    id: 'gal-1',
    title: 'Main Lecture Classroom',
    category: 'Classrooms',
    caption: 'Reserved for an actual photograph of the Octupus Science Academy classroom in Mauli Nagar, Washim.',
    statusNote: 'Awaiting verified campus photo',
    isPlaceholder: true,
  },
  {
    id: 'gal-2',
    title: 'Interactive Teaching Session',
    category: 'Teaching Sessions',
    caption: 'Reserved for a genuine photograph capturing faculty-student classroom interaction.',
    statusNote: 'Awaiting verified session photo',
    isPlaceholder: true,
  },
  {
    id: 'gal-3',
    title: 'Student Practice & Study Group',
    category: 'Student Activities',
    caption: 'Reserved for approved photographs of student problem-solving workshops or group study sessions.',
    statusNote: 'Awaiting verified activity photo',
    isPlaceholder: true,
  },
  {
    id: 'gal-4',
    title: 'Academy Reception & Counselling Desk',
    category: 'Infrastructure',
    caption: 'Reserved for an actual photograph of the academy reception and parent counselling space.',
    statusNote: 'Awaiting verified facility photo',
    isPlaceholder: true,
  },
  {
    id: 'gal-5',
    title: 'Guidance Seminar & Orientation',
    category: 'Events',
    caption: 'Reserved for genuine photographs from orientation programs, parent meets, or exam-strategy sessions.',
    statusNote: 'Awaiting verified event photo',
    isPlaceholder: true,
  },
  {
    id: 'gal-6',
    title: 'Academic Celebration & Felicitation',
    category: 'Events',
    caption: 'Reserved for verified event photographs celebrating student milestones at the academy.',
    statusNote: 'Awaiting verified celebration photo',
    isPlaceholder: true,
  },
];

export const CLASS_OPTIONS = [
  'Class 10 (Moving to 11th)',
  'Class 11 Science',
  'Class 12 Science',
  'Class 12 Passed / Repeater',
  'Other',
];
