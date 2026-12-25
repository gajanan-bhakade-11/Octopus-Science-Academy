import { ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { ACADEMY_INFO, COURSES, NAV_ITEMS } from '../data/academy';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070E22] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Octupus Science Academy Home" className="group inline-block">
              <BrandLogo variant="light" size="lg" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A8BCE2]">
              Dedicated to focused science education and structured competitive exam preparation for MHT-CET, JEE Main &amp; Advanced, and NEET UG in Washim, Maharashtra.
            </p>
            <p className="mt-4 font-display text-sm font-bold tracking-wide text-[#FF9D52]">
              {ACADEMY_INFO.tagline}
            </p>

            {/* Social Links (only active when confirmed URL is configured) */}
            <div className="mt-5 flex flex-wrap gap-2">
              {ACADEMY_INFO.socialLinks.map((social) =>
                social.href ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#D4E2FF] transition-colors hover:border-[#4285FF] hover:text-white"
                  >
                    {social.label}
                  </a>
                ) : (
                  <span
                    key={social.label}
                    title={social.placeholderNote}
                    className="rounded-lg border border-dashed border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs text-[#7D94BA]"
                  >
                    {social.label} (Link Pending)
                  </span>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#A8BCE2] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Courses
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <a
                    href="#courses"
                    className="text-[#A8BCE2] transition-colors hover:text-white"
                  >
                    {course.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#enquiry" className="font-medium text-[#FF9D52] hover:underline">
                  Admission Enquiry →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#A8BCE2]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4285FF]" />
                <span>
                  {ACADEMY_INFO.addressLine1},
                  <br />
                  {ACADEMY_INFO.addressLine2}.
                </span>
              </div>
              <a
                href={ACADEMY_INFO.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#4285FF]" />
                <span>{ACADEMY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#6EE79E]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#1FA855]" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={ACADEMY_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#93B8FF] hover:text-white"
              >
                <Navigation className="h-3.5 w-3.5" />
                Google Maps Directions
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-center text-xs text-[#7D94BA] sm:flex-row sm:text-left">
          <p>
            © {year} {ACADEMY_INFO.name}, Washim. All rights reserved.
          </p>
          <p>Bank of Baroda, Mauli Nagar, Washim, Maharashtra – 444505</p>
        </div>
      </div>
    </footer>
  );
}
