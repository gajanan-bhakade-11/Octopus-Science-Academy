import { ArrowRight, ArrowUpRight, Atom, FlaskConical, Sigma } from 'lucide-react';
import heroStudentsImg from '../assets/hero-students.jpg';
import { ACADEMY_INFO } from '../data/academy';

interface HeroSectionProps {
  onEnquireClick: () => void;
}

export function HeroSection({ onEnquireClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B1530] pb-20 pt-28 text-white sm:pb-24 sm:pt-32 lg:min-h-[92vh] lg:flex lg:items-center lg:pb-20 lg:pt-32"
    >
      {/* Subtle architectural background layers */}
      <div className="bg-science-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="animate-slow-pulse pointer-events-none absolute -top-40 right-[-8%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(75,141,255,0.28),transparent_68%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,138,50,0.14),transparent_68%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle Equation Watermarks */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden select-none font-mono text-[11px] tracking-widest text-white/[0.14] lg:block"
      >
        <span className="absolute left-[46%] top-24">E = mc²</span>
        <span className="absolute bottom-14 left-10">ΔG = ΔH − TΔS</span>
        <span className="absolute right-10 top-28">λ = h / p</span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6DAFF] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#FF8A32]" aria-hidden="true" />
              <span>{ACADEMY_INFO.name} · {ACADEMY_INFO.city}</span>
            </div>

            <h1 className="mt-7 font-display text-[2.6rem] font-extrabold leading-[1.06] tracking-[-0.032em] text-white sm:text-6xl lg:text-[4.15rem]">
              Think Beyond Limits.{' '}
              <span className="block bg-gradient-to-r from-[#7AB2FF] via-[#4B8DFF] to-[#A6CBFF] bg-clip-text text-transparent">
                Achieve Beyond Expectations.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#C2D4F6] sm:text-lg">
              Your journey towards CET, JEE and NEET success starts with strong concepts, focused preparation and the right academic guidance.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#courses"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF8A32] px-7 py-4 text-[13px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_18px_36px_-12px_rgba(255,138,50,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EE7922]"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={onEnquireClick}
                className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 py-4 text-[13px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur-md transition-all duration-200 hover:border-white/50 hover:bg-white/[0.12]"
              >
                Talk To Our Team
                <ArrowUpRight className="h-4 w-4 text-[#7AB2FF] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Minimal Editorial Micro-Line */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/12 pt-6 text-xs font-medium tracking-wide text-[#9BB4E0]">
              <span className="inline-flex items-center gap-2">
                <Atom className="h-3.5 w-3.5 text-[#4B8DFF]" /> Physics · Chemistry
              </span>
              <span className="inline-flex items-center gap-2">
                <Sigma className="h-3.5 w-3.5 text-[#4B8DFF]" /> Mathematics
              </span>
              <span className="inline-flex items-center gap-2">
                <FlaskConical className="h-3.5 w-3.5 text-[#FF8A32]" /> Biology
              </span>
            </div>
          </div>

          {/* Right Layered Photographic Composition */}
          <div className="relative lg:col-span-6 lg:pl-4">
            {/* Decorative offset architectural backing */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 bottom-6 left-8 rounded-[2.25rem] border border-[#4B8DFF]/30 bg-gradient-to-br from-[#245BDB]/20 to-transparent sm:-right-5 sm:-top-5"
            />

            {/* Main Editorial Photo Frame */}
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#070E22] shadow-editorial-dark">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={heroStudentsImg}
                  alt="Indian science students studying together with physics diagrams and a tablet in a focused modern learning environment"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                {/* Subtle midnight gradient vignette for seamless editorial integration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1530]/75 via-[#0B1530]/10 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#245BDB]/18 via-transparent to-transparent"
                />
              </div>

              {/* Clean bottom photo caption bar inside frame */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0B1530]/92 px-5 py-3.5 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#4B8DFF]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wide text-white">
                    MHT-CET · JEE Main &amp; Advanced · NEET UG
                  </span>
                </div>
                <span className="text-[10.5px] font-medium text-[#8CA6D4]">
                  Editorial Visual
                </span>
              </div>
            </div>

            {/* Subtle Orbital Accent SVG tucked cleanly behind bottom-left corner */}
            <div
              aria-hidden="true"
              className="animate-slow-spin pointer-events-none absolute -bottom-10 -left-10 hidden h-28 w-28 opacity-55 sm:block"
            >
              <svg viewBox="0 0 120 120" fill="none" className="h-full w-full">
                <circle cx="60" cy="60" r="52" stroke="#4B8DFF" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="60" cy="8" r="3.5" fill="#FF8A32" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
