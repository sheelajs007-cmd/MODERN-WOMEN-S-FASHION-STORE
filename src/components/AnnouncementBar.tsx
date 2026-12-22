import { useState } from 'react';
import { X } from 'lucide-react';
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/whatsapp';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#EFE5D2] text-[#2A2218] border-b border-[#DECBA8] min-h-8 py-1.5 px-9 flex items-center justify-center relative text-[10px] sm:text-[11px] font-medium tracking-[0.1em] uppercase text-center">
      <p className="leading-snug">
        <span>Complimentary express shipping across India above ₹3,999</span>
        <span className="mx-2 text-[#9F7A3E]" aria-hidden="true">•</span>
        <a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.chat)}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 decoration-[#9F7A3E] hover:text-[#6E5120] transition-colors"
        >
          Order via WhatsApp for quick assistance
        </a>
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#705B3A] hover:text-[#171717] transition-colors"
      >
        <X className="w-3.5 h-3.5" strokeWidth={1.6} />
      </button>
    </div>
  );
}
