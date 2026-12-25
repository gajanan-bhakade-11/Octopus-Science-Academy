import { ArrowRight } from 'lucide-react';
import aboutClassroomImg from '../assets/about-classroom.jpg';
import { ABOUT_PILLARS } from '../data/academy';
import { useReveal } from '../hooks/useReveal';

export function AboutSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Side: Large Editorial Image with Layered Frame */}
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-[#F4F7FC]"
            />
            <div className="relative overflow-hidden rounded-[2rem] shadow-editorial ring-1 ring-[#E3EAF6]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1530]">
                <img
                  src={aboutClassroomImg}
                  alt="Representative editorial image of an attentive modern science classroom session with wave physics diagrams"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#E6ECF7] bg-white px-5 py-3 text-[11px] text-[#52627E]">
                <span className="font-semibold text-[#0B1530]">Concept-Driven Learning Environment</span>
                <span>Representative editorial image</span>
              </div>
            </div>
          </div>

          {/* Right Side: Editorial Typography */}
          <div className="relative lg:col-span-6">
            {/* Subtle Monumental Decorative Numeral */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 right-0 hidden select-none font-display text-[8rem] font-extrabold leading-none text-[#F4F7FC] sm:block"
            >
              01
            </span>

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#245BDB]">
                <span className="h-px w-8 bg-[#245BDB]" aria-hidden="true" />
                About Our Academy
              </span>

              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1530] sm:text-5xl">
                More Than Coaching. A Foundation For Your Future.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-[1.72] text-[#52627E] sm:text-[17px]">
                At Octupus Science Academy in Mauli Nagar, Washim, competitive exam preparation is built around clarity, academic discipline, and steady growth. We help science students connect core theory with real problem solving for MHT-CET, JEE Main &amp; Advanced, and NEET UG.
              </p>

              {/* Editorial Divider List */}
              <div className="mt-8 divide-y divide-[#E7EDF7] border-y border-[#E7EDF7]">
                {ABOUT_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="flex gap-4 py-4">
                    <span className="font-mono text-xs font-bold text-[#245BDB]">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#0B1530]">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#52627E]">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#approach"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B1530] px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#245BDB]"
                >
                  Discover Our Academy
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
