import { useEffect, useState } from 'react';
import {
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Home,
  Maximize2,
  Presentation,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_SLOTS } from '../data/academy';
import { useReveal } from '../hooks/useReveal';
import type { GallerySlot } from '../types/academy';

const CATEGORY_ICONS: Record<GallerySlot['category'], typeof Camera> = {
  Hostel: Home,
  Classrooms: Presentation,
  'Teaching Sessions': Camera,
  'Student Activities': Users,
  Infrastructure: Building2,
  Events: Sparkles,
};

export function GallerySection() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [activeCategory, setActiveCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredSlots =
    activeCategory === 'All'
      ? GALLERY_SLOTS
      : GALLERY_SLOTS.filter((slot) => slot.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredSlots.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredSlots.length) % filteredSlots.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredSlots.length]);

  const activeSlot = lightboxIndex !== null ? filteredSlots[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24 lg:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid items-end gap-6 border-b border-[#E3EAF6] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#245BDB]">
              <span className="h-px w-8 bg-[#245BDB]" aria-hidden="true" />
              Campus Gallery
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1530] sm:text-5xl">
              Spaces Built For Focused Learning.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52627E] sm:text-base lg:col-span-5 lg:ml-auto">
            Filterable campus gallery ready for verified Washim classroom, session, event, and infrastructure photographs. Stock images are never misrepresented as the academy.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                  isSelected
                    ? 'bg-[#101D3A] text-white shadow-sm'
                    : 'border border-[#DCE6F8] bg-[#F5F8FF] text-[#354663] hover:border-[#4285FF] hover:text-[#245BDB]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSlots.map((slot, index) => {
            const Icon = CATEGORY_ICONS[slot.category];
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border border-[#DCE6F8] bg-[#F5F8FF] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#4285FF] hover:shadow-academic"
              >
                {slot.imageUrl ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#0B1530] via-[#132347] to-[#1C356E] p-2">
                    <img
                      src={slot.imageUrl}
                      alt={slot.imageAlt || slot.title}
                      className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B1429]/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#C9DAFA] backdrop-blur-xs">
                      {slot.statusNote}
                    </span>
                    <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1429]/75 text-white opacity-85 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-[#101D3A] via-[#193065] to-[#245BDB] p-6 text-center text-white">
                    <div className="bg-science-grid pointer-events-none absolute inset-0 opacity-45" />
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6.5 w-6.5 text-[#9DC1FF]" />
                    </div>
                    <span className="relative mt-3 rounded-full border border-white/15 bg-[#0B1429]/60 px-3 py-1 text-[10.5px] font-semibold tracking-wider text-[#C9DAFA] uppercase">
                      {slot.statusNote}
                    </span>
                    <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white/12 text-white opacity-80 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                )}

                <div className="p-5">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#245BDB]">
                    {slot.category}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#101D3A]">
                    {slot.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4D5E7A]">{slot.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeSlot && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1429]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSlot.title} gallery preview`}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#101D3A]/75 text-white backdrop-blur-xs transition-colors hover:bg-[#101D3A]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex aspect-[16/9] max-h-[70vh] flex-col items-center justify-center bg-gradient-to-br from-[#101D3A] via-[#193065] to-[#245BDB] p-4 text-center text-white sm:p-6">
              {activeSlot.imageUrl ? (
                <img
                  src={activeSlot.imageUrl}
                  alt={activeSlot.imageAlt || activeSlot.title}
                  className="max-h-full max-w-full rounded-xl object-contain"
                />
              ) : (
                <>
                  <div className="bg-science-grid pointer-events-none absolute inset-0 opacity-45" />
                  {(() => {
                    const Icon = CATEGORY_ICONS[activeSlot.category];
                    return (
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/25 bg-white/10">
                        <Icon className="h-9 w-9 text-[#9DC1FF]" />
                      </div>
                    );
                  })()}
                  <div className="relative mt-4 text-xs font-semibold uppercase tracking-widest text-[#FF9D52]">
                    {activeSlot.statusNote}
                  </div>
                  <p className="relative mt-2 max-w-md text-sm text-[#D4E2FF]">
                    Replace this slot with an authentic high-resolution photograph from Octupus Science Academy, Washim.
                  </p>
                </>
              )}

              {/* Prev / Next Controls inside lightbox */}
              {filteredSlots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredSlots.length) % filteredSlots.length
                      )
                    }
                    aria-label="Previous gallery item"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-white/25 sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredSlots.length)}
                    aria-label="Next gallery item"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-white/25 sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#245BDB]">
                  {activeSlot.category}
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#101D3A]">
                  {activeSlot.title}
                </h3>
                <p className="mt-1 text-sm text-[#4D5E7A]">{activeSlot.caption}</p>
              </div>
              <span className="rounded-lg bg-[#F5F8FF] px-3 py-1.5 text-xs font-semibold text-[#354663]">
                {lightboxIndex + 1} / {filteredSlots.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
