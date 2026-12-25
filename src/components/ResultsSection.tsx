import { Award, ShieldCheck, UserRound } from 'lucide-react';
import { RESULT_SLOTS } from '../data/academy';
import { useReveal } from '../hooks/useReveal';

export function ResultsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="results"
      className="relative overflow-hidden bg-[#0B1530] py-24 text-white sm:py-28 lg:py-32"
    >
      {/* Dramatic midnight glow & dot field */}
      <div className="bg-science-dots-light pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-[#245BDB]/30 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#FF8A32]/15 blur-[110px]"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7AB0FF]">
              <span className="h-px w-8 bg-[#FF8A32]" aria-hidden="true" />
              Results &amp; Student Success
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem]">
              Real Effort. Verified Achievements.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#4B8DFF]" />
              <p className="text-xs leading-relaxed text-[#C4D5F6]">
                <strong className="font-semibold text-white">Verified-Data Policy:</strong>{' '}
                Octupus Science Academy publishes only genuine, verified ranks and scores with student consent. No fabricated results or percentages appear here.
              </p>
            </div>
          </div>
        </div>

        {/* High-impact Dark Achievement Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {RESULT_SLOTS.map((slot, idx) => (
            <article
              key={slot.id}
              className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-7 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#4B8DFF]/55"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4B8DFF]/35 bg-[#4B8DFF]/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#9AC1FF]">
                  <Award className="h-3.5 w-3.5 text-[#FF8A32]" />
                  {slot.exam}
                </span>
                <span className="font-mono text-xs text-white/35">0{idx + 1}</span>
              </div>

              {/* Portrait Frame Slot */}
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-dashed border-white/25 bg-[#070E22]/70 text-[#7AB0FF]">
                  <UserRound className="h-7 w-7" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold leading-snug text-white">
                    {slot.studentName}
                  </h3>
                  <p className="mt-1 text-xs text-[#9AB3DE]">{slot.academicYear}</p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#070E22]/75 px-4 py-4">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7AB0FF]">
                  Verified Score / Rank
                </div>
                <div className="mt-1.5 font-display text-base font-bold text-white">
                  {slot.achievementLabel}
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#9AB3DE]">{slot.note}</p>

              {slot.isPlaceholder && (
                <div className="mt-auto pt-5">
                  <span className="inline-block rounded-full border border-[#FF8A32]/35 bg-[#FF8A32]/12 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFA661]">
                    Editable Preview Slot
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
