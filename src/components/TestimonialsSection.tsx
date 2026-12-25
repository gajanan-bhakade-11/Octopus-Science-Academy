import { useState } from 'react';
import { ChevronLeft, ChevronRight, UserRound } from 'lucide-react';
import { TESTIMONIAL_SLOTS } from '../data/academy';
import { useReveal } from '../hooks/useReveal';

export function TestimonialsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [activeIndex, setActiveIndex] = useState(0);

  const total = TESTIMONIAL_SLOTS.length;
  const active = TESTIMONIAL_SLOTS[activeIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section className="relative overflow-hidden bg-[#F4F7FC] py-24 sm:py-28 lg:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#245BDB]">
            <span className="h-px w-8 bg-[#245BDB]" aria-hidden="true" />
            Testimonials
          </span>

          {active.isPlaceholder && (
            <span className="rounded-full border border-[#FFD6B3] bg-[#FFF4EB] px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#C85D0E]">
              Sample Placeholder · Verified Reviews Only
            </span>
          )}
        </div>

        {/* Large Editorial Quotation */}
        <div className="relative mt-10 border-y border-[#D8E2F2] py-12 sm:py-16" aria-live="polite">
          {/* Monumental Quotation Mark */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-[7rem] font-extrabold leading-[0.65] text-[#245BDB]/18 sm:text-[9rem]"
          >
            “
          </span>

          <blockquote className="mt-4 max-w-4xl font-display text-2xl font-bold leading-[1.32] tracking-[-0.02em] text-[#0B1530] sm:text-4xl lg:text-[2.65rem]">
            {active.quote}
          </blockquote>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[#7A8DAA] ring-1 ring-[#D8E2F2]">
                <UserRound className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display text-base font-bold text-[#0B1530]">
                  {active.studentLabel}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#52627E]">
                  {active.courseLabel}
                </div>
              </div>
            </div>

            {/* Interactive Controls & Editorial Counter */}
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-[#0B1530]">
                  0{activeIndex + 1}
                </span>
                <div className="h-[2px] w-20 overflow-hidden rounded-full bg-[#D5E1F4]">
                  <div
                    className="h-full bg-[#245BDB] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-[#7A8DAA]">0{total}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial slot"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#CFDCEF] bg-white text-[#0B1530] transition-all hover:border-[#0B1530] hover:bg-[#0B1530] hover:text-white"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial slot"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#CFDCEF] bg-white text-[#0B1530] transition-all hover:border-[#0B1530] hover:bg-[#0B1530] hover:text-white"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
