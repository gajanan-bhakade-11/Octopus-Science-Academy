import { Compass, Layers, MessageCircle, Repeat, Target, TrendingUp } from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../data/academy';
import { useReveal } from '../hooks/useReveal';
import type { FeatureItem } from '../types/academy';

const ICON_MAP: Record<FeatureItem['icon'], typeof Compass> = {
  compass: Compass,
  layers: Layers,
  repeat: Repeat,
  messageCircle: MessageCircle,
  target: Target,
  trendingUp: TrendingUp,
};

export function WhyChooseSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="why-choose-us" className="relative bg-white py-24 sm:py-28 lg:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${visible ? 'is-visible' : ''}`}
      >
        {/* Asymmetric Editorial Header */}
        <div className="grid items-end gap-6 border-b border-[#E3EAF6] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#245BDB]">
              <span className="h-px w-8 bg-[#245BDB]" aria-hidden="true" />
              Why Choose Us
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1530] sm:text-5xl lg:text-[3.35rem]">
              Everything You Need To Move Ahead.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-[#52627E] lg:ml-auto">
              A focused academic system stripped of noise—grounded in clear teaching, disciplined practice, and honest guidance.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento + Editorial Grid (non-repetitive) */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {WHY_CHOOSE_FEATURES.map((feature, idx) => {
            const Icon = ICON_MAP[feature.icon];
            const isHeroBlock = idx === 0;
            const isDarkBlock = idx === 3;

            return (
              <div
                key={feature.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-7 transition-all duration-300 hover:-translate-y-1 sm:p-9 ${
                  isHeroBlock
                    ? 'border border-[#D6E3FB] bg-[#F4F7FC] lg:col-span-7'
                    : isDarkBlock
                      ? 'bg-[#0B1530] text-white shadow-editorial-dark lg:col-span-5'
                      : idx === 1
                        ? 'border border-[#E3EAF6] bg-white hover:border-[#4B8DFF]/60 hover:shadow-editorial lg:col-span-5'
                        : idx === 2
                          ? 'border border-[#E3EAF6] bg-white hover:border-[#4B8DFF]/60 hover:shadow-editorial lg:col-span-7'
                          : 'border border-[#E3EAF6] bg-[#F4F7FC]/65 hover:border-[#4B8DFF]/50 hover:bg-white hover:shadow-editorial lg:col-span-6'
                }`}
              >
                {/* Monumental decorative numeral */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none select-none font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl ${
                    isDarkBlock
                      ? 'text-white/[0.08]'
                      : isHeroBlock
                        ? 'text-[#245BDB]/[0.12]'
                        : 'text-[#0B1530]/[0.06]'
                  }`}
                >
                  0{idx + 1}
                </span>

                <div className="mt-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                        isDarkBlock
                          ? 'bg-[#4B8DFF]/20 text-[#8CBAFF]'
                          : 'bg-white text-[#245BDB] ring-1 ring-[#DCE5F5] group-hover:bg-[#0B1530] group-hover:text-white group-hover:ring-[#0B1530]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3
                      className={`font-display text-xl font-extrabold tracking-tight sm:text-2xl ${
                        isDarkBlock ? 'text-white' : 'text-[#0B1530]'
                      }`}
                    >
                      {feature.title}
                    </h3>
                  </div>

                  <p
                    className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-[15.5px] ${
                      isDarkBlock ? 'text-[#C4D5F6]' : 'text-[#52627E]'
                    }`}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
