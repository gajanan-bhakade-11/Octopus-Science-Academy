import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Octupus Science Academy on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1FA855] p-3.5 text-white shadow-[0_14px_30px_-8px_rgba(31,168,85,0.65)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#198F47] hover:pr-5 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6 shrink-0" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[140px] group-hover:opacity-100 sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
