import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { ACADEMY_INFO, NAV_ITEMS } from '../data/academy';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onEnquireClick: () => void;
}

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
      const scrollPos = window.scrollY + 150;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${
        scrolled ? 'px-3 pt-3 sm:px-6' : 'px-4 pt-4 sm:px-6 lg:px-8'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 transition-all duration-300 ${
          scrolled
            ? 'rounded-2xl border border-[#DCE5F5]/90 bg-white/92 px-4 py-2.5 shadow-[0_18px_42px_-20px_rgba(11,21,48,0.28)] backdrop-blur-xl sm:px-6'
            : 'rounded-2xl border border-white/0 bg-transparent px-1 py-2'
        }`}
      >
        <a
          href="#home"
          className="group shrink-0 rounded-xl focus-visible:outline-offset-4"
          aria-label="Octupus Science Academy — Home"
        >
          <BrandLogo variant={scrolled ? 'dark' : 'light'} />
        </a>

        {/* Desktop Floating Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                data-active={isActive}
                className={`nav-link-indicator rounded-lg px-3.5 py-2 text-[13.5px] font-medium tracking-wide transition-colors duration-200 ${
                  scrolled
                    ? isActive
                      ? 'text-[#245BDB]'
                      : 'text-[#17243B] hover:text-[#245BDB]'
                    : isActive
                      ? 'text-white'
                      : 'text-[#C8D8FA] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Admission CTA */}
        <div className="hidden items-center lg:flex">
          <button
            type="button"
            onClick={onEnquireClick}
            className={`group inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] transition-all duration-200 hover:-translate-y-0.5 ${
              scrolled
                ? 'bg-[#0B1530] text-white shadow-[0_12px_26px_-12px_rgba(11,21,48,0.7)] hover:bg-[#FF8A32]'
                : 'bg-[#FF8A32] text-white shadow-[0_14px_30px_-10px_rgba(255,138,50,0.75)] hover:bg-[#EE7922]'
            }`}
          >
            Apply for Admission
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-colors lg:hidden ${
            scrolled
              ? 'border border-[#DCE5F5] bg-[#F4F7FC] text-[#0B1530]'
              : 'border border-white/20 bg-white/10 text-white backdrop-blur-md'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 top-0 bg-[#070E22]/65 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="relative z-20 mx-auto mt-3 max-w-md overflow-hidden rounded-3xl border border-[#DCE5F5] bg-white p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#EDF2FA] pb-3">
              <BrandLogo variant="dark" compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#F4F7FC] text-[#0B1530]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F4F7FC] text-[#245BDB]'
                        : 'text-[#17243B] hover:bg-[#F4F7FC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[#98AAC8]">0{idx + 1}</span>
                  </a>
                );
              })}
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#EDF2FA] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onEnquireClick();
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF8A32] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-md transition-colors hover:bg-[#EE7922]"
              >
                Apply for Admission
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={ACADEMY_INFO.phoneHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DCE5F5] bg-[#F4F7FC] px-5 py-3 text-sm font-semibold text-[#0B1530] transition-colors hover:bg-[#EAF0FA]"
              >
                <Phone className="h-4 w-4 text-[#245BDB]" />
                Call {ACADEMY_INFO.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
