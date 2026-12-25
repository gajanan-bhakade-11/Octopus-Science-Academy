import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdmissionEnquirySection } from './components/AdmissionEnquirySection';
import { ApproachSection } from './components/ApproachSection';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { CourseModal } from './components/CourseModal';
import { CoursesSection } from './components/CoursesSection';
import { FacultySection } from './components/FacultySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ResultsSection } from './components/ResultsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustStrip } from './components/TrustStrip';
import { WhyChooseSection } from './components/WhyChooseSection';
import { COURSES } from './data/academy';
import type { CourseId, CourseItem } from './types/academy';

export default function App() {
  const [selectedCourseModal, setSelectedCourseModal] = useState<CourseItem | null>(null);
  const [enquiryCourse, setEnquiryCourse] = useState<CourseId | ''>('');

  const scrollToEnquiry = (courseId?: CourseId) => {
    if (courseId) setEnquiryCourse(courseId);
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCourseById = (courseId: CourseId) => {
    const found = COURSES.find((c) => c.id === courseId);
    if (found) {
      setEnquiryCourse(found.id);
      setSelectedCourseModal(found);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#17243B]">
      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#0B1530] focus:px-4 py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar onEnquireClick={() => scrollToEnquiry()} />

      <main id="main-content">
        <HeroSection onEnquireClick={() => scrollToEnquiry()} />
        <TrustStrip onSelectCourse={handleSelectCourseById} />
        <AboutSection />
        <CoursesSection
          onEnquireCourse={(course) => {
            setEnquiryCourse(course.id);
            setSelectedCourseModal(course);
          }}
        />
        <WhyChooseSection />
        <ApproachSection />
        <ResultsSection />
        <FacultySection />
        <TestimonialsSection />
        <GallerySection />
        <AdmissionEnquirySection selectedCourse={enquiryCourse} />
        <ContactSection />
      </main>

      <Footer />

      <CourseModal
        course={selectedCourseModal}
        onClose={() => setSelectedCourseModal(null)}
      />
      <BackToTop />
      <FloatingWhatsApp />
    </div>
  );
}
