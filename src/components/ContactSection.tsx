import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academy';
import { useReveal } from '../hooks/useReveal';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { EnquiryForm } from './EnquiryForm';

export function ContactSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="relative z-0 isolate bg-[#F4F7FC] py-20 sm:py-24 lg:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#245BDB]">
              <span className="h-px w-8 bg-[#245BDB]" aria-hidden="true" />
              Contact &amp; Location
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1530] sm:text-5xl">
              Visit Octupus Science Academy in Washim.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52627E] sm:text-base lg:col-span-5 lg:ml-auto">
            Connect by phone, WhatsApp, or visit our campus near Bank of Baroda, Mauli Nagar for admission enquiries and counselling.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Info Cards + Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DCE6F8] bg-white p-5 shadow-xs">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF3FF] text-[#245BDB]">
                  <MapPin className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-sm font-bold text-[#101D3A]">
                  Campus Address
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D5E7A]">
                  {ACADEMY_INFO.name}
                  <br />
                  {ACADEMY_INFO.addressLine1},
                  <br />
                  {ACADEMY_INFO.addressLine2}.
                </p>
                <a
                  href={ACADEMY_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#245BDB] hover:underline"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="rounded-2xl border border-[#DCE6F8] bg-white p-5 shadow-xs">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF3FF] text-[#245BDB]">
                  <Phone className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-sm font-bold text-[#101D3A]">
                  Phone &amp; WhatsApp
                </h3>
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="mt-1.5 block font-display text-base font-bold text-[#101D3A] transition-colors hover:text-[#245BDB]"
                >
                  {ACADEMY_INFO.phoneDisplay}
                </a>
                <div className="mt-2 flex items-start gap-1.5 text-xs text-[#4D5E7A]">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#647899]" />
                  <span>{ACADEMY_INFO.officeHoursNote}</span>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <a
                    href={ACADEMY_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#101D3A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#245BDB]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call Now
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1FA855] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#198F47]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-[1.5rem] border border-[#DCE6F8] bg-white shadow-xs">
              <iframe
                title="Octupus Science Academy Location Map — Bank of Baroda, Mauli Nagar, Washim"
                src={ACADEMY_INFO.mapsEmbedUrl}
                className="h-72 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6EDF8] bg-white px-4 py-3 text-xs text-[#4D5E7A]">
                <span>Bank of Baroda, Mauli Nagar, Washim – 444505</span>
                <a
                  href={ACADEMY_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#245BDB] hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Quick Contact Form */}
          <div className="rounded-[1.75rem] border border-[#DCE6F8] bg-white p-6 shadow-academic sm:p-8 lg:col-span-6">
            <h3 className="font-display text-xl font-bold text-[#101D3A]">
              Quick Contact Enquiry
            </h3>
            <p className="mb-5 mt-1.5 text-sm text-[#4D5E7A]">
              Prefer a quick callback? Send your name, mobile number, and question below.
            </p>
            <EnquiryForm source="contact-section" compact formIdPrefix="contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
