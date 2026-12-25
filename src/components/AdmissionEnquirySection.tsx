import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academy';
import { useReveal } from '../hooks/useReveal';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import type { CourseId } from '../types/academy';
import { EnquiryForm } from './EnquiryForm';

interface AdmissionEnquirySectionProps {
  selectedCourse?: CourseId | '';
}

export function AdmissionEnquirySection({ selectedCourse = '' }: AdmissionEnquirySectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-gradient-to-br from-[#0B1530] via-[#10214A] to-[#19387C] py-24 sm:py-28 lg:py-32"
    >
      <div className="bg-science-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#4285FF]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-[#FF8A32]/15 blur-3xl"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Persuasion Column */}
          <div className="text-white lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#4285FF]/40 bg-[#4285FF]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9DC1FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A32]" />
              Admission Enquiry
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.14] text-white sm:text-4xl lg:text-[2.6rem]">
              Take The First Step Towards Your Dream Career!
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#C9DAFA]">
              Have questions about MHT-CET, JEE Main &amp; Advanced, or NEET UG coaching in Washim? Reach out for guidance on course selection, batch timings, and the admission process.
            </p>

            <ul className="mt-7 space-y-3 text-sm text-[#DCE7FC]">
              {[
                'Understand subject combinations & exam focus (PCM / PCB)',
                'Confirm latest batch schedules and counselling availability',
                'Discuss fees, study rhythm, and admission steps directly',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8A32]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={ACADEMY_INFO.phoneHref}
                className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/8 px-4 py-3.5 backdrop-blur-xs transition-colors hover:bg-white/14"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#245BDB] text-white">
                  <Phone className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="text-[11px] text-[#9DC1FF]">Call Directly</div>
                  <div className="font-display text-sm font-bold text-white">
                    {ACADEMY_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/8 px-4 py-3.5 backdrop-blur-xs transition-colors hover:bg-white/14"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1FA855] text-white">
                  <MessageCircle className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="text-[11px] text-[#9DC1FF]">Chat on WhatsApp</div>
                  <div className="font-display text-sm font-bold text-white">
                    Quick Admission Support
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="rounded-[2rem] border border-white/15 bg-white p-6 shadow-2xl sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[#101D3A]">
              Admission Enquiry Form
            </h3>
            <p className="mb-5 mt-1 text-xs text-[#4D5E7A]">
              Fields marked with <span className="font-semibold text-[#D64545]">*</span> are required.
            </p>
            <EnquiryForm
              source="admission-section"
              defaultCourse={selectedCourse}
              formIdPrefix="admission"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
