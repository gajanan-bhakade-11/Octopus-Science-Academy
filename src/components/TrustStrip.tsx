import { Atom, Compass, Dna, FlaskConical } from 'lucide-react';
import { TRUST_STRIP_ITEMS } from '../data/academy';
import type { CourseId } from '../types/academy';

interface TrustStripProps {
  onSelectCourse: (courseId: CourseId) => void;
}

const ICONS = {
  'mht-cet': FlaskConical,
  jee: Atom,
  neet: Dna,
  concept: Compass,
};

export function TrustStrip({ onSelectCourse }: TrustStripProps) {
  return (
    <section
      aria-label="Academic focus highlights"
      className="relative z-20 border-b border-[#E3EAF6] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#E7EDF7] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {TRUST_STRIP_ITEMS.map((item) => {
            const Icon = ICONS[item.id];
            const isCourse = item.id !== 'concept';
            const content = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F7FC] text-[#245BDB] transition-colors duration-200 group-hover:bg-[#0B1530] group-hover:text-white">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0 text-left">
                  <div className="font-display text-sm font-bold tracking-tight text-[#0B1530]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[11.5px] font-medium text-[#52627E]">
                    {item.detail}
                  </div>
                </div>
              </>
            );

            return isCourse ? (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCourse(item.id as CourseId)}
                className="group flex cursor-pointer items-center gap-3.5 py-6 transition-colors hover:bg-[#F4F7FC]/70 sm:px-6 lg:first:pl-2 lg:last:pr-2"
              >
                {content}
              </button>
            ) : (
              <a
                key={item.id}
                href="#why-choose-us"
                className="group flex items-center gap-3.5 py-6 transition-colors hover:bg-[#F4F7FC]/70 sm:px-6 lg:first:pl-2 lg:last:pr-2"
              >
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
