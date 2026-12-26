export type CourseId = 'mht-cet' | 'jee' | 'neet';

export interface NavItem {
  label: string;
  href: string;
}

export interface CourseItem {
  id: CourseId;
  code: string;
  title: string;
  shortLabel: string;
  badge: string;
  description: string;
  examFocus: string;
  subjects: string[];
  highlights: string[];
  duration: string;
  eligibility: string;
  batchDetails: string;
  fees: string;
  imageAlt: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'layers' | 'repeat' | 'messageCircle' | 'trendingUp' | 'target';
}

export interface ApproachStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  focusTag: string;
}

export interface ResultSlot {
  id: string;
  exam: string;
  studentName: string;
  achievementLabel: string;
  academicYear: string;
  isPlaceholder: boolean;
  note: string;
}

export interface FacultySlot {
  id: string;
  roleTitle: string;
  subject: string;
  namePlaceholder: string;
  qualificationPlaceholder: string;
  experiencePlaceholder: string;
  bio: string;
  initials: string;
  photoUrl?: string;
  isPlaceholder: boolean;
}

export interface TestimonialSlot {
  id: string;
  studentLabel: string;
  courseLabel: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface GallerySlot {
  id: string;
  title: string;
  category:
    | 'Hostel'
    | 'Classrooms'
    | 'Teaching Sessions'
    | 'Student Activities'
    | 'Infrastructure'
    | 'Events';
  caption: string;
  statusNote: string;
  imageUrl?: string;
  imageAlt?: string;
  isPlaceholder: boolean;
}

export interface EnquiryPayload {
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  course: CourseId | '';
  currentClass: string;
  message: string;
  source: 'admission-section' | 'course-modal' | 'contact-section';
}
