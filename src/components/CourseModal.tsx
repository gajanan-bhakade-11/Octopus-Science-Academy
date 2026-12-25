import { useEffect } from 'react';
import { BookOpen, Calendar, Check, Clock, IndianRupee, Users, X } from 'lucide-react';
import type { CourseItem } from '../types/academy';
import { CourseGraphic } from './CourseGraphic';
import { EnquiryForm } from './EnquiryForm';

interface CourseModalProps {
  course: CourseItem | null;
  onClose: () => void;
}

export function CourseModal({ course, onClose }: CourseModalProps) {
  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B1429]/80 p-3 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] border border-white/15 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close course details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#101D3A]/80 text-white backdrop-blur-xs transition-colors hover:bg-[#101D3A]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative">
          <CourseGraphic courseId={course.id} alt={course.imageAlt} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101D3A]/90 via-[#101D3A]/20 to-transparent" />
          <div className="absolute bottom-5 left-6 right-16 text-white">
            <span className="inline-block rounded-full bg-[#FF8A32] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white">
              {course.badge}
            </span>
            <h3 id="course-modal-title" className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              {course.title}
            </h3>
            <p className="mt-1 text-xs text-[#C9DAFA] sm:text-sm">{course.examFocus}</p>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
          {/* Course Summary */}
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4D5E7A]">{course.description}</p>

            <div className="mt-5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#101D3A]">
                <BookOpen className="h-3.5 w-3.5 text-[#245BDB]" />
                Subjects Covered
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {course.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-lg border border-[#DCE6F8] bg-[#F5F8FF] px-3 py-1 text-xs font-semibold text-[#17243B]"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            <ul className="mt-5 space-y-2 border-t border-[#E8EEF8] pt-4">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-xs text-[#354663] sm:text-[13px]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#245BDB]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Editable Metadata Table */}
            <div className="mt-5 space-y-2.5 rounded-2xl border border-[#E2EAF7] bg-[#F5F8FF] p-4 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#245BDB]" />
                <div>
                  <span className="font-semibold text-[#101D3A]">Duration: </span>
                  <span className="text-[#4D5E7A]">{course.duration}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#245BDB]" />
                <div>
                  <span className="font-semibold text-[#101D3A]">Eligibility: </span>
                  <span className="text-[#4D5E7A]">{course.eligibility}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#245BDB]" />
                <div>
                  <span className="font-semibold text-[#101D3A]">Batch Details: </span>
                  <span className="text-[#4D5E7A]">{course.batchDetails}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-[#245BDB]" />
                <div>
                  <span className="font-semibold text-[#101D3A]">Fees: </span>
                  <span className="text-[#4D5E7A]">{course.fees}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Course Enquiry Form */}
          <div className="lg:col-span-7">
            <h4 className="font-display text-lg font-bold text-[#101D3A]">
              Enquire for {course.shortLabel}
            </h4>
            <p className="mb-4 mt-1 text-xs text-[#4D5E7A]">
              Share your details to ask about upcoming batches, study structure, and admission guidance.
            </p>
            <EnquiryForm
              source="course-modal"
              defaultCourse={course.id}
              formIdPrefix={`modal-${course.id}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
