import { ArrowRight, BookOpen, Check, Info } from 'lucide-react';
import { COURSES } from '../data/academy';
import { useReveal } from '../hooks/useReveal';
import type { CourseItem } from '../types/academy';
import { CourseGraphic } from './CourseGraphic';

interface CoursesSectionProps {
  onEnquireCourse: (course: CourseItem) => void;
}

export function CoursesSection({ onEnquireCourse }: CoursesSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  const cet = COURSES.find((c) => c.id === 'mht-cet')!;
  const jee = COURSES.find((c) => c.id === 'jee')!;
  const neet = COURSES.find((c) => c.id === 'neet')!;

  const handleKey = (e: React.KeyboardEvent, course: CourseItem) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onEnquireCourse(course);
    }
  };

  return (
    <section id="courses" className="relative bg-[#F4F7FC] py-24 sm:py-28 lg:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${visible ? 'is-visible' : ''}`}
      >
        {/* Editorial Section Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#245BDB]">
              <span className="h-px w-8 bg-[#245BDB]" aria-hidden="true" />
              Academic Programs
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1530] sm:text-5xl">
              Three Streams. Distinctly Engineered.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52627E] sm:text-base lg:col-span-5 lg:ml-auto">
            Each competitive exam demands its own rhythm, depth, and problem-solving temperament. Explore any track below to enquire directly.
          </p>
        </div>

        {/* 1. FLAGSHIP FEATURE: JEE MAIN & ADVANCED (Full-width dark midnight split) */}
        <article
          onClick={() => onEnquireCourse(jee)}
          onKeyDown={(e) => handleKey(e, jee)}
          tabIndex={0}
          role="button"
          aria-label={`Explore ${jee.title}`}
          className="group mt-14 grid cursor-pointer overflow-hidden rounded-[2.25rem] bg-[#0B1530] text-white shadow-editorial-dark transition-all duration-300 hover:-translate-y-1 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between p-8 sm:p-11 lg:col-span-6 lg:p-12">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#FF8A32] px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                  {jee.badge}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8BB6FF]">
                  {jee.code}
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]">
                {jee.title}
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-[1.7] text-[#C2D4F6] sm:text-[15.5px]">
                {jee.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {jee.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1 text-xs font-semibold text-white"
                  >
                    {subject}
                  </span>
                ))}
              </div>

              <ul className="mt-6 space-y-2 border-t border-white/12 pt-5">
                {jee.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-sm text-[#DCE7FC]">
                    <Check className="h-4 w-4 shrink-0 text-[#4B8DFF]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-[#FF8A32] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-white transition-all group-hover:bg-[#EE7922]">
                Explore Course
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="text-xs text-[#9AB3DE]">Fees &amp; batches confirmed on enquiry</span>
            </div>
          </div>

          <div className="relative flex min-h-[260px] flex-col justify-center overflow-hidden bg-[#070E22] lg:col-span-6">
            <div className="h-full w-full [&>div]:h-full [&>div]:min-h-[280px]">
              <CourseGraphic courseId="jee" alt={jee.imageAlt} />
            </div>
          </div>
        </article>

        {/* 2 & 3. DISTINCT PAIR: MHT-CET (Royal Tinted) & NEET UG (Pure Architectural White) */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* MHT-CET — Royal Tint Asymmetric Card */}
          <article
            onClick={() => onEnquireCourse(cet)}
            onKeyDown={(e) => handleKey(e, cet)}
            tabIndex={0}
            role="button"
            aria-label={`Explore ${cet.title}`}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-[#CFE0FA] bg-[#EAF1FC] transition-all duration-300 hover:-translate-y-1 hover:border-[#245BDB]/60 hover:shadow-editorial lg:col-span-7"
          >
            <div className="relative overflow-hidden">
              <CourseGraphic courseId="mht-cet" alt={cet.imageAlt} />
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#245BDB] backdrop-blur-xs">
                {cet.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#245BDB]">
                {cet.code}
              </span>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1530] sm:text-4xl">
                {cet.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#425575] sm:text-[15.5px]">
                {cet.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <BookOpen className="mr-1 h-4 w-4 text-[#245BDB]" />
                {cet.subjects.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#0B1530] ring-1 ring-[#D2E0F7]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D2E0F7] pt-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0B1530] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors group-hover:bg-[#245BDB]">
                    Explore Course
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="text-xs font-medium text-[#52627E]">
                    {cet.examFocus}
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* NEET UG — Pure White Crisp Vertical Editorial Card */}
          <article
            onClick={() => onEnquireCourse(neet)}
            onKeyDown={(e) => handleKey(e, neet)}
            tabIndex={0}
            role="button"
            aria-label={`Explore ${neet.title}`}
            className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-[#DCE5F5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#4B8DFF] hover:shadow-editorial lg:col-span-5"
          >
            {/* Top accent hairline */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#245BDB] via-[#4B8DFF] to-[#FF8A32]" />

            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#DCE5F5] bg-[#F4F7FC] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0B1530]">
                  {neet.badge}
                </span>
                <span className="font-mono text-xs font-semibold text-[#7A8DAA]">03</span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#0B1530] sm:text-[2.15rem]">
                {neet.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52627E]">
                {neet.description}
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-[#E3EAF6]">
                <CourseGraphic courseId="neet" alt={neet.imageAlt} />
              </div>

              <ul className="mt-6 space-y-2">
                {neet.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs font-medium text-[#364968] sm:text-[13px]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#245BDB]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0B1530] bg-transparent px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#0B1530] transition-all group-hover:bg-[#0B1530] group-hover:text-white">
                  Explore Course
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </article>
        </div>

        <p className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center text-xs text-[#52627E]">
          <Info className="h-4 w-4 shrink-0 text-[#245BDB]" />
          Course durations, eligibility criteria, batch schedules, and fees remain editable and are confirmed directly during counselling.
        </p>
      </div>
    </section>
  );
}
