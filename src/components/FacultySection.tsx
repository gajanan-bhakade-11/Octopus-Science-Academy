import { GraduationCap } from 'lucide-react';
import { FACULTY_SLOTS } from '../data/academy';
import { useReveal } from '../hooks/useReveal';

export function FacultySection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="faculty" className="bg-white py-24 sm:py-28 lg:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid items-end gap-6 border-b border-[#E3EAF6] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#245BDB]">
              <span className="h-px w-8 bg-[#245BDB]" aria-hidden="true" />
              Academic Faculty
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1530] sm:text-5xl">
              Educators Behind The Clarity.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52627E] sm:text-base lg:col-span-5 lg:ml-auto">
            Dedicated subject faculty guiding Octupus Science Academy students in Washim. Additional profiles are ready to be updated with verified academy details.
          </p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FACULTY_SLOTS.map((member) => (
            <article key={member.id} className="group flex flex-col">
              {/* Portrait Frame */}
              <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[#F4F7FC] ring-1 ring-[#E3EAF6] transition-all duration-300 group-hover:shadow-editorial group-hover:ring-[#4B8DFF]/60">
                {member.photoUrl ? (
                  <>
                    <img
                      src={member.photoUrl}
                      alt={`${member.namePlaceholder} — ${member.subject} faculty at Octupus Science Academy, Washim`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1530]/60 via-[#0B1530]/15 to-transparent"
                    />
                    <span className="absolute bottom-4 left-5 rounded-full bg-white/95 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#245BDB] shadow-sm backdrop-blur-xs">
                      {member.subject}
                    </span>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#245BDB] shadow-xs">
                        {member.subject}
                      </span>
                      {member.isPlaceholder && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7A8DAA]">
                          Editable
                        </span>
                      )}
                    </div>

                    <div className="my-auto flex flex-col items-center justify-center text-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#0B1530] font-display text-3xl font-extrabold tracking-wide text-white transition-transform duration-300 group-hover:scale-105">
                        {member.initials}
                      </div>
                      <span className="mt-4 text-[11px] font-medium text-[#6B7E9C]">
                        Portrait Slot (Verified Photo)
                      </span>
                    </div>

                    <div className="h-px w-full bg-[#DCE5F5]" aria-hidden="true" />
                  </div>
                )}
              </div>

              {/* Clean Editorial Details */}
              <div className="mt-5">
                <h3 className="font-display text-xl font-extrabold leading-snug text-[#0B1530]">
                  {member.namePlaceholder}
                </h3>
                <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#245BDB]">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {member.qualificationPlaceholder || `${member.subject} Faculty`}
                  </span>
                </div>
                {member.experiencePlaceholder && (
                  <p className="mt-1 text-xs font-medium text-[#6B7E9C]">
                    {member.experiencePlaceholder}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-[#52627E]">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
