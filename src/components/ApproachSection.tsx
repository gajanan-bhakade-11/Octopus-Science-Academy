import { APPROACH_STEPS } from '../data/academy';
import { useReveal } from '../hooks/useReveal';

export function ApproachSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-[#F4F7FC] py-24 sm:py-28 lg:py-32"
    >
      <div className="bg-science-dots pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#245BDB]">
              <span className="h-px w-8 bg-[#245BDB]" aria-hidden="true" />
              Learning Journey
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1530] sm:text-5xl">
              Four Disciplined Stages. One Clear Goal.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52627E] sm:text-base">
            Every chapter moves through a repeatable academic rhythm designed for lasting mastery rather than last-minute cramming.
          </p>
        </div>

        {/* Scroll-revealed Timeline */}
        <div className="relative mt-16">
          {/* Desktop Animated Horizontal Line */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[44px] hidden h-[2px] overflow-hidden bg-[#D5E1F4] lg:block"
            aria-hidden="true"
          >
            <div
              className={`h-full bg-gradient-to-r from-[#0B1530] via-[#245BDB] to-[#FF8A32] transition-all duration-[1200ms] ease-out ${
                visible ? 'w-full' : 'w-0'
              }`}
            />
          </div>

          {/* Mobile Vertical Connector */}
          <div
            className="pointer-events-none absolute bottom-12 left-[27px] top-12 w-[2px] bg-gradient-to-b from-[#0B1530] via-[#245BDB] to-[#FF8A32] lg:hidden"
            aria-hidden="true"
          />

          <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {APPROACH_STEPS.map((step, index) => {
              const isFinal = index === APPROACH_STEPS.length - 1;
              return (
                <div
                  key={step.stepNumber}
                  className={`reveal reveal-delay-${index + 1} relative flex gap-6 lg:flex-col lg:gap-0 ${
                    visible ? 'is-visible' : ''
                  }`}
                >
                  {/* Node Circle */}
                  <div className="relative z-10 flex items-center lg:h-[90px]">
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold tracking-tight shadow-md transition-transform duration-300 hover:scale-105 ${
                        isFinal
                          ? 'bg-[#FF8A32] text-white shadow-[0_14px_28px_-10px_rgba(255,138,50,0.65)]'
                          : 'bg-[#0B1530] text-white ring-4 ring-[#F4F7FC]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                  </div>

                  {/* Step Editorial Copy */}
                  <div className="flex-1 lg:mt-4 lg:pr-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#245BDB]">
                      {step.focusTag}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1530]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#17243B]">
                      {step.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#52627E]">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
